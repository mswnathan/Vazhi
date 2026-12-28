// Vazhi — Record lookups shared by the college list, detail pages, search and shortlist
// No page code here: only functions that read the data files.

// "Become a Doctor" → "Doctor", for page headings and search.
function careerTitle(c){ return c.title.replace(/^Become an? /i,''); }

function allColleges(){
  return [...COLLEGES,
    ...(typeof COLLEGES_KA!=='undefined'?COLLEGES_KA:[]),
    ...(typeof COLLEGES_KL!=='undefined'?COLLEGES_KL:[]),
    ...(typeof COLLEGES_AP!=='undefined'?COLLEGES_AP:[]),
    ...(typeof COLLEGES_TS!=='undefined'?COLLEGES_TS:[]),
    ...(typeof COLLEGES_MH!=='undefined'?COLLEGES_MH:[]),
    ...(typeof COLLEGES_DL!=='undefined'?COLLEGES_DL:[]),
    ...(typeof COLLEGES_RJ!=='undefined'?COLLEGES_RJ:[]),
    ...(typeof COLLEGES_WB!=='undefined'?COLLEGES_WB:[]),
    ...(typeof COLLEGES_UP!=='undefined'?COLLEGES_UP:[]),
    ...(typeof COLLEGES_BR!=='undefined'?COLLEGES_BR:[]),
    ...(typeof COLLEGES_GJ!=='undefined'?COLLEGES_GJ:[]),
    ...(typeof COLLEGES_MP!=='undefined'?COLLEGES_MP:[]),
    ...(typeof COLLEGES_PB!=='undefined'?COLLEGES_PB:[]),
    ...(typeof COLLEGES_CH!=='undefined'?COLLEGES_CH:[]),
    ...(typeof COLLEGES_AS!=='undefined'?COLLEGES_AS:[]),
    ...(typeof COLLEGES_OD!=='undefined'?COLLEGES_OD:[]),
    ...(typeof COLLEGES_UK!=='undefined'?COLLEGES_UK:[]),
    ...(typeof COLLEGES_JH!=='undefined'?COLLEGES_JH:[]),
    ...(typeof COLLEGES_HR!=='undefined'?COLLEGES_HR:[]),
    ...(typeof COLLEGES_HP!=='undefined'?COLLEGES_HP:[]),
    ...(typeof COLLEGES_JK!=='undefined'?COLLEGES_JK:[]),
    ...(typeof COLLEGES_GA!=='undefined'?COLLEGES_GA:[]),
    ...(typeof COLLEGES_CG!=='undefined'?COLLEGES_CG:[]),
    ...(typeof COLLEGES_NE!=='undefined'?COLLEGES_NE:[])];
}

// ── COLLEGE IDS ──────────────────────────────────────────────────────────
// One ID per college, used for the shortlist and for page addresses.
// The base ID comes from the short name. Different colleges can share a short
// name (IITM is both IIT Madras and IIT Mandi), so when a base is used in more
// than one state, the state is added: "iitm-tamil-nadu". Records for the same
// base in the same state are the same institution and keep one ID.
function vzSlug(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); }
function collegeBaseId(c){ return (c.short||c.name).toLowerCase().replace(/[^a-z0-9]+/g,'-'); }

let _collegeIndex=null;
function _getCollegeIndex(){
  if(_collegeIndex) return _collegeIndex;
  const states={}, byId={};
  const ug=allColleges(), pg=typeof PG_COLLEGES!=='undefined'?PG_COLLEGES:[];
  [...ug,...pg].forEach(c=>{ const b=collegeBaseId(c); (states[b]=states[b]||new Set()).add(c.state); });
  _collegeIndex={states,byId};
  ug.forEach(c=>{ const id=collegeId(c); byId[id]=byId[id]||{}; if(!byId[id].ug) byId[id].ug=c; });
  pg.forEach(c=>{ const id=collegeId(c); byId[id]=byId[id]||{}; if(!byId[id].pg) byId[id].pg=c; });
  return _collegeIndex;
}
function collegeId(c){
  const b=collegeBaseId(c), st=_getCollegeIndex().states[b];
  return st&&st.size>1 ? b+'-'+vzSlug(c.state) : b;
}
// {ug, pg} records for an ID, or null.
function collegeById(id){ return _getCollegeIndex().byId[id]||null; }

// Shortlists saved before the IDs were corrected hold the shared ID. The state
// stored with it settles which college was meant; with no state, keep them all.
function resolveSavedCollegeId(savedId,state){
  const st=_getCollegeIndex().states[savedId];
  if(!st||st.size<2) return [savedId];
  if(state&&st.has(state)) return [savedId+'-'+vzSlug(state)];
  return [...st].map(s=>savedId+'-'+vzSlug(s));
}
