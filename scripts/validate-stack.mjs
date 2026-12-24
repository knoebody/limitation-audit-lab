// Validates the single-PC open-source stack graph, licences, workload coverage and club/swing counts.
// Run: node scripts/validate-stack.mjs
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
let failures = 0;

function fail(message) {
  failures += 1;
  console.error('FAIL: ' + message);
}

function ok(message) {
  console.log('ok: ' + message);
}

function readJson(rel) {
  try {
    return JSON.parse(readFileSync(join(root, rel), 'utf8'));
  } catch (error) {
    fail(rel + ' is not valid JSON: ' + error.message);
    return null;
  }
}

const stack = readJson('supercomputer/stack.json');
if (!stack) {
  process.exit(1);
}

const tiers = new Set(['prerequisite', 'club', 'dependency', 'utility', 'alternative']);
const commercialValues = new Set(['allowed', 'allowed-with-obligations', 'restricted', 'not-allowed', 'unknown', 'platform']);
const clubCommercial = new Set(['allowed', 'allowed-with-obligations']);
const nodes = Array.isArray(stack.nodes) ? stack.nodes : [];
const byId = new Map();

if (!nodes.length) fail('stack.json has no nodes');
for (const node of nodes) {
  if (!node.id) { fail('node without id'); continue; }
  if (byId.has(node.id)) fail('duplicate node id: ' + node.id);
  byId.set(node.id, node);
  if (!node.name) fail(node.id + ' has no name');
  if (!tiers.has(node.tier)) fail(node.id + ' has unknown tier: ' + node.tier);
  if (!node.role) fail(node.id + ' has no role');
  if (!node.license || typeof node.license !== 'string') fail(node.id + ' has no licence string');
  if (!commercialValues.has(node.commercial_use)) fail(node.id + ' has unknown commercial_use: ' + node.commercial_use);
  if (!Array.isArray(node.obligations)) fail(node.id + ' has no obligations array');
  for (const field of ['prerequisites', 'parents', 'children', 'dependencies']) {
    if (!Array.isArray(node[field])) fail(node.id + ' has no ' + field + ' array');
  }
  if (node.tier === 'club') {
    if (!clubCommercial.has(node.commercial_use)) fail('club ' + node.id + ' is not commercially usable: ' + node.commercial_use);
    if (!node.why) fail('club ' + node.id + ' has no why');
    if (!node.install) fail('club ' + node.id + ' has no install');
  }
  if (node.tier === 'alternative' && !Array.isArray(node.replaces)) fail('alternative ' + node.id + ' has no replaces array');
}

for (const node of nodes) {
  for (const field of ['prerequisites', 'parents', 'children', 'dependencies']) {
    for (const ref of node[field] || []) {
      if (!byId.has(ref)) fail(node.id + ' ' + field + ' references missing node: ' + ref);
    }
  }
  for (const parentId of node.parents || []) {
    const parent = byId.get(parentId);
    if (parent && !(parent.children || []).includes(node.id)) {
      fail('parent/child asymmetry: ' + parentId + ' does not list ' + node.id + ' as a child');
    }
  }
  for (const childId of node.children || []) {
    const child = byId.get(childId);
    if (child && !(child.parents || []).includes(node.id)) {
      fail('parent/child asymmetry: ' + childId + ' does not list ' + node.id + ' as a parent');
    }
  }
}

// Directed graph over parent->child and node->dependency edges must be acyclic.
const visiting = new Set();
const done = new Set();
function visit(id, trail) {
  if (done.has(id)) return;
  if (visiting.has(id)) {
    fail('cycle detected: ' + trail.concat(id).join(' -> '));
    return;
  }
  visiting.add(id);
  const node = byId.get(id);
  if (node) {
    const edges = (node.children || []).concat(node.dependencies || []);
    for (const next of edges) {
      if (byId.has(next)) visit(next, trail.concat(id));
    }
  }
  visiting.delete(id);
  done.add(id);
}
for (const node of nodes) visit(node.id, []);

const clubs = nodes.filter((n) => n.tier === 'club');
const alternatives = nodes.filter((n) => n.tier === 'alternative');
const dependencies = nodes.filter((n) => n.tier === 'dependency');

// Workloads
const workloads = Array.isArray(stack.golf_workloads) ? stack.golf_workloads : [];
const requiredWorkloads = ['chat-rag', 'coding', 'orchestration', 'multi-agent', 'social-media', 'agentic-business', 'media'];
const workloadIds = new Set();
for (const w of workloads) {
  if (!w.id) { fail('workload without id'); continue; }
  workloadIds.add(w.id);
  if (!w.name) fail(w.id + ' has no name');
  if (!w.entry_club || !byId.has(w.entry_club)) fail(w.id + ' has an unknown entry_club: ' + w.entry_club);
  else if (!['club', 'utility'].includes(byId.get(w.entry_club).tier)) fail(w.id + ' entry is not a club or utility: ' + w.entry_club);
  if (!Array.isArray(w.path) || !w.path.length) fail(w.id + ' has no path');
  else {
    for (const ref of w.path) {
      if (!byId.has(ref)) fail(w.id + ' path references missing node: ' + ref);
    }
    if (w.path[0] !== w.entry_club) fail(w.id + ' path must start with entry_club ' + w.entry_club);
  }
  if (!Number.isInteger(w.swings) || w.swings < 1) fail(w.id + ' has invalid swings');
  if (!Number.isInteger(w.scheduled_swings) || w.scheduled_swings < 0) fail(w.id + ' has invalid scheduled_swings');
}
for (const id of requiredWorkloads) {
  if (!workloadIds.has(id)) fail('missing required workload: ' + id);
}

// Counts and optimisation claims
const result = (stack.optimization && stack.optimization.result) || {};
if (result.c_min !== clubs.length) fail('optimization.result.c_min=' + result.c_min + ' but clubs=' + clubs.length);
if (!Number.isInteger(result.s_setup_min) || result.s_setup_min < 1) fail('invalid s_setup_min');
if (!Number.isInteger(result.s_job_min) || result.s_job_min < 1) fail('invalid s_job_min');
if (!Number.isInteger(result.s_scheduled_min) || result.s_scheduled_min < 0) fail('invalid s_scheduled_min');

if (!Array.isArray(stack.models) || !stack.models.length) fail('no model mapping');

// Optional latency-minimisation block: profiles, unit files, fast path and benchmark.
if (stack.latency_minimization) {
  const lat = stack.latency_minimization;
  const fastPath = Array.isArray(lat.fast_path) ? lat.fast_path : [];
  if (!fastPath.length) fail('latency_minimization has no fast_path');
  const profiles = lat.server_profiles && typeof lat.server_profiles === 'object' ? lat.server_profiles : {};
  const ports = new Set();
  for (const [name, profile] of Object.entries(profiles)) {
    if (!Number.isInteger(profile.port) || profile.port < 1024 || profile.port > 65535) {
      fail('latency profile ' + name + ' has invalid port');
    } else if (ports.has(profile.port)) {
      fail('latency profile ' + name + ' reuses port ' + profile.port);
    } else {
      ports.add(profile.port);
    }
    if (profile.unit && !existsSync(join(root, profile.unit))) fail('latency profile ' + name + ' unit file missing: ' + profile.unit);
  }
  for (const step of fastPath) {
    if (!step.stage || !step.action) fail('latency fast_path step is incomplete');
    if (step.model !== null && step.model !== undefined) {
      if (!profiles[step.model]) fail('latency fast_path references unknown profile: ' + step.model);
      else if (step.port !== profiles[step.model].port) fail('latency fast_path port mismatch for ' + step.model);
    }
  }
  for (const [key, value] of Object.entries(lat.token_budgets || {})) {
    if (!Number.isInteger(value) || value < 1) fail('latency token budget ' + key + ' is not a positive integer');
  }
  if (!lat.benchmark || !lat.benchmark.script || !existsSync(join(root, lat.benchmark.script))) fail('latency benchmark script missing');
  ok('latency minimisation validated: ' + Object.keys(profiles).length + ' profiles, ' + fastPath.length + ' fast-path stages');
}

if (failures > 0) {
  console.error('\n' + failures + ' check(s) failed.');
  process.exit(1);
}
console.log('All stack checks passed: c=' + clubs.length + ' clubs, ' + dependencies.length + ' dependencies, ' + alternatives.length + ' alternatives, ' + workloads.length + ' workloads, s_setup=' + result.s_setup_min + ', s_job=' + result.s_job_min + '.');
