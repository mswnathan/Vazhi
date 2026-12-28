// Vazhi — Subject finder (#finder)
// Step 1 subjects → step 2 interests → step 3 courses. Each step has its own
// address, so Back steps back:  #finder   #finder=PCB   #finder=PCB:clinical,ayush
// The steps are in data/interest.js (SUBJECT_GROUPS, INTEREST_AREAS).

const finderHref = (subj, areas) => '#finder' + (subj ? '=' + encodeURIComponent(subj) + (areas && areas.length ? ':' + areas.join(',') : '') : '');
const finderAreas = subj => INTEREST_AREAS[subj === 'Commerce+Maths' ? 'Commerce' : subj] || INTEREST_AREAS.Any;
const finderName = subj => (SUBJECT_GROUPS.find(g => g.id === subj) || {}).name || subj;

let finderLast = '';   // subjects the ticked interests belong to

function renderFinder(value) {
  const [subj, list] = String(value || '').split(':');
  const known = SUBJECT_GROUPS.some(g => g.id === subj);
  ifSubj = known ? subj : null;
  if (list) { ifAreas.clear(); list.split(',').forEach(a => ifAreas.add(a)); finderLast = subj; }
  const el = document.getElementById('find-panel-interest');
  el.innerHTML = !known ? finderStep1() : list ? finderStep3(subj) : finderStep2(subj);
  if (known && !list) document.getElementById('if-areas').addEventListener('submit', finderSubmit);
}

function finderStep1() {
  const groups = [...new Set(INDIVIDUAL_SUBJECTS.map(s => s.category))];
  return `<p class="kv-step">Step 1 of 3</p>
    <h1>What are your Class 12 subjects?</h1>
    <div class="kv-choices kv-choices-2">${SUBJECT_GROUPS.map(g =>
      `<a href="${finderHref(g.id)}"><span><strong>${pgEsc(g.name)}</strong><small>${pgEsc(g.sub)}</small></span><b aria-hidden="true">→</b></a>`).join('')}</div>
    <details class="kv-open kv-sec"><summary>Studying IGCSE, IB or another board? Tick your subjects</summary><div>
      ${groups.map(cat => `<fieldset class="kv-checks"><legend>${pgEsc(cat)}</legend>${INDIVIDUAL_SUBJECTS.filter(s => s.category === cat).map(s =>
        `<label><input type="checkbox" value="${s.id}" onchange="finderPicked()"><span>${pgEsc(s.name)}</span></label>`).join('')}</fieldset>`).join('')}
      <p id="if-derived" aria-live="polite"></p>
    </div></details>`;
}
// Ticked subjects → the matching combination (deriveComboFromSubjects in data/interest.js)
function finderPicked() {
  const ids = [...document.querySelectorAll('#find-panel-interest .kv-checks input:checked')].map(i => i.value);
  const combo = deriveComboFromSubjects(ids);
  document.getElementById('if-derived').innerHTML = combo
    ? `Your subjects match ${pgEsc(finderName(combo))}. <a class="kv-btn kv-btn-main" href="${finderHref(combo)}">Continue</a>` : '';
}

function finderStep2(subj) {
  const keep = finderLast === subj;     // back from step 3: keep what was ticked
  return `<p class="kv-step">Step 2 of 3</p>
    <h1>What interests you?</h1>
    <p class="kv-lead">Your subjects: ${pgEsc(finderName(subj))}. <a href="#finder">Change</a></p>
    <form id="if-areas"><fieldset class="kv-checks"><legend>Choose one or more</legend>${finderAreas(subj).map(a =>
      `<label><input type="checkbox" name="area" value="${a.id}"${keep && ifAreas.has(a.id) ? ' checked' : ''}><span><strong>${pgEsc(a.name)}</strong><small>${pgEsc(a.desc)}</small></span></label>`).join('')}
    </fieldset>
    <p class="kv-note" id="if-need" aria-live="polite"></p>
    <button class="kv-btn kv-btn-main" type="submit">Show courses</button></form>`;
}
function finderSubmit(e) {
  e.preventDefault();
  const areas = [...e.target.querySelectorAll('input:checked')].map(i => i.value);
  if (!areas.length) { document.getElementById('if-need').textContent = 'Choose at least one.'; return; }
  location.hash = finderHref(ifSubj, areas).slice(1);
}

function finderStep3(subj) {
  const chosen = finderAreas(subj).filter(a => ifAreas.has(a.id));
  return `<p class="kv-step">Step 3 of 3</p>
    <h1>Courses for you</h1>
    <p class="kv-lead">${pgEsc(finderName(subj))}: ${pgEsc(chosen.length > 3 ? chosen.length + ' interests' : chosen.map(a => a.name).join(', '))}.
      <a href="${finderHref(subj)}">Change interests</a> or <a href="#finder">start again</a>.</p>
    ${chosen.map(a => `<section class="kv-sec"><h2>${pgEsc(a.name)}</h2><p>${pgEsc(a.insight)}</p>${
      a.courses.length ? `<ul class="kv-rows kv-rows-2">${a.courses.map(finderRow).join('')}</ul>`
        : `<p>${pgLink('Browse every course', 'courses')} to see the whole range.</p>`}</section>`).join('')}`;
}
// Finder courses name the institute ("B.Tech — IITs"); a course page exists for some.
function finderRow(c) {
  const page = courseBySlug(courseSlug(c));
  const text = `<span><strong>${pgEsc(c.name)}</strong><small>${pgEsc(c.institutes)}</small><small class="kv-tag">${pgEsc(c.noExam ? 'No entrance exam' : 'Exam: ' + c.exam)}</small></span>`;
  return `<li>${page ? `<a href="#course/${courseSlug(c)}">${text}<b aria-hidden="true">→</b></a>` : `<div>${text}</div>`}</li>`;
}

// Old names, still called by app.js and earlier links
function selectSubj(id) { location.hash = finderHref(id).slice(1); }
function goIF1() { location.hash = 'finder'; }
