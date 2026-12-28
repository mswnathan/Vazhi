// Vazhi — Exam dates
// Renders data/announcements.js as the full dates page (#dates on explore.html)
// and as the short "Next dates for Class 12" list on the homepage.

// Dates for people who already have a degree. Everything else is for Class 12.
// UCEED and CEED share one entry, so that entry appears for both.
const ANN_DEGREE = /\b(CMAT|CAT|XAT|MAT|GATE|JAM|CEED|UGC NET|CSIR|CUET PG|NEET PG|INI-CET|JEST|GPAT)\b/;
const ANN_CLASS12 = /\bUCEED\b/;
const ANN_SOON_DAYS = 14;   // a deadline this close is highlighted

function annIsFor(a, group) {
  const degree = ANN_DEGREE.test(a.title);
  if (group === 'degree') return degree;
  if (group === 'class12') return !degree || ANN_CLASS12.test(a.title);
  return true;
}

// Parse 'YYYY-MM-DD' as local midnight, to avoid a one-day slip in India
function annParseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}
const annEnd = a => annParseDate(a.endDate || a.date);
const annToday = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
const annHasDeadline = a => ['application', 'admission', 'counselling'].includes(a.category);

const ANN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function annFmt(d, parts = 3) {
  return [d.getDate(), ANN_MONTHS[d.getMonth()], d.getFullYear()].slice(0, parts).join(' ');
}
function annRange(a) {
  const s = annParseDate(a.date), e = annEnd(a);
  if (+s === +e) return annFmt(s);
  const parts = s.getFullYear() !== e.getFullYear() ? 3 : s.getMonth() !== e.getMonth() ? 2 : 1;
  return `${annFmt(s, parts)} to ${annFmt(e)}`;
}
function annWhen(a) {
  const now = annToday(), open = annParseDate(a.date) <= now;
  if (annEnd(a) < now) return `${annHasDeadline(a) ? 'Closed' : 'Ended'} ${annFmt(annEnd(a))}`;
  if (annHasDeadline(a) && open && a.endDate) return `${a.category === 'counselling' ? 'Registration closes' : 'Closes'} ${annFmt(annEnd(a))}`;
  return annRange(a) + (a.tentative ? ' (not confirmed)' : '');
}
// The date a student must act by: the deadline once open, otherwise the start.
const annNext = a => annParseDate(a.date) <= annToday() ? annEnd(a) : annParseDate(a.date);
const annIsUrgent = a => annHasDeadline(a) && annParseDate(a.date) <= annToday() &&
  annEnd(a) >= annToday() && (annEnd(a) - annToday()) / 86400000 <= ANN_SOON_DAYS;

const annTag = a => `<span class="kv-when${annIsUrgent(a) ? ' kv-when-soon' : ''}">${annWhen(a)}</span>`;

// ── Full list ────────────────────────────────────────────────────────────
function renderAnnouncements() {
  const out = document.getElementById('ann-out');
  if (!out || typeof ANNOUNCEMENTS === 'undefined') return;
  const group = document.getElementById('ann-group').value;
  const kind = document.getElementById('ann-kind').value;
  const tn = document.getElementById('ann-tn').checked;
  const list = ANNOUNCEMENTS.filter(a => annIsFor(a, group) && (!kind || a.category === kind) &&
    (!tn || (a.level === 'State' && a.state === 'Tamil Nadu')));
  const now = annToday();
  const open = list.filter(a => annEnd(a) >= now).sort((a, b) => annNext(a) - annNext(b));
  const closed = list.filter(a => annEnd(a) < now).sort((a, b) => annEnd(b) - annEnd(a));

  const section = (title, rows, empty) => rows.length || empty ? `<section class="kv-sec"><h2>${title}</h2>${
    rows.length ? `<ul class="kv-rows kv-date-rows">${rows.map(annRow).join('')}</ul>` : `<p>${empty}</p>`}</section>` : '';
  out.innerHTML = section('Open and coming up', open, 'No open or coming dates match this choice.') +
    section('Already closed', closed);

  if (typeof ANNOUNCEMENTS_UPDATED !== 'undefined') {
    document.getElementById('ann-updated').textContent = `Last checked ${annFmt(annParseDate(ANNOUNCEMENTS_UPDATED))}.`;
  }
}
function annRow(a) {
  return `<li><div><span><strong>${a.title}</strong><small>${a.desc}${a.level === 'State' && a.state ? ` ${a.state} only.` : ''}${
    a.link ? ` <a href="https://${a.link}" target="_blank" rel="noopener">${a.link}</a>` : ''}</small></span>${annTag(a)}</div>${calLinks(a)}</li>`;
}

// ── Homepage list ────────────────────────────────────────────────────────
// "CLAT 2027 — Counselling Registration (NLUs)" → "CLAT", with its kind of date
function annShort(a) {
  const [name, rest = ''] = a.title.split(' — ');
  const session = (/Session \d/.exec(rest) || [''])[0];
  return name.replace(/\s20\d\d$/, '').replace(/^UCEED & CEED$/, 'UCEED') + (session ? ', ' + session : '');
}
const ANN_KIND = { counselling: ' counselling', application: ' applications', admission: ' admissions', result: ' result' };

function renderNextDates(limit = 4) {
  const box = document.getElementById('next-dates');
  if (!box || typeof ANNOUNCEMENTS === 'undefined') return;
  const rows = [];
  ANNOUNCEMENTS.filter(a => annIsFor(a, 'class12') && annEnd(a) >= annToday())
    .sort((a, b) => annNext(a) - annNext(b))
    .forEach(a => {
      // Two exams with the same kind of date on the same days share a line.
      const same = rows.find(r => r.a.category === a.category && r.a.date === a.date && r.a.endDate === a.endDate);
      if (same) same.names.push(annShort(a)); else rows.push({ a, names: [annShort(a)] });
    });
  box.innerHTML = rows.slice(0, limit).map(r =>
    `<div><strong>${r.names.join(' and ')}${ANN_KIND[r.a.category] || ''}</strong>${annTag(r.a)}</div>`).join('') ||
    '<div>No dates for Class 12 at the moment.</div>';
}
renderNextDates();
