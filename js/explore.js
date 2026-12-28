// Vazhi — Explore Courses Tab (Tab 1)
// Renders course cards with filter logic

// ── EXPLORE PAGE ── the short starting page: four sections, subjects, fields.
function renderHub(){
  const tens=n=>Math.floor(n/10)*10;
  const ug=new Set(allColleges().map(collegeId)).size;
  const exams=EXAM_GROUPS.reduce((n,g)=>n+g.exams.length,0);
  const courses=STREAMS.reduce((n,s)=>n+s.courses.length,0);
  const start=[
    ['careers','Careers',`${CAREER_MAP.length} careers, each with its path from Class 12`],
    ['courses','Courses',`${courses} undergraduate courses`],
    ['colleges','Colleges',`More than ${tens(ug)} undergraduate and ${tens(PG_COLLEGES.length)} postgraduate colleges, all government, aided or merit-based`],
    ['exams','Exams',`${exams} entrance exams and what each one needs`],
  ];
  const also=[['scholarships','Scholarships'],['internships','Internships'],['know-yourself','Know Yourself'],['after-ug','After your degree']];
  const links=list=>`<nav class="kv-fields">${list.map(([h,t])=>`<a href="#${h}">${t}</a>`).join('')}</nav>`;
  document.getElementById('tab-explore').innerHTML=`<div class="kv-page">
    <h1>What would you like to explore?</h1>
    <div class="kv-choices kv-choices-2">${start.map(([h,t,sub])=>
      `<a href="#${h}"><span><strong>${t}</strong><small>${sub}</small></span><b aria-hidden="true">→</b></a>`).join('')}</div>
    <section class="kv-sec"><h2>Start with your subjects</h2>${links(SUBJECT_GROUPS.filter(g=>g.id!=='Any').map(g=>['finder='+g.id,g.name]))}</section>
    <section class="kv-sec"><h2>Fields of study</h2>${links(STREAMS.map(s=>['courses='+s.id,s.label]))}</section>
    <section class="kv-sec"><h2>Also useful</h2>${links(also)}</section>
  </div>`;
}

// ── COURSE LIST ── one ruled row per course: name, what it leads to, how you get in.
// A Class 12 combination opens every course that accepts it; PCMB also opens
// PCM and PCB courses (CG_SUBJ_COVERS in js/career-guide.js).
function courseOpenTo(c,subj){
  const list=c.subjects||[];
  return !subj||list.includes('Any')||[subj,...(CG_SUBJ_COVERS[subj]||[])].some(s=>list.includes(s));
}
const courseLeadsTo=c=>String(c.careers||'').replace(/\([^)]*\)/g,'').split(',').map(j=>j.trim()).filter(Boolean).slice(0,3).join(', ');
function courseRow(c){
  const has=courseBySlug(courseSlug(c));
  const how=c.noExam?'No entrance exam':'Exam: '+c.exam;
  const text=`<span><strong>${pgEsc(c.name)}</strong><small>${pgEsc(courseLeadsTo(c))}</small><small class="kv-tag">${pgEsc(how)}</small></span>`;
  return `<li>${has?`<a href="#course/${courseSlug(c)}">${text}<b aria-hidden="true">→</b></a>`:`<div>${text}</div>`}</li>`;
}
function renderExplore(){
  const {subj,stream,noExam,newer}=filters;
  const terms=filters.search.toLowerCase().split(',').map(t=>t.trim()).filter(Boolean);
  let total=0,html='';
  STREAMS.forEach(s=>{
    if(stream&&!stream.split('+').includes(s.id)) return;   // 'Arts+Science' covers both
    const list=s.courses.filter(c=>{
      const hay=(c.name+' '+c.exam+' '+c.institutes+' '+c.careers).toLowerCase();
      return courseOpenTo(c,subj)&&(!noExam||c.noExam===true)&&(!newer||c.trending)&&terms.every(t=>hay.includes(t));
    });
    if(!list.length) return;
    total+=list.length;
    html+=`<section class="kv-sec"><h2>${pgEsc(s.label)}</h2><ul class="kv-rows kv-rows-2">${list.map(courseRow).join('')}</ul></section>`;
  });
  document.getElementById('explore-out').innerHTML=html||'<p class="kv-sec">No course matches all of these. Clear a filter to see more.</p>';
  document.getElementById('res-count').textContent=total===1?'1 course':`${total} courses`;
}

// ── Exam link helpers (built lazily from EXAM_GROUPS) ──
let _examMap=null;
function _buildExamMap(){
  const m={};
  (typeof EXAM_GROUPS!=='undefined'?EXAM_GROUPS:[]).forEach(g=>g.exams.forEach(e=>{m[e.name]=e;}));
  return m;
}
function _matchExam(examStr){
  if(!_examMap) _examMap=_buildExamMap();
  let best=null, bestIdx=Infinity, bestLen=0;
  for(const[name,e] of Object.entries(_examMap)){
    const idx=examStr.indexOf(name);
    if(idx===-1) continue;
    if(idx<bestIdx||(idx===bestIdx&&name.length>bestLen)){ best=e; bestIdx=idx; bestLen=name.length; }
  }
  return best;
}
function _counselLink(exam){
  // Specific named-institute exams are checked before the generic jee/neet
  // checks below, since a compound exam string (e.g. "NCHM JEE", "IISER IAT
  // or JEE Advanced score") can legitimately contain the word "jee"/"neet"
  // without that being the actual admission route.
  // Strip negated mentions ("no NEET needed", "no JEE required") so they
  // don't falsely trigger the counselling link for an exam route the course
  // explicitly says it does NOT use.
  const e=exam.toLowerCase().replace(/\bno\s+(jee|neet|cuet|clat|cat|iim|icar|nchm|isi|nest|iiser)\b/g,'');
  // Direct armed-forces entry (JEE/NEET score used only for shortlisting,
  // final selection is via SSB interview + forces recruitment — not a
  // civilian seat-counselling portal like JoSAA/MCC).
  if(e.includes('ssb interview')) return null;
  if(e.includes('iiser iat')||e.includes('iiser')) return {label:'IISER admissions ↗',url:'iiseradmission.in'};
  if(e.includes('nchm'))           return {label:'NCHMCT admissions ↗',url:'nchm.nic.in'};
  if(/\bjee\b/.test(e))            return {label:'JoSAA counselling ↗',url:'josaa.nic.in'};
  if(e.includes('neet'))           return {label:'MCC NEET counselling ↗',url:'mcc.nic.in'};
  if(e.includes('clat'))           return {label:'Consortium of NLUs ↗',url:'consortiumofnlus.ac.in'};
  if(e.includes('cuet'))           return {label:'CUET admissions ↗',url:'cuet.samarth.ac.in'};
  if(/\bcat\b/.test(e)||/\biim\b/.test(e)) return {label:'IIM CAT ↗',url:'iimcat.ac.in'};
  if(e.includes('icar'))           return {label:'ICAR admissions ↗',url:'icar.org.in'};
  if(e.includes('isi'))            return {label:'ISI admissions ↗',url:'isical.ac.in/admissions'};
  if(e.includes('nest'))           return {label:'NEST admissions ↗',url:'nestexam.in'};
  return null;
}

// ── POPULATE FILTERS ──
const SUBJ_LABELS={
  'PCM':'PCM — Physics, Chemistry, Maths',
  'PCM+CS':'PCM + Computer Science',
  'PCB':'PCB — Physics, Chemistry, Biology',
  'PCMB':'PCMB — All four sciences',
  'Commerce+Maths':'Commerce with Maths',
  'Commerce':'Commerce (without Maths)',
  'Arts':'Arts / Humanities',
  'Any':'Any stream'
};
const SUBJ_ORDER=['PCM','PCM+CS','PCB','PCMB','Commerce+Maths','Commerce','Arts','Any'];

function populateExploreFilters(){
  const subj=document.getElementById('f-subj');
  if(subj&&subj.options.length<=1){
    SUBJ_ORDER.filter(v=>v!=='Any').forEach(v=>{
      const o=document.createElement('option');
      o.value=v; o.textContent=SUBJ_LABELS[v]||v; subj.appendChild(o);
    });
  }
  const stream=document.getElementById('f-stream');
  if(stream&&stream.options.length<=1){
    STREAMS.forEach(s=>{
      const o=document.createElement('option');
      o.value=s.id; o.textContent=s.label; stream.appendChild(o);
    });
    const both=document.createElement('option');
    both.value='Arts+Science'; both.textContent='Arts and Science'; stream.appendChild(both);
  }
}

// ── FILTERS ──
function applyFilters(){
  filters.subj=document.getElementById('f-subj').value;
  filters.stream=document.getElementById('f-stream').value;
  filters.search=document.getElementById('f-search').value;
  filters.noExam=document.getElementById('f-noexam').checked;
  filters.newer=document.getElementById('f-new').checked;
  renderExplore();
}
