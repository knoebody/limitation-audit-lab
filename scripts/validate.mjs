// Validates the audit's registry, results, report counts, index links and public-release scrub.
// Run: node scripts/validate.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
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

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

function readJson(rel) {
  try {
    return JSON.parse(read(rel));
  } catch (error) {
    fail(rel + ' is not valid JSON: ' + error.message);
    return null;
  }
}

function walk(relDir, skip) {
  const out = [];
  const abs = join(root, relDir);
  if (!existsSync(abs)) return out;
  for (const dirent of readdirSync(abs, { withFileTypes: true })) {
    const rel = join(relDir, dirent.name);
    if (skip && skip(rel)) continue;
    if (dirent.isDirectory()) out.push(...walk(rel, skip));
    else if (dirent.isFile()) out.push(rel);
  }
  return out;
}

// 1. Publish entry point
const index = join(root, 'index.html');
if (existsSync(index) && statSync(index).size > 0) {
  ok('index.html exists for the plain-files web app');
} else {
  fail('index.html is missing or empty; the web app cannot publish');
}

// 2. Every JSON file under registry/ and results/ parses
const jsonFiles = [
  ...walk('registry', (p) => p === '.git' || p.startsWith('.git/')),
  ...walk('results', (p) => p === '.git' || p.startsWith('.git/'))
].filter((p) => p.endsWith('.json'));

let parsedCount = 0;
for (const file of jsonFiles) {
  if (readJson(file)) parsedCount += 1;
}
ok(parsedCount + ' JSON files under registry/ and results/ parsed');

// 3. Registry structure, counts and evidence paths
const registry = readJson('registry/limitations.json') || {};
const entries = Array.isArray(registry.entries) ? registry.entries : [];
const statusKeys = Object.keys(registry.status_definitions || {});
const gradeKeys = Object.keys(registry.grade_definitions || {});
const ids = new Set();
const classes = new Set();
const counts = { confirmed: 0, conditional: 0, unobservable: 0, refuted: 0 };
const grades = { E0: 0, E1: 0, E2: 0, E3: 0 };

if (!entries.length) fail('registry has no entries');
if (!statusKeys.length) fail('registry has no status_definitions');
if (!gradeKeys.length) fail('registry has no grade_definitions');

for (const entry of entries) {
  if (!entry.id || ids.has(entry.id)) fail('duplicate or missing entry id: ' + String(entry.id));
  ids.add(entry.id);
  if (!statusKeys.includes(entry.status)) fail(entry.id + ' has unknown status: ' + entry.status);
  if (!gradeKeys.includes(entry.grade)) fail(entry.id + ' has unknown grade: ' + entry.grade);
  if (counts[entry.status] === undefined) counts[entry.status] = 0;
  counts[entry.status] += 1;
  if (grades[entry.grade] === undefined) grades[entry.grade] = 0;
  grades[entry.grade] += 1;
  if (!entry.class) fail(entry.id + ' has no class');
  classes.add(entry.class);
  if (!entry.claim || entry.claim.length < 10) fail(entry.id + ' has no usable claim');
  if (!Array.isArray(entry.evidence) || entry.evidence.length === 0) {
    fail(entry.id + ' has no evidence paths');
  }
  for (const rel of entry.evidence || []) {
    if (typeof rel !== 'string' || !existsSync(join(root, rel))) {
      fail(entry.id + ' evidence path does not exist: ' + String(rel));
    }
  }
}

// 4. REPORT.md matches the registry and manual counts
const report = read('REPORT.md');
const expectedInReport = [
  entries.length + ' limitation entries across ' + classes.size + ' classes',
  '**' + counts.confirmed + ' confirmed**',
  '**' + counts.conditional + ' conditional**',
  '**' + counts.unobservable + ' unobservable**',
  '**' + counts.refuted + ' refuted**',
  '**' + grades.E0 + ' E0**',
  '**' + grades.E1 + ' E1**',
  '**' + grades.E2 + ' E2**',
  '**' + grades.E3 + ' E3**'
];
for (const text of expectedInReport) {
  if (!report.includes(text)) fail('REPORT.md is missing the computed count: ' + text);
}

const observed = entries.length - (grades.E0 || 0);
const rest = entries.length - observed;
if (!report.includes(observed + ' entries have some runtime observation')) {
  fail('REPORT.md does not match the runtime-observation count: ' + observed);
}
if (!report.includes('The other ' + rest + ' are contract-only')) {
  fail('REPORT.md does not match the contract-only count: ' + rest);
}

for (const entry of entries) {
  if (!report.includes('| ' + entry.id + ' |')) {
    fail('REPORT.md coverage matrix is missing ' + entry.id);
  }
}
ok('REPORT.md counts and matrix match the registry');

// 5. Manual status ids are in the registry, unique, and reflected in REPORT.md
const manual = readJson('results/manual-status.json') || {};
const pending = Array.isArray(manual.pending) ? manual.pending : [];
const completed = Array.isArray(manual.completed) ? manual.completed : [];
const completedIds = new Set();

for (const id of pending) {
  if (!ids.has(id)) fail('manual pending id not in registry: ' + id);
}

for (const item of completed) {
  if (!item || !item.id) {
    fail('a completed manual item has no id');
    continue;
  }
  if (completedIds.has(item.id)) fail('duplicate completed manual id: ' + item.id);
  completedIds.add(item.id);
  if (!ids.has(item.id)) fail('manual completed id not in registry: ' + item.id);
  for (const field of ['when_utc', 'device_os', 'steps', 'observation', 'outcome']) {
    if (!item[field]) fail('completed manual item ' + item.id + ' is missing ' + field);
  }
}

for (const id of pending) {
  if (completedIds.has(id)) fail('manual id is both pending and completed: ' + id);
}

if (!report.includes(pending.length + ' pending user-assisted checks')) {
  fail('REPORT.md does not match the manual pending count: ' + pending.length);
}
ok('manual status: ' + pending.length + ' pending, ' + completed.length + ' recorded');

// 6. index.html local file links exist
const indexHtml = read('index.html');
const hrefPattern = /href="([^"#][^"]*)"/g;
let localLinks = 0;
let match;
while ((match = hrefPattern.exec(indexHtml)) !== null) {
  const target = match[1];
  if (/^[a-z]+:/i.test(target)) continue;
  localLinks += 1;
  if (!existsSync(join(root, target))) {
    fail('index.html links to a missing file: ' + target);
  }
}
ok('index.html local links checked: ' + localLinks);

// 7. Public-release scrub guard: withheld literals must not reappear in project text
// Patterns are assembled from fragments so this file does not match itself.
const banned = [
  ['full browser user agent', new RegExp('Mozilla' + '/' + '5\\.0')],
  ['mobile build token', new RegExp('Mobile' + '/' + '15E148')],
  ['OS version string', new RegExp('iPhone OS' + ' ' + '18')],
  ['OS version token', new RegExp('18' + '_7')],
  ['viewport size pair A', new RegExp('414' + 'x' + '896')],
  ['viewport size pair B', new RegExp('378' + 'x' + '648')],
  ['exact storage bytes', new RegExp('1030' + '7921511')],
  ['capture timestamp prefix A', /\b2026-12-23T04:24:/],
  ['capture timestamp prefix B', /\b2026-12-23T05:27:/],
  ['capture timestamp prefix C', /\b2026-12-23T05:29:/],
  ['account handle', new RegExp(['knoe', 'body'].join(''))]
];

const skipTree = (p) =>
  p === '.git' || p.startsWith('.git/') ||
  p === 'fixtures' || p.startsWith('fixtures/') ||
  p === 'node_modules' || p.startsWith('node_modules/');

const textExtension = /\.(md|json|html|js|mjs|yml|yaml|txt)$/i;
const generatedFiles = new Set([
  'capabilities/discovered.json',
  'capabilities/licenses.json',
  'capabilities/reverse-engineering-queue.json',
  'capabilities/hour-metrics.json',
  'capabilities/hour-findings.json',
  'capabilities/stack-scan.json',
  'reports/atlas-sweep-report.md',
  'reports/stack-scan-report.md',
  'reports/red-team-images.md',
  'reports/red-team-runtime.md',
  'reports/hour-run-report.md',
  'reports/hour-run-progress.md'
]);
const scanFiles = walk('', skipTree).filter((p) => textExtension.test(p) && !generatedFiles.has(p));

let scanned = 0;
for (const file of scanFiles) {
  const text = read(file);
  scanned += 1;
  for (const [label, pattern] of banned) {
    if (pattern.test(text)) fail('redaction guard: ' + label + ' found in ' + file);
  }
}
ok('redaction guard scanned ' + scanned + ' text files');

// 6b. Capability atlas, channels, enablers, discovered software, services and reverse-engineering queue
const capFiles = [
  ['capabilities/atlas.json', 'entries'],
  ['capabilities/channels.json', 'entries'],
  ['capabilities/enablers.json', 'entries'],
  ['capabilities/discovered.json', 'software']
];
const capIds = new Set();
const capCommercial = new Set(['allowed', 'allowed-with-obligations', 'restricted', 'not-allowed', 'unknown', 'platform']);
const capStatus = new Set(['available', 'partial', 'needs-user', 'unobservable', 'degraded', 'discovered']);
let capCount = 0;

function checkCap(item, file) {
  if (!item || !item.id) { fail(file + ' has an entry without an id'); return; }
  if (capIds.has(item.id)) fail('duplicate capability id: ' + item.id);
  capIds.add(item.id);
  capCount += 1;
  if (!item.name) fail(item.id + ' has no name');
  if (!item.kind) fail(item.id + ' has no kind');
  if (!item.inputs || !item.inputs.summary) fail(item.id + ' has no input summary');
  if (!item.outputs || !item.outputs.summary) fail(item.id + ' has no output summary');
  if (!item.throughput || !item.throughput.summary) fail(item.id + ' has no throughput summary');
  if (!capCommercial.has(item.commercial_use)) fail(item.id + ' has unknown commercial_use: ' + item.commercial_use);
  if (item.status && !capStatus.has(item.status)) fail(item.id + ' has unknown status: ' + item.status);
}

for (const [file, key] of capFiles) {
  const data = readJson(file);
  if (!data) continue;
  const list = Array.isArray(data[key]) ? data[key] : [];
  if (!list.length) fail(file + ' has no ' + key);
  for (const item of list) checkCap(item, file);
}

const discoveredData = readJson('capabilities/discovered.json') || {};
for (const item of discoveredData.services || []) checkCap(item, 'capabilities/discovered.json services');

const queueData = readJson('capabilities/reverse-engineering-queue.json') || {};
const queueItems = Array.isArray(queueData.items) ? queueData.items : [];
for (const item of queueItems) {
  if (!item.id || !item.software_id) fail('reverse-engineering queue item is missing an id or software_id');
  else if (!capIds.has(item.software_id)) fail('reverse-engineering queue references unknown software: ' + item.software_id);
}

const licensesData = readJson('capabilities/licenses.json') || {};
if (!licensesData.policy || !licensesData.policy.values) fail('capabilities/licenses.json has no policy values');
ok('capability files: ' + capCount + ' entries, ' + queueItems.length + ' reverse-engineering queue items');

if (failures > 0) {
  console.error('\n' + failures + ' check(s) failed.');
  process.exit(1);
}
console.log('\nAll checks passed: ' + entries.length + ' registry entries, ' + pending.length + ' pending manual checks, ' + completed.length + ' recorded.');
