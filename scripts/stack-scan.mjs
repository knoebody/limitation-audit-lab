// Scans a curated list of open-source candidates for a single-PC local AI stack.
// Records licence metadata, commercial-use classification, activity and licence snippets for non-standard licences.
// Runs in GitHub Actions (Node 22) or locally: node scripts/stack-scan.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyLicense, summarizeLicenses } from './license.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const startedAt = new Date();
const headers = {
  'User-Agent': 'limitation-audit-lab-stack-scan',
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28'
};
if (token) headers.Authorization = 'Bearer ' + token;

const CANDIDATES = [
  { repo: 'ggml-org/llama.cpp', role: 'LLM, embedding and reranking inference server (GGUF, CUDA + CPU offload)', category: 'inference' },
  { repo: 'ollama/ollama', role: 'Single-endpoint local model runner and OpenAI-compatible API', category: 'inference' },
  { repo: 'vllm-project/vllm', role: 'High-throughput GPU inference server with continuous batching', category: 'inference' },
  { repo: 'sgl-project/sglang', role: 'High-throughput LLM serving engine', category: 'inference' },
  { repo: 'NVIDIA/TensorRT-LLM', role: 'NVIDIA-optimised LLM inference library', category: 'inference' },
  { repo: 'BerriAI/litellm', role: 'OpenAI-compatible model gateway: routing, fallbacks, budgets, usage logs', category: 'gateway' },
  { repo: 'huggingface/transformers', role: 'Model library for loading and running open models', category: 'models' },
  { repo: 'huggingface/text-embeddings-inference', role: 'Dedicated embedding and reranking server', category: 'inference' },
  { repo: 'All-Hands-AI/OpenHands', role: 'Autonomous coding agent platform with sandboxed terminal and browser', category: 'coding-agent' },
  { repo: 'Aider-AI/aider', role: 'Terminal pair-programming coding agent', category: 'coding-agent' },
  { repo: 'cline/cline', role: 'IDE coding agent extension', category: 'coding-agent' },
  { repo: 'continuedev/continue', role: 'IDE and CLI coding assistant', category: 'coding-agent' },
  { repo: 'block/goose', role: 'Local CLI agent with extensions and MCP tools', category: 'coding-agent' },
  { repo: 'browser-use/browser-use', role: 'Browser automation agent library', category: 'agent' },
  { repo: 'microsoft/playwright', role: 'Browser automation runtime and test driver', category: 'agent' },
  { repo: 'openai/openai-agents-python', role: 'Multi-agent SDK (agents, handoffs, tools)', category: 'multi-agent' },
  { repo: 'crewAIInc/crewAI', role: 'Multi-agent crew orchestration framework', category: 'multi-agent' },
  { repo: 'langchain-ai/langgraph', role: 'Graph-based multi-agent and workflow orchestration', category: 'multi-agent' },
  { repo: 'microsoft/autogen', role: 'Multi-agent conversation framework', category: 'multi-agent' },
  { repo: 'letta-ai/letta', role: 'Stateful agents with persistent memory', category: 'multi-agent' },
  { repo: 'Significant-Gravitas/AutoGPT', role: 'Autonomous agent platform', category: 'multi-agent' },
  { repo: 'n8n-io/n8n', role: 'Workflow automation, integrations, scheduling and AI agent nodes', category: 'automation' },
  { repo: 'temporalio/temporal', role: 'Durable workflow execution engine', category: 'automation' },
  { repo: 'windmill-labs/windmill', role: 'Script, workflow and automation platform', category: 'automation' },
  { repo: 'kestra-io/kestra', role: 'Declarative workflow orchestration', category: 'automation' },
  { repo: 'activepieces/activepieces', role: 'No-code automation and integration platform', category: 'automation' },
  { repo: 'langgenius/dify', role: 'LLM app, agent and workflow platform with knowledge bases', category: 'automation' },
  { repo: 'FlowiseAI/Flowise', role: 'Visual LLM agent and workflow builder', category: 'automation' },
  { repo: 'langflow-ai/langflow', role: 'Visual AI workflow and agent builder', category: 'automation' },
  { repo: 'open-webui/open-webui', role: 'Self-hosted chat, RAG, tools and workspace UI', category: 'ui' },
  { repo: 'danny-avila/LibreChat', role: 'Self-hosted multi-model chat UI', category: 'ui' },
  { repo: 'open-webui/pipelines', role: 'Open WebUI plugin and agent pipeline server', category: 'ui' },
  { repo: 'postgres/postgres', role: 'Relational database for state, queueing and pgvector', category: 'data' },
  { repo: 'pgvector/pgvector', role: 'Vector similarity extension for PostgreSQL', category: 'data' },
  { repo: 'qdrant/qdrant', role: 'Dedicated vector database', category: 'data' },
  { repo: 'chroma-core/chroma', role: 'Embedding database', category: 'data' },
  { repo: 'redis/redis', role: 'In-memory cache and queue store', category: 'data' },
  { repo: 'valkey-io/valkey', role: 'Open-source Redis-compatible cache and queue store', category: 'data' },
  { repo: 'minio/minio', role: 'S3-compatible object storage', category: 'data' },
  { repo: 'moby/moby', role: 'Docker Engine container runtime', category: 'infra' },
  { repo: 'docker/compose', role: 'Compose multi-container definition and lifecycle', category: 'infra' },
  { repo: 'containers/podman', role: 'Daemonless container engine', category: 'infra' },
  { repo: 'NVIDIA/nvidia-container-toolkit', role: 'GPU access for containers', category: 'infra' },
  { repo: 'caddyserver/caddy', role: 'Automatic HTTPS reverse proxy', category: 'infra' },
  { repo: 'traefik/traefik', role: 'Container-aware reverse proxy and ingress', category: 'infra' },
  { repo: 'tailscale/tailscale', role: 'Private mesh access and Funnel ingress', category: 'infra' },
  { repo: 'cloudflare/cloudflared', role: 'Tunnel for public webhooks without port forwarding', category: 'infra' },
  { repo: 'comfyanonymous/ComfyUI', role: 'Node-based image and video generation UI and API', category: 'media' },
  { repo: 'AUTOMATIC1111/stable-diffusion-webui', role: 'Image generation web UI', category: 'media' },
  { repo: 'SYSTRAN/faster-whisper', role: 'Fast speech-to-text inference', category: 'media' },
  { repo: 'openai/whisper', role: 'Speech-to-text model and tooling', category: 'media' },
  { repo: 'rhasspy/piper', role: 'Local text-to-speech voices', category: 'media' },
  { repo: 'hexgrad/kokoro', role: 'Lightweight text-to-speech model', category: 'media' },
  { repo: 'FFmpeg/FFmpeg', role: 'Audio and video processing', category: 'media' },
  { repo: 'remotion-dev/remotion', role: 'Programmatic video creation', category: 'media' },
  { repo: 'modelcontextprotocol/servers', role: 'Reference MCP servers for tools and data', category: 'tools' },
  { repo: 'openinterpreter/open-interpreter', role: 'Natural-language local code execution agent', category: 'coding-agent' },
  { repo: 'git/git', role: 'Version control', category: 'dev' },
  { repo: 'nodejs/node', role: 'JavaScript runtime', category: 'dev' },
  { repo: 'python/cpython', role: 'Python runtime', category: 'dev' },
  { repo: 'astral-sh/uv', role: 'Fast Python package and project manager', category: 'dev' },
  { repo: 'neovim/neovim', role: 'Terminal editor', category: 'dev' },
  { repo: 'VSCodium/vscodium', role: 'Open-source VS Code builds', category: 'dev' },
  { repo: 'langfuse/langfuse', role: 'LLM observability, tracing and evaluations', category: 'observability' },
  { repo: 'Arize-ai/phoenix', role: 'LLM and agent trace and eval platform', category: 'observability' },
  { repo: 'open-telemetry/opentelemetry-collector', role: 'Telemetry collection pipeline', category: 'observability' },
  { repo: 'prometheus/prometheus', role: 'Metrics and alerting', category: 'observability' },
  { repo: 'grafana/grafana', role: 'Dashboards', category: 'observability' },
  { repo: 'louislam/uptime-kuma', role: 'Service uptime monitoring', category: 'observability' },
  { repo: 'netdata/netdata', role: 'Real-time system monitoring', category: 'observability' },
  { repo: 'getsentry/sentry', role: 'Error tracking', category: 'observability' },
  { repo: 'docling-project/docling', role: 'Document parsing for RAG', category: 'ingestion' },
  { repo: 'Unstructured-IO/unstructured', role: 'Document preprocessing for RAG', category: 'ingestion' },
  { repo: 'microsoft/markitdown', role: 'File-to-Markdown conversion', category: 'ingestion' },
  { repo: 'infisical/infisical', role: 'Secrets management', category: 'security' },
  { repo: 'hashicorp/vault', role: 'Secrets management', category: 'security' },
  { repo: 'renovatebot/renovate', role: 'Automated dependency updates', category: 'ops' },
  { repo: 'containrrr/watchtower', role: 'Container image auto-updates', category: 'ops' },
  { repo: 'crazy-max/diun', role: 'Container update notifications', category: 'ops' },
  { repo: 'aquasecurity/trivy', role: 'Vulnerability and misconfiguration scanning', category: 'ops' },
  { repo: 'restic/restic', role: 'Encrypted backups', category: 'ops' },
  { repo: 'kopia/kopia', role: 'Encrypted backups', category: 'ops' },
  { repo: 'apify/crawlee', role: 'Web scraping and browser automation', category: 'agent' },
  { repo: 'mendableai/firecrawl', role: 'Web crawling to Markdown', category: 'agent' },
  { repo: 'browserbase/stagehand', role: 'Browser automation SDK for agents', category: 'agent' },
  { repo: 'open-webui/open-terminal', role: 'Open WebUI terminal and agent action layer', category: 'agent' },
  { repo: 'promptfoo/promptfoo', role: 'Prompt and agent evaluation', category: 'evals' },
  { repo: 'unslothai/unsloth', role: 'Fast LoRA and QLoRA fine-tuning', category: 'training' },
  { repo: 'axolotl-ai-cloud/axolotl', role: 'Fine-tuning framework', category: 'training' },
  { repo: 'mlflow/mlflow', role: 'Experiment tracking and model registry', category: 'training' }
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Licence readings from the actual LICENSE text where GitHub returns NOASSERTION/Other.
// Each override records what was read and why commercial use is allowed or restricted.
const KNOWN_LICENSES = {
  'BerriAI/litellm': {
    spdx: 'MIT', name: 'MIT (core); litellm/enterprise has its own licence', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['MIT terms for the core gateway; enterprise directory has a separate licence and is optional.'],
    evidence: 'LICENSE: content outside litellm/enterprise/ is MIT.'
  },
  'n8n-io/n8n': {
    spdx: 'Sustainable-Use-1.0', name: 'Sustainable Use License 1.0 (+ n8n Enterprise License for .ee files)', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: true,
    obligations: ['Use or modify only for your own internal business purposes or personal/non-commercial use; providing or distributing it to others must be free and non-commercial; .ee files need an Enterprise licence; keep notices.'],
    evidence: 'LICENSE.md: Sustainable Use License, internal business use only; source-available, not OSI.'
  },
  'open-webui/open-webui': {
    spdx: 'Open-WebUI-License', name: 'Open WebUI License (BSD-3-style with branding clause)', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: true,
    obligations: ['Keep copyright and disclaimers; cannot remove or alter Open WebUI branding when deployments exceed 50 end users in a rolling 30-day period without permission or an enterprise licence.'],
    evidence: 'LICENSE: BSD-3-style terms plus clause 4 branding condition with a 50-user exception.'
  },
  'langgenius/dify': {
    spdx: 'Dify-Open-Source-License', name: 'Modified Apache 2.0 (Dify Open Source License)', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: true,
    obligations: ['Commercial use allowed; multi-tenant operation and some branding/copyright conditions need a commercial licence; inspect the extra conditions before reselling.'],
    evidence: 'LICENSE: modified Apache 2.0 with multi-tenant and notice conditions.'
  },
  'activepieces/activepieces': {
    spdx: 'MIT', name: 'MIT Expat (core); packages/ee has its own licence', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['MIT terms outside the ee directories; ee directories have a separate licence.'],
    evidence: 'LICENSE: content outside packages/ee and server ee dirs is MIT Expat.'
  },
  'windmill-labs/windmill': {
    spdx: 'AGPL-3.0-or-later', name: 'AGPLv3 / Apache-2.0 mix with proprietary enterprise snippets', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: true,
    obligations: ['AGPLv3 network-source obligations if modified and offered as a service; some files Apache-2.0; enterprise snippets proprietary.'],
    evidence: 'LICENSE: backend AGPLv3 except enterprise-flagged snippets; mixed Apache/AGPL.'
  },
  'postgres/postgres': {
    spdx: 'PostgreSQL', name: 'PostgreSQL License', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['Permissive; retain copyright and permission notice.'],
    evidence: 'Official PostgreSQL licence; pgvector uses the same PostgreSQL Licence text.'
  },
  'pgvector/pgvector': {
    spdx: 'PostgreSQL', name: 'PostgreSQL License', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['Permissive; retain copyright and permission notice.'],
    evidence: 'LICENSE: PostgreSQL-style permission notice.'
  },
  'redis/redis': {
    spdx: 'AGPL-3.0-or-later', name: 'Redis 8+: choice of RSALv2, SSPLv1 or AGPLv3; older releases BSD-3', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: true,
    obligations: ['Pick the AGPLv3 option for OSI open source; RSALv2/SSPL have service-provider restrictions; Valkey is BSD-3.'],
    evidence: 'LICENSE.txt: tri-licence from Redis 8; choose (a) RSALv2, (b) SSPLv1 or (c) AGPLv3.'
  },
  'FFmpeg/FFmpeg': {
    spdx: 'LGPL-2.1-or-later', name: 'LGPL-2.1+ by default; GPL-2.0+ if built with --enable-gpl', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: true,
    obligations: ['LGPL compliance for distribution (relinkable or dynamic linking); GPLv2+ if GPL-only parts are enabled.'],
    evidence: 'LICENSE.md: LGPL v2.1+ default; optional GPL parts.'
  },
  'git/git': {
    spdx: 'GPL-2.0-only', name: 'GNU GPL v2', commercial_use: 'allowed-with-obligations',
    reverse_engineering_required: false, review_required: false,
    obligations: ['GPLv2 obligations apply if Git itself is distributed or modified; using it as a tool is fine.'],
    evidence: 'COPYING: GPL version 2.'
  },
  'nodejs/node': {
    spdx: 'MIT', name: 'MIT (Node.js) with third-party components', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['Retain the MIT notice; bundled components keep their own licences.'],
    evidence: 'LICENSE: MIT-style permission notice.'
  },
  'python/cpython': {
    spdx: 'PSF-2.0', name: 'Python Software Foundation License 2.0', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['Permissive; retain the PSF notice.'],
    evidence: 'LICENSE: PSF licence history and terms.'
  },
  'neovim/neovim': {
    spdx: 'Apache-2.0', name: 'Apache 2.0 plus Vim licence for some parts', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['Apache 2.0 terms plus Vim licence for contributed parts.'],
    evidence: 'LICENSE.txt: Apache 2.0 except Vim-licensed parts.'
  },
  'modelcontextprotocol/servers': {
    spdx: 'Apache-2.0', name: 'Apache-2.0 (transitioning from MIT); docs CC-BY-4.0', commercial_use: 'allowed',
    reverse_engineering_required: false, review_required: false,
    obligations: ['Apache-2.0 terms; documentation under CC-BY-4.0.'],
    evidence: 'LICENSE: MIT to Apache-2.0 transition; both permissive.'
  },
  'remotion-dev/remotion': {
    spdx: 'Remotion-License', name: 'Remotion License (free for individuals and small companies; company licence for larger for-profit organisations)', commercial_use: 'restricted',
    reverse_engineering_required: true, review_required: true,
    obligations: ['Company licence required for for-profit organisations above the size threshold.'],
    evidence: 'LICENSE.md: free for individuals and small companies, company licence above threshold.'
  },
  'Significant-Gravitas/AutoGPT': {
    spdx: 'PolyForm-Shield-1.0.0', name: 'PolyForm Shield (autogpt_platform) plus MIT elsewhere', commercial_use: 'restricted',
    reverse_engineering_required: true, review_required: true,
    obligations: ['PolyForm Shield bars using the platform to compete with the licensor; other folders MIT.'],
    evidence: 'LICENSE: autogpt_platform under PolyForm Shield, rest MIT.'
  },
  'NVIDIA/TensorRT-LLM': {
    spdx: 'NVIDIA-SLA', name: 'NVIDIA Software License Agreement with product-specific terms', commercial_use: 'restricted',
    reverse_engineering_required: true, review_required: true,
    obligations: ['NVIDIA licence terms apply to listed kernel directories and product terms; review before redistribution.'],
    evidence: 'LICENSE: NVIDIA SLA plus product-specific terms.'
  }
};

async function getJson(url) {
  try {
    const res = await fetch(url, { headers });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text, json: res.ok ? JSON.parse(text) : null };
  } catch (error) {
    return { ok: false, status: 0, text: '', json: null, error: String((error && error.message) || error) };
  }
}

async function getText(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'limitation-audit-lab-stack-scan' } });
    if (!res.ok) return null;
    const text = await res.text();
    return text.slice(0, 700);
  } catch (error) {
    return null;
  }
}

async function licenseSnippet(repo, branch) {
  const names = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'COPYING', 'LICENSE-CODE'];
  for (const name of names) {
    const text = await getText('https://raw.githubusercontent.com/' + repo + '/' + branch + '/' + name);
    if (text) return { file: name, snippet: text.replace(/\r/g, '').trim().slice(0, 600) };
  }
  return null;
}

async function main() {
  const entries = [];
  for (const candidate of CANDIDATES) {
    const res = await getJson('https://api.github.com/repos/' + candidate.repo);
    if (!res.ok || !res.json) {
      entries.push({
        ...candidate,
        url: 'https://github.com/' + candidate.repo,
        error: 'HTTP ' + res.status + (res.error ? ' ' + res.error : ''),
        fetched_at: new Date().toISOString()
      });
      await sleep(120);
      continue;
    }
    const repo = res.json;
    const lic = repo.license || {};
    let cls = classifyLicense(lic.spdx_id || '', lic.name || '', 'repository');
    let classification = 'github-license-metadata';
    const known = KNOWN_LICENSES[candidate.repo];
    if (known) {
      cls = {
        spdx: known.spdx,
        license: known.name,
        commercial_use: known.commercial_use,
        reverse_engineering_required: known.reverse_engineering_required,
        review_required: known.review_required,
        obligations: known.obligations
      };
      classification = 'licence-text-override';
    }
    const entry = {
      ...candidate,
      url: repo.html_url,
      description: repo.description || null,
      github_license: { spdx: lic.spdx_id || null, name: lic.name || null },
      license: { spdx: cls.spdx, name: cls.license },
      commercial_use: cls.commercial_use,
      reverse_engineering_required: cls.reverse_engineering_required,
      review_required: cls.review_required,
      obligations: cls.obligations,
      classification,
      licence_evidence: known ? known.evidence : null,
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      archived: !!repo.archived,
      pushed_at: repo.pushed_at || null,
      default_branch: repo.default_branch || null,
      topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 8) : [],
      fetched_at: new Date().toISOString()
    };
    if (!cls.spdx || cls.commercial_use === 'unknown') {
      const raw = await licenseSnippet(candidate.repo, repo.default_branch || 'main');
      if (raw) entry.license_snippet = raw;
    }
    entries.push(entry);
    await sleep(120);
  }

  const summary = summarizeLicenses(entries.map((e) => ({ commercial_use: e.commercial_use, reverse_engineering_required: e.reverse_engineering_required })));
  const now = new Date().toISOString();
  const scan = {
    schema_version: 1,
    generated_utc: now,
    started_utc: startedAt.toISOString(),
    elapsed_ms: Date.now() - startedAt.getTime(),
    scope: 'Curated open-source candidates for a single-PC local AI stack: inference, gateways, agents, automation, data, infrastructure, media and development.',
    bounds: 'Curated candidates only; repository metadata from the GitHub API at scan time. Licence classification from scripts/license.mjs; non-standard licence text snippets are attached for review.',
    summary,
    entries
  };
  mkdirSync(join(root, 'capabilities'), { recursive: true });
  mkdirSync(join(root, 'reports'), { recursive: true });
  writeFileSync(join(root, 'capabilities/stack-scan.json'), JSON.stringify(scan, null, 2) + '\n');

  const lines = [];
  lines.push('# Local AI stack candidate scan');
  lines.push('');
  lines.push('- Generated: ' + now);
  lines.push('- Candidates: ' + entries.length);
  lines.push('- Licence summary: ' + JSON.stringify(summary));
  lines.push('');
  lines.push('| Candidate | Role | Category | SPDX | Commercial use | Stars | Pushed | Notes |');
  lines.push('|---|---|---|---|---|---|---|---|');
  for (const e of entries) {
    if (e.error) {
      lines.push('| ' + e.repo + ' | ' + e.role + ' | ' + e.category + ' | - | - | - | - | ' + e.error + ' |');
      continue;
    }
    const note = (e.classification === 'licence-text-override' ? 'licence text checked; ' : '') + (e.archived ? 'archived; ' : '') + (e.license_snippet ? 'non-standard licence text attached; ' : '') + (e.review_required ? 'review required' : '');
    lines.push('| [' + e.repo + '](' + e.url + ') | ' + e.role + ' | ' + e.category + ' | ' + (e.license.spdx || 'none') + ' | ' + e.commercial_use + ' | ' + e.stars + ' | ' + (e.pushed_at || '-').slice(0, 10) + ' | ' + note + ' |');
  }
  lines.push('');
  lines.push('Non-standard licence snippets, if any, are in `capabilities/stack-scan.json` under `license_snippet`.');
  lines.push('');
  writeFileSync(join(root, 'reports/stack-scan-report.md'), lines.join('\n'));
  console.log('Stack scan complete: ' + entries.length + ' candidates; elapsed ' + Math.round((Date.now() - startedAt.getTime()) / 1000) + ' s.');
}

main().catch((error) => {
  console.error('Stack scan failed: ' + String((error && error.stack) || error));
  process.exit(1);
});
