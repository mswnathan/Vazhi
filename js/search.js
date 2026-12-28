// Vazhi — Site search
// The small search in the header: careers, courses, colleges and exams.
// Nothing is loaded until the box is used. Pages that already hold the data
// (explore.html) reuse it; other pages fetch only the files they are missing.

(function () {
  const FILES = ['career-guide', 'courses', 'exams', 'pg-exams', 'colleges-tn', 'colleges-ka', 'colleges-kl',
    'colleges-ap', 'colleges-ts', 'colleges-mh', 'colleges-dl', 'colleges-rj', 'colleges-wb',
    'colleges-up', 'colleges-br', 'colleges-gj', 'colleges-mp', 'colleges-pb', 'colleges-ch',
    'colleges-as', 'colleges-od', 'colleges-uk', 'colleges-jh', 'colleges-hr', 'colleges-hp',
    'colleges-jk', 'colleges-ga', 'colleges-cg', 'colleges-ne', 'pg-colleges', 'govt-jobs'];
  const GROUPS = ['Careers', 'Courses', 'Colleges', 'Exams'];
  const MAX_SUGGESTIONS = 7;

  let ready = null, index = null;

  const key = s => String(s || '').toLowerCase().replace(/(\w)\.(?=\w)/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function addScript(src) {
    return new Promise(done => {
      const s = document.createElement('script');
      s.src = src; s.onload = s.onerror = done;
      document.head.appendChild(s);
    });
  }
  function load() {
    if (ready) return ready;
    const have = new Set([...document.scripts].map(s => (s.getAttribute('src') || '').split('?')[0]));
    const need = FILES.map(f => `data/${f}.js`).filter(f => !have.has(f));
    ready = Promise.all(need.map(addScript))
      .then(() => typeof collegeId === 'function' ? null : addScript('js/college-data.js'))
      .then(build);
    return ready;
  }

  function build() {
    const list = [];
    const add = (group, title, sub, href, extra) =>
      list.push({ group, title, sub, href, name: key(title), words: key(title + ' ' + (extra || '')).split(' ') });

    CAREER_MAP.forEach(c => add(0, careerTitle(c), 'Career', 'career/' + c.id, c.keywords.join(' ')));
    STREAMS.forEach(s => s.courses.forEach(c => add(1, c.name, s.label, 'course/' + vzSlug(c.name))));
    const seen = new Set();
    allColleges().forEach(c => {
      const id = collegeId(c);
      if (seen.has(id)) return;
      seen.add(id);
      add(2, c.name, `${c.district}, ${c.state}`, 'college/' + id, `${c.short} ${c.district}`);
    });
    EXAM_GROUPS.forEach(g => g.exams.forEach(e => add(3, e.name, e.full, 'exam/' + vzSlug(e.name), e.full)));
    if (typeof PG_EXAM_GROUPS !== 'undefined')
      PG_EXAM_GROUPS.forEach(g => g.exams.forEach(e => add(3, e.name, e.full + ' (after your degree)', 'pg-exam/' + vzSlug(e.name), e.full)));
    if (typeof GOVT_JOBS !== 'undefined')
      GOVT_JOBS.forEach(j => add(3, j.name, 'Government job exam', 'job/' + j.id, `${j.full} ${j.posts} ${j.group} government job`));
    index = list;
  }

  // Edit distance, stopping once it passes `max`.
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      if (Math.min(...row) > max) return max + 1;
      prev = row;
    }
    return prev[b.length];
  }
  function wordScore(q, words) {
    let best = 0;
    for (const w of words) {
      if (w === q) return 4;
      if (w.startsWith(q)) best = Math.max(best, 3);
      else if (q.length >= 4 && w.includes(q)) best = Math.max(best, 2);
      else if (!best && q.length >= 4) {
        // Forgive one slip in a short word, two in a long one.
        const max = q.length >= 7 ? 2 : 1;
        if (w[0] === q[0] && distance(q, w, max) <= max) best = 1;
      }
    }
    return best;
  }
  function find(text) {
    const q = key(text);
    if (q.length < 2 || !index) return [];
    const parts = q.split(' ').filter(w => !/^(a|an|the|to|be|become|want|i|how|in|of)$/.test(w));
    if (!parts.length) return [];
    const hits = [];
    index.forEach(it => {
      let score = 0;
      for (const p of parts) {
        const s = wordScore(p, it.words);
        if (!s) return;
        score += s;
      }
      score /= parts.length;
      if (it.name === q) score += 6;
      else if (it.name.startsWith(q)) score += 3;
      else if ((' ' + it.name).includes(' ' + q)) score += 1.5;
      hits.push({ it, score: score - it.group * 0.1 });
    });
    hits.sort((a, b) => b.score - a.score || a.it.name.length - b.it.name.length);
    // Spelling guesses only when nothing matched properly.
    const sure = hits.filter(h => h.score >= 1.6);
    return (sure.length ? sure : hits).map(h => h.it);
  }

  // ── Suggestions under the box ─────────────────────────────────────────
  const input = document.getElementById('kv-q');
  const box = document.getElementById('kv-suggest');
  const form = document.getElementById('kv-search');
  let picked = -1;
  const url = href => (window.VazhiShell.onApp ? '' : 'explore.html') + '#' + href;

  function close() { box.hidden = true; box.innerHTML = ''; picked = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
  function draw() {
    const text = input.value;
    if (key(text).length < 2) return close();
    if (!index) { load().then(() => { if (input.value === text) draw(); }); return; }
    const hits = find(text).slice(0, MAX_SUGGESTIONS);
    picked = -1;
    box.innerHTML = hits.length
      ? hits.map((h, i) => `<a role="option" id="kv-s${i}" aria-selected="false" tabindex="-1" href="${esc(url(h.href))}"><strong>${esc(h.title)}</strong><span>${esc(GROUPS[h.group].replace(/s$/, ''))}${h.group === 0 ? '' : ' · ' + esc(h.sub)}</span></a>`).join('')
      : '<p>Nothing found. Try a shorter word.</p>';
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }
  function pick(n) {
    const opts = [...box.querySelectorAll('a')];
    if (!opts.length) return;
    picked = (n + opts.length) % opts.length;
    opts.forEach((o, i) => o.setAttribute('aria-selected', String(i === picked)));
    opts[picked].scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', opts[picked].id);
  }
  input.addEventListener('focus', load);
  input.addEventListener('input', draw);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); pick(picked + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); pick(picked < 0 ? -1 : picked - 1); }
    else if (e.key === 'Escape') { close(); window.VazhiShell.closeSearch(); }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const opt = picked >= 0 && box.querySelectorAll('a')[picked];
    const text = input.value.trim();
    if (!opt && key(text).length < 2) return;
    const to = opt ? opt.getAttribute('href') : url('search=' + encodeURIComponent(text));
    done(); location.href = to;
  });
  box.addEventListener('click', e => { if (e.target.closest('a')) done(); });
  document.addEventListener('click', e => { if (!e.target.closest('#kv-search')) close(); });
  function done() { close(); input.value = ''; input.blur(); window.VazhiShell.closeSearch(); }

  window.VazhiSearch = { load, find, GROUPS };
})();
