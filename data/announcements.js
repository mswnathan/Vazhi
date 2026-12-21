// Vazhi — Announcements Data
// Exam dates, results, counselling windows, application deadlines
// Schema: { id, title, category, icon, date, endDate?, desc, link, priority, tentative?, level, state? }
// category:  'exam' | 'result' | 'counselling' | 'application' | 'admission' | 'news'
// priority:  'high' | 'normal'
// tentative: true — date not yet officially confirmed; shown as "Tentative" label
// date / endDate: ISO format 'YYYY-MM-DD'
// level:     'National' | 'State' — who the announcement applies to
// state:     required when level is 'State' — e.g. 'Tamil Nadu'. Omit when level is 'National'.
//
// CURRENT / UPCOMING items live here, plus items that closed within the last 30 days:
// the Announcements tab shows those under an "Already closed" section so students can
// see what they've missed. Once an item's date (endDate || date) is MORE than 30 days
// past, move it to archive/announcements-archive.js (reference only, not served) —
// `node agents/date-consistency.js` flags those.

// Date this file was last reviewed/edited — shown as "Updated: …" on the Announcements
// section. Bump it whenever you change an entry.
const ANNOUNCEMENTS_UPDATED = '2026-12-21';

const ANNOUNCEMENTS = [

  // ── APPLICATIONS ─────────────────────────────────────────────────────────
  // (Recently closed items stay here for 30 days so the tab can show them under
  //  "Already closed"; after that they move to archive/announcements-archive.js.)
  {
    id: 'jee-main-2027-s1-application',
    title: 'JEE Main 2027 — Session 1 Registration',
    category: 'application',
    icon: '📋',
    date: '2026-10-24',
    endDate: '2026-11-26',
    desc: 'NTA registration for JEE Main 2027 Session 1 (B.E./B.Tech for NITs, IIITs, GFTIs and JoSAA; also the gateway to JEE Advanced). Last date was 22 Nov 2026; late-fee window (+₹500) 23–26 Nov. Correction window 27–29 Nov. City intimation slip 30 Dec 2026; admit card from 13 Jan 2027. Session 2 registration is expected to open in January 2027.',
    link: 'jeemain.nta.nic.in',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'niftee-2027-application',
    title: 'NIFT Entrance 2027 — Registration (B.Des / B.F.Tech)',
    category: 'application',
    icon: '👗',
    date: '2026-10-16',
    endDate: '2026-11-29',
    desc: 'NTA registration for NIFTEE 2027 — B.Des and B.F.Tech at NIFT campuses (also M.Des / M.F.M / M.F.Tech / PhD). Last date extended to 24 Nov 2026; late-fee window 25–29 Nov. Registration is closed. Exam on 10 Jan 2027.',
    link: 'exams.nta.nic.in/niftee',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'nid-dat-2027-application',
    title: 'NID DAT 2027 — Registration (B.Des / M.Des)',
    category: 'application',
    icon: '✏️',
    date: '2026-09-10',
    endDate: '2026-12-01',
    desc: 'NID admissions for 2027-28 — B.Des (4-year) and M.Des via the Design Aptitude Test. Last date extended to 1 Dec 2026, 2 pm; edit window 1–3 Dec. DAT Prelims on 20 Dec 2026; shortlisted candidates sit DAT Mains.',
    link: 'admissions.nid.edu',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'xat-2027-application',
    title: 'XAT 2027 — Registration (XLRI & partner B-schools)',
    category: 'application',
    icon: '📋',
    date: '2026-07-15',
    endDate: '2026-12-11',
    desc: 'XLRI registration for XAT 2027 (MBA / PGDM after graduation, accepted by XLRI Jamshedpur and many other B-schools). Last date extended from 6 Dec to 11 Dec 2026. Computer-based exam on 3 Jan 2027.',
    link: 'xatonline.in',
    priority: 'normal',
    level: 'National',
  },
  {
    id: 'cmat-2027-application',
    title: 'CMAT 2027 — Registration (MBA / PGDM)',
    category: 'application',
    icon: '📋',
    date: '2026-11-23',
    endDate: '2026-12-28',
    desc: 'NTA registration for CMAT 2027 (MBA / PGDM at AICTE-approved institutions, after graduation). Last date extended to 23 Dec 2026, 11:50 pm; late submission 25–28 Dec with a ₹500 late fee. Correction window 29–31 Dec. Exam on 11 Feb 2027.',
    link: 'cmat.nta.nic.in',
    priority: 'normal',
    level: 'National',
  },

  // ── COUNSELLING ──────────────────────────────────────────────────────────
  {
    id: 'clat-2027-counselling',
    title: 'CLAT 2027 — Counselling Registration (NLUs)',
    category: 'counselling',
    icon: '⚖️',
    date: '2026-12-18',
    endDate: '2026-12-28',
    desc: 'CLAT 2027 results are out. Candidates invited for counselling must register and pay the counselling fee by 10 pm on 28 Dec 2026 — ₹30,000 (General) or ₹20,000 (reserved categories). Check your CLAT portal login, email and SMS for the invitation.',
    link: 'consortiumofnlus.ac.in/clat-2027',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'ailet-2027-counselling',
    title: 'AILET 2027 — Counselling Registration (NLU Delhi)',
    category: 'counselling',
    icon: '⚖️',
    date: '2026-12-18',
    endDate: '2026-12-28',
    desc: 'For candidates invited by NLU Delhi for BA LLB (Hons): register and pay the counselling fee by 11 am on 28 Dec 2026 — ₹30,000 (General) or ₹20,000 (SC/ST/OBC/EWS/PwD). First provisional list 8 Jan 2027, 6 pm. LLM has its own counselling notification on the same site.',
    link: 'nationallawuniversitydelhi.in',
    priority: 'high',
    level: 'National',
  },

  // ── EXAM DATES ──────────────────────────────────────────────────────────
  {
    id: 'cat-2026-exam',
    title: 'CAT 2026 — Exam Day',
    category: 'exam',
    icon: '📝',
    date: '2026-11-29',
    desc: 'Common Admission Test for MBA/PGP admission to IIMs and 1000+ B-schools, conducted by IIM Indore. Result expected first week of January 2027.',
    link: 'iimcat.ac.in',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'clat-2027-exam',
    title: 'CLAT 2027 — Exam Day',
    category: 'exam',
    icon: '📝',
    date: '2026-12-06',
    desc: 'Offline pen-and-paper exam, 2–4 PM, at designated centres nationwide. Results are out (18 Dec 2026) — counselling registration closes 28 Dec.',
    link: 'consortiumofnlus.ac.in',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'ugc-net-dec-2026-exam',
    title: 'UGC NET December 2026 — Exam Days',
    category: 'exam',
    icon: '📝',
    date: '2026-12-14',
    endDate: '2026-12-21',
    desc: 'NTA computer-based test for Assistant Professor / JRF eligibility (after PG), held on 14, 15, 16, 17, 18 & 21 Dec 2026. Admit cards and the subject-wise schedule are on ugcnet.nta.nic.in. Registration is closed.',
    link: 'ugcnet.nta.nic.in',
    priority: 'normal',
    level: 'National',
  },
  {
    id: 'csir-net-dec-2026-exam',
    title: 'CSIR-UGC NET December 2026 — Exam Days',
    category: 'exam',
    icon: '🔬',
    date: '2026-12-19',
    endDate: '2026-12-27',
    desc: 'NTA computer-based test for JRF / Assistant Professor (after M.Sc), on three days: 19 Dec (Life Sciences & Biotechnology), 22 Dec, 9 am–12 noon (Chemical Sciences; Earth, Atmospheric, Ocean & Planetary Sciences) and 27 Dec, 3–6 pm (Mathematical and Physical Sciences). Admit cards are out. Registration is closed.',
    link: 'csirnet.nta.nic.in',
    priority: 'normal',
    level: 'National',
  },
  {
    id: 'xat-2027-exam',
    title: 'XAT 2027 — Exam Day',
    category: 'exam',
    icon: '📝',
    date: '2027-01-03',
    desc: 'XLRI computer-based test, 2–5 pm, for MBA / PGDM admission after graduation at XLRI Jamshedpur and other B-schools. Registration is closed; download the admit card from xatonline.in.',
    link: 'xatonline.in',
    priority: 'normal',
    level: 'National',
  },
  {
    id: 'niftee-2027-exam',
    title: 'NIFT Entrance 2027 — Exam Day',
    category: 'exam',
    icon: '👗',
    date: '2027-01-10',
    desc: 'NTA entrance test for B.Des, B.F.Tech and PG programmes at NIFT campuses. City slip scheduled for 21 Dec 2026; admit card from 4 Jan 2027. Registration is closed.',
    link: 'exams.nta.nic.in/niftee',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'uceed-ceed-2027-exam',
    title: 'UCEED & CEED 2027 — Exam Day',
    category: 'exam',
    icon: '🎨',
    date: '2027-01-17',
    desc: 'IIT Bombay design entrance, 9 am–12 noon — UCEED for B.Des, CEED for M.Des / PhD. UCEED admit card from 1 Jan 2027, 1 pm (report errors by 8 Jan); UCEED result 6 Mar 2027. Registration is closed.',
    link: 'www.uceed.iitb.ac.in',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'cuet-pg-2027-exam',
    title: 'CUET PG 2027 — Exam (March 2027)',
    category: 'exam',
    icon: '📝',
    date: '2027-03-02',
    endDate: '2027-03-31',
    desc: 'NTA entrance test for M.A / M.Sc / M.Com and other PG programmes at central and participating universities. NTA\'s revised calendar lists 2–5, 8–9, 12, 15–19, 24–25 & 29–31 Mar 2027 (tentative). Registration has not opened yet — NTA advises updating your Aadhaar and category / UDID certificates before applying.',
    link: 'exams.nta.nic.in/cuet-pg',
    priority: 'high',
    tentative: true,
    level: 'National',
  },
  {
    id: 'gate-2027-exam',
    title: 'GATE 2027 — Exam Days',
    category: 'exam',
    icon: '📝',
    date: '2027-02-06',
    endDate: '2027-02-21',
    desc: 'Conducted by IIT Madras on 6, 7, 13, 14, 20 & 21 Feb 2027 (registration is closed). Qualifying score opens M.Tech admissions at IITs/NITs and PSU recruitment.',
    link: 'gate2027.iitm.ac.in',
    priority: 'high',
    level: 'National',
  },
  {
    id: 'iit-jam-2027-exam',
    title: 'IIT JAM 2027 — Exam Day',
    category: 'exam',
    icon: '📝',
    date: '2027-02-14',
    desc: 'Joint Admission Test for M.Sc at IITs, conducted by IIT Kharagpur in two shifts (registration closed 24 Oct 2026). Result expected 18 Mar 2027.',
    link: 'jam.iitkgp.ac.in',
    priority: 'normal',
    level: 'National',
  },
  {
    id: 'jee-main-2027-s1',
    title: 'JEE Main 2027 — Session 1 Exam',
    category: 'exam',
    icon: '📝',
    date: '2027-01-20',
    endDate: '2027-01-28',
    desc: 'PCM students. Per the NTA Session 1 notification (24 Oct 2026), the exam is held on 20, 21, 22, 23, 24 & 28 Jan 2027. Registration is closed; city slip 30 Dec 2026, admit card from 13 Jan 2027. Session 2 is tentatively 2–7 Apr 2027, with separate registration to be announced.',
    link: 'jeemain.nta.nic.in',
    priority: 'high',
    level: 'National',
  },

];
