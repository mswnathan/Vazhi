// Vazhi — Scholarships Tab
// Renders scholarship rows with level / stream / community / search filters.
// Data source: data/scholarships.js → SCHOLARSHIPS[]
// Reuses: BS (badge styles) from data/courses.js

let schFilter = { level: 'all', stream: '', search: '' };

const SCH_LEVEL_LABEL = {
  Central:       'Central government',
  State:         'State government',
  Corporate:     'Company or trust',
  International: 'Another country',
};

// Community / category tokens → display label (for card tags + stats)
const SCH_COMMUNITY_LABEL = {
  SC: 'SC', ST: 'ST', OBC: 'OBC, BC or MBC', Minority: 'Minority',
  Girls: 'Girls and women', 'First-gen': 'First in the family at college', PwD: 'Students with disabilities',
};

// Does a scholarship target the selected community filter value?
function schMatchesCommunity(s, com) {
  const arr = s.community || [];
  if (com === 'SCST') return arr.includes('SC') || arr.includes('ST');
  return arr.includes(com);
}

// ── INIT ─────────────────────────────────────────────────────────────────────

function populateScholarshipFilters() {
  const sel = document.getElementById('sch-stream');
  if (!sel || typeof SCHOLARSHIPS === 'undefined') return;
  const streams = new Set();
  SCHOLARSHIPS.forEach(s => s.ugStream.forEach(st => { if (st !== 'Any') streams.add(st); }));
  [...streams].sort().forEach(st => {
    const o = document.createElement('option');
    o.value = st; o.textContent = st;
    sel.appendChild(o);
  });
}

// ── RENDER ────────────────────────────────────────────────────────────────────

function renderScholarships() {
  const out   = document.getElementById('sch-out');
  const stats = document.getElementById('sch-stats');
  if (!out || typeof SCHOLARSHIPS === 'undefined') return;

  const lvl = schFilter.level;
  const str = (document.getElementById('sch-stream')?.value || '').trim();
  const com = (document.getElementById('sch-community')?.value || '').trim();
  const q   = (document.getElementById('sch-search')?.value || '').toLowerCase().trim();

  const filtered = SCHOLARSHIPS.filter(s => {
    if (lvl !== 'all' && s.level !== lvl) return false;
    if (str && !s.ugStream.includes(str) && !s.ugStream.includes('Any')) return false;
    // Community filter surfaces scholarships TARGETED at that group (open-to-all are excluded here)
    if (com && !schMatchesCommunity(s, com)) return false;
    if (q && !`${s.name} ${s.short} ${s.body} ${s.for} ${s.note}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (stats) stats.textContent = filtered.length === 1 ? '1 scholarship' : `${filtered.length} scholarships`;
  out.innerHTML = filtered.length
    ? `<ul class="kv-rows kv-drop">${filtered.map(schRow).join('')}</ul>`
    : '<p>No scholarship matches all of these. Clear a filter to see more.</p>';
}

// "Apply by 31 Dec 2026", "Closed for this year" or "See the website"
function vzDeadline(deadline) {
  if (!deadline) return 'Deadline: see the official website';
  const [y, m, d] = deadline.split('-').map(Number);
  const due = new Date(y, m - 1, d), today = new Date(); today.setHours(0, 0, 0, 0);
  return today > due ? 'Closed for this year'
    : 'Apply by ' + due.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
// One row that opens to show the details
function vzDropRow(title, sub, tag, facts, actions) {
  return `<li><details><summary><span><strong>${pgEsc(title)}</strong><small>${pgEsc(sub)}</small><small class="kv-tag">${pgEsc(tag)}</small></span></summary>
    <div>${pgFacts(facts)}<div class="kv-actions">${actions.join('')}</div></div></details></li>`;
}
function schRow(s) {
  const who = (s.community || []).filter(c => c !== 'Any').map(c => SCH_COMMUNITY_LABEL[c] || c).join(', ');
  return vzDropRow(s.name, `${s.body}. ${SCH_LEVEL_LABEL[s.level] || s.level}`, `${s.amount}. ${vzDeadline(s.deadline)}`, [
    ['Who can apply', pgEsc(s.for)],
    ['Meant for', pgEsc(who)],
    ['Subjects', pgEsc(s.ugStream.includes('Any') ? 'Any subject' : s.ugStream.join(', '))],
    ['Class 12 marks', s.class12Pct > 0 ? pgEsc(`At least ${s.class12Pct}%`) : ''],
    ['How long', pgEsc(s.duration)],
    ['Note', pgEsc(s.note)],
  ], [`<a class="kv-btn kv-btn-main" href="https://${pgEsc(s.website)}" target="_blank" rel="noopener">Official website</a>`,
     `<button type="button" class="kv-btn vz-save-btn sch-save-btn" data-save-id="${pgEsc(s.id)}" data-save-schol='${encodeURIComponent(JSON.stringify({ name: s.name, short: s.short, amount: s.amount, deadline: s.deadline || '', website: s.website, level: s.level })).replace(/'/g, '%27')}' onclick="vzToggleSaveScholarship(this)">Save</button>`]);
}

// ── SAVE (per-user; requires sign-in — mirrors the college save pattern) ──────
async function vzToggleSaveScholarship(btn) {
  if (window.VazhiAuth && VazhiAuth.isConfigured() && !VazhiAuth.getUser()) {
    VazhiAuth.openModal('signin');
    return;
  }
  if (!window.VazhiAuth) return;
  const schol = JSON.parse(decodeURIComponent(btn.dataset.saveSchol));
  const nowSaved = await VazhiAuth.toggleSavedItem('savedScholarships', btn.dataset.saveId, schol);
  if (nowSaved === null) return;
  btn.classList.toggle('saved', nowSaved);
  btn.innerHTML = nowSaved ? 'Saved' : 'Save';
}

async function vzRefreshSavedScholarships() {
  if (!window.VazhiAuth) return;
  const ids = await VazhiAuth.getSavedItemIds('savedScholarships');
  document.querySelectorAll('.sch-save-btn[data-save-id]').forEach(b => {
    const saved = ids.has(b.dataset.saveId);
    b.classList.toggle('saved', saved);
    b.innerHTML = saved ? 'Saved' : 'Save';
  });
}

if (window.VazhiAuth) VazhiAuth.onAuthChange(() => vzRefreshSavedScholarships());
else document.addEventListener('DOMContentLoaded', () => { if (window.VazhiAuth) VazhiAuth.onAuthChange(() => vzRefreshSavedScholarships()); });

// ── FILTERS ───────────────────────────────────────────────────────────────────

function setSchFilter(level) {
  schFilter.level = level;
  const sel = document.getElementById('sch-level');
  if (sel) sel.value = level === 'all' ? '' : level;
  renderScholarships();
}

function resetSchFilters() {
  schFilter = { level: 'all', stream: '', search: '' };
  const lvlEl = document.getElementById('sch-level');
  if (lvlEl) lvlEl.value = '';
  const strEl  = document.getElementById('sch-stream');
  const comEl  = document.getElementById('sch-community');
  const srchEl = document.getElementById('sch-search');
  if (strEl)  strEl.value  = '';
  if (comEl)  comEl.value  = '';
  if (srchEl) srchEl.value = '';
  renderScholarships();
}
