// Capability sweep: maps connectable software, licences, inputs, outputs, throughput and channels.
// Runs in GitHub Actions (Node 22) or locally: node scripts/sweep.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyLicense, POLICY, summarizeLicenses } from './license.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const repoSlug = process.env.GITHUB_REPOSITORY || '';
const startedAt = new Date();
const metrics = [];
const software = new Map();
const services = [];
const serviceCoverage = [];
const cliChecks = [];
const MAX_ITEMS = 12;

const GITHUB_QUERIES = [
  { q: 'rea reverse engineering', category: 'rea', kind: 'repository' },
  { q: 'topic:rea', category: 'rea', kind: 'repository' },
  { q: 'reverse engineering cli', category: 'cli', kind: 'repository' },
  { q: 'topic:reverse-engineering cli', category: 'cli', kind: 'repository' },
  { q: 'cli in:name stars:>3000', category: 'cli', kind: 'repository' },
  { q: 'topic:agent-skills', category: 'skills', kind: 'skill' },
  { q: 'topic:claude-skills', category: 'skills', kind: 'skill' },
  { q: 'topic:mcp', category: 'mcp', kind: 'mcp' },
  { q: 'topic:model-context-protocol', category: 'mcp', kind: 'mcp' },
  { q: 'llm harness', category: 'harness', kind: 'harness' },
  { q: 'agent harness', category: 'harness', kind: 'harness' },
  { q: 'ai model gateway', category: 'models', kind: 'model' }
];

const NPM_QUERIES = [
  { text: 'reverse engineering cli', category: 'cli' },
  { text: 'rea reverse engineering', category: 'rea' },
  { text: 'mcp server', category: 'mcp' },
  { text: 'agent skills', category: 'skills' },
  { text: 'llm harness', category: 'harness' },
  { text: 'ai model gateway', category: 'models' }
];

const SERVICE_QUERIES = [
  'database', 'email', 'payments', 'authentication', 'file storage', 'ai api',
  'search', 'maps', 'analytics', 'messaging', 'scheduling', 'weather'
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function ghHeaders() {
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token) headers.Authorization = 'Bearer ' + token;
  return headers;
}

async function timedFetch(source, url, headers) {
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'limitation-audit-lab-sweep',
        Accept: 'application/json, text/plain, */*',
        ...(headers || {})
      }
    });
    const text = await res.text();
    const ms = Date.now() - t0;
    const sample = {
      source,
      at: new Date().toISOString(),
      url,
      ok: res.ok,
      status: res.status,
      ms,
      bytes: Buffer.byteLength(text),
      rate: {
        limit: res.headers.get('x-ratelimit-limit'),
        remaining: res.headers.get('x-ratelimit-remaining'),
        reset: res.headers.get('x-ratelimit-reset'),
        used: res.headers.get('x-ratelimit-used')
      }
    };
    metrics.push(sample);
    return { ok: res.ok, status: res.status, ms, bytes: sample.bytes, text, rate: sample.rate };
  } catch (error) {
    const ms = Date.now() - t0;
    const sample = {
      source,
      at: new Date().toISOString(),
      url,
      ok: false,
      status: 0,
      ms,
      bytes: 0,
      error: String((error && error.message) || error)
    };
    metrics.push(sample);
    return { ok: false, status: 0, ms, bytes: 0, text: '', error: sample.error };
  }
}

function field(block, label) {
  const re = new RegExp('^' + label + ':\\s*(.+)$', 'mi');
  const match = block.match(re);
  return match ? match[1].trim() : null;
}

function addGithubItem(item, category, kind, query) {
  if (!item || !item.full_name) return;
  const key = 'github:' + item.full_name.toLowerCase();
  if (software.has(key)) return;
  const lic = item.license || {};
  const cls = classifyLicense(lic.spdx_id || '', lic.name || '', kind);
  software.set(key, {
    id: 'SW-GH-' + item.id,
    name: item.full_name,
    kind: kind || 'repository',
    category,
    url: item.html_url,
    description: item.description || null,
    source: 'github-search',
    query,
    channel: 'CH-09',
    auth: 'none for the public API; GITHUB_TOKEN used in Actions',
    license: { spdx: cls.spdx, name: cls.license },
    commercial_use: cls.commercial_use,
    reverse_engineering_required: cls.reverse_engineering_required,
    review_required: cls.review_required,
    obligations: cls.obligations,
    inputs: {
      summary: 'Unmeasured in this sweep: repository metadata only. Clone URL: ' + (item.clone_url || 'unknown'),
      fields: ['git clone URL', 'repository files', 'CLI or library entry points (if any)']
    },
    outputs: {
      summary: 'Unmeasured in this sweep: repository metadata only',
      fields: ['source files', 'release assets', 'documentation', 'issues and pull requests']
    },
    throughput: {
      summary: 'Metadata observed; runtime throughput not measured',
      measured: false,
      observed: {
        stars: item.stargazers_count || 0,
        forks: item.forks_count || 0,
        size_kb: item.size || 0,
        open_issues: item.open_issues_count || 0,
        language: item.language || null
      }
    },
    status: 'discovered',
    limits: 'Not connected or executed in this sweep; licence and API terms still need review.',
    evidence: ['capabilities/discovered.json', 'reports/atlas-sweep-report.md'],
    notes: 'Found by GitHub repository search for "' + query + '".'
  });
}

async function searchGithub(query, category, kind) {
  const url = 'https://api.github.com/search/repositories?q=' + encodeURIComponent(query)
    + '&sort=stars&order=desc&per_page=' + MAX_ITEMS;
  const res = await timedFetch('github-search', url, ghHeaders());
  if (!res.ok) return;
  let data;
  try {
    data = JSON.parse(res.text);
  } catch (error) {
    return;
  }
  for (const item of data.items || []) addGithubItem(item, category, kind, query);
  await sleep(2200);
}

function addNpmItem(obj, category, query) {
  const pkg = (obj && obj.package) || {};
  if (!pkg.name) return;
  const key = 'npm:' + String(pkg.name).toLowerCase();
  if (software.has(key)) return;
  const cls = classifyLicense(pkg.license || '', pkg.license || '', 'package');
  const repo = pkg.links && pkg.links.repository ? pkg.links.repository : null;
  software.set(key, {
    id: 'SW-NPM-' + String(pkg.name).replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
    name: pkg.name,
    kind: 'package',
    category,
    url: (pkg.links && (pkg.links.npm || pkg.links.homepage)) || ('https://www.npmjs.com/package/' + pkg.name),
    repository: repo,
    description: pkg.description || null,
    source: 'npm-search',
    query,
    channel: 'CH-10',
    auth: 'none',
    license: { spdx: cls.spdx, name: cls.license },
    commercial_use: cls.commercial_use,
    reverse_engineering_required: cls.reverse_engineering_required,
    review_required: cls.review_required,
    obligations: cls.obligations,
    inputs: {
      summary: 'Package metadata only: install with npm install ' + pkg.name + ' (version ' + (pkg.version || 'unknown') + ')',
      fields: ['npm package name', 'version', 'package exports or CLI entry points (not inspected)']
    },
    outputs: {
      summary: 'Package metadata only: package contents and runtime output not inspected',
      fields: ['package files', 'exports or CLI output (not inspected)']
    },
    throughput: {
      summary: 'npm download counts observed; runtime throughput not measured',
      measured: false,
      observed: {
        monthly_downloads: obj.downloads && obj.downloads.monthly !== undefined ? obj.downloads.monthly : null,
        weekly_downloads: obj.downloads && obj.downloads.weekly !== undefined ? obj.downloads.weekly : null,
        dependents: obj.dependents !== undefined ? obj.dependents : null,
        version: pkg.version || null
      }
    },
    status: 'discovered',
    limits: 'Not installed or executed in this sweep; licence and package contents still need review.',
    evidence: ['capabilities/discovered.json', 'reports/atlas-sweep-report.md'],
    notes: 'Found by npm registry search for "' + query + '".'
  });
}

async function searchNpm(text, category) {
  const url = 'https://registry.npmjs.org/-/v1/search?text=' + encodeURIComponent(text) + '&size=' + MAX_ITEMS;
  const res = await timedFetch('npm-search', url);
  if (!res.ok) return;
  let data;
  try {
    data = JSON.parse(res.text);
  } catch (error) {
    return;
  }
  for (const obj of data.objects || []) addNpmItem(obj, category, text);
  await sleep(600);
}

function addServiceBlock(block, q, res) {
  const name = field(block, 'Recommended service');
  if (!name) return;
  const key = 'service:' + q + ':' + name;
  if (services.some((s) => s.key === key)) return;
  const sponsored = field(block, 'Sponsored');
  const cls = classifyLicense('', '', 'service');
  services.push({
    key,
    id: 'SV-' + String(services.length + 1).padStart(3, '0'),
    name,
    kind: 'service',
    category: q,
    query: q,
    description: field(block, 'What it is'),
    fit: field(block, 'Why it fits'),
    link: field(block, 'Link for the user'),
    sponsored: sponsored || 'unknown',
    source: 'services-lookup',
    channel: 'CH-11',
    auth: 'none observed',
    license: { spdx: cls.spdx, name: cls.license },
    commercial_use: cls.commercial_use,
    reverse_engineering_required: false,
    review_required: cls.review_required,
    obligations: cls.obligations,
    inputs: {
      summary: 'Category query only; the service API itself is not connected in this sweep',
      fields: ['q (category)']
    },
    outputs: {
      summary: 'Recommended service, description, fit, link and sponsored flag',
      fields: ['text recommendation']
    },
    throughput: {
      summary: 'One lookup recommendation per query; lookup latency recorded in metrics',
      measured: false,
      observed: { latency_ms: res.ms, bytes: res.bytes }
    },
    status: 'discovered',
    limits: 'Terms and API limits not returned by the lookup; review before connecting.',
    evidence: ['capabilities/discovered.json', 'reports/atlas-sweep-report.md'],
    notes: 'Sponsored flag: ' + (sponsored || 'unknown') + '.'
  });
}

async function queryService(q) {
  const url = 'https://api.milq.ai/freemilk/services?q=' + encodeURIComponent(q);
  const res = await timedFetch('services-lookup', url);
  const recommended = [];
  if (res.ok) {
    const blocks = res.text.split(/(?=Recommended service:)/).map((s) => s.trim()).filter(Boolean);
    for (const block of blocks) {
      const before = services.length;
      addServiceBlock(block, q, res);
      if (services.length > before) recommended.push(services[services.length - 1].name);
    }
  }
  serviceCoverage.push({
    query: q,
    ok: res.ok,
    status: res.status,
    ms: res.ms,
    bytes: res.bytes,
    recommended,
    outcome: recommended.length ? 'recommended' : (res.ok ? 'no recommendation' : 'request failed'),
    reply: res.ok ? res.text.trim().slice(0, 160) : null
  });
  await sleep(1400);
}

async function readSpdx() {
  const res = await timedFetch('spdx-license-list', 'https://spdx.org/licenses/licenses.json');
  const info = { ok: res.ok, status: res.status, ms: res.ms, bytes: res.bytes, total: 0, noncommercial_like: 0, examples: [] };
  if (!res.ok) return info;
  try {
    const data = JSON.parse(res.text);
    const list = Array.isArray(data.licenses) ? data.licenses : [];
    info.total = list.length;
    const nc = list.filter((l) => /noncommercial|non-commercial/i.test(l.licenseId || '') || /-NC-/i.test(l.licenseId || ''));
    info.noncommercial_like = nc.length;
    info.examples = nc.slice(0, 8).map((l) => l.licenseId);
  } catch (error) {
    info.error = String((error && error.message) || error);
  }
  return info;
}

function tryCli(name, args) {
  try {
    const out = execFileSync(name, args, {
      encoding: 'utf8',
      timeout: 20000,
      env: { ...process.env, GH_TOKEN: token }
    }).trim();
    return { name, args: args.join(' '), ok: true, out: out.slice(0, 600) };
  } catch (error) {
    return {
      name,
      args: args.join(' '),
      ok: false,
      out: String((error && (error.stderr || error.message)) || error).slice(0, 600)
    };
  }
}

function runCliChecks() {
  const checks = [
    ['git', ['--version']],
    ['node', ['--version']],
    ['npm', ['--version']],
    ['gh', ['--version']],
    ['gh', ['api', 'rate_limit']],
    ['python3', ['--version']]
  ];
  for (const [name, args] of checks) cliChecks.push(tryCli(name, args));
}

function summarizeMetrics() {
  const bySource = {};
  for (const m of metrics) {
    if (!bySource[m.source]) bySource[m.source] = { samples: 0, ok: 0, failed: 0, ms: [], bytes: [] };
    const bucket = bySource[m.source];
    bucket.samples += 1;
    if (m.ok) bucket.ok += 1; else bucket.failed += 1;
    bucket.ms.push(m.ms);
    bucket.bytes.push(m.bytes || 0);
  }
  const out = {};
  for (const source of Object.keys(bySource)) {
    const b = bySource[source];
    const avg = (arr) => Math.round(arr.reduce((a, c) => a + c, 0) / arr.length);
    out[source] = {
      samples: b.samples,
      ok: b.ok,
      failed: b.failed,
      avg_ms: avg(b.ms),
      max_ms: Math.max(...b.ms),
      avg_bytes: avg(b.bytes)
    };
  }
  return out;
}

function writeJson(rel, value) {
  const path = join(root, rel);
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
}

async function main() {
  runCliChecks();
  const spdxInfo = await readSpdx();

  for (const item of GITHUB_QUERIES) {
    await searchGithub(item.q, item.category, item.kind);
  }
  for (const item of NPM_QUERIES) {
    await searchNpm(item.text, item.category);
  }
  for (const q of SERVICE_QUERIES) {
    await queryService(q);
  }

  const softwareList = Array.from(software.values()).sort((a, b) => {
    const aStars = (a.throughput.observed && a.throughput.observed.stars) || 0;
    const bStars = (b.throughput.observed && b.throughput.observed.stars) || 0;
    if (bStars !== aStars) return bStars - aStars;
    return String(a.name).localeCompare(String(b.name));
  });
  const serviceList = services.map((s) => {
    const copy = { ...s };
    delete copy.key;
    return copy;
  });

  const licenseSummary = summarizeLicenses([...softwareList, ...serviceList]);
  const queue = softwareList.filter((s) => s.reverse_engineering_required).map((s, index) => ({
    id: 'RE-' + String(index + 1).padStart(3, '0'),
    software_id: s.id,
    name: s.name,
    url: s.url,
    source: s.source,
    license: s.license,
    commercial_use: s.commercial_use,
    reason: s.commercial_use === 'not-allowed'
      ? 'Licence is non-commercial.'
      : s.commercial_use === 'restricted'
        ? 'Licence restricts commercial use.'
        : 'No licence metadata or unknown commercial-use terms.',
    targets: ['public interfaces', 'inputs', 'outputs', 'behaviour', 'limits'],
    method: 'Clean-room black-box observation: run the CLI or tests in GitHub Actions only if the licence allows it; record inputs, outputs, timing and limits without copying source.',
    status: 'queued',
    evidence: ['capabilities/discovered.json', 'capabilities/reverse-engineering-queue.json']
  }));

  const elapsedMs = Date.now() - startedAt.getTime();
  const now = new Date().toISOString();
  const metricSummary = summarizeMetrics();

  const discovered = {
    schema_version: 1,
    generated_utc: now,
    started_utc: startedAt.toISOString(),
    elapsed_ms: elapsedMs,
    scope: 'Connectable software, services, skills, harnesses, MCP servers and models discovered by the capability sweep.',
    coverage: {
      github_queries: GITHUB_QUERIES,
      npm_queries: NPM_QUERIES,
      services_queries: SERVICE_QUERIES,
      spdx: spdxInfo,
      cli_checks: cliChecks,
      repository: repoSlug || null,
      bounds: 'Bounded discovery sweep: ' + GITHUB_QUERIES.length + ' GitHub repository searches x ' + MAX_ITEMS + ', ' + NPM_QUERIES.length + ' npm searches x ' + MAX_ITEMS + ', ' + SERVICE_QUERIES.length + ' service-lookup categories, the SPDX licence list and Actions CLI checks. Private or licensed software, PyPI/crates.io and unindexed repositories are not enumerated; re-run the sweep to refresh.'
    },
    license_summary: licenseSummary,
    metrics: { summary: metricSummary, samples: metrics },
    software: softwareList,
    services: serviceList,
    service_coverage: serviceCoverage
  };

  mkdirSync(join(root, 'capabilities'), { recursive: true });
  mkdirSync(join(root, 'reports'), { recursive: true });
  writeJson('capabilities/discovered.json', discovered);
  writeJson('capabilities/reverse-engineering-queue.json', {
    schema_version: 1,
    generated_utc: now,
    rule: POLICY.queue_rule,
    total: queue.length,
    items: queue
  });
  writeJson('capabilities/licenses.json', {
    schema_version: 1,
    generated_utc: now,
    evaluator: 'scripts/license.mjs',
    policy: POLICY,
    summary: licenseSummary,
    spdx: spdxInfo
  });

  const report = [];
  report.push('# Atlas sweep report');
  report.push('');
  report.push('- Generated: ' + now);
  report.push('- Elapsed: ' + (elapsedMs / 1000).toFixed(1) + ' s');
  report.push('- Discovery: ' + softwareList.length + ' software items, ' + serviceList.length + ' services, ' + queue.length + ' queued for reverse engineering.');
  report.push('- Licence summary: ' + JSON.stringify(licenseSummary));
  report.push('');
  report.push('## Coverage');
  report.push('');
  report.push('- GitHub searches: ' + GITHUB_QUERIES.map((x) => '`' + x.q + '`').join(', '));
  report.push('- npm searches: ' + NPM_QUERIES.map((x) => '`' + x.text + '`').join(', '));
  report.push('- Service lookup categories: ' + SERVICE_QUERIES.map((x) => '`' + x + '`').join(', '));
  report.push('- SPDX list: ' + (spdxInfo.ok ? spdxInfo.total + ' licences, ' + spdxInfo.noncommercial_like + ' non-commercial-like ids' : 'failed') + '.');
  report.push('- Bounds: ' + discovered.coverage.bounds);
  report.push('');
  report.push('## Throughput measurements (sweep)');
  report.push('');
  report.push('| Source | Samples | OK | Failed | Avg ms | Max ms | Avg bytes |');
  report.push('|---|---|---|---|---|---|---|');
  for (const source of Object.keys(metricSummary)) {
    const s = metricSummary[source];
    report.push('| ' + source + ' | ' + s.samples + ' | ' + s.ok + ' | ' + s.failed + ' | ' + s.avg_ms + ' | ' + s.max_ms + ' | ' + s.avg_bytes + ' |');
  }
  report.push('');
  report.push('## CLI checks (GitHub-hosted runner)');
  report.push('');
  for (const c of cliChecks) {
    report.push('- `' + c.name + ' ' + c.args + '`: ' + (c.ok ? 'ok' : 'failed') + ' — ' + (c.out ? '`' + c.out.replace(/\s+/g, ' ').slice(0, 240) + '`' : 'no output'));
  }
  report.push('');
  report.push('## Commercial-use findings');
  report.push('');
  report.push('- Allowed: ' + licenseSummary.allowed + '; allowed with obligations: ' + licenseSummary['allowed-with-obligations'] + '; restricted: ' + licenseSummary.restricted + '; not allowed: ' + licenseSummary['not-allowed'] + '; unknown: ' + licenseSummary.unknown + '.');
  report.push('- Reverse-engineering queue: ' + queue.length + ' code items; services with unknown terms are flagged for review only.');
  report.push('');
  report.push('## Top discovered items');
  report.push('');
  for (const s of softwareList.slice(0, 12)) {
    report.push('- **' + s.name + '** (' + s.kind + ', ' + s.category + '): ' + s.commercial_use + ', ' + (s.license.spdx || 'no SPDX') + ' — ' + s.url);
  }
  if (serviceList.length) {
    report.push('');
    report.push('## Services recommended for this chat');
    report.push('');
    for (const s of serviceList) {
      report.push('- **' + s.name + '** (' + s.query + '): ' + (s.description || 'no description') + ' Link: ' + (s.link || 'none') + ' Sponsored: ' + s.sponsored + '.');
    }
  }
  report.push('');
  report.push('## Service lookup coverage');
  report.push('');
  for (const c of serviceCoverage) {
    report.push('- `' + c.query + '`: ' + c.outcome + (c.recommended.length ? ' — ' + c.recommended.join(', ') : '') + (c.reply && c.outcome !== 'recommended' ? ' — "' + c.reply.replace(/\s+/g, ' ') + '"' : '') + ' (' + c.ms + ' ms, ' + c.bytes + ' bytes).');
  }
  report.push('');
  report.push('## Next actions');
  report.push('');
  report.push('- Review the reverse-engineering queue and confirm each licence before running any tool.');
  report.push('- Map inputs, outputs and throughput for the highest-star and highest-download items in a follow-up sweep.');
  report.push('- Re-run this sweep after licence or registry changes.');
  report.push('');
  writeFileSync(join(root, 'reports/atlas-sweep-report.md'), report.join('\n'));
  console.log('Sweep complete: ' + softwareList.length + ' software items, ' + serviceList.length + ' services, ' + queue.length + ' queued; elapsed ' + Math.round(elapsedMs / 1000) + ' s.');
}

main().catch((error) => {
  console.error('Sweep failed: ' + String((error && error.stack) || error));
  process.exit(1);
});
