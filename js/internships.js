// Vazhi — Internships Tab
// Renders internship rows with type / stream / search filters.
// Data source: data/internships.js → INTERNSHIPS[]
// Reuses: vzDropRow() and vzDeadline() from js/scholarships.js

let intFilter = { type: 'all', stream: '', search: '' };

const INT_TYPE_LABEL = {
  Research:      'Research',
  Industrial:    'Industry and public sector',
  Government:    'Government',
  International: 'Abroad',
};

// ── INIT ─────────────────────────────────────────────────────────────────────

function populateInternshipFilters() {
  const sel = document.getElementById('int-stream');
  if (!sel || typeof INTERNSHIPS === 'undefined') return;
  const streams = new Set();
  INTERNSHIPS.forEach(i => i.ugStream.forEach(st => { if (st !== 'Any') streams.add(st); }));
  [...streams].sort().forEach(st => {
    const o = document.createElement('option');
    o.value = st; o.textContent = st;
    sel.appendChild(o);
  });
}

// ── RENDER ────────────────────────────────────────────────────────────────────

function renderInternships() {
  const out   = document.getElementById('int-out');
  const stats = document.getElementById('int-stats');
  if (!out || typeof INTERNSHIPS === 'undefined') return;

  const typ = intFilter.type;
  const str = (document.getElementById('int-stream')?.value || '').trim();
  const q   = (document.getElementById('int-search')?.value || '').toLowerCase().trim();

  const filtered = INTERNSHIPS.filter(i => {
    if (typ !== 'all' && i.type !== typ) return false;
    if (str && !i.ugStream.includes(str) && !i.ugStream.includes('Any')) return false;
    if (q && !`${i.name} ${i.short} ${i.body} ${i.for} ${i.note}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (stats) stats.textContent = filtered.length === 1 ? '1 internship' : `${filtered.length} internships`;
  out.innerHTML = filtered.length
    ? `<ul class="kv-rows kv-drop">${filtered.map(intRow).join('')}</ul>`
    : '<p>No internship matches all of these. Clear a filter to see more.</p>';
}

function intRow(i) {
  return vzDropRow(i.name, `${i.body}. ${INT_TYPE_LABEL[i.type] || i.type}`, `${i.season}. ${i.stipend}`, [
    ['Who can apply', pgEsc(i.for)],
    ['Subjects', pgEsc(i.ugStream.includes('Any') ? 'Any subject' : i.ugStream.join(', '))],
    ['How long', pgEsc(i.duration)],
    ['Pay', pgEsc(i.stipend)],
    ['Deadline', pgEsc(vzDeadline(i.deadline).replace(/^Deadline: /, ''))],
    ['Note', pgEsc(i.note)],
  ], [`<a class="kv-btn kv-btn-main" href="https://${pgEsc(i.website)}" target="_blank" rel="noopener">Official website</a>`]);
}

// ── FILTERS ───────────────────────────────────────────────────────────────────

function setIntFilter(type) {
  intFilter.type = type;
  const sel = document.getElementById('int-type');
  if (sel) sel.value = type === 'all' ? '' : type;
  renderInternships();
}

function resetIntFilters() {
  intFilter = { type: 'all', stream: '', search: '' };
  const typEl = document.getElementById('int-type');
  if (typEl) typEl.value = '';
  const strEl  = document.getElementById('int-stream');
  const srchEl = document.getElementById('int-search');
  if (strEl)  strEl.value  = '';
  if (srchEl) srchEl.value = '';
  renderInternships();
}
