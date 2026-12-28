// Vazhi — Entrance Exams Tab (Tab 2 in new order)
// Render, filter and toggle logic for exam cards

// One ruled row per exam: name, what it stands for, and when to act.
// The full record is on the exam page (examPage in js/pages.js).
function examRow(e, pg){
  return `<li><a href="#${pg?'pg-exam':'exam'}/${vzSlug(e.name)}"><span><strong>${pgEsc(e.name)}</strong><small>${pgEsc(e.full)}</small><small class="kv-tag">${pgEsc(examWhenShort(e))}</small></span><b aria-hidden="true">→</b></a></li>`;
}
function examSections(groups, keep, pg){
  let total=0, html='';
  groups.forEach(g=>{
    const list=g.exams.filter(keep);
    if(!list.length) return;
    total+=list.length;
    html+=`<section class="kv-sec"><h2>${pgEsc(g.label)}</h2><ul class="kv-rows kv-rows-2">${list.map(e=>examRow(e,pg)).join('')}</ul></section>`;
  });
  return {total, html:html||'<p class="kv-sec">No exam matches all of these. Clear a filter to see more.</p>'};
}
const examCount=n=>n===1?'1 exam':`${n} exams`;

function renderExams(){
  const lvl=document.getElementById('ef-level').value;
  const stream=document.getElementById('ef-stream').value;
  const subj=document.getElementById('ef-subj').value;
  const search=document.getElementById('ef-search').value.toLowerCase().trim();
  const {total,html}=examSections(EXAM_GROUPS.filter(g=>!stream||g.id===stream), e=>
    (!lvl||e.level===lvl) && (!subj||e.subjects.includes(subj)||e.subjects.includes('Any')) &&
    (!search||(e.name+' '+e.full+' '+e.body+' '+e.for+' '+(e.note||'')).toLowerCase().includes(search)));
  document.getElementById('exam-out').innerHTML=html;
  document.getElementById('exam-stats-bar').textContent=examCount(total);
}

function resetExamFilters(){
  ['ef-level','ef-stream','ef-subj','ef-search'].forEach(id=>document.getElementById(id).value='');
  renderExams();
}

// ── POPULATE EXAM FILTER DROPDOWNS ──
const EXAM_LEVEL_LABELS={
  National:'National', State:'State', Private:'Private university',
  Institute:'One institute or university', Professional:'Professional body'
};
const EXAM_SUBJ_LABELS={
  'PCM':'PCM','PCM+CS':'PCM + CS','PCB':'PCB','PCMB':'PCMB',
  'Commerce':'Commerce','Arts':'Arts'
};
const EXAM_SUBJ_ORDER=['PCM','PCM+CS','PCB','PCMB','Commerce','Arts'];

function populateExamDropdowns(){
  // Level — collect unique levels from data in display order
  const levelSel=document.getElementById('ef-level');
  if(levelSel&&levelSel.options.length<=1){
    const seen=new Set();
    EXAM_GROUPS.forEach(g=>g.exams.forEach(e=>seen.add(e.level)));
    Object.keys(EXAM_LEVEL_LABELS).filter(l=>seen.has(l)).forEach(l=>{
      const o=document.createElement('option');
      o.value=l; o.textContent=EXAM_LEVEL_LABELS[l]; levelSel.appendChild(o);
    });
  }
  // Stream — from EXAM_GROUPS order
  const streamSel=document.getElementById('ef-stream');
  if(streamSel&&streamSel.options.length<=1){
    EXAM_GROUPS.forEach(g=>{
      const o=document.createElement('option');
      o.value=g.id; o.textContent=g.label; streamSel.appendChild(o);
    });
  }
  // Subjects
  const subjSel=document.getElementById('ef-subj');
  if(subjSel&&subjSel.options.length<=1){
    EXAM_SUBJ_ORDER.forEach(v=>{
      const o=document.createElement('option');
      o.value=v; o.textContent=EXAM_SUBJ_LABELS[v]||v; subjSel.appendChild(o);
    });
  }
}
