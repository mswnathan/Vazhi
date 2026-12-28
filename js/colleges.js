// Vazhi — Colleges list (#colleges) and the switch to the rank predictor
// allColleges(), collegeId() and the shortlist ID rules are in js/college-data.js

// ── Group 3: mode string constants ──────────────────────────────────────
const COL_MODE_UG        = 'ug';
const COL_MODE_PREDICTOR = 'predictor';


let collegeMode=COL_MODE_UG;
let showSavedOnly=false;

function setCollegeMode(mode){
  collegeMode=mode===COL_MODE_PREDICTOR?mode:COL_MODE_UG;
  const pred=collegeMode===COL_MODE_PREDICTOR;
  document.getElementById('col-panel-list').style.display=pred?'none':'';
  document.getElementById('col-panel-predictor').style.display=pred?'':'none';
  if(pred) loadPredictorData(); else renderColleges();
  if(typeof syncAddress==='function') syncAddress();
}

populateExamFilter();
updateDistrictFilter();

const COL_FIRST_STATES=['Tamil Nadu','Puducherry'];
const COL_ALL='all';
const COL_TYPE_LABELS={Central:'Central Government',State:'State Government',Aided:'Government Aided',Deemed:'Deemed University'};
const COL_TYPE_ORDER=['Central','State','Aided','Deemed'];
const COL_STREAM_LABELS={Engineering:'Engineering & Technology',Medical:'Medical & Health','Arts & Science':'Arts & Science',Law:'Law',Management:'Management',Design:'Design & Architecture',Agriculture:'Agriculture, Fisheries & Vet',Education:'Education'};

function populateCollegeFilters(){
  const colleges=allColleges();
  // State
  const stateSel=document.getElementById('cf-state');
  if(stateSel&&stateSel.options.length<=1){
    // Tamil Nadu and Puducherry first, then the whole country, then every other state
    const states=[...new Set(colleges.map(c=>c.state))].sort();
    const add=(el,v,t)=>{const o=document.createElement('option'); o.value=v; o.textContent=t||v; el.appendChild(o);};
    COL_FIRST_STATES.filter(s=>states.includes(s)).forEach(s=>add(stateSel,s));
    add(stateSel,COL_ALL,'All of India');
    const other=document.createElement('optgroup'); other.label='Other states';
    states.filter(s=>!COL_FIRST_STATES.includes(s)).forEach(s=>add(other,s));
    stateSel.appendChild(other);
  }
  // Type
  const typeSel=document.getElementById('cf-type');
  if(typeSel&&typeSel.options.length<=1){
    const seen=new Set(colleges.map(c=>c.type));
    COL_TYPE_ORDER.filter(t=>seen.has(t)).forEach(t=>{
      const o=document.createElement('option'); o.value=t; o.textContent=COL_TYPE_LABELS[t]||t; typeSel.appendChild(o);
    });
  }
  // Stream
  const streamSel=document.getElementById('cf-stream');
  if(streamSel&&streamSel.options.length<=1){
    const seen=new Set(colleges.flatMap(c=>c.streams||[]));
    Object.keys(COL_STREAM_LABELS).filter(s=>seen.has(s)).forEach(s=>{
      const o=document.createElement('option'); o.value=s; o.textContent=COL_STREAM_LABELS[s]||s; streamSel.appendChild(o);
    });
  }
}

// Set of every real exam name from EXAM_GROUPS/PG_EXAM_GROUPS, built once and cached.
// Checked before the generic drop-pattern in normalizeExam() so real exams whose name
// happens to match "<Word> Entrance/CET/counselling" (NIFT Entrance, MHT CET, HP CET…)
// aren't mistaken for placeholder text and dropped.
// A plain hoisted function (not const/let) so it's safe to call from populateExamFilter(),
// which runs at the top of this file before this declaration's line position.
function getExamNameSet(){
  if(getExamNameSet._cache) return getExamNameSet._cache;
  var s=new Set();
  (typeof EXAM_GROUPS!=='undefined'?EXAM_GROUPS:[]).forEach(g=>g.exams.forEach(e=>s.add(e.name)));
  (typeof PG_EXAM_GROUPS!=='undefined'?PG_EXAM_GROUPS:[]).forEach(g=>g.exams.forEach(e=>s.add(e.name)));
  getExamNameSet._cache=s;
  return s;
}

// Normalize one raw exam fragment to a canonical label, or null to drop it.
// Strips parenthetical qualifiers, "+ X" suffixes, em-dash trailing clauses,
// normalizes CUET-UG/NEET-UG hyphenation, and drops bare "<state-or-word> Merit/Entrance/CET/counselling" fragments.
function normalizeExam(raw){
  let t=raw.trim();
  t=t.replace(/\s*\([^)]*\)\s*/g,' ').trim();
  t=t.replace(/\s*\+.*$/,'').trim();
  t=t.replace(/\s*[—–]\s*.+$/,'').trim();
  t=t.replace(/\bCUET-UG\b/gi,'CUET UG')
     .replace(/\bNEET-UG\b/gi,'NEET UG')
     .replace(/\bNEET-PG\b/gi,'NEET PG');
  t=t.replace(/\s+/g,' ').trim();
  if(!t) return null;
  if(getExamNameSet().has(t)) return t;
  if(/^[A-Za-z]+\s+(Merit|Entrance|CET|counselling|counseling)$/i.test(t)) return null;
  if(/^(Entrance|Entrance Test|Audition|Interview|Test)$/i.test(t)) return null;
  if(/^Merit$/i.test(t)) return 'Merit (Class 12)';
  return t;
}

function programExams(p){
  return p.exam.split('/').map(e=>normalizeExam(e)).filter(Boolean);
}

function populateExamFilter(){
  const sel=document.getElementById('cf-exam');
  if(!sel) return;
  const stateEl=document.getElementById('cf-state');
  const state=stateEl?stateEl.value:'';
  const prev=sel.value;
  const examSet=new Set();
  allColleges().filter(c=>!state||state===COL_ALL||c.state===state).forEach(c=>{
    c.programGroups.forEach(g=>{
      g.programs.forEach(p=>{
        programExams(p).forEach(e=>examSet.add(e));
      });
    });
  });
  while(sel.options.length>1) sel.remove(1);
  [...examSet].sort().forEach(exam=>{
    const opt=document.createElement('option');
    opt.value=exam; opt.textContent=exam;
    sel.appendChild(opt);
  });
  sel.value=examSet.has(prev)?prev:'';
}

// ── College list ── Nothing is listed until the student says where or what.
// Tamil Nadu and Puducherry come first, then other states, A to Z within each.
let colShown=20;
const COL_STEP=20;
function colFilter(){ colShown=COL_STEP; renderColleges(); }
function colMore(){ colShown+=COL_STEP; renderColleges(); }
// From an exam page: the Colleges route clears its filters, then applies this exam
let colPendingExam='';
function colExam(name){ colPendingExam=name; }
function colPickState(s){ document.getElementById('cf-state').value=s; updateDistrictFilter(); populateExamFilter(); colFilter(); return false; }
const colStateRank=s=>{const i=COL_FIRST_STATES.indexOf(s); return i<0?COL_FIRST_STATES.length:i;};
function colRow(c){
  const exams=[...new Set(c.programGroups.flatMap(g=>g.programs.flatMap(programExams)))].slice(0,3);
  const n=c.programGroups.reduce((a,g)=>a+g.programs.length,0);
  const where=c.district===c.state?c.state:`${c.district}, ${c.state}`;
  return `<li><a href="#college/${collegeId(c)}"><span><strong>${pgEsc(c.name)}</strong><small>${pgEsc(where)}. ${pgEsc(PG_TYPE[c.type]||c.type)}</small><small class="kv-tag">${n===1?'1 course':n+' courses'}${exams.length?'. Admission through '+pgEsc(exams.join(', ')):''}</small></span><b aria-hidden="true">→</b></a></li>`;
}

async function renderColleges(){
  const state=document.getElementById('cf-state').value;
  const type=document.getElementById('cf-type').value;
  const stream=document.getElementById('cf-stream').value;
  const exam=document.getElementById('cf-exam').value;
  const district=document.getElementById('cf-district').value;
  const search=document.getElementById('cf-search').value.toLowerCase().trim();
  document.getElementById('cf-district-wrap').hidden=!state||state===COL_ALL;
  const total=allColleges().length;
  document.getElementById('col-total').textContent=`More than ${Math.floor(total/10)*10} undergraduate colleges.`;
  const out=document.getElementById('college-out'), count=document.getElementById('col-count');

  if(!state&&!stream&&!type&&!exam&&!search&&!showSavedOnly){
    count.textContent='';
    out.innerHTML=`<p>Choose where and what you want to study. Or start with:</p>
      <ul class="kv-rows kv-rows-2">${[...COL_FIRST_STATES,COL_ALL].map(s=>{
        const n=s===COL_ALL?total:allColleges().filter(c=>c.state===s).length;
        return `<li><a href="#colleges" onclick="return colPickState('${s}')"><span><strong>${s===COL_ALL?'All of India':s}</strong><small>${n} colleges</small></span><b aria-hidden="true">→</b></a></li>`;
      }).join('')}</ul>`;
    return;
  }

  const savedSet=showSavedOnly && window.VazhiAuth ? await VazhiAuth.getSavedIds() : null;
  const filtered=allColleges().filter(c=>{
    const sm=!state||state===COL_ALL||c.state===state;
    const tm=!type||c.type===type;
    const stm=!stream||c.streams.some(s=>s.toLowerCase().includes(stream.toLowerCase()));
    const em=!exam||c.programGroups.some(g=>g.programs.some(p=>programExams(p).includes(exam)));
    const dm=!district||c.district===district;
    const srch=!search||(c.name+' '+c.short+' '+c.district+' '+c.state+' '+c.programGroups.map(g=>g.programs.map(p=>p.name).join(' ')).join(' ')).toLowerCase().includes(search);
    const savedMatch=!savedSet||savedSet.has(collegeId(c));
    return sm&&tm&&stm&&em&&dm&&srch&&savedMatch;
  }).sort((a,b)=>colStateRank(a.state)-colStateRank(b.state)||a.state.localeCompare(b.state)||a.name.localeCompare(b.name));

  if(!filtered.length){
    count.textContent='';
    out.innerHTML=showSavedOnly
      ? '<p>No saved colleges yet. Open a college and choose Save to add it to your shortlist.</p>'
      : '<p>No college matches all of these. Clear a filter to see more.</p>';
    return;
  }
  const states=new Set(filtered.map(c=>c.state)).size;
  count.textContent=filtered.length===1?'1 college':`${filtered.length} colleges`;
  out.innerHTML=(states>1?'<p class="kv-note">Tamil Nadu and Puducherry first, then other states. A to Z within each.</p>':'')+
    `<ul class="kv-rows kv-rows-2">${filtered.slice(0,colShown).map(colRow).join('')}</ul>`+
    (filtered.length>colShown?`<p class="kv-sec"><button type="button" class="kv-btn" onclick="colMore()">Show ${Math.min(COL_STEP,filtered.length-colShown)} more</button> <span class="kv-note">Showing ${colShown} of ${filtered.length}</span></p>`:'');
}

async function vzToggleSaveCollege(btn){
  if(window.VazhiAuth && VazhiAuth.isConfigured() && !VazhiAuth.getUser()){
    VazhiAuth.openModal('signin');
    return;
  }
  const college=JSON.parse(decodeURIComponent(btn.dataset.saveCollege));
  const nowSaved=await VazhiAuth.toggleSaved(college);
  btn.classList.toggle('saved',nowSaved);
  btn.textContent=nowSaved?'Saved':'Save';
  vzUpdateShortlistToggle();
  if(showSavedOnly && collegeMode===COL_MODE_UG) colFilter();
}

async function vzRefreshSavedButtons(){
  if(!window.VazhiAuth) return;
  const ids=await VazhiAuth.getSavedIds();
  document.querySelectorAll('.vz-save-btn[data-save-id]').forEach(b=>{
    const saved=ids.has(b.dataset.saveId);
    b.classList.toggle('saved',saved);
    b.textContent=saved?'Saved':'Save';
  });
  vzUpdateShortlistToggle();
}

async function vzUpdateShortlistToggle(){
  const btn=document.getElementById('cf-shortlist-toggle');
  if(!btn||!window.VazhiAuth) return;
  const ids=await VazhiAuth.getSavedIds();
  btn.querySelector('.vz-shortlist-count').textContent=ids.size;
  btn.classList.toggle('saved',showSavedOnly);
  btn.setAttribute('aria-pressed',showSavedOnly);
}

function vzToggleShortlist(){
  showSavedOnly=!showSavedOnly;
  vzUpdateShortlistToggle();
  if(collegeMode===COL_MODE_UG) colFilter();
}

if(window.VazhiAuth) VazhiAuth.onAuthChange(()=>vzRefreshSavedButtons());
else document.addEventListener('DOMContentLoaded',()=>{ if(window.VazhiAuth) VazhiAuth.onAuthChange(()=>vzRefreshSavedButtons()); });

function updateDistrictFilter(){
  const state=document.getElementById('cf-state').value;
  const sel=document.getElementById('cf-district');
  const prev=sel.value;
  while(sel.options.length>1) sel.remove(1);
  const districts=[...new Set(
    allColleges()
      .filter(c=>!state||state===COL_ALL||c.state===state)
      .map(c=>c.district)
  )].sort();
  districts.forEach(d=>{
    const opt=document.createElement('option');
    opt.value=d; opt.textContent=d;
    sel.appendChild(opt);
  });
  sel.value=districts.includes(prev)?prev:'';
}

function resetCollegeFilters(){
  ['cf-state','cf-type','cf-stream','cf-exam','cf-district'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('cf-search').value='';
  showSavedOnly=false;
  vzUpdateShortlistToggle();
  populateExamFilter();
  updateDistrictFilter();
  colFilter();
}

