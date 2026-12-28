// Vazhi — "Add to calendar" for exam dates (data/announcements.js)
// Needs js/announcements.js. No sign-in: the date goes straight into the student's
// own calendar, by a Google Calendar link or an .ics file for every other calendar.

const calPad = n => String(n).padStart(2, '0');
const calDay = d => `${d.getFullYear()}${calPad(d.getMonth() + 1)}${calPad(d.getDate())}`;
const calAdd = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

// The days worth putting in a calendar. `end` is the last day, included.
// A window with a deadline gives its opening day (if still to come) and its last day.
function calEvents(a) {
  const now = annToday(), s = annParseDate(a.date), e = annEnd(a);
  const sure = a.tentative ? ' (dates not confirmed)' : '';
  const out = [];
  if (annHasDeadline(a) && a.endDate) {
    if (s > now) out.push({ id: a.id + '-opens', label: 'opening day', title: `Opens: ${a.title}${sure}`, start: s, end: s });
    if (e > now) out.push({ id: a.id + '-closes', label: 'last day', title: `Last day: ${a.title}${sure}`, start: e, end: e });
  } else if (s > now) {
    out.push({ id: a.id, label: '', title: a.title + sure, start: s, end: e });
  }
  return out;
}
const calNote = a => `${a.desc}\n\nDates can change. Always check the official website${a.link ? `: https://${a.link}` : ''}\n\nFrom Kalvi Vazhi: https://kalvivazhi.in/explore.html#dates`;

function calGoogle(a, ev) {
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: ev.title, dates: `${calDay(ev.start)}/${calDay(calAdd(ev.end, 1))}`, details: calNote(a),
  });
}

// ── .ics file (RFC 5545) ─────────────────────────────────────────────────
const calText = s => s.replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
function calFold(line) {                 // a line may hold 75 bytes at most
  const enc = new TextEncoder();
  let out = '', size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 74) { out += '\r\n '; size = 1; }
    out += ch; size += n;
  }
  return out;
}
function calIcs(a) {
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const alarm = (trigger, text) => ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + calText(text), 'TRIGGER:' + trigger, 'END:VALARM'];
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kalvi Vazhi//Exam dates//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  calEvents(a).forEach(ev => {
    const days = Math.round((ev.start - annToday()) / 86400000);
    lines.push('BEGIN:VEVENT', `UID:${ev.id}@kalvivazhi.in`, 'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + calDay(ev.start), 'DTEND;VALUE=DATE:' + calDay(calAdd(ev.end, 1)),
      'SUMMARY:' + calText(ev.title), 'DESCRIPTION:' + calText(calNote(a)),
      ...(a.link ? ['URL:https://' + a.link] : []), 'TRANSP:TRANSPARENT',
      ...(days > 3 ? alarm('-P2DT15H', `In 3 days: ${ev.title}`) : []),   // 9 am, three days before
      ...(days > 1 ? alarm('-PT15H', `Tomorrow: ${ev.title}`) : []),      // 9 am, the day before
      'END:VEVENT');
  });
  return [...lines, 'END:VCALENDAR'].map(calFold).join('\r\n') + '\r\n';
}
function calDownload(id) {
  const a = ANNOUNCEMENTS.find(x => x.id === id);
  if (!a) return;
  const url = URL.createObjectURL(new Blob([calIcs(a)], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url; link.download = `${id}.ics`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ── The control under a date ─────────────────────────────────────────────
function calLinks(a) {
  const evs = calEvents(a);
  if (!evs.length) return '';
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<details class="kv-cal"><summary aria-label="${esc('Add to calendar: ' + a.title)}">Add to calendar</summary><div>${
    evs.map(ev => `<a href="${esc(calGoogle(a, ev))}" target="_blank" rel="noopener">Google Calendar${evs.length > 1 ? `, ${ev.label}` : ''}</a>`).join('')
  }<button type="button" onclick="calDownload('${esc(a.id)}')">Apple or other calendar</button></div></details>`;
}
