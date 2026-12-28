// Vazhi — Government job exams, month by month view and application checklist
// Pages: #govt-jobs, #job/<id>, #months, #checklist (addresses in js/routes.js).
// Uses the page blocks in js/pages.js and the date helpers in js/announcements.js.

// ── Government job exams ─────────────────────────────────────────────────
const JOB_GROUPS = ['Tamil Nadu', 'Central government', 'Railways', 'Armed forces', 'Banks', 'Teaching'];
const JOB_AFTER = { 'Class 10': 'Those who have passed Class 10 or 12', 'Class 12': 'Those who have passed Class 12', 'Degree': 'Those with a degree' };

const jobDates = j => (j.dates || []).filter(d => annParseDate(d.date) >= annToday());
const jobDateText = d => annFmt(annParseDate(d.date)) + (d.tentative ? ' (not confirmed)' : '');
function jobRow(j) {
  const next = jobDates(j)[0];
  const when = next ? `${next.label}: ${jobDateText(next)}` : j.timeline ? examWhenShort(j) : 'No fixed month';
  return `<li><a href="#job/${j.id}"><span><strong>${pgEsc(j.name)}</strong><small>${pgEsc(j.posts)}</small><small class="kv-tag">${pgEsc(when)}</small></span><b aria-hidden="true">→</b></a></li>`;
}
function jobsPage() {
  const part = (title, intro, keep, also) => {
    const list = GOVT_JOBS.filter(keep);
    return `<section class="kv-sec"><h2>${title}</h2><p class="kv-intro">${intro}</p>${JOB_GROUPS.map(g => {
      const rows = list.filter(j => j.group === g);
      return rows.length ? `<h3>${g}</h3><ul class="kv-rows kv-rows-2">${rows.map(jobRow).join('')}</ul>` : '';
    }).join('')}<h3>Also on this site</h3>${pgRows(also.map(([t, sub, href]) => [t, pgEsc(sub), href]))}</section>`;
  };
  return { title: 'Government job exams', html: `<article class="kv-page"><h1>Government job exams</h1>
    <p class="kv-lead">Exams that lead to a government job. Many are open straight after Class 12, and some need only Class 10.</p>
    ${part('After Class 12', 'You can write these without a degree. Many people study for a degree alongside, because it opens the second list.', j => j.after !== 'Degree', GOVT_JOBS_ALSO['Class 12'])}
    ${part('After a degree', 'For most of these, any degree will do.', j => j.after === 'Degree', GOVT_JOBS_ALSO.Degree)}
    <p class="kv-note kv-sec">Government recruitment is free of middlemen. Apply only on the official website, and never pay anyone who promises a job.</p></article>` };
}
function jobPage(id) {
  const j = GOVT_JOBS.find(x => x.id === id);
  if (!j) return null;
  const near = GOVT_JOBS.filter(x => x !== j && (x.after === 'Degree') === (j.after === 'Degree'));
  const others = [...near.filter(x => x.group === j.group), ...near.filter(x => x.group !== j.group)].slice(0, 5);
  const when = (j.timeline || []).map(t => [t.cycle || 'Each year', [t.apply && 'Apply ' + pgEsc(t.apply), t.test && 'exam ' + pgEsc(t.test)].filter(Boolean).join(', ')]);
  return { title: j.name, html: pgLayout({
    kind: 'job', trail: [`<span>${pgEsc(j.group)}</span>`], title: j.name, lead: j.full + '.',
    facts: pgFacts([['Conducted by', pgEsc(j.body)], ['Open to', JOB_AFTER[j.after]], ['Posts', pgEsc(j.posts)]]),
    actions: [`<a class="kv-btn kv-btn-main" href="https://${pgEsc(j.website)}" target="_blank" rel="noopener">Official website</a>`,
      j.see ? `<a class="kv-btn" href="#${pgEsc(j.see[1])}">${pgEsc(j.see[0])}</a>` : ''].filter(Boolean),
    photo: '',
    left: [
      pgSection('Who can apply', pgFacts([['Education', pgEsc(j.qualification)], ['Age', pgEsc(j.age)]]) +
        `<p class="kv-note">From: ${pgEsc(j.notice)}. The rules can change with each notice, so read the newest one before you apply.</p>`),
      pgSection('How you are selected', j.selection ? `<p>${pgEsc(j.selection)}</p>` : ''),
      pgSection('When it happens', pgFacts([...when, ...jobDates(j).map(d => [jobDateText(d), pgEsc(d.label)])]) +
        (j.timelineNote ? `<p class="kv-note">${pgEsc(j.timelineNote)}</p>` : '')),
    ],
    right: [
      pgSection('Before you apply', pgRows([['Application checklist', 'Papers to keep ready, and what to check', 'checklist']])),
      pgSection('Other government job exams', pgRows(others.map(x => [x.name, pgEsc(x.body), 'job/' + x.id]))),
    ],
  }) };
}

// ── Month by month ───────────────────────────────────────────────────────
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// "Oct–Jan" → [9, 10, 11, 0]. Anything that is not a month or a range gives [].
function monthSpan(text) {
  const m = /^([A-Z][a-z]{2})(?:–([A-Z][a-z]{2}))?$/.exec(text || '');
  if (!m) return [];
  const a = ANN_MONTHS.indexOf(m[1]), b = m[2] ? ANN_MONTHS.indexOf(m[2]) : a;
  if (a < 0 || b < 0) return [];
  return Array.from({ length: (b - a + 12) % 12 + 1 }, (_, i) => (a + i) % 12);
}
const MONTH_NOT_CLASS12 = ['AISSEE', 'GPAT', 'Geologist Examination', 'TANCET', 'FTII JET', 'SRFTI Entrance'];   // in exams.js, but not for Class 12 students
function monthItems(group) {
  const out = [];
  const add = (list, href, tag) => list.forEach(e => (e.timeline || []).forEach(t =>
    out.push({ name: e.name + (t.cycle ? ` (${t.cycle})` : '') + (tag || ''), href: href(e), apply: monthSpan(t.apply), test: monthSpan(t.test) })));
  const examsIn = groups => groups.flatMap(g => g.exams);
  if (group === 'class12') add(examsIn(EXAM_GROUPS).filter(e => !MONTH_NOT_CLASS12.includes(e.name)), e => 'exam/' + vzSlug(e.name));
  if (group === 'degree') add(examsIn(PG_EXAM_GROUPS), e => 'pg-exam/' + vzSlug(e.name));
  if (group === 'jobs') {
    add(GOVT_JOBS, j => 'job/' + j.id);
    add(examsIn(EXAM_GROUPS).filter(e => e.name === 'NDA & NA'), e => 'exam/' + vzSlug(e.name));
  }
  return out;
}
function monthBlock(items, m) {
  const list = (title, keep) => {
    const seen = new Set();
    const hits = items.filter(keep).filter(x => !seen.has(x.name) && seen.add(x.name)).sort((a, b) => a.name.localeCompare(b.name));
    return hits.length ? `<h3>${title}</h3><ul class="kv-month">${hits.map(x => `<li>${pgLink(x.name, x.href)}</li>`).join('')}</ul>` : '';
  };
  return list('Applications usually open', x => x.apply[0] === m) +
    list('Last month to apply', x => x.apply.length > 0 && x.apply[x.apply.length - 1] === m) +
    list('Exams', x => x.test.includes(m)) || '<p>Nothing usually falls in this month.</p>';
}
function renderMonths() {
  const out = document.getElementById('months-out');
  if (!out) return;
  const items = monthItems(document.getElementById('mv-group').value), now = new Date().getMonth();
  out.innerHTML = `<div class="kv-open">${Array.from({ length: 12 }, (_, i) => (now + i) % 12).map((m, i) =>
    `<details${i < 2 ? ' open' : ''}><summary><h2>${MONTH_NAMES[m]}${i ? '' : ', this month'}</h2></summary><div>${monthBlock(items, m)}</div></details>`).join('')}</div>`;
}
function monthsPage() {
  return { title: 'Month by month', html: `<article class="kv-page"><h1>Month by month</h1>
    <p class="kv-lead">What usually happens in each month, so nothing takes you by surprise. For this year’s exact dates, see ${pgLink('exam dates', 'dates')}.</p>
    <div class="kv-filters"><label>Show exams for
      <select id="mv-group" onchange="renderMonths()">
        <option value="class12">Class 12 students</option><option value="degree">After a degree</option><option value="jobs">Government jobs</option>
      </select></label></div>
    <div id="months-out" class="kv-sec"></div>
    <p class="kv-note">These are the usual months from recent years. Exams with no fixed month are not listed.</p></article>` };
}

// ── Application checklist ────────────────────────────────────────────────
// Ticks stay in this browser only. Nothing is sent anywhere.
const CHECK_KEY = 'vazhi-checklist';
function checkRead() {
  try { const v = JSON.parse(localStorage.getItem(CHECK_KEY)); return Array.isArray(v) ? v : []; } catch (_) { return []; }
}
function checkCount(n) {
  const total = CHECKLIST.reduce((sum, s) => sum + s.items.length, 0);
  return `${n} of ${total} done`;
}
function checkSave() {
  const done = [...document.querySelectorAll('#check-out input:checked')].map(i => i.value);
  try { localStorage.setItem(CHECK_KEY, JSON.stringify(done)); } catch (_) { /* private window: ticks last until the page closes */ }
  document.getElementById('check-count').textContent = checkCount(done.length);
}
function checkClear() {
  document.querySelectorAll('#check-out input:checked').forEach(i => { i.checked = false; });
  checkSave();
}
function checklistPage() {
  const known = new Set(CHECKLIST.flatMap(s => s.items.map(i => i.id)));
  const done = checkRead().filter(id => known.has(id));
  return { title: 'Application checklist', html: `<article class="kv-page kv-checklist"><h1>Application checklist</h1>
    <p class="kv-lead">For any entrance exam or admission. Tick things off here, or print it. The exam’s own notice always comes first.</p>
    <div class="kv-actions"><button type="button" class="kv-btn kv-btn-main" onclick="window.print()">Print</button><button type="button" class="kv-btn" onclick="checkClear()">Clear ticks</button></div>
    <p class="kv-count" id="check-count" aria-live="polite">${checkCount(done.length)}</p>
    <div id="check-out" onchange="checkSave()">${CHECKLIST.map(s => `<section class="kv-sec"><h2>${pgEsc(s.title)}</h2><div class="kv-checks">${s.items.map(i =>
      `<label><input type="checkbox" value="${i.id}"${done.includes(i.id) ? ' checked' : ''}><span><strong>${pgEsc(i.text)}</strong>${i.note ? `<small>${pgEsc(i.note)}</small>` : ''}</span></label>`).join('')}</div></section>`).join('')}</div>
    <p class="kv-note kv-sec">Your ticks are kept in this browser only.</p></article>` };
}
