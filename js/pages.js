// Vazhi — Career, course and college pages
// One detail layout: photograph and key facts first, then the rest in ruled rows.
// Everything shown comes from the data files; routes are in js/routes.js.

const PG_TOP = { career: ['Careers', 'careers'], course: ['Courses', 'courses'], college: ['Colleges', 'colleges'],
  exam: ['Exams', 'exams'], 'pg-exam': ['Postgraduate exams', 'pg-exams'], pathway: ['After your degree', 'after-ug'],
  job: ['Government job exams', 'govt-jobs'] };

const pgEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pgLink = (text, href) => `<a href="#${pgEsc(href)}">${pgEsc(text)}</a>`;
const pgOut = (text, site) => `<a href="https://${pgEsc(site)}" target="_blank" rel="noopener">${pgEsc(text)}</a>`;

// ── Building blocks ──────────────────────────────────────────────────────
function pgSection(title, body) { return body ? `<section class="kv-sec"><h2>${pgEsc(title)}</h2>${body}</section>` : ''; }
function pgFacts(rows) {           // [label, html]
  rows = rows.filter(r => r[1]);
  return rows.length ? `<dl class="kv-facts">${rows.map(([a, b]) => `<div><dt>${pgEsc(a)}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '';
}
function pgRows(rows) {            // [title, sub html, href]
  return rows.length ? `<ul class="kv-rows">${rows.map(([t, sub, href]) => {
    const text = `<span><strong>${pgEsc(t)}</strong>${sub ? `<small>${sub}</small>` : ''}</span>`;
    return `<li>${href ? `<a href="#${pgEsc(href)}">${text}<b aria-hidden="true">→</b></a>` : `<div>${text}</div>`}</li>`;
  }).join('')}</ul>` : '';
}
function pgMore(rows) {            // [summary, html]
  rows = rows.filter(r => r[1]);
  return rows.length ? `<div class="kv-open">${rows.map(([a, b]) => `<details><summary>${pgEsc(a)}</summary><div>${b}</div></details>`).join('')}</div>` : '';
}
// A page without an approved photograph shows none. Add one in data/images.js.
function pgPhoto(kind, id) {
  const p = typeof IMAGES !== 'undefined' && IMAGES[kind] && IMAGES[kind][id];
  return p ? `<figure class="kv-photo"><img src="${pgEsc(p.src)}" alt="${pgEsc(p.alt)}">${p.sample ? '<span class="kv-sample">Sample photo</span>' : ''}
      <figcaption>Photo: <a href="${pgEsc(p.source)}" target="_blank" rel="noopener">${pgEsc(p.credit)}</a></figcaption></figure>` : '';
}
function pgLayout({ kind, trail, title, lead, facts, actions, photo, left, right }) {
  const [topName, topHref] = PG_TOP[kind];
  const crumbs = [pgLink(topName, topHref), ...trail, `<span aria-current="page">${pgEsc(title)}</span>`];
  return `<article class="kv-page">
    <nav class="kv-crumbs" aria-label="Breadcrumb">${crumbs.join('<i aria-hidden="true">/</i>')}</nav>
    <div class="kv-top${photo ? '' : ' kv-top-plain'}">
      <div><h1>${pgEsc(title)}</h1><p class="kv-lead">${pgEsc(lead)}</p>${facts || ''}<div class="kv-actions">${actions.join('')}</div></div>
      ${photo}
    </div>
    <div class="kv-cols"><div>${left.join('')}</div><div>${right.join('')}</div></div>
  </article>`;
}

// ── Links between records ────────────────────────────────────────────────
const SUBJECT_WORDS = {
  PCM: 'Physics, Chemistry and Maths', 'PCM+CS': 'Physics, Chemistry, Maths and Computer Science',
  PCB: 'Physics, Chemistry and Biology', PCMB: 'Physics, Chemistry, Maths and Biology',
  Commerce: 'Commerce', 'Commerce+Maths': 'Commerce with Maths', Arts: 'Arts', Any: 'Any subjects',
};
function pgSubjects(list) {
  if (!list || !list.length) return '';
  if (list.includes('Any')) return 'Any subjects';
  const has = s => list.includes(s);
  let out = list.slice();
  if (has('PCM')) out = out.filter(s => s !== 'PCM+CS');           // PCM already covers it
  if (has('PCM') && has('PCB')) out = out.filter(s => s !== 'PCMB');
  if (has('Commerce')) out = out.filter(s => s !== 'Commerce+Maths');
  return out.map(s => SUBJECT_WORDS[s] || s).join('; or ');
}

const courseSlug = c => vzSlug(c.name);
function courseBySlug(slug) {
  for (const s of STREAMS) for (const c of s.courses) if (courseSlug(c) === slug) return { course: c, stream: s };
  return null;
}

// Degrees named the same way in every college record, so colleges can be
// matched to the course without guessing. Other courses link to the list.
const DEGREE_MATCH = [
  [/^B\.Arch\b/, /\bB\.Arch\b/], [/^MBBS\b/, /\bMBBS\b/], [/^BDS\b/, /\bBDS\b/],
  [/^BVSc/, /\bB\.?V\.?Sc/], [/^B\.F\.Sc/, /\bB\.F\.Sc/], [/^BNYS\b/, /\bBNYS\b/],
  [/^BPT\b/, /\b(BPT|B\.P\.T|Physiotherapy)\b/], [/^B\.Pharm\b/, /\bB\.Pharm\b/],
  [/^BFA\b/, /\bB\.?F\.?A\b/], [/^B\.P\.Ed\b/, /\bB\.P\.Ed\b/],
  [/^B\.Sc Nursing\b/, /\bB\.Sc\.?\s*\(?(Hons\.?\)?\s*)?Nursing\b/],
  [/^B\.Sc Marine Biology\b/, /\bMarine Biology\b/], [/^B\.Sc Optometry\b/, /\bOptometry\b/],
];
function courseForProgram(name) {
  const m = DEGREE_MATCH.find(([, prog]) => prog.test(name));
  if (!m) return null;
  for (const s of STREAMS) { const c = s.courses.find(x => m[0].test(x.name)); if (c) return c; }
  return null;
}
function collegesForCourse(course) {
  const m = DEGREE_MATCH.find(([c]) => c.test(course.name));
  if (!m) return [];
  const seen = new Set();
  return allColleges().filter(c => {
    if (seen.has(collegeId(c)) || !c.programGroups.some(g => g.programs.some(p => m[1].test(p.name)))) return false;
    return seen.add(collegeId(c));
  });
}
function pgCollegeSection(courses) {
  const seen = new Set();
  const all = courses.flatMap(collegesForCourse).filter(c => !seen.has(collegeId(c)) && seen.add(collegeId(c)));
  const tn = all.filter(c => c.state === 'Tamil Nadu');
  const list = tn.length ? tn : all;
  const rows = list.sort((a, b) => a.name.localeCompare(b.name)).map(c =>
    [c.name, pgEsc(tn.length ? c.district : `${c.district}, ${c.state}`), 'college/' + collegeId(c)]);
  if (!rows.length) return '';
  const rest = rows.length > 6 ? pgMore([[`Show ${rows.length - 5} more`, pgRows(rows.slice(5))]]) : '';
  return pgSection(tn.length ? 'Colleges in Tamil Nadu' : 'Colleges for this course',
    pgRows(rest ? rows.slice(0, 5) : rows) + rest);
}

// A course leads to a career when the course's own job list names it: "Registered
// Nurse" on B.Sc Nursing leads to Nurse. Courses that merely share the stream are
// not listed, because Physiotherapy does not make a nurse.
const pgItems = text => String(text || '').replace(/\([^)]*\)/g, '').split(/,|—/).map(s => s.trim().toLowerCase()).filter(Boolean);
function careerNames(c) {
  const [main, rest] = careerTitle(c).split(/\s+—\s+/);
  const short = (rest || '').split(/[\s,/]+/).filter(w => /^[A-Z]{3,}$/.test(w));       // IAS, IPS, IFS
  return [...main.replace(/\([^)]*\)/g, '').split(/\s*\/\s*/), ...short].map(s => s.trim().toLowerCase()).filter(Boolean);
}
function careersForCourse(course) {
  const jobs = pgItems(course.careers).filter(j => j !== 'chip designer');   // an engineer, not a designer
  return CAREER_MAP.filter(c => careerNames(c).some(t =>
    jobs.some(j => j === t || j.endsWith(' ' + t) || j === t + ' officer' || j.startsWith(t + ' at '))));
}
function coursesForCareer(c) { return STREAMS.flatMap(s => s.courses).filter(k => careersForCourse(k).includes(c)); }
function pgExam(name) {
  for (const g of EXAM_GROUPS) { const e = g.exams.find(x => x.name === name); if (e) return e; }
  return null;
}
// Career records write some exams a little differently ("NEET-UG", "Geologist
// Examination (UPSC)"), so compare without punctuation or a closing bracket.
function pgExamLink(name) {
  const k = s => s.toLowerCase().replace(/\s*\(.*$|\s+exam$|\s+paper \d.*$/g, '').replace(/[^a-z0-9]/g, '');
  const names = groups => groups.flatMap(g => g.exams.map(e => e.name));
  const ug = names(EXAM_GROUPS).find(n => k(n) === k(name)) ||
    (names(EXAM_GROUPS).some(n => n.startsWith(name + ' ')) ? name : '');       // IPMAT: Indore and Rohtak
  if (ug && pgExam(ug)) return pgLink(name, 'exam/' + vzSlug(ug));
  if (ug) return pgLink(name, 'exams=' + encodeURIComponent(ug));
  const pg = names(PG_EXAM_GROUPS).find(n => k(n) === k(name));
  return pg ? pgLink(name, 'pg-exam/' + vzSlug(pg)) : pgEsc(name);
}
function pgExamWhen(e) {
  if (e.noTest) return 'No written test. Admission is by marks.';
  if (!e.timeline || !e.timeline.length) return pgEsc(e.freq);
  return e.timeline.map(t => (t.cycle ? `${pgEsc(t.cycle)}: ` : '') +
    [t.apply && `apply ${pgEsc(t.apply)}`, t.test && `test ${pgEsc(t.test)}`].filter(Boolean).join(', ')).join('<br>');
}

// ── Save buttons ─────────────────────────────────────────────────────────
// Colleges use the existing shortlist button. Careers and courses are saved to
// the signed-in student's own account in the same way as scholarships.
function pgSaveCollege(c) {
  const data = encodeURIComponent(JSON.stringify({ name: c.name, short: c.short, state: c.state, district: c.district, type: c.type }));
  return `<button type="button" class="kv-btn vz-save-btn" data-save-id="${collegeId(c)}" data-save-college='${data.replace(/'/g, '%27')}' onclick="vzToggleSaveCollege(this)">Save</button>`;
}
function pgSaveItem(sub, id, title) {
  return `<button type="button" class="kv-btn" data-save-sub="${sub}" data-save-item="${pgEsc(id)}" data-save-title="${pgEsc(title)}" onclick="pgToggleSave(this)">Save</button>`;
}
function pgPaintSave(btn, saved) { btn.classList.toggle('saved', saved); btn.textContent = saved ? 'Saved' : 'Save'; }
async function pgToggleSave(btn) {
  if (!VazhiAuth.getUser()) { VazhiAuth.openModal('signin'); return; }
  btn.disabled = true;
  try { pgPaintSave(btn, await VazhiAuth.toggleSavedItem(btn.dataset.saveSub, btn.dataset.saveItem, { name: btn.dataset.saveTitle })); }
  finally { btn.disabled = false; }
}
async function pgRefreshSave() {
  const btn = document.querySelector('[data-save-sub]');
  if (!btn || !window.VazhiAuth) return;
  const ids = await VazhiAuth.getSavedItemIds(btn.dataset.saveSub);
  pgPaintSave(btn, ids.has(btn.dataset.saveItem));
}
document.addEventListener('DOMContentLoaded', () => { if (window.VazhiAuth) VazhiAuth.onAuthChange(pgRefreshSave); });

// ── Pages ────────────────────────────────────────────────────────────────
const cta = (text, href) => `<a class="kv-btn kv-btn-main" href="#${pgEsc(href)}">${pgEsc(text)}</a>`;
const pgStreamHref = id => CG_COLLEGE_STREAM[id] ? 'colleges=' + encodeURIComponent(CG_COLLEGE_STREAM[id]) : 'colleges';

// The first sentence leads the page; the rest sits with the path. "Dr." does not end one.
function pgFirstSentence(text) {
  const m = /^(.*?[a-z0-9)%][.!?])(?<!\bDr\.)\s+(?=[A-Z₹])(.*)$/.exec(text);
  return m ? [m[1], m[2]] : [text, ''];
}

function careerPage(id) {
  const c = CAREER_MAP.find(x => x.id === id);
  if (!c) return null;
  const title = careerTitle(c);
  const cat = CG_CATEGORIES.find(x => x.id === cgCatOf(c));
  const stream = STREAMS.find(s => s.id === c.streamId);
  const inField = k => stream && stream.courses.includes(k) ? 0 : 1;      // the career's own field first
  const courses = coursesForCareer(c).sort((a, b) => inField(a) - inField(b));
  const after = cgGetAugEntries(c.augIds);
  const similar = cat ? cgGetByCategory(cat.id).filter(x => x !== c) : [];
  const at = similar.findIndex(x => CAREER_MAP.indexOf(x) > CAREER_MAP.indexOf(c));
  const near = [...similar.slice(Math.max(at, 0)), ...similar.slice(0, Math.max(at, 0))].slice(0, 3);
  const young = c.class9_10;
  const [lead, rest] = pgFirstSentence(c.summary);
  // Fields without a college filter lead to their courses instead of to every college.
  const next = CG_COLLEGE_STREAM[c.streamId] ? cta('See colleges', pgStreamHref(c.streamId))
    : stream ? cta('See courses', 'courses=' + stream.id) : '';
  return { title, html: pgLayout({
    kind: 'career', trail: cat ? [pgLink(cat.label, 'careers=' + cat.id)] : [], title, lead,
    actions: [next, pgSaveItem('savedCareers', c.id, title)],
    photo: pgPhoto('career', c.id),
    left: [
      pgSection('The path', (rest ? `<p class="kv-intro">${pgEsc(rest)}</p>` : '') + pgFacts([
        ['In Class 12', pgEsc(pgSubjects(c.class12.subjects))],
        ['Exam', (c.examNames || []).map(pgExamLink).join(', ')],
        ['Degrees, for example', courses.slice(0, 4).map(k => pgLink(k.name, 'course/' + courseSlug(k))).join('<br>')],
        ['More courses', stream && pgLink(`All ${stream.label} courses`, 'courses=' + stream.id)],
        ['After the degree', after.map(a => pgLink(a.name, 'pathway/' + a.id)).join('<br>')],
        ['Work', c.careers.map(pgEsc).join('<br>')],
      ])),
      pgSection('A day in this career', pgFacts((c.dayInLife || []).map(d => {
        const [time, ...what] = d.split(' — ');
        return [time, pgEsc(what.join(' — '))];
      })).replace('kv-facts', 'kv-facts kv-day')),
      pgCollegeSection(courses.slice(0, 4)),
    ],
    right: [
      pgSection('Prepare now', `<p>${pgEsc(c.class12.tip)}</p>` + pgMore([
        ['In Class 9 and 10', young && `<p>${pgEsc(young.tip || '')}</p>`],
      ])),
      pgSection('Similar careers', pgRows(near.map(x => [careerTitle(x), pgEsc(cgJobs(x)), 'career/' + x.id]))),
    ],
  }) };
}

// The fee comes from data/course-fees.js. A course without a confirmed fee says so.
function pgFees(slug) {
  const f = typeof COURSE_FEES !== 'undefined' && Object.hasOwn(COURSE_FEES, slug) && COURSE_FEES[slug];
  if (!f) return '<p>We have not confirmed a fee for this course. Ask each college for the full yearly fee before you apply.</p>';
  return pgFacts([['Fee', pgEsc(f.fee)], ['What it covers', pgEsc(f.detail)], ['Year', pgEsc(f.year)], ['Source', pgOut(f.source, f.source)]]) +
    '<p class="kv-note">Hostel and food are not included unless we say so. Fees change every year, so check with the college.</p>';
}
function coursePage(slug) {
  const hit = courseBySlug(slug);
  if (!hit) return null;
  const { course: c, stream: s } = hit;
  const exam = _matchExam(c.exam), counsel = _counselLink(c.exam);
  const careers = careersForCourse(c);
  const years = /(\d)[- ]year/i.exec(c.badge + ' ' + c.name);
  return { title: c.name, html: pgLayout({
    kind: 'course', trail: [`<span>${pgEsc(s.label)}</span>`], title: c.name,
    lead: (typeof COURSE_NOTES !== 'undefined' && COURSE_NOTES[slug] ? COURSE_NOTES[slug] + ' ' : '') + 'Offered at ' + c.institutes.replace(/\.$/, '') + '.',
    facts: pgFacts([
      ['Length', years ? `${years[1]} years` : ''],
      ['Subjects', pgEsc(pgSubjects(c.subjects))],
      ['Exam', pgEsc(c.noExam ? 'No entrance exam. Admission is by Class 12 marks.' : c.exam)],
    ]),
    actions: [cta('See colleges', pgStreamHref(s.id)), pgSaveItem('savedCourses', slug, c.name)],
    photo: pgPhoto('course', slug),
    left: [
      pgSection('How to get in', pgFacts([
        [exam ? exam.name : '', exam && pgExamWhen(exam)],
        ['Official site', exam && pgOut(exam.website, exam.website)],
        ['Counselling', counsel && pgOut(counsel.label.replace(/\s*↗/, ''), counsel.url)],
      ]) + '<p class="kv-note">These are the usual months. Always check this year’s dates on the official site.</p>'),
      pgSection('Fees', pgFees(slug)),
      pgCollegeSection([c]),
    ],
    right: [
      pgSection('What you could become', pgRows(careers.map(x => [careerTitle(x), 'See the full path', 'career/' + x.id])) + `<p>${pgEsc(c.careers)}</p>`),
      pgSection('If this doesn’t work out', pgRows(s.courses.filter(k => k !== c && courseOpenTo(k, (c.subjects || [])[0] === 'Any' ? '' : c.subjects[0]))
        .slice(0, 4).map(k => [k.name, pgEsc(k.noExam ? 'No entrance exam' : 'Exam: ' + k.exam), 'course/' + courseSlug(k)]))),
      pgSection('More about this course', pgMore([
        ['Branches', c.branches && c.branches.length && pgEsc(c.branches.join(', '))],
        ['Pay and demand', `Typical pay is ${pgEsc(c.salary)}, and demand is ${pgEsc(c.market.toLowerCase())}. No course guarantees a salary.`],
      ])),
    ],
  }) };
}

const PG_KIND = { Central: 'a central government', State: 'a state government', Aided: 'a government-aided', Deemed: 'a deemed university', INI: 'an Institute of National Importance' };
const PG_TYPE = { Central: 'Central government', State: 'State government', Aided: 'Government aided', Deemed: 'Deemed university', INI: 'Institute of National Importance' };
function collegePage(id, level) {
  const rec = collegeById(id);
  if (!rec) return null;
  const c = level === 'pg' ? rec.pg : (rec.ug || rec.pg);
  if (!c) return null;
  const pg = c === rec.pg;
  const type = PG_TYPE[c.type] || c.type;
  const programs = c.programGroups.map(g => (c.programGroups.length > 1 ? `<h3>${pgEsc(g.stream)}</h3>` : '') +
    pgRows(g.programs.map(p => {
      const k = pg ? null : courseForProgram(p.name);
      return [p.name, 'Admission through ' + (k ? pgEsc(p.exam) : pgExamLink(p.exam)), k && 'course/' + courseSlug(k)];
    }))).join('');
  const near = [];
  allColleges().filter(x => x.district === c.district && x.state === c.state && collegeId(x) !== id)
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach(x => { if (!near.some(y => collegeId(y) === collegeId(x))) near.push(x); });
  const graded = /^[ABC]\+*$/.test(c.naac || '');
  return { title: c.name, html: pgLayout({
    kind: 'college', trail: [`<span>${pgEsc(c.state)}</span>`], title: c.name,
    lead: (PG_KIND[c.type] || 'a').replace(/^./, l => l.toUpperCase()) + (/^(Deemed|INI)$/.test(c.type) ? '' : ' institution') +
      ` in ${c.district}${c.district === c.state ? '' : ', ' + c.state}.`,
    actions: [`<a class="kv-btn kv-btn-main" href="https://${pgEsc(c.website)}" target="_blank" rel="noopener">Official website</a>`, pgSaveCollege(c)],
    photo: pgPhoto('college', id),
    left: [
      pgSection(pg ? 'Postgraduate courses here' : 'Courses here', programs),
      pgSection('Quality ratings', pgFacts([
        ['NAAC grade', c.naac && `${pgEsc(c.naac)}<small>${graded
          ? 'NAAC is the national body that grades colleges on teaching and facilities. A++ is its highest grade.'
          : 'NAAC is the national body that grades colleges on teaching and facilities. Our record does not hold a letter grade for this college.'}</small>`],
        ['NIRF', c.nirf && `${pgEsc(c.nirf)}<small>NIRF is the Government of India’s yearly ranking. Check nirfindia.org for this year’s position.</small>`],
      ])),
    ],
    right: [
      pgSection('Good to know', pgFacts([
        ['Type', pgEsc(type)], ['City', pgEsc(c.district)], ['Part of', pgEsc(c.affil)], ['Note', pgEsc(c.specialNote)],
      ]) + (rec.ug && rec.pg ? `<p>${pg ? pgLink('See undergraduate courses', 'college/' + id) : pgLink('See postgraduate courses', 'pg-college/' + id)}</p>` : '')),
      pgSection(`Other colleges in ${c.district}`, pgRows(near.slice(0, 4).map(x => [x.name, pgEsc(PG_TYPE[x.type] || x.type), 'college/' + collegeId(x)]))),
    ],
  }) };
}

// ── Exam pages: #exam/<slug> and #pg-exam/<slug> ─────────────────────────
const pgTier = t => String(t || '').replace(/^[^A-Za-z0-9(#]+/, '').trim();     // drop the old emoji marker
function examFind(slug, pg) {
  for (const g of (pg ? PG_EXAM_GROUPS : EXAM_GROUPS)) {
    const e = g.exams.find(x => vzSlug(x.name) === slug);
    if (e) return { g, e };
  }
  return null;
}
// One line for a list row: when to apply and sit the exam
function examWhenShort(e) {
  if (e.noTest) return 'No written test. Admission is by marks';
  const t = (e.timeline || [])[0];
  return t ? [t.apply && 'Apply ' + t.apply, t.test && 'exam ' + t.test].filter(Boolean).join(', ') : e.freq;
}
function examDates(e) {
  if (typeof ANNOUNCEMENTS === 'undefined') return [];
  const word = new RegExp('\\b' + e.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
  return ANNOUNCEMENTS.filter(a => word.test(a.title) && annEnd(a) >= annToday())
    .sort((a, b) => annParseDate(a.date) - annParseDate(b.date));
}
function pgEligibility(e) {
  const r = typeof EXAM_ELIGIBILITY !== 'undefined' && Object.hasOwn(EXAM_ELIGIBILITY, e.name) && EXAM_ELIGIBILITY[e.name];
  return r ? pgFacts(r.rows.map(([a, b]) => [a, pgEsc(b)])) +
    `<p class="kv-note">Rules for ${pgEsc(r.year)}, from ${pgOut(r.source, r.source)}. They can change each year, so read the newest notice.</p>` : '';
}
function examPage(slug, level) {
  const pg = level === 'pg', hit = examFind(slug, pg);
  if (!hit) return null;
  const { g, e } = hit;
  const when = (e.timeline || []).map(t => [t.cycle || 'Each year',
    [t.apply && 'Apply ' + pgEsc(t.apply), t.test && 'exam ' + pgEsc(t.test), t.result && 'result ' + pgEsc(t.result)].filter(Boolean).join(', ')]);
  if (e.counselling) when.push(['Counselling', pgEsc(e.counselling) + (e.counsellingNote ? `<small>${pgEsc(e.counsellingNote)}</small>` : '')]);
  const courses = pg ? [] : STREAMS.flatMap(s => s.courses).filter(c => _matchExam(c.exam || '') === e && courseBySlug(courseSlug(c)));
  const papers = pg && (e.papers || []).filter(p => p.topics && p.topics.length);
  const dates = examDates(e);
  const colleges = !pg && typeof programExams === 'function' && allColleges().some(c => c.programGroups.some(x => x.programs.some(p => programExams(p).includes(e.name))));
  return { title: e.name, html: pgLayout({
    kind: pg ? 'pg-exam' : 'exam', trail: [`<span>${pgEsc(g.label)}</span>`], title: e.name, lead: e.full,
    facts: pgFacts([['Conducted by', pgEsc(e.body)], ['How often', pgEsc(e.freq)], ['Subjects', pg ? '' : pgEsc(pgSubjects(e.subjects))], ['Seats', pgEsc(e.seats)]]),
    actions: [`<a class="kv-btn kv-btn-main" href="https://${pgEsc(e.website)}" target="_blank" rel="noopener">Official website</a>`,
      colleges ? `<a class="kv-btn" href="#colleges" onclick="colExam(${pgEsc(JSON.stringify(e.name))})">See colleges</a>` : ''].filter(Boolean),
    photo: '',
    left: [
      pgSection('Who it is for', `<p>${pgEsc(e.for)}</p>` + (e.explainer ? `<p>${pgEsc(e.explainer)}</p>` : '') + (e.note ? `<p class="kv-note">${pgEsc(e.note)}</p>` : '')),
      pgSection('Who can apply', pgEligibility(e)),
      pgSection('When it happens', when.length ? pgFacts(when) + (e.timelineNote ? `<p class="kv-note">${pgEsc(e.timelineNote)}</p>` : '') +
        `<p class="kv-note">These are the usual months. Check the official website or ${pgLink('exam dates', 'dates')} for this year.</p>` : ''),
      pgSection('Dates this year', dates.length ? `<ul class="kv-rows">${dates.map(a =>
        `<li><div><span><strong>${pgEsc(a.title)}</strong><small>${pgEsc(annRange(a))}${a.tentative ? ' (not confirmed)' : ''}</small></span></div>${calLinks(a)}</li>`).join('')}</ul>` : ''),
      papers && papers.length ? pgSection('What the exam covers', pgRows(papers.map(p => [p.code ? `${p.code}: ${p.name}` : p.name, pgEsc(p.topics.join(', ')), '']))) : '',
    ],
    right: [
      pgSection('Before you apply', pgRows([['Application checklist', 'Papers to keep ready, and what to check', 'checklist']])),
      pgSection('Where it leads', pgRows((e.institutes || []).map(i => [i.name, pgEsc([i.city, pgTier(i.tier)].filter(Boolean).join('. ')), '']))),
      pgSection('Courses that use it', pgRows(courses.map(c => [c.name, '', 'course/' + courseSlug(c)]))),
    ],
  }) };
}

// ── After the degree: #pathway/<id> ──────────────────────────────────────
function pathwayExam(name) {
  const own = pgExamLink(name);
  if (own !== pgEsc(name)) return own;
  const site = typeof AUG_EXAM_LINKS !== 'undefined' && AUG_EXAM_LINKS[name];
  return site ? pgOut(name, site) : own;
}
function pathwayPage(id) {
  const p = (typeof AFTER_UG !== 'undefined' ? AFTER_UG : []).find(x => x.id === id);
  if (!p) return null;
  const others = AFTER_UG.filter(x => x.category === p.category && x !== p).slice(0, 5);
  return { title: p.name, html: pgLayout({
    kind: 'pathway', trail: [`<span>${pgEsc(p.category)}</span>`], title: p.name, lead: `${p.field}. ${p.duration}.`,
    facts: pgFacts([['Open to', pgEsc(p.ugFor.join(', '))], ['Exam', p.exams.map(pathwayExam).join(', ')], ['Pay', pgEsc(p.salary)], ['Demand', pgEsc(p.market)]]),
    actions: [], photo: '',
    left: [
      pgSection('How to get in', `<p>${p.exams.map(pathwayExam).join(', ')}</p>` + (p.examNote ? `<p>${pgEsc(p.examNote)}</p>` : '')),
      pgSection('Where to study', `<p>${pgEsc(p.institutes)}</p>`),
      pgSection('What you could become', `<p>${pgEsc(p.careers)}</p>`),
    ],
    right: [
      pgSection('Good to know', p.note ? `<p>${pgEsc(p.note)}</p>` : ''),
      pgSection(`Other ${p.category.toLowerCase()} paths`, pgRows(others.map(x => [x.name, pgEsc(x.field), 'pathway/' + x.id]))),
    ],
  }) };
}

// An older link or saved ID that stands for more than one college: let the reader choose.
function collegeChoicePage(id) {
  const ids = resolveSavedCollegeId(id);
  if (ids.length < 2) return null;
  return { title: 'Which college?', html: `<article class="kv-page"><h1>Which college?</h1>${pgRows(ids.map(i => {
    const r = collegeById(i), c = r.ug || r.pg;
    return [c.name, pgEsc(`${c.district}, ${c.state}`), (r.ug ? 'college/' : 'pg-college/') + i];
  }))}</article>` };
}

function searchPage(text) {
  const shown = 8, hits = VazhiSearch.find(text);
  const groups = VazhiSearch.GROUPS.map((g, i) => {
    const rows = hits.filter(h => h.group === i).map(h => [h.title, i === 0 ? '' : pgEsc(h.sub), h.href]);
    return pgSection(g, pgRows(rows.slice(0, shown)) + (rows.length > shown ? pgMore([[`Show ${rows.length - shown} more`, pgRows(rows.slice(shown))]]) : ''));
  }).join('');
  return { title: `Search: ${text}`, html: `<article class="kv-page"><h1>Results for “${pgEsc(text)}”</h1>${
    groups || `<p class="kv-lead">Nothing found. Try a shorter word, or browse ${pgLink('careers', 'careers')}, ${pgLink('courses', 'courses')} or ${pgLink('colleges', 'colleges')}.</p>`}</article>` };
}
function missingPage() {
  return { title: 'Page not found', html: `<article class="kv-page"><h1>We could not find that page</h1>
    <p class="kv-lead">The link may be old. Browse ${pgLink('careers', 'careers')}, ${pgLink('courses', 'courses')} or ${pgLink('colleges', 'colleges')}, or use the search.</p></article>` };
}
