// Search logic only. No DOM here, so it can be tested with plain Node.

const ALIASES = { pvt: 'private', ltd: 'limited', '&': 'and' };
const LEGAL = new Set(['private', 'limited']); // describe the legal form, not the business
const OPTIONAL = new Set(['india', 'and', 'the']); // people add or drop these freely
const FILLER = new Set(['the', 'co', 'company', 'messrs']); // typed, but in no registered name here
const CIN_PATTERN = /[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}/i;
export const MAX_QUERY = 120;

export function parseCSV(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows.filter(r => r.some(Boolean));
  return body.map(r => Object.fromEntries(header.map((h, i) => [h, (r[i] ?? '').trim()])));
}

export function words(text) {
  return text.toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter(Boolean)
    .map(w => ALIASES[w] ?? w);
}

// Edit distance where swapping two neighbouring letters counts as one mistake.
export function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = [], prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
    }
    prev2 = prev; prev = cur;
  }
  return prev[b.length];
}

const allowedTypos = w => (w.length <= 3 ? 0 : w.length <= 6 ? 1 : 2);

// How well one typed word matches one word of a name. 0 means not at all.
function wordScore(typed, word) {
  if (typed === word) return 1;
  if (typed.length >= 2 && word.startsWith(typed)) return 0.9;
  if (/\d/.test(typed)) return 0;
  const max = allowedTypos(typed);
  if (!max) return 0;
  const d = distance(typed, word, max);
  if (d <= max) return 0.8 - 0.15 * d;
  // misspelt and unfinished, e.g. "chemcal" for "chemicals"
  if (typed.length >= 5 && word.length > typed.length && distance(typed, word.slice(0, typed.length), 1) <= 1) return 0.55;
  return 0;
}

// Match every typed word against a name, using each name word once.
// Also handles words typed apart ("blue peak") or together ("bluepeak infra" as "bluepeakinfra").
function matchName(typed, name) {
  const used = new Set();
  const fixes = [];
  let total = 0, matched = 0, exact = true;
  for (let i = 0; i < typed.length; i++) {
    let best = { score: 0 };
    const tryMatch = (token, targets, span) => {
      for (const t of targets) {
        if (t.index.some(n => used.has(n))) continue;
        const score = wordScore(token, t.text);
        if (score > best.score) best = { score, index: t.index, span, token, word: t.text };
      }
    };
    const singles = name.map((w, n) => ({ text: w, index: [n] }));
    const pairs = name.slice(1).map((w, n) => ({ text: name[n] + w, index: [n, n + 1] }));
    tryMatch(typed[i], singles, 1);
    if (best.score < 1) tryMatch(typed[i], pairs, 1);
    if (best.score < 1 && i + 1 < typed.length) tryMatch(typed[i] + typed[i + 1], singles, 2);
    if (!best.score) { exact = false; continue; }
    best.index.forEach(n => used.add(n));
    total += best.score * best.span;
    matched += best.span;
    if (best.score < 0.9) { fixes.push([best.token, best.word]); exact = false; }
    i += best.span - 1;
  }
  const extra = name.filter((w, n) => !used.has(n) && !OPTIONAL.has(w)).length;
  const skipped = name.filter((w, n) => !used.has(n) && OPTIONAL.has(w)).length;
  return { skipped, score: total / typed.length, coverage: matched / typed.length, extra, fixes, exact };
}

export function buildIndex(rows) {
  const items = rows.map(company => {
    const index = name => {
      const all = words(name);
      return { core: all.filter(w => !LEGAL.has(w)), legal: all.filter(w => LEGAL.has(w)) };
    };
    return { company, current: index(company.name), old: company.old_name ? index(company.old_name) : null };
  });
  const sameName = new Map();
  for (const { company } of items) {
    const key = words(company.name).join(' ');
    if (!sameName.has(key)) sameName.set(key, []);
    sameName.get(key).push(company);
  }
  return { items, namesakes: c => sameName.get(words(c.name).join(' ')).filter(o => o !== c) };
}

// Is this a company number (or part of one) rather than a name?
export function asNumber(query) {
  const inside = query.replace(/[\s-]/g, '').match(CIN_PATTERN);
  if (inside) return inside[0].toUpperCase();
  const compact = query.replace(/[\s./-]/g, '').toUpperCase();
  const digits = compact.replace(/\D/g, '').length;
  return /^[A-Z0-9]+$/.test(compact) && digits >= 4 && digits >= compact.length / 2 ? compact : null;
}

// "chandika textiles karnataka 2018": pull out the state and year so they aren't read as name words.
function splitClues(query, states) {
  let name = query, state = '', year = '';
  const found = states.find(s => new RegExp(`\\b${s.replace(' ', '\\s*')}\\b`, 'i').test(name));
  if (found) { state = found; name = name.replace(new RegExp(`\\b${found.replace(' ', '\\s*')}\\b`, 'i'), ' '); }
  const y = name.match(/\b(19|20)\d\d\b/);
  if (y) { year = y[0]; name = name.replace(y[0], ' '); }
  if (state || year) name = name.replace(/\b(in|from|since)\b/gi, ' ').replace(/[,()]\s*$/, '');
  name = name.replace(/\s+/g, ' ').trim();
  // With no name left over, there is nothing for a clue to narrow.
  return words(name).some(w => !LEGAL.has(w)) ? { name, state, year } : { name: query, state: '', year: '' };
}

function searchNumber(index, number) {
  const hit = (item, rank, kind) => ({ company: item.company, rank, kind, fixes: [] });
  const partial = index.items.filter(i => i.company.company_number.includes(number))
    .map(i => hit(i, i.company.company_number === number ? 2 : 1,
      i.company.company_number === number ? 'number' : 'partial-number'));
  if (partial.length || number.length < 12) return partial;
  // Nothing contains it: offer numbers within two typos, labelled as not exact.
  return index.items.map(i => [i, distance(number, i.company.company_number, 2)])
    .filter(([, d]) => d <= 2).map(([i, d]) => hit(i, 1 - d / 10, 'near-number'));
}

const asTyped = text => text.toLowerCase().replace(/\s+/g, ' ').trim();

function searchName(index, typed, legal, query) {
  const results = [];
  for (const item of index.items) {
    let best = null;
    for (const [field, penalty] of [['current', 0], ['old', 0.04]]) {
      const name = item[field];
      if (!name) continue;
      const m = matchName(typed, name.core);
      if (!m.coverage) continue;
      const sameForm = legal.length && legal.every(w => name.legal.includes(w)) && legal.length === name.legal.length;
      const rank = m.score - penalty - Math.min(m.extra, 5) * 0.008 - m.skipped * 0.002 + (sameForm ? 0.004 : 0)
        // Typing a registered name exactly, brackets included, puts it above its look-alikes.
        + (asTyped(item.company[field === 'old' ? 'old_name' : 'name']) === asTyped(query) ? 0.01 : 0);
      if (!best || m.coverage > best.coverage || (m.coverage === best.coverage && rank > best.rank)) {
        best = { company: item.company, rank, coverage: m.coverage, fixes: m.fixes,
          whole: m.coverage === 1 && m.extra === 0, // every distinctive word of the name was typed
          kind: (field === 'old' ? 'old-' : '') + (m.exact ? 'name' : 'spelling') };
      }
    }
    if (best) results.push(best);
  }
  const full = results.filter(r => r.coverage === 1);
  if (full.length) return { results: full, partial: false };
  // No company has all the words: show those with most of them, and say so.
  const top = Math.max(0, ...results.map(r => r.coverage));
  return { results: top >= 0.5 ? results.filter(r => r.coverage === top) : [], partial: true };
}

const byRank = (a, b) => b.rank - a.rank
  || (b.company.status === 'Active') - (a.company.status === 'Active')
  || a.company.name.localeCompare(b.company.name)
  || a.company.state.localeCompare(b.company.state)
  || a.company.incorporated.localeCompare(b.company.incorporated);

export function search(index, rawQuery, { state = '', status = '' } = {}) {
  const query = rawQuery.trim().slice(0, MAX_QUERY);
  let results = [], mode = 'browse', partial = false, clues = { state: '', year: '' };
  if (query) {
    const number = asNumber(query);
    if (number) { mode = 'number'; results = searchNumber(index, number); }
    else {
      clues = splitClues(query, [...new Set(index.items.map(i => i.company.state))]);
      const all = words(clues.name.replace(/^\s*m\s*\/\s*s\b\.?/i, ''));
      const typed = all.filter(w => !LEGAL.has(w) && !FILLER.has(w)).slice(0, 12);
      if (!typed.length) mode = all.length ? 'too-general' : 'unreadable';
      else if (typed.every(w => w.length < 2)) mode = 'too-short';
      else {
        mode = 'name';
        ({ results, partial } = searchName(index, typed, all.filter(w => LEGAL.has(w)), clues.name));
        // A clue lifts a company above equal name matches. It never hides the others,
        // because people often misremember a year.
        for (const r of results) {
          r.clues = [clues.state && r.company.state === clues.state && clues.state,
            clues.year && r.company.incorporated.startsWith(clues.year) && clues.year].filter(Boolean);
          r.rank += 0.05 * r.clues.length;
        }
      }
    }
  } else if (state || status) {
    results = index.items.map(i => ({ company: i.company, rank: 0, kind: 'browse', fixes: [] }));
  }
  results.sort(byRank);
  const inState = r => !state || r.company.state === state;
  const inStatus = r => !status || r.company.status === status;
  const count = (list, key) => list.reduce((n, r) => (n[r.company[key]] = (n[r.company[key]] || 0) + 1, n), {});
  // Counts for each filter respect the other filter, so they predict what a click will show.
  const pool = query ? results : index.items;
  return {
    mode, partial, clues,
    results: results.filter(r => inState(r) && inStatus(r)),
    unfiltered: results.length,
    stateCounts: count(pool.filter(inStatus), 'state'),
    statusCounts: count(pool.filter(inState), 'status'),
  };
}
