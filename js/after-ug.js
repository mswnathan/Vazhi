// Vazhi — After UG Tab
// Renders pathway cards with filter logic
// Also hosts PG Exams and PG Universities sub-panels (moved here from Courses & Exams / Colleges)

// ── Postgraduate exams (#pg-exams) ──────────────────────────────────────
function renderPGExamsForAug(){
  if(typeof PG_EXAM_GROUPS==='undefined') return;
  const stream=document.getElementById('aug-pg-ef-stream').value;
  const search=document.getElementById('aug-pg-ef-search').value.toLowerCase().trim();
  const {total,html}=examSections(PG_EXAM_GROUPS.filter(g=>!stream||g.id===stream), e=>!search||
    (e.name+' '+e.full+' '+e.body+' '+(e.for||'')+' '+(e.note||'')+' '+(e.papers||[]).map(p=>p.name+' '+p.topics.join(' ')).join(' ')).toLowerCase().includes(search), true);
  document.getElementById('aug-pg-exam-out').innerHTML=html;
  document.getElementById('aug-pg-exam-stats').textContent=examCount(total);
}
function resetAugPGExamFilters(){
  ['aug-pg-ef-stream','aug-pg-ef-search'].forEach(id=>document.getElementById(id).value='');
  renderPGExamsForAug();
}

// ── Postgraduate colleges (#pg-colleges) ────────────────────────────────
function renderPGCollegesForAug(){
  if(typeof PG_COLLEGES==='undefined') return;
  const type=document.getElementById('aug-pg-cf-type').value;
  const stream=document.getElementById('aug-pg-cf-stream').value;
  const search=document.getElementById('aug-pg-cf-search').value.toLowerCase().trim();
  const list=PG_COLLEGES.filter(c=>(!type||c.type===type||(type==='Deemed'&&c.type==='INI')) &&
    (!stream||(c.streams||[]).includes(stream)) &&
    (!search||(c.name+' '+c.short+' '+c.district+' '+c.state+' '+c.programGroups.map(g=>g.programs.map(p=>p.name).join(' ')).join(' ')).toLowerCase().includes(search)))
    .sort((a,b)=>colStateRank(a.state)-colStateRank(b.state)||a.state.localeCompare(b.state)||a.name.localeCompare(b.name));
  document.getElementById('aug-col-stats').textContent=list.length===1?'1 college':`${list.length} colleges`;
  document.getElementById('aug-college-out').innerHTML=list.length
    ? '<p class="kv-note">Tamil Nadu and Puducherry first, then other states. A to Z within each.</p><ul class="kv-rows kv-rows-2">'+list.map(c=>{
        const n=c.programGroups.reduce((a,g)=>a+g.programs.length,0);
        const where=c.district===c.state?c.state:`${c.district}, ${c.state}`;
        return `<li><a href="#pg-college/${collegeId(c)}"><span><strong>${pgEsc(c.name)}</strong><small>${pgEsc(where)}. ${pgEsc(PG_TYPE[c.type]||c.type)}</small><small class="kv-tag">${n===1?'1 course':n+' courses'}</small></span><b aria-hidden="true">→</b></a></li>`;
      }).join('')+'</ul>'
    : '<p>No college matches all of these. Clear a filter to see more.</p>';
}

const PG_TYPE_LABELS={Central:'Central government',State:'State government',Deemed:'National importance or deemed',INI:'National importance or deemed'};
const PG_TYPE_ORDER=['Central','State','Deemed','INI'];
const PG_STREAM_LABELS={Engineering:'Engineering',Management:'Management','Arts & Science':'Arts & Science',Medical:'Medical',Law:'Law'};
const AUG_UG_LABELS={'B.Tech/B.E.':'B.Tech or B.E.','B.Sc':'B.Sc','B.A./B.Com':'B.A. or B.Com','MBBS':'MBBS','LLB/LLB(Hons)':'LLB'};
const AUG_UG_ORDER=['B.Tech/B.E.','B.Sc','B.A./B.Com','MBBS','LLB/LLB(Hons)'];

function populateAfterUGFilters(){
  // UG Degree — fixed ordered list
  const ugSel=document.getElementById('aug-ug');
  if(ugSel&&ugSel.options.length<=1){
    AUG_UG_ORDER.forEach(v=>{
      const o=document.createElement('option'); o.value=v; o.textContent=AUG_UG_LABELS[v]||v; ugSel.appendChild(o);
    });
  }
  // Category — from AUG_CATEGORIES
  const catSel=document.getElementById('aug-cat');
  if(catSel&&catSel.options.length<=1){
    AUG_CATEGORIES.forEach(c=>{
      const o=document.createElement('option'); o.value=c.id; o.textContent=c.label; catSel.appendChild(o);
    });
  }
  // PG Exam stream — from PG_EXAM_GROUPS
  const pgStreamSel=document.getElementById('aug-pg-ef-stream');
  if(pgStreamSel&&pgStreamSel.options.length<=1&&typeof PG_EXAM_GROUPS!=='undefined'){
    PG_EXAM_GROUPS.forEach(g=>{
      const o=document.createElement('option'); o.value=g.id; o.textContent=g.label; pgStreamSel.appendChild(o);
    });
  }
}

function populateAugPGFilters(){
  if(typeof PG_COLLEGES==='undefined') return;
  // Type
  const typeSel=document.getElementById('aug-pg-cf-type');
  if(typeSel&&typeSel.options.length<=1){
    const seen=new Set(PG_COLLEGES.map(c=>c.type));
    PG_TYPE_ORDER.filter(t=>seen.has(t)).forEach(t=>{
      const o=document.createElement('option'); o.value=t; o.textContent=PG_TYPE_LABELS[t]||t; typeSel.appendChild(o);
    });
  }
  // Stream
  const streamSel=document.getElementById('aug-pg-cf-stream');
  if(streamSel&&streamSel.options.length<=1){
    const seen=new Set(PG_COLLEGES.flatMap(c=>c.streams||[]));
    Object.keys(PG_STREAM_LABELS).filter(s=>seen.has(s)).forEach(s=>{
      const o=document.createElement('option'); o.value=s; o.textContent=PG_STREAM_LABELS[s]||s; streamSel.appendChild(o);
    });
  }
}

function resetAugPGCollegeFilters(){
  const t=document.getElementById('aug-pg-cf-type'); if(t) t.value='';
  const s=document.getElementById('aug-pg-cf-stream'); if(s) s.value='';
  const q=document.getElementById('aug-pg-cf-search'); if(q) q.value='';
  renderPGCollegesForAug();
}

const AUG_CATEGORIES = [
  { id: 'Higher Education', label: 'Higher study' },
  { id: 'Research',         label: 'Research' },
  { id: 'Government Jobs',  label: 'Government jobs' },
  { id: 'Professional',     label: 'Professional qualifications' },
  { id: 'Study Abroad',     label: 'Study abroad' },
];

// Official sites for exams that have no page of their own (GRE, ICAI and others)
const AUG_EXAM_LINKS = {
  'GATE':'gate.iitm.ac.in',
  'CAT':'iimcat.ac.in',
  'XAT':'xatonline.in',
  'GMAT':'mba.com/gmat',
  'SNAP':'snaptest.org',
  'NMAT':'nmat.org',
  'MAT':'aima.in',
  'IIT JAM':'jam.iitm.ac.in',
  'CUET-PG':'pgcuet.samarth.ac.in',
  'CLAT-PG':'consortiumofnlus.ac.in',
  'AILET-PG':'nludelhi.ac.in',
  'NIMCET':'nimcet.in',
  'TISSNET':'tiss.edu/admissions',
  'CSIR-NET':'csirnet.nta.nic.in',
  'UGC-NET':'ugcnet.nta.nic.in',
  'JEST':'jest.org.in',
  'DBT-JRF':'dbtjrf.co.in',
  'TIFR GS (own exam)':'tifr.res.in',
  'ISRO ICRB':'isro.gov.in/careers',
  'DRDO CEPTAM / SET':'drdo.gov.in',
  'BARC OCES/DGFS':'barc.gov.in',
  'CSIR-NET':'csirnet.nta.nic.in',
  'UPSC CSE (Prelims + Mains + Interview)':'upsc.gov.in',
  'UPSC Engineering Services Examination (ESE / IES)':'upsc.gov.in',
  'UPSC Geologist Examination':'upsc.gov.in',
  'SSC CGL':'ssc.nic.in',
  'SSC CHSL':'ssc.nic.in',
  'SSC MTS':'ssc.nic.in',
  'IBPS PO':'ibps.in',
  'IBPS Clerk':'ibps.in',
  'SBI PO':'sbi.co.in/careers',
  'SBI Clerk':'sbi.co.in/careers',
  'RBI Grade B':'rbi.org.in/careers',
  'NABARD':'nabard.org/careers',
  'GRE':'ets.org/gre',
  'TOEFL / IELTS':'ets.org/toefl',
  'ICAI Foundation':'icai.org',
  'ICAI Intermediate':'icai.org',
  'ICAI Final':'icai.org',
  'ICSI Foundation':'icsi.edu',
  'ICSI Executive':'icsi.edu',
  'ICSI Professional':'icsi.edu',
  'CMA Foundation':'icmai.in',
  'LIC AAO (Life Insurance Corporation)':'licindia.in',
  'GIC Scale Officer (General Insurance Corporation)':'gicofindia.com',
  'NIACL AO / Assistant (New India Assurance)':'newindia.co.in',
  'UIIC AO (United India Insurance)':'uiic.co.in',
};

// ── After your degree (#after-ug): one ruled row per path, page at #pathway/<id> ──
function renderAfterUG() {
  const ugFilter  = document.getElementById('aug-ug').value;
  const catFilter = document.getElementById('aug-cat').value;
  const search    = document.getElementById('aug-search').value.toLowerCase().trim();
  let total = 0, html = '';
  for (const cat of AUG_CATEGORIES) {
    if (catFilter && cat.id !== catFilter) continue;
    const list = AFTER_UG.filter(e => e.category === cat.id &&
      (!ugFilter || e.ugFor.includes(ugFilter) || e.ugFor.includes('Any')) &&
      (!search || (e.name + ' ' + e.field + ' ' + e.exams.join(' ') + ' ' + e.institutes + ' ' + e.careers + ' ' + e.note).toLowerCase().includes(search)));
    if (!list.length) continue;
    total += list.length;
    html += `<section class="kv-sec"><h2>${pgEsc(cat.label)}</h2><ul class="kv-rows kv-rows-2">${list.map(e =>
      `<li><a href="#pathway/${e.id}"><span><strong>${pgEsc(e.name)}</strong><small>${pgEsc(e.field)}. ${pgEsc(e.duration)}</small><small class="kv-tag">${pgEsc((e.exams.length > 1 ? 'Exams: ' : 'Exam: ') + e.exams.join(', '))}</small></span><b aria-hidden="true">→</b></a></li>`).join('')}</ul></section>`;
  }
  document.getElementById('aug-out').innerHTML = html || '<p class="kv-sec">No path matches all of these. Clear a filter to see more.</p>';
  document.getElementById('aug-count').textContent = total === 1 ? '1 path' : `${total} paths`;
}

// ── Reset ─────────────────────────────────────────────────────────────
function resetAfterUGFilters() {
  document.getElementById('aug-ug').value     = '';
  document.getElementById('aug-cat').value    = '';
  document.getElementById('aug-search').value = '';
  renderAfterUG();
}
