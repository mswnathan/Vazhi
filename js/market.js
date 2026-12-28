// Vazhi — Salaries and trends (#market)
// Data: data/market.js (TRENDING_COURSES, SALARY_DATA, OPPORTUNITIES)

function renderMarket(){
  document.getElementById('market-trending').innerHTML=TRENDING_COURSES.map(t=>
    `<li><div><span><strong>${pgEsc(t.name)}</strong><small>${pgEsc(t.why)}</small></span></div></li>`).join('');

  // Plain bars: one row per field, the bar drawn to the top of its pay range
  const maxSal=Math.max(...SALARY_DATA.map(s=>s.max));
  document.getElementById('sal-chart').innerHTML='<ul class="kv-rows kv-bars">'+SALARY_DATA.map(s=>
    `<li><div><span><strong>${pgEsc(s.field)}</strong><small>${pgEsc(s.label)}</small></span><i style="--w:${Math.round((s.max/maxSal)*100)}%" aria-hidden="true"></i></div></li>`).join('')+'</ul>';

  document.getElementById('opp-grid').innerHTML=OPPORTUNITIES.map(o=>
    `<li><div><span><strong>${pgEsc(o.field)}</strong><small>${pgEsc(o.reason)}</small><small class="kv-tag">Room to grow: ${o.score} out of 5</small></span></div></li>`).join('');
}
