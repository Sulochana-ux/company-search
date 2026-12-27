import { parseCSV, buildIndex, search, words, MAX_QUERY } from './search.js';

const $ = id => document.getElementById(id);
const PAGE = 20;
const STATUSES = ['Active', 'Strike Off', 'Under Liquidation', 'Amalgamated'];
let index, shown = PAGE, open = new Set();

// Builds elements with text only, so typed or CSV text can never run as HTML.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(c => c !== null && c !== false && c !== ''));
  return node;
}
const button = (label, onclick, className = 'link') => el('button', { type: 'button', className, onclick }, label);

const date = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
function rupees(value) {
  const n = Number(value);
  const trim = x => x.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  return n >= 1e7 ? `₹${trim(n / 1e7)} crore` : `₹${trim(n / 1e5)} lakh`;
}

// Highlight the words of a name that the person typed (or nearly typed).
function highlight(text, hits) {
  return text.split(/([A-Za-z0-9]+)/).map(part => {
    const w = part.toLowerCase();
    return hits.some(h => w === h || (h.length > 1 && w.startsWith(h))) ? el('mark', {}, part) : part;
  });
}

function reason(result) {
  const clue = result.clues?.length ? `Matches ${result.clues.join(' and ')}.` : '';
  return [matchReason(result), clue].filter(Boolean).join(' ');
}

function matchReason({ kind, fixes }) {
  const spelling = fixes.length ? ` Read “${fixes.map(f => f[0]).join(' ')}” as “${fixes.map(f => f[1]).join(' ')}”.` : '';
  if (kind === 'number') return 'Exact company number.';
  if (kind === 'partial-number') return 'Company number contains what you typed.';
  if (kind === 'near-number') return 'Not an exact number match. Check every character before relying on it.';
  if (kind === 'old-name') return 'Matched its old name.';
  if (kind === 'old-spelling') return `Matched its old name.${spelling}`;
  if (kind === 'spelling') return `Close spelling.${spelling}`;
  return '';
}

function fact(label, value) { return el('div', {}, el('dt', {}, label), el('dd', {}, value)); }

function numberParts(cin) {
  const cut = [['Listing', 0, 1], ['Industry code', 1, 6], ['State', 6, 8], ['Year', 8, 12], ['Type', 12, 15], ['Serial', 15, 21]];
  const meaning = { U: 'U: unlisted', L: 'L: listed', PTC: 'PTC: private', PLC: 'PLC: public' };
  return el('dl', { className: 'parts' }, ...cut.map(([label, a, b]) => {
    const part = cin.slice(a, b);
    return el('div', {}, el('dt', {}, meaning[part] ?? label), el('dd', {}, part));
  }));
}

const MEANING = {
  'Active': 'On the government register. This does not show how well the business is doing.',
  'Strike Off': 'Removed from the government register, so it no longer exists as a company unless restored.',
  'Under Liquidation': 'Being closed down. Its assets are being sold to pay what it owes.',
  'Amalgamated': 'Merged into another company, so it no longer exists on its own.',
};

// Searching a number shows that one company, whatever filters were set.
function openCompany(company) {
  $('q').value = company.company_number; $('state').value = ''; $('status').value = '';
  update(); window.scrollTo(0, 0);
}

// Companies with the typed name today rank first, so point out anyone who used to have it.
function formerNameNote(results) {
  const former = results.filter(r => r.kind.startsWith('old') && r.whole);
  if (!former.length || former.includes(results[0])) return null;
  return notice(
    el('p', {}, 'This is also a former name of:'),
    el('ul', { className: 'plain' }, ...former.slice(0, 3).map(({ company }) => el('li', {},
      button(`${company.name}, ${company.state}`, () => openCompany(company))))),
    former.length > 3 && el('p', {}, `and ${former.length - 3} more further down.`));
}

function details(company) {
  const twins = index.namesakes(company);
  return el('div', { className: 'details', id: 'd-' + company.company_number },
    el('h3', {}, `What “${company.status}” means`), el('p', {}, MEANING[company.status]),
    el('h3', {}, 'Inside the company number'), numberParts(company.company_number),
    twins.length > 0 && el('h3', {}, `Other companies with exactly this name (${twins.length})`),
    twins.length > 0 && el('ul', { className: 'twins' }, ...twins.map(t => el('li', {},
      button(t.company_number, () => openCompany(t)),
      el('p', {}, `${t.state}. Incorporated ${date(t.incorporated)}. ${t.status}. Capital ${rupees(t.paid_up_capital_inr)}.`)))));
}

function row(result, hits) {
  const c = result.company;
  const twins = index.namesakes(c).length;
  const why = reason(result);
  const isOpen = open.has(c.company_number);
  const toggle = button(isOpen ? 'Hide details' : twins ? `${twins} more with this name` : 'More details', () => {
    open.has(c.company_number) ? open.delete(c.company_number) : open.add(c.company_number);
    const fresh = row(result, hits);
    item.replaceWith(fresh);
    fresh.querySelector('[aria-expanded]').focus();
  });
  toggle.setAttribute('aria-expanded', isOpen);
  const copy = button('Copy number', async () => {
    try { await navigator.clipboard.writeText(c.company_number); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Copy failed. Select the number instead.'; }
  });
  const item = el('li', { className: 'row' },
    el('div', { className: 'head' },
      el('h2', {}, ...highlight(c.name, hits)),
      el('span', { className: 'status ' + c.status.replaceAll(' ', '-') }, c.status)),
    c.old_name && el('p', { className: 'old' }, 'Formerly ', ...highlight(c.old_name, hits)),
    why && el('p', { className: 'why' }, why),
    el('dl', { className: 'facts' },
      fact('Company number', c.company_number),
      fact('State', c.state),
      fact('Incorporated', date(c.incorporated)),
      fact('Capital', rupees(c.paid_up_capital_inr))),
    el('div', { className: 'actions' }, toggle, copy),
    isOpen && details(c));
  return item;
}

function examples() {
  const list = [
    ['chandika textile', 'Part of a name. Several companies are nearly identical'],
    ['vasundhara packging', 'A misspelt name'],
    ['Everline Foods Pvt Ltd', 'A name the company no longer uses'],
    ['U91543WB1991PTC100411', 'A company number, or just its last six digits'],
  ];
  return el('div', {}, el('h2', {}, 'Try one of these'),
    el('ul', { className: 'examples' }, ...list.map(([q, note]) => el('li', {},
      el('button', { type: 'button', onclick: () => { $('q').value = q; update(); } },
        el('strong', {}, q), el('span', {}, note))))));
}

function notice(...children) { return el('div', { className: 'notice' }, ...children); }

function emptyHelp(found, query, state, status) {
  if (found.unfiltered) {
    const where = [status && `status “${status}”`, state && `state “${state}”`].filter(Boolean).join(' and ');
    return notice(
      el('p', {}, `${found.unfiltered} ${found.unfiltered === 1 ? 'company matches' : 'companies match'} your search, but none with ${where}.`),
      button('Show them without filters', resetFilters));
  }
  if (found.mode === 'too-general') return notice(el('p', {}, 'Words like “Private”, “Limited” and “Company” don’t narrow a search. Add the distinctive part, such as the first word of the name.'));
  if (found.mode === 'too-short') return notice(el('p', {}, 'Type at least two letters of the name.'));
  if (found.mode === 'unreadable') return notice(el('p', {}, 'Type letters or numbers. Names here are in English.'));
  const tips = found.mode === 'number'
    ? ['A full company number has 21 characters. Check for a missed or swapped digit.', 'Try only the last six digits.', 'Search by the company name instead.']
    : ['Use just one or two distinctive words of the name.', 'Try a name the company used before.', 'If you have the company number, search with that.'];
  return notice(el('p', {}, 'Check the spelling, or try this:'), el('ul', {}, ...tips.map(t => el('li', {}, t))));
}

let current;
function paint() {
  const { found, hits } = current;
  $('results').replaceChildren(...found.results.slice(0, shown).map(r => row(r, hits)));
  const left = found.results.length - shown;
  $('more').hidden = left <= 0;
  $('more').textContent = `Show ${Math.min(PAGE, left)} more of ${left}`;
}

function update() {
  const query = $('q').value.trim(), state = $('state').value, status = $('status').value;
  const found = search(index, query, { state, status });
  shown = PAGE; open = new Set();
  const hits = found.mode === 'name' ? [...words(query), ...found.results.slice(0, 40).flatMap(r => r.fixes.map(f => f[1]))] : [];
  current = { found, hits: hits.filter(h => h !== 'private' && h !== 'limited') };

  for (const [id, counts] of [['state', found.stateCounts], ['status', found.statusCounts]])
    for (const o of $(id).options) if (o.value) o.textContent = `${o.value} (${counts[o.value] ?? 0})`;

  const n = found.results.length;
  const idle = !query && !state && !status;
  $('clear').hidden = !$('q').value;
  document.body.classList.toggle('searching', !idle);
  $('reset').hidden = !state && !status;
  $('summary').textContent = idle ? `${index.items.length} companies in this list.`
    : n === 0 ? (found.unfiltered ? 'No matches with these filters.' : query ? `No company matches “${query.length > 40 ? query.slice(0, 40) + '…' : query}”.` : 'No companies have this combination.')
    : `${n} ${n === 1 ? 'company' : 'companies'}${query ? ', best match first' : ', A to Z'}.`;

  const notes = [];
  if (query.length > MAX_QUERY) notes.push(notice(el('p', {}, `That's long. Only the first ${MAX_QUERY} characters were searched.`)));
  if (idle) notes.push(examples());
  else if (!n) notes.push(!query && !found.unfiltered ? notice(el('p', {}, 'Choose a different state or status.'), button('Reset filters', resetFilters)) : emptyHelp(found, query, state, status));
  else if (found.partial) notes.push(notice(el('p', {}, 'No company has all of those words. These have some of them.')));
  const { state: clueState, year } = found.clues;
  const wanted = [clueState, year].filter(Boolean).join(' and ');
  if (n && wanted && !found.results.some(r => r.clues?.length))
    notes.push(notice(el('p', {}, `None of these matches ${wanted}. Showing matches by name only.`)));
  const [first, second] = found.results;
  if (found.mode === 'name' && !wanted && second && words(first.company.name).join(' ') === words(second.company.name).join(' '))
    notes.push(notice(el('p', {}, 'Several companies share this name. Add the state or the year it started, for example “Karnataka 2018”, or use the company number.')));
  const former = formerNameNote(found.results);
  if (former) notes.push(former);
  $('notice').replaceChildren(...notes);
  paint();

  const params = new URLSearchParams(Object.entries({ q: query.slice(0, MAX_QUERY), state, status }).filter(([, v]) => v));
  history.replaceState(null, '', params.size ? '?' + params : location.pathname);
}

function resetFilters() { $('state').value = ''; $('status').value = ''; update(); }

function readURL() {
  const p = new URLSearchParams(location.search);
  $('q').value = p.get('q') ?? '';
  for (const id of ['state', 'status']) {
    $(id).value = p.get(id) ?? '';
    if ($(id).selectedIndex < 0) $(id).value = '';
  }
}

async function start() {
  try {
    const response = await fetch('data/companies.csv');
    if (!response.ok) throw new Error(response.status);
    index = buildIndex(parseCSV(await response.text()));
    if (!index.items.length) throw new Error('empty list');
  } catch (error) {
    console.error(error);
    $('summary').textContent = 'The company list did not load.';
    $('notice').replaceChildren(notice(el('p', {}, 'Check your connection, then try again.'), button('Try again', () => location.reload())));
    return;
  }
  const states = [...new Set(index.items.map(i => i.company.state))].sort();
  $('state').append(...states.map(s => new Option(s, s)));
  $('status').append(...STATUSES.map(s => new Option(s, s)));

  let timer;
  $('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(update, 120); });
  $('form').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); update(); $('q').blur(); });
  $('state').addEventListener('change', () => update());
  $('status').addEventListener('change', () => update());
  $('clear').addEventListener('click', () => { $('q').value = ''; update(); $('q').focus(); });
  $('reset').addEventListener('click', resetFilters);
  $('more').addEventListener('click', () => {
    const first = shown;
    shown += PAGE; paint();
    $('results').children[first]?.querySelector('button').focus();
  });
  readURL();
  update();
}
start();
