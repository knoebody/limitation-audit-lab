// Licence classification for the capability atlas.
// Values: allowed | allowed-with-obligations | restricted | not-allowed | unknown | platform

const ALLOWED = new Set([
  'MIT', 'APACHE-2.0', 'BSD-2-CLAUSE', 'BSD-3-CLAUSE', 'BSD-4-CLAUSE', 'ISC',
  'UNLICENSE', '0BSD', 'CC0-1.0', 'CC-BY-4.0', 'CC-BY-3.0', 'CC-BY-SA-4.0',
  'CC-BY-SA-3.0', 'ZLIB', 'BSL-1.0', 'POSTGRESQL', 'PYTHON-2.0', 'BLUEOAK-1.0.0',
  'ARTISTIC-2.0', 'WTFPL', 'NCSA', 'UPL-1.0', 'MS-PL', 'MS-RL'
]);

const COPYLEFT = new Set([
  'GPL-2.0', 'GPL-3.0', 'GPL-2.0-ONLY', 'GPL-3.0-ONLY', 'GPL-2.0-OR-LATER',
  'GPL-3.0-OR-LATER', 'AGPL-3.0', 'AGPL-3.0-ONLY', 'AGPL-3.0-OR-LATER',
  'LGPL-2.1', 'LGPL-3.0', 'LGPL-2.1-ONLY', 'LGPL-3.0-ONLY', 'LGPL-2.1-OR-LATER',
  'LGPL-3.0-OR-LATER', 'MPL-2.0', 'EPL-2.0', 'EUPL-1.2', 'CDDL-1.0', 'CPL-1.0'
]);

const NONCOMMERCIAL = new Set([
  'CC-BY-NC-4.0', 'CC-BY-NC-3.0', 'CC-BY-NC-SA-4.0', 'CC-BY-NC-SA-3.0',
  'CC-BY-NC-ND-4.0', 'CC-BY-NC-ND-3.0', 'POLYFORM-NONCOMMERCIAL-1.0.0',
  'POLYFORM-NONCOMMERCIAL-1.0.0-AND-...'
]);

const RESTRICTED = new Set([
  'BUSL-1.1', 'ELASTIC-2.0', 'SSPL-1.0', 'COMMONS-CLAUSE', 'POLYFORM-SMALL-BUSINESS-1.0.0',
  'POLYFORM-INTERNAL-USE-1.0.0', 'POLYFORM-PERIMETER-1.0.0', 'CAL-1.0', 'CAL-1.0-COM',
  'SHL-2.0', 'SHL-2.1', 'JSON', 'MONGODB-SSPL'
]);

export const POLICY = {
  values: {
    allowed: 'Commercial use permitted with no reciprocal obligation.',
    'allowed-with-obligations': 'Commercial use permitted; copyleft or attribution obligations apply on distribution or modification.',
    restricted: 'Commercial use possible only under conditions (source-available, small-business or use limits); review required.',
    'not-allowed': 'Non-commercial licence; commercial use needs separate permission, so the code is queued for reverse engineering.',
    unknown: 'No licence metadata or unrecognised licence; treat as not licensed for commercial use until reviewed.',
    platform: 'Provided by the FreeMilk platform; commercial terms are not exposed inside the chat.'
  },
  commercial_use_values: ['allowed', 'allowed-with-obligations', 'restricted', 'not-allowed', 'unknown', 'platform'],
  noncommercial_detection: 'SPDX ids matching -NC- or the NONCOMMERCIAL set; GitHub NOASSERTION, null or missing licence becomes unknown.',
  queue_rule: 'Code (repository, package, skill, harness, mcp) with commercial_use in {not-allowed, restricted, unknown} is queued for reverse engineering. Services with unknown terms are flagged for review instead of reverse engineering.'
};

export function classifyLicense(spdx, name, kind) {
  const raw = String(spdx || '').trim();
  const label = String(name || '').trim();
  const id = raw.toUpperCase();
  const isService = kind === 'service';

  if (!raw || id === 'NOASSERTION' || id === 'OTHER' || id === 'NULL') {
    return {
      spdx: raw && id !== 'NULL' ? raw : null,
      license: label || null,
      commercial_use: 'unknown',
      reverse_engineering_required: !isService,
      review_required: true,
      obligations: isService
        ? ['Service terms were not returned by the lookup; review before commercial use.']
        : ['No licence metadata found; confirm terms before commercial use.']
    };
  }

  if (NONCOMMERCIAL.has(id) || /-NC-/.test(id) || /NONCOMMERCIAL/.test(id)) {
    return {
      spdx: raw,
      license: label || raw,
      commercial_use: 'not-allowed',
      reverse_engineering_required: true,
      review_required: false,
      obligations: ['Non-commercial licence; commercial use needs separate permission.']
    };
  }

  if (RESTRICTED.has(id)) {
    return {
      spdx: raw,
      license: label || raw,
      commercial_use: 'restricted',
      reverse_engineering_required: true,
      review_required: true,
      obligations: ['Source-available or use-restricted licence; commercial use has conditions.']
    };
  }

  if (COPYLEFT.has(id)) {
    return {
      spdx: raw,
      license: label || raw,
      commercial_use: 'allowed-with-obligations',
      reverse_engineering_required: false,
      review_required: false,
      obligations: ['Commercial use allowed; copyleft or attribution obligations apply.']
    };
  }

  if (ALLOWED.has(id)) {
    return {
      spdx: raw,
      license: label || raw,
      commercial_use: 'allowed',
      reverse_engineering_required: false,
      review_required: false,
      obligations: ['Commercial use allowed; keep attribution and notice text where the licence requires it.']
    };
  }

  return {
    spdx: raw,
    license: label || raw,
    commercial_use: 'unknown',
    reverse_engineering_required: !isService,
    review_required: true,
    obligations: ['Unrecognised licence id; treat as unknown until reviewed.']
  };
}

export function summarizeLicenses(items) {
  const summary = { total: 0, allowed: 0, 'allowed-with-obligations': 0, restricted: 0, 'not-allowed': 0, unknown: 0, platform: 0, reverse_engineering_required: 0 };
  for (const item of items) {
    summary.total += 1;
    if (summary[item.commercial_use] !== undefined) summary[item.commercial_use] += 1;
    if (item.reverse_engineering_required) summary.reverse_engineering_required += 1;
  }
  return summary;
}
