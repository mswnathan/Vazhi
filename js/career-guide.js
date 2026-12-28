// Vazhi — Careers list
// All careers by field, narrowed by a typed word, the student's Class 12
// subjects or one field (#careers=<field id>). Each opens its own page, drawn by
// careerPage() in js/pages.js.

const CG_MIN_INPUT_LEN  = 2;   // start matching after this many characters
const CG_SUBSTR_MIN_LEN = 4;   // allow mid-word keyword matching only at this length

// ── NATURAL LANGUAGE NORMALISER ──────────────────────────────────────────
// Strips filler phrases so "I want to become a doctor" → "doctor"
// Handles: "want to become", "how to become", "i want to be", "become a", "as a" etc.
function cgNormalise(raw) {
  return raw
    .replace(/^(?:i\s+)?(?:want\s+to\s+|how\s+to\s+|how\s+can\s+i\s+)?(?:become|be)\s+(?:a\s+|an\s+)?/, '')
    .replace(/^(?:as\s+(?:a\s+|an\s+)?|a\s+|an\s+|the\s+)/, '')
    .replace(/\s+as\s+(?:a\s+|an\s+)?/g, ' ')
    .trim();
}

// ── PUNCTUATION-INSENSITIVE KEY ──────────────────────────────────────────
// Strips dots/slashes/punctuation so "b.com", "b.tech", "b.e." match the
// same keys as "bcom", "btech", "be". Keeps word spaces intact.
function cgKey(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]+/g, '').replace(/\s+/g, ' ').trim();
}

// ── FIELDS ───────────────────────────────────────────────────────────────

const CG_CATEGORIES = [
  { id: 'science-tech',     label: 'Science & Technology', },
  { id: 'medical-health',   label: 'Medical & Health', },
  { id: 'commerce-finance', label: 'Commerce & Finance', },
  { id: 'govt-law-defence', label: 'Govt, Law & Defence', },
  { id: 'design-arts',      label: 'Design & Creative Arts', },
  { id: 'agri-environment', label: 'Agriculture & Environment', },
  { id: 'media-education',  label: 'Media, Education & Society',ico: '📣', desc: 'Journalist, Teacher, Marketing, Social Work' },
  { id: 'sports-lifestyle', label: 'Sports & Lifestyle', },
];

// Category mapping for entries that don't carry a `category` field
const CG_ID_TO_CAT = {
  'engineer': 'science-tech', 'data-scientist': 'science-tech', 'scientist': 'science-tech',
  'semiconductor-engineer': 'science-tech', 'cyber-security': 'science-tech',
  'bca-bsc-cs': 'science-tech', 'geologist': 'science-tech', 'microbiologist': 'science-tech',
  'bioinformatics': 'science-tech', 'marine-biologist': 'science-tech',
  'forensic-science': 'science-tech',
  'doctor': 'medical-health', 'nurse': 'medical-health', 'pharmacist': 'medical-health',
  'clinical-research': 'medical-health',
  'banker': 'commerce-finance', 'ca': 'commerce-finance', 'insurance': 'commerce-finance',
  'fintech-analyst': 'commerce-finance',
  'ias': 'govt-law-defence', 'lawyer': 'govt-law-defence', 'defence': 'govt-law-defence',
  'pilot': 'govt-law-defence', 'sailor': 'govt-law-defence',
  'designer': 'design-arts', 'architect': 'design-arts', 'interior-designer': 'design-arts',
  'visual-artist': 'design-arts', 'fashion-designer': 'design-arts',
  'footwear-designer': 'design-arts', 'animator': 'design-arts', 'film-director': 'design-arts',
  'farmer': 'agri-environment',
  'teacher': 'media-education', 'journalist': 'media-education', 'social-work': 'media-education',
  'sports': 'sports-lifestyle', 'chef': 'sports-lifestyle',
};

function cgCatOf(c) {
  return c.category || CG_ID_TO_CAT[c.id] || null;
}

function cgGetByCategory(catId) {
  return CAREER_MAP.filter(c => cgCatOf(c) === catId);
}

// ── STREAM FALLBACK MAP ───────────────────────────────────────────────────
// When no exact career match is found, try to match to a broad stream
// and offer that field's courses and colleges instead.

const STREAM_FALLBACK = [
  { keywords: ['design', 'art', 'creative', 'sketch', 'visual', 'draw', 'craft', 'colour', 'color', 'textile', 'fabric', 'pattern', 'nid', 'nift', 'uceed', 'jewel', 'jewellery', 'ceramic', 'pottery'], streamId: 'Design', label: 'Design & Architecture' },
  // BCA / B.Sc Computer Applications — route to Science (B.Sc CS, Data Science),
  // listed before Engineering so these specific terms win over the generic 'computer'.
  { keywords: ['bca', 'computer application', 'computer applications', 'bsc cs', 'bsc computer', 'b sc computer'], streamId: 'Science', label: 'Computer Applications & B.Sc Computer Science' },
  { keywords: ['engineering', 'tech', 'code', 'coding', 'software', 'hardware', 'robotics', 'automobile', 'iit', 'nit', 'jee', 'computer', 'programming', 'developer'], streamId: 'Engineering', label: 'Engineering & Technology' },
  { keywords: ['medical', 'health', 'biology', 'mbbs', 'neet', 'medicine', 'clinic', 'treatment', 'patient', 'surgery', 'dental', 'ayurveda', 'homeopathy'], streamId: 'Medical', label: 'Medical & Health Sciences' },
  { keywords: ['law', 'legal', 'court', 'clat', 'advocate', 'barrister', 'solicitor', 'constitution', 'justice', 'judge', 'rights'], streamId: 'Law', label: 'Law' },
  // Plain B.Com / commerce → Commerce stream (B.Com, CA, CS/CMA). Listed before
  // Management so 'bcom'/'commerce' land on commerce courses, not generic business.
  { keywords: ['bcom', 'commerce', 'accountancy', 'accounting', 'company secretary', 'cost accountant', 'auditing', 'taxation'], streamId: 'Commerce', label: 'Commerce & Accounting' },
  { keywords: ['management', 'business', 'mba', 'bba', 'marketing', 'entrepreneur', 'startup', 'hr', 'finance', 'economics', 'strategy'], streamId: 'Management', label: 'Management & Business' },
  { keywords: ['agriculture', 'farming', 'farm', 'crop', 'soil', 'irrigation', 'horticulture', 'agronomy', 'veterinary', 'animal', 'fisheries', 'forestry', 'food processing'], streamId: 'Agriculture', label: 'Agriculture & Allied Sciences' },
  { keywords: ['hotel', 'hospitality', 'tourism', 'travel', 'catering', 'food', 'beverage', 'housekeeping', 'resort', 'airline cabin'], streamId: 'Hotel', label: 'Hotel & Hospitality' },
  { keywords: ['sports', 'athlete', 'cricket', 'football', 'badminton', 'swimming', 'tennis', 'kabaddi', 'volleyball', 'fitness', 'physical', 'gym', 'coaching'], streamId: 'Sports', label: 'Sports & Physical Education' },
  { keywords: ['defence', 'army', 'navy', 'military', 'airforce', 'maritime', 'sailor', 'coast guard', 'paramilitary', 'crpf', 'bsf'], streamId: 'Defence', label: 'Defence & Maritime' },
  { keywords: ['science', 'physics', 'chemistry', 'maths', 'mathematics', 'research', 'iiser', 'tifr', 'laboratory', 'experiment', 'quantum', 'astrophysics', 'biology', 'microbiology', 'biochemistry'], streamId: 'Science', label: 'Pure Science & Research' },
  { keywords: ['arts', 'music', 'dance', 'theatre', 'drama', 'painting', 'sculpture', 'photography', 'film making', 'cinema', 'media', 'journalism', 'radio', 'television'], streamId: 'Arts', label: 'Fine Arts, Performing Arts & Media' },
  { keywords: ['paramedical', 'nursing', 'physiotherapy', 'pharmacy', 'radiology', 'optometry', 'speech', 'audiology', 'lab tech', 'health tech', 'dialysis'], streamId: 'Paramedical', label: 'Paramedical & Allied Health' },
];

function cgFindStreamFallback(raw) {
  const key = cgKey(raw); // punctuation-insensitive, so "b.com" matches "bcom"
  for (const s of STREAM_FALLBACK) {
    if (s.keywords.some(k => key.includes(cgKey(k)))) return s;
  }
  return null;
}

// Career-card streamId → Colleges-tab stream filter value (cf-stream).
// The college filter only offers these tokens (see COL_STREAM_LABELS in
// js/colleges.js); 'Science'/'Commerce'/'Arts' all live under 'Arts & Science'.
const CG_COLLEGE_STREAM = {
  Engineering: 'Engineering',
  Medical: 'Medical',
  Paramedical: 'Medical',
  Science: 'Arts & Science',
  Arts: 'Arts & Science',
  Commerce: 'Arts & Science',
  Management: 'Management',
  Law: 'Law',
  Design: 'Design',
  Agriculture: 'Agriculture',
};

// Fields where Central-University admission typically runs through CUET, so a
// "do I need CUET?" pointer is worth showing on the stream fallback.
const CG_CUET_STREAMS = new Set(['Commerce', 'Management', 'Arts', 'Science']);

// Find After UG entries by id
function cgGetAugEntries(augIds) {
  if (!augIds || !augIds.length) return [];
  const augData = typeof AFTER_UG !== 'undefined' ? AFTER_UG : [];
  return augIds.map(id => augData.find(e => e.id === id)).filter(Boolean);
}

// ── MATCHING ─────────────────────────────────────────────────────────────
// A career whose title or keyword starts with the typed text comes first, then
// one that merely contains it. Short text matches only from the start of a word,
// so "ban" does not find "urban".
function cgMatch(raw) {
  const q = cgKey(cgNormalise(raw.trim().toLowerCase()));
  const words = q.split(' ');
  const score = c => {
    const title = cgKey(careerTitle(c)), keys = c.keywords.map(cgKey);
    if (title === q || keys[0] === q) return 5;
    if (title.startsWith(q)) return 4;
    if (keys.includes(q)) return 3;
    if ((' ' + title).includes(' ' + q) || keys.some(k => k.startsWith(q))) return 2;
    if (q.length >= CG_SUBSTR_MIN_LEN && keys.some(k => k.includes(q))) return 1;
    // A longer form of a keyword: "cooking" finds "cook".
    if (keys.some(k => k.length >= CG_SUBSTR_MIN_LEN && words.some(w => w.startsWith(k)))) return 1;
    // A longer phrase: "work with animals" finds "animal science".
    if (words.length > 1 && words.some(w => w.length > 4 && keys.some(k => k.startsWith(w.replace(/s$/, '') + ' ')))) return 1;
    return words.length > 1 && keys.some(k => k.length >= CG_SUBSTR_MIN_LEN ? (' ' + q + ' ').includes(' ' + k + ' ') : words.includes(k)) ? 1 : 0;
  };
  return CAREER_MAP.map(c => ({ c, s: score(c) })).filter(r => r.s).sort((a, b) => b.s - a.s).map(r => r.c);
}

// Taking an extra subject never closes a career: PCMB students can also take
// every career open to PCM or PCB students.
const CG_SUBJ_COVERS = { PCMB: ['PCM', 'PCB'], 'PCM+CS': ['PCM'], 'Commerce+Maths': ['Commerce'] };
function cgOpenTo(c, subj) {
  const list = c.class12.subjects;
  return !subj || list.includes('Any') || [subj, ...(CG_SUBJ_COVERS[subj] || [])].some(s => list.includes(s));
}

// ── LIST ─────────────────────────────────────────────────────────────────
let cgField = '';    // field ID from the address, or '' for all

// "Deck Officer → Captain / Chief Officer" and "Economist — RBI" become their first part
function cgJobs(c) {
  const title = cgKey(careerTitle(c));
  const jobs = c.careers.map(j => j.replace(/\s*\([^)]*\)/g, '').split(/\s+[—→]\s+/)[0].trim());
  return [...new Set(jobs)].filter(j => cgKey(j) !== title).slice(0, 3).join(', ');
}
const cgRows = list => `<ul class="kv-rows kv-rows-2">${list.map(c =>
  `<li><a href="#career/${c.id}"><span><strong>${pgEsc(careerTitle(c))}</strong><small>${pgEsc(cgJobs(c))}</small></span><b aria-hidden="true">→</b></a></li>`).join('')}</ul>`;

function cgSetup() {
  const sel = document.getElementById('cg-subj');
  SUBJ_ORDER.filter(s => s !== 'Any').forEach(s => sel.add(new Option(SUBJ_LABELS[s], s)));
  document.getElementById('cg-fields').innerHTML = CG_CATEGORIES.map(c => `<a href="#careers=${c.id}">${pgEsc(c.label)}</a>`).join('');
}

function renderCareers() {
  const out = document.getElementById('cg-out');
  const text = document.getElementById('cg-input').value.trim();
  const subj = document.getElementById('cg-subj').value;
  const typed = text.length >= CG_MIN_INPUT_LEN;
  document.getElementById('cg-fields').style.display = typed || cgField ? 'none' : '';
  if (typed) {
    const show = found => {
      const open = found.filter(c => cgOpenTo(c, subj));
      const count = open.length === 1 ? '1 career matches' : `${open.length} careers match`;
      out.innerHTML = open.length
        ? `<section class="kv-sec"><h2>${count} “${pgEsc(text)}”</h2>${cgRows(open)}</section>`
        : cgNoMatch(text, found.length > 0);
    };
    const found = cgMatch(text);
    show(found);
    // Nothing found: the site search also forgives spelling mistakes.
    if (!found.length) VazhiSearch.load().then(() => {
      if (document.getElementById('cg-input').value.trim() !== text) return;
      const ids = VazhiSearch.find(cgNormalise(text.toLowerCase())).filter(h => h.href.startsWith('career/')).map(h => h.href.slice(7));
      if (ids.length) show(ids.map(id => CAREER_MAP.find(c => c.id === id)));
    });
    return;
  }
  const cats = CG_CATEGORIES.filter(c => !cgField || c.id === cgField);
  out.innerHTML = cats.map(cat => {
    const list = cgGetByCategory(cat.id).filter(c => cgOpenTo(c, subj));
    return list.length ? `<section class="kv-sec"><h2>${pgEsc(cat.label)}</h2>${cgRows(list)}</section>` : '';
  }).join('') || '<p class="kv-sec">No careers in this field match those subjects.</p>';
  if (cgField) out.innerHTML += '<a class="kv-more-link" href="#careers">All careers</a>';
}

function cgNoMatch(text, closedToSubjects) {
  if (closedToSubjects) return `<section class="kv-sec"><h2>No match for those subjects</h2><p>We found “${pgEsc(text)}”, but it needs different Class 12 subjects. Choose “Any subjects” to see it.</p></section>`;
  const f = cgFindStreamFallback(cgNormalise(text.toLowerCase()));
  if (!f) return `<section class="kv-sec"><h2>No career found for “${pgEsc(text)}”</h2><p>Try a shorter word, or clear the box to see every career.</p></section>`;
  return `<section class="kv-sec"><h2>No career page for “${pgEsc(text)}” yet</h2>
    <p>These are the courses and colleges in the nearest field, ${pgEsc(f.label)}.</p>${pgRows([
      [`${f.label} courses`, '', 'courses=' + f.streamId],
      ...(CG_COLLEGE_STREAM[f.streamId] ? [['Colleges for this field', '', pgStreamHref(f.streamId)]] : []),
      ...(CG_CUET_STREAMS.has(f.streamId) ? [['CUET UG', 'Most Central Universities admit through this exam. Tamil Nadu government colleges do not need it.', 'exam/cuet-ug']] : []),
    ])}</section>`;
}

// Enter opens the best match
function cgEnter(e) {
  if (e.key !== 'Enter') return;
  const first = document.querySelector('#cg-out a[href^="#career/"]');
  if (first && document.getElementById('cg-input').value.trim().length >= CG_MIN_INPUT_LEN) location.hash = first.hash;
}
