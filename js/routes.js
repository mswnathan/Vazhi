// Vazhi — Page addresses for explore.html
// Every view has its own address after the #, so links can be shared and the
// Back button works:
//   (none) or #explore  #dates
//   #careers  #courses  #colleges  #exams  #predictor  #know-yourself  #finder  #finder=<subjects>[:<interests>]
//   #after-ug  #pg-exams  #pg-colleges  #scholarships  #internships  #market
//   #key-terms  #career/<id>  #course/<slug>  #college/<id>  #pg-college/<id>
//   #exam/<slug>  #pg-exam/<slug>  #pathway/<id>
//   #govt-jobs  #job/<id>  #months  #checklist
//   #careers=<field>  #courses=<stream>  #colleges=<stream>  #exams=<exam name>  #search=<words>
// Older addresses (#find, #career-…, #psychometric) still work.

const ROUTES = {
  explore:         { title: 'Explore', open() { switchTab('explore'); } },
  dates:           { title: 'Exam dates', nav: 'exams', open() { switchTab('dates'); } },
  careers:         { title: 'Careers', nav: 'careers', open(v) {
    switchTab('find'); setFindMode('career');
    cgField = CG_CATEGORIES.some(c => c.id === v) ? v : '';
    ['cg-input', 'cg-subj'].forEach(id => setField(id, ''));
    renderCareers();
  } },
  finder:          { title: 'Find courses by interest', nav: 'courses', open(v) { switchTab('find'); setFindMode('interest'); renderFinder(v); } },
  courses:         { title: 'Courses', nav: 'courses', open(v) {
    setCoursesMode('explore'); switchTab('courses');
    const sel = document.getElementById('f-stream');
    sel.value = [...sel.options].some(o => o.value === v) ? v : '';
    applyFilters();
  } },
  exams:           { title: 'Entrance exams', nav: 'exams', open(v) { switchTab('courses'); setCoursesMode('exams'); setField('ef-search', v); renderExams(); } },
  colleges:        { title: 'Colleges', nav: 'colleges', open(v) {
    switchTab('courses'); setCoursesMode('colleges'); setCollegeMode('ug');
    if (v === 'arts-science') v = 'Arts & Science';
    const sel = document.getElementById('cf-stream');
    updateDistrictFilter(); populateExamFilter();
    if (colPendingExam) { setField('cf-exam', colPendingExam); colPendingExam = ''; colShown = COL_STEP; }
    const was = sel.value;
    sel.value = [...sel.options].some(o => o.value === v) ? v : '';
    if (v && sel.value !== was) colShown = COL_STEP;   // keep "Show more" rows when coming back
    renderColleges();
  } },
  predictor:       { title: 'Rank predictor', nav: 'colleges', open() { switchTab('courses'); setCoursesMode('colleges'); setCollegeMode('predictor'); } },
  'after-ug':      { title: 'After your degree', open(v) { switchTab('after-ug'); setField('aug-search', v); renderAfterUG(); } },
  'pg-exams':      { title: 'Postgraduate exams', open(v) { switchTab('after-ug'); setAugMode('pg-exams'); setField('aug-pg-ef-search', v); renderPGExamsForAug(); } },
  'pg-colleges':   { title: 'Postgraduate colleges', open(v) { switchTab('after-ug'); setAugMode('pg-colleges'); setField('aug-pg-cf-search', v); renderPGCollegesForAug(); } },
  scholarships:    { title: 'Scholarships', open() { switchTab('scholarships'); } },
  internships:     { title: 'Internships', open() { switchTab('internships'); } },
  market:          { title: 'Salaries and trends', open() { switchTab('market'); } },
  'know-yourself': { title: 'Know Yourself', open() { switchTab('psychometric'); } },
};
// Pages drawn whole into the detail view (js/planner.js)
const PLAIN_PAGES = { 'govt-jobs': jobsPage, months: monthsPage, checklist: checklistPage };
const ROUTE_ALIASES = { find: 'careers', psychometric: 'know-yourself' };

// Filter values kept with each list, so Back returns to the list as it was left.
const ROUTE_FIELDS = {
  careers:  ['cg-input', 'cg-subj'],
  months:   ['mv-group'],
  courses:  ['f-subj', 'f-stream', 'f-search', 'f-noexam', 'f-new'],
  dates:    ['ann-group', 'ann-kind', 'ann-tn'],
  exams:    ['ef-level', 'ef-stream', 'ef-subj', 'ef-search'],
  colleges: ['cf-state', 'cf-type', 'cf-stream', 'cf-exam', 'cf-district', 'cf-search'],
};

function setField(id, v) { const el = document.getElementById(id); if (el) { if (el.type === 'checkbox') el.checked = !!v; else el.value = v; } }
function getField(id) { const el = document.getElementById(id); return el ? (el.type === 'checkbox' ? el.checked : el.value) : ''; }

let _routing = false;       // true while an address is being opened
let _entry = 0;             // number of the current history entry
const _left = {};           // entry number → {scroll, fields} when it was left

function parseAddress() {
  let raw = location.hash.slice(1);
  if (!raw) return { name: 'explore', value: '' };
  if (raw.indexOf('career-') === 0) raw = 'career/' + raw.slice(7);   // links in saved career reports
  if (raw === 'predictor') { raw = 'colleges'; history.replaceState(history.state, '', '#colleges'); }   // rank predictor is on hold: old links open Colleges
  const m = /^([a-z-]+)(?:([=/])(.*))?$/.exec(raw);
  if (!m) return { name: '', value: '' };
  let value = m[3] || '';
  try { value = decodeURIComponent(value); } catch (_) {}
  return { name: (m[2] !== '/' && Object.hasOwn(ROUTE_ALIASES, m[1]) ? ROUTE_ALIASES[m[1]] : m[1]), value, page: m[2] === '/' };
}

function finish(title, nav) {
  document.title = title + ' | Kalvi Vazhi';
  VazhiShell.setActive(nav || '');
}
function showDetail(page, nav) {
  switchTab('detail');
  document.getElementById('tab-detail').innerHTML = page.html;
  finish(page.title, nav);
  if (typeof vzRefreshSavedButtons === 'function') vzRefreshSavedButtons();
  pgRefreshSave();
}

function openAddress() {
  const { name, value, page } = parseAddress();
  if (page) {
    const p = name === 'career' ? careerPage(value) : name === 'course' ? coursePage(value)
      : name === 'college' ? collegePage(value) || collegeChoicePage(value)
      : name === 'pg-college' ? collegePage(value, 'pg')
      : name === 'exam' ? examPage(value) : name === 'pg-exam' ? examPage(value, 'pg')
      : name === 'pathway' ? pathwayPage(value) : name === 'job' ? jobPage(value) : null;
    const nav = { career: 'careers', course: 'courses', college: 'colleges', exam: 'exams', job: 'exams' }[name];
    return showDetail(p || missingPage(), p ? nav : '');
  }
  if (Object.hasOwn(PLAIN_PAGES, name)) {
    showDetail(PLAIN_PAGES[name](), 'exams');
    if (name === 'months') renderMonths();
    return;
  }
  if (name === 'search') {
    const here = location.hash;
    VazhiSearch.load().then(() => { if (location.hash === here) showDetail(searchPage(value), ''); });
    return;
  }
  if (name === 'key-terms') {
    if (_shown === null) ROUTES.explore.open();
    finish('Key terms');
    openGlossary(value);
    return;
  }
  const r = Object.hasOwn(ROUTES, name) && ROUTES[name];
  if (!r) return showDetail(missingPage(), '');
  r.open(value);
  finish(r.title, r.nav);
}

function restoreFields(name, saved) {
  if (!saved) return;
  if (name === 'colleges') {
    setField('cf-state', saved['cf-state']);
    updateDistrictFilter(); populateExamFilter();
  }
  Object.entries(saved).forEach(([id, v]) => setField(id, v));
  if (name === 'colleges') renderColleges();
  if (name === 'courses') applyFilters();
  if (name === 'exams') renderExams();
  if (name === 'dates') renderAnnouncements();
  if (name === 'careers') renderCareers();
  if (name === 'months') renderMonths();
}
function rememberView(name) {
  const fields = {};
  (ROUTE_FIELDS[name] || []).forEach(id => { fields[id] = getField(id); });
  _left[_entry] = { scroll: window.scrollY, fields };
}

let _shown = null;          // route name on screen
function routeFromHash() {
  if (_shown !== null) rememberView(_shown);
  const known = history.state && history.state.vz;      // set only when going back or forward
  if (!known) { _entry = Date.now(); history.replaceState({ vz: _entry }, ''); }
  else _entry = known;
  _routing = true;
  if (typeof closeGlossary === 'function') closeGlossary();
  openAddress();
  _shown = parseAddress().name;
  const back = known && _left[known];
  if (back) { restoreFields(_shown, back.fields); window.scrollTo({ top: back.scroll, behavior: 'instant' }); }
  Promise.resolve().then(() => { _routing = false; });
}

// Buttons inside the page change views by calling switchTab() and friends.
// Those call this afterwards, so the address always matches what is shown.
let _syncQueued = false;
function syncAddress() {
  if (_routing || _syncQueued || _shown === null) return;
  _syncQueued = true;
  Promise.resolve().then(() => {
    _syncQueued = false;
    const name = currentRoute();
    if (!name || name === _shown) return;
    rememberView(null);
    _entry = Date.now();
    history.pushState({ vz: _entry }, '', '#' + name);
    _shown = name;
    finish(ROUTES[name].title, ROUTES[name].nav);
  });
}
function currentRoute() {
  if (currentTab === 'find') return findMode === 'interest' ? 'finder' : 'careers';
  if (currentTab === 'courses') {
    if (coursesMode === 'colleges') return collegeMode === COL_MODE_PREDICTOR ? 'predictor' : 'colleges';
    return coursesMode === 'exams' ? 'exams' : 'courses';
  }
  if (currentTab === 'after-ug') return augMode === 'paths' ? 'after-ug' : augMode;
  if (currentTab === 'psychometric') return 'know-yourself';
  return ROUTES[currentTab] ? currentTab : null;
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', routeFromHash);
// Choosing the section you are already in starts it afresh.
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href*="#"]');
  if (!a || a.pathname !== location.pathname || a.hash !== location.hash || !a.hash || a.classList.contains('kv-skip')) return;
  e.preventDefault();
  routeFromHashFresh();
});
function routeFromHashFresh() { delete _left[_entry]; _shown = null; history.replaceState(null, ''); routeFromHash(); window.scrollTo(0, 0); }
