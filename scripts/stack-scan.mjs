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
  { repo: 'VSCodium/vscodium', role: 'Open-source VS Code builds', category: 'dev' }
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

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
    const cls = classifyLicense(lic.spdx_id || '', lic.name || '', 'repository');
    const entry = {
      ...candidate,
      url: repo.html_url,
      description: repo.description || null,
      license: { spdx: cls.spdx, name: cls.license },
      commercial_use: cls.commercial_use,
      reverse_engineering_required: cls.reverse_engineering_required,
      review_required: cls.review_required,
      obligations: cls.obligations,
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
    const note = (e.archived ? 'archived; ' : '') + (e.license_snippet ? 'non-standard licence text attached; ' : '') + (e.review_required ? 'review required' : '');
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
