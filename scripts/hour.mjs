// Hour-long capability test run: probes availability, latency, rate limits, service lookup and raw repo access for >= 60 minutes.
// Runs in GitHub Actions: node scripts/hour.mjs. Env: HOUR_SECONDS (default 3600), CYCLE_SECONDS (default 300), GITHUB_TOKEN, GITHUB_REPOSITORY.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const token = process.env.GITHUB_TOKEN || '';
const repoSlug = process.env.GITHUB_REPOSITORY || '';
const hourMs = Number(process.env.HOUR_SECONDS || 3600) * 1000;
const cycleMs = Number(process.env.CYCLE_SECONDS || 300) * 1000;
const started = Date.now();
const samples = [];
const rateLimits = [];
const serviceSamples = [];
const cli = [];
let cycle = 0;

const SERVICE_QUERIES = [
  'database', 'email', 'payments', 'authentication', 'file storage', 'ai api',
  'search', 'maps', 'analytics', 'messaging', 'scheduling', 'weather'
];

const NPM_QUERIES = [
  'reverse engineering cli', 'rea reverse engineering', 'mcp server',
  'agent skills', 'llm harness', 'ai model gateway'
];

mkdirSync(join(root, 'capabilities'), { recursive: true });
mkdirSync(join(root, 'reports'), { recursive: true });

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function ghHeaders() {
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token) headers.Authorization = 'Bearer ' + token;
  return headers;
}

async function probe(source, url, headers) {
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'limitation-audit-lab-hour-run',
        Accept: 'application/json, text/plain, */*',
        ...(headers || {})
      }
    });
    const text = await res.text();
    const ms = Date.now() - t0;
    const sample = {
      source,
      cycle,
      at: new Date().toISOString(),
      url: repoSlug ? url.split(repoSlug).join('<repository>') : url,
      ok: res.ok,
      status: res.status,
      ms,
      bytes: Buffer.byteLength(text),
      rate: {
        limit: res.headers.get('x-ratelimit-limit'),
        remaining: res.headers.get('x-ratelimit-remaining'),
        reset: res.headers.get('x-ratelimit-reset')
      }
    };
    samples.push(sample);
    return { ok: res.ok, status: res.status, ms, bytes: sample.bytes, text, rate: sample.rate };
  } catch (error) {
    const ms = Date.now() - t0;
    const sample = {
      source,
      cycle,
      at: new Date().toISOString(),
      url: repoSlug ? url.split(repoSlug).join('<repository>') : url,
      ok: false,
      status: 0,
      ms,
      bytes: 0,
      error: String((error && error.message) || error)
    };
    samples.push(sample);
    return { ok: false, status: 0, ms, bytes: 0, text: '', error: sample.error };
  }
}

function tryCli(name, args) {
  try {
    const out = execFileSync(name, args, {
      encoding: 'utf8',
      timeout: 20000,
      env: { ...process.env, GH_TOKEN: token }
    }).trim();
    const shown = args.join(' ');
    return { name, args: repoSlug ? shown.split(repoSlug).join('<repository>') : shown, ok: true, out: out.slice(0, 600), at: new Date().toISOString() };
  } catch (error) {
    const shown = args.join(' ');
    return {
      name,
      args: repoSlug ? shown.split(repoSlug).join('<repository>') : shown,
      ok: false,
      out: String((error && (error.stderr || error.message)) || error).slice(0, 600),
      at: new Date().toISOString()
    };
  }
}

function runCliChecks(phase) {
  cli.push({ phase, ...tryCli('git', ['--version']) });
  cli.push({ phase, ...tryCli('node', ['--version']) });
  cli.push({ phase, ...tryCli('gh', ['--version']) });
  cli.push({ phase, ...tryCli('gh', ['api', 'rate_limit']) });
  if (repoSlug) cli.push({ phase, ...tryCli('gh', ['repo', 'view', repoSlug, '--json', 'name,visibility,licenseInfo,stargazerCount']) });
}

async function runCycle() {
  cycle += 1;
  const rl = await probe('github-rate-limit', 'https://api.github.com/rate_limit', ghHeaders());
  if (rl.ok) {
    try {
      const data = JSON.parse(rl.text);
      rateLimits.push({
        cycle,
        at: new Date().toISOString(),
        core: data.resources ? data.resources.core : null,
        search: data.resources ? data.resources.search : null,
        graphql: data.resources ? data.resources.graphql : null
      });
    } catch (error) {
      rateLimits.push({ cycle, at: new Date().toISOString(), error: String(error.message || error) });
    }
  }

  const q = SERVICE_QUERIES[(cycle - 1) % SERVICE_QUERIES.length];
  const svc = await probe('services-lookup', 'https://api.milq.ai/freemilk/services?q=' + encodeURIComponent(q));
  if (svc.ok) {
    const lines = svc.text.split(/\r?\n/).filter((l) => /^(Recommended service|Link for the user|Sponsored):/i.test(l.trim()));
    serviceSamples.push({
      cycle,
      at: new Date().toISOString(),
      query: q,
      ms: svc.ms,
      bytes: svc.bytes,
      outcome: svc.text.indexOf('Recommended service:') === 0 ? 'recommended' : 'no recommendation',
      reply: svc.text.trim().slice(0, 160),
      lines: lines.slice(0, 4)
    });
  }

  const nq = NPM_QUERIES[(cycle - 1) % NPM_QUERIES.length];
  await probe('npm-search', 'https://registry.npmjs.org/-/v1/search?text=' + encodeURIComponent(nq) + '&size=1');
  await probe('example-com', 'https://example.com/');

  if (repoSlug) {
    await probe('github-raw', 'https://raw.githubusercontent.com/' + repoSlug + '/main/capabilities/discovered.json');
    await probe('github-api-repo', 'https://api.github.com/repos/' + repoSlug, ghHeaders());
  }
}

function summarize() {
  const bySource = {};
  for (const s of samples) {
    if (!bySource[s.source]) bySource[s.source] = { samples: 0, ok: 0, failed: 0, ms: [], bytes: [] };
    const b = bySource[s.source];
    b.samples += 1;
    if (s.ok) b.ok += 1; else b.failed += 1;
    b.ms.push(s.ms);
    b.bytes.push(s.bytes || 0);
  }
  const out = {};
  for (const source of Object.keys(bySource)) {
    const b = bySource[source];
    const sorted = b.ms.slice().sort((a, c) => a - c);
    const pct = (p) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))];
    out[source] = {
      samples: b.samples,
      ok: b.ok,
      failed: b.failed,
      min_ms: sorted[0],
      avg_ms: Math.round(b.ms.reduce((a, c) => a + c, 0) / b.samples),
      p95_ms: pct(95),
      max_ms: sorted[sorted.length - 1],
      avg_bytes: Math.round(b.bytes.reduce((a, c) => a + c, 0) / b.samples)
    };
  }
  return out;
}

function git(args) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', env: { ...process.env } }).trim();
  } catch (error) {
    return String((error && (error.stderr || error.message)) || error).trim();
  }
}

function commitProgress(message) {
  if (!git(['status', '--porcelain'])) return;
  const files = [
    'capabilities/hour-metrics.json',
    'capabilities/hour-findings.json',
    'reports/hour-run-progress.md',
    'reports/hour-run-report.md'
  ].filter((p) => existsSync(join(root, p)));
  if (!files.length) return;
  git(['add', ...files]);
  git(['commit', '-m', message + ' [skip ci]']);
  const push = git(['push']);
  if (/error|rejected|failed|fatal/i.test(push)) {
    git(['pull', '--rebase', '--autostash']);
    git(['push']);
  }
}

function elapsed() {
  return Date.now() - started;
}

function writeOutputs(final) {
  const summary = summarize();
  const usedServices = [];
  for (const s of serviceSamples) usedServices.push(s);

  const metrics = {
    schema_version: 1,
    started_utc: new Date(started).toISOString(),
    updated_utc: new Date().toISOString(),
    target_seconds: hourMs / 1000,
    elapsed_ms: elapsed(),
    cycle_seconds: cycleMs / 1000,
    cycle,
    complete: final,
    summary,
    rate_limits: rateLimits,
    services_seen: usedServices,
    cli,
    samples
  };
  writeFileSync(join(root, 'capabilities/hour-metrics.json'), JSON.stringify(metrics, null, 2) + '\n');

  const findings = {
    schema_version: 1,
    generated_utc: new Date().toISOString(),
    complete: final,
    elapsed_ms: elapsed(),
    cycles: cycle,
    endpoint_failures: [],
    rate_limit_min_core: null,
    rate_limit_min_search: null,
    services_seen: usedServices.length,
    services_recommended: usedServices.filter((s) => s.outcome === 'recommended').length,
    services_no_recommendation: usedServices.filter((s) => s.outcome !== 'recommended').length,
    raw_repo_reachable: (summary['github-raw'] && summary['github-raw'].failed === 0 && summary['github-raw'].samples > 0) || false,
    decisions: []
  };
  for (const source of Object.keys(summary)) {
    if (summary[source].failed > 0) findings.endpoint_failures.push({ source, failed: summary[source].failed, samples: summary[source].samples });
  }
  for (const r of rateLimits) {
    if (r.core && r.core.remaining !== undefined && r.core.limit) {
      const left = r.core.remaining;
      if (findings.rate_limit_min_core === null || left < findings.rate_limit_min_core) findings.rate_limit_min_core = left;
    }
    if (r.search && r.search.remaining !== undefined) {
      const left = r.search.remaining;
      if (findings.rate_limit_min_search === null || left < findings.rate_limit_min_search) findings.rate_limit_min_search = left;
    }
  }
  if (findings.endpoint_failures.length) {
    findings.decisions.push('Some endpoints failed during the hour; mark those channels degraded in capabilities/channels.json and retest before relying on them.');
  } else if (cycle > 0 && final) {
    findings.decisions.push('All probed endpoints stayed reachable; keep the 5-minute cycle and 12-category rotation as the standard hour run.');
  }
  if (findings.rate_limit_min_core !== null && findings.rate_limit_min_core <= 60) {
    findings.decisions.push('GitHub core remaining dropped low; prefer the Actions token and space out REST calls.');
  }
  if (findings.services_seen > 0) {
    findings.decisions.push('Service lookup returned recommendations during the hour; keep them in the atlas as services with unknown commercial terms until reviewed.');
  }
  if (findings.services_no_recommendation > 0) {
    findings.decisions.push('Some service categories returned no recommendation; record them as coverage gaps rather than failures.');
  }
  findings.decisions.push('Hourly metrics remain inside the repository as evidence and are refreshed by later hour runs.');
  writeFileSync(join(root, 'capabilities/hour-findings.json'), JSON.stringify(findings, null, 2) + '\n');

  const progress = [];
  progress.push('# Hour run progress');
  progress.push('');
  progress.push('- Started: ' + new Date(started).toISOString());
  progress.push('- Updated: ' + new Date().toISOString());
  progress.push('- Elapsed: ' + (elapsed() / 1000).toFixed(1) + ' s of ' + (hourMs / 1000) + ' s');
  progress.push('- Cycle: ' + cycle + ' (' + (cycleMs / 1000) + ' s cycle)');
  progress.push('- Complete: ' + (final ? 'yes' : 'no'));
  progress.push('');
  progress.push('| Source | Samples | OK | Failed | Min ms | Avg ms | P95 ms | Max ms | Avg bytes |');
  progress.push('|---|---|---|---|---|---|---|---|---|');
  for (const source of Object.keys(summary)) {
    const s = summary[source];
    progress.push('| ' + source + ' | ' + s.samples + ' | ' + s.ok + ' | ' + s.failed + ' | ' + s.min_ms + ' | ' + s.avg_ms + ' | ' + s.p95_ms + ' | ' + s.max_ms + ' | ' + s.avg_bytes + ' |');
  }
  progress.push('');
  progress.push('- Rate limits (min remaining): core ' + findings.rate_limit_min_core + ', search ' + findings.rate_limit_min_search + '.');
  progress.push('- Services seen: ' + findings.services_seen + '.');
  progress.push('');
  writeFileSync(join(root, 'reports/hour-run-progress.md'), progress.join('\n'));

  if (final) {
    const report = [];
    report.push('# Hour run report');
    report.push('');
    report.push('- Started: ' + new Date(started).toISOString());
    report.push('- Completed: ' + new Date().toISOString());
    report.push('- Elapsed: ' + (elapsed() / 1000).toFixed(1) + ' s (target ' + (hourMs / 1000) + ' s)');
    report.push('- Cycles: ' + cycle + ' at ' + (cycleMs / 1000) + ' s each');
    report.push('- Probes: ' + samples.length + ' timed requests');
    report.push('');
    report.push('## How the hour was spent');
    report.push('');
    report.push('- Every cycle probed GitHub rate limits, one FreeMilk service-lookup category, one npm registry query, example.com, the repository raw file and the GitHub repository API.');
    report.push('- Service categories rotated through: ' + SERVICE_QUERIES.join(', ') + '.');
    report.push('- npm queries rotated through: ' + NPM_QUERIES.join(', ') + '.');
    report.push('');
    report.push('## What was learned');
    report.push('');
    report.push('| Source | Samples | OK | Failed | Min ms | Avg ms | P95 ms | Max ms | Avg bytes |');
    report.push('|---|---|---|---|---|---|---|---|---|');
    for (const source of Object.keys(summary)) {
      const s = summary[source];
      report.push('| ' + source + ' | ' + s.samples + ' | ' + s.ok + ' | ' + s.failed + ' | ' + s.min_ms + ' | ' + s.avg_ms + ' | ' + s.p95_ms + ' | ' + s.max_ms + ' | ' + s.avg_bytes + ' |');
    }
    report.push('');
    report.push('- Rate limits observed: minimum core remaining ' + findings.rate_limit_min_core + ', minimum search remaining ' + findings.rate_limit_min_search + '.');
    report.push('- Raw repository file reachable: ' + (findings.raw_repo_reachable ? 'yes' : 'no') + '.');
    report.push('- Services recommended during the hour: ' + findings.services_seen + ' (' + findings.services_recommended + ' recommended, ' + findings.services_no_recommendation + ' no recommendation).');
    if (findings.endpoint_failures.length) {
      report.push('- Endpoint failures: ' + JSON.stringify(findings.endpoint_failures) + '.');
    } else {
      report.push('- Endpoint failures: none.');
    }
    report.push('');
    report.push('## Decisions and implementation from these findings');
    report.push('');
    for (const d of findings.decisions) report.push('- ' + d);
    report.push('');
    report.push('- Findings are stored in capabilities/hour-findings.json and capabilities/hour-metrics.json; the atlas dashboard reads the same capability files.');
    report.push('');
    report.push('## CLI and harness checks');
    report.push('');
    for (const c of cli) {
      report.push('- [' + c.phase + '] `' + c.name + ' ' + c.args + '`: ' + (c.ok ? 'ok' : 'failed') + ' — ' + (c.out ? '`' + c.out.replace(/\s+/g, ' ').slice(0, 240) + '`' : 'no output'));
    }
    report.push('');
    writeFileSync(join(root, 'reports/hour-run-report.md'), report.join('\n'));
  }
}

async function main() {
  runCliChecks('start');
  writeOutputs(false);
  commitProgress('Hour run: start');
  while (elapsed() < hourMs) {
    await runCycle();
    writeOutputs(false);
    commitProgress('Hour run: cycle ' + cycle);
    const remaining = hourMs - elapsed();
    if (remaining > 0) await sleep(Math.min(cycleMs, remaining));
  }
  runCliChecks('end');
  writeOutputs(true);
  commitProgress('Hour run: complete');
  console.log('Hour run complete: ' + cycle + ' cycles, ' + samples.length + ' probes, ' + (elapsed() / 1000).toFixed(1) + ' s.');
}

main().catch((error) => {
  console.error('Hour run failed: ' + String((error && error.stack) || error));
  process.exit(1);
});
