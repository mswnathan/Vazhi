// Vazhi — Shared page shell
// One header, More menu, footer and phone bottom bar for every page.
// Put <script src="js/shell.js"></script> first inside <body>: it draws the
// header there and adds the footer and bottom bar once the page has loaded.

// The site is in English for now. The Tamil text stays in the data files; set
// this to true to bring back the Know Yourself language button and the Tamil
// meanings in Key terms.
window.VAZHI_TAMIL = false;

(function () {
  const onApp = /\/explore(\.html)?$/.test(location.pathname);
  const APP = onApp ? '' : 'explore.html';
  const onHome = /(\/|\/index(\.html)?)$/.test(location.pathname);
  const LOGO = 'images/logo/kalvi-vazhi-horizontal';

  const MAIN = [
    ['careers', 'Careers'], ['courses', 'Courses'],
    ['colleges', 'Colleges'], ['exams', 'Exams'],
  ];
  const MORE = [
    ['Explore', onApp ? '#explore' : 'explore.html'],
    ['Exam dates', APP + '#dates'],
    ['Month by month', APP + '#months'],
    ['Application checklist', APP + '#checklist'],
    ['Government job exams', APP + '#govt-jobs'],
    ['Know Yourself', APP + '#know-yourself'],
    ['After your degree', APP + '#after-ug'],
    ['Scholarships', APP + '#scholarships'],
    ['Internships', APP + '#internships'],
    ['Salaries and trends', APP + '#market'],
    ['Exam landscape', 'exam-reference.html'],
    ['Key terms', APP + '#key-terms'],
    ['My shortlist', 'dashboard.html'],
    ['About', 'about.html'],
  ];
  const FOOT = [
    ['Scholarships', APP + '#scholarships'], ['For parents', 'index.html#parents'],
    ['For teachers', 'index.html#teachers'], ['About', 'about.html'],
    ['Contact', 'about.html#contact'], ['Privacy', 'privacy.html'],
  ];

  const ICON = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"></circle><path d="M13.5 13.5L18 18"></path></svg>';
  const link = (label, href, key) => `<a href="${href}"${key ? ` data-nav="${key}"` : ''}>${label}</a>`;
  const mainLinks = MAIN.map(([k, t]) => link(t, APP + '#' + k, k)).join('');

  document.currentScript.insertAdjacentHTML('beforebegin', `
<a class="kv-skip" href="#kv-main" onclick="VazhiShell.skip(event)">Skip to content</a>
<header class="kv-header">
  <div class="kv-bar">
    <a class="kv-logo" href="index.html"><img src="${LOGO}.svg" alt="Kalvi Vazhi, home"></a>
    <nav class="kv-nav" aria-label="Main">${mainLinks}</nav>
    <button type="button" class="kv-more-btn" id="kv-more-btn" aria-expanded="false" aria-controls="kv-more">More</button>
    <span class="kv-gap"></span>
    <button type="button" class="kv-search-btn" id="kv-search-btn" aria-label="Search" aria-expanded="false" aria-controls="kv-search">${ICON}</button>
    <form class="kv-search" id="kv-search" role="search">
      <label for="kv-q" class="kv-search-ico" aria-label="Search">${ICON}</label>
      <input id="kv-q" type="search" placeholder="Search" autocomplete="off" role="combobox"
             aria-expanded="false" aria-controls="kv-suggest" aria-autocomplete="list">
      <div class="kv-suggest" id="kv-suggest" role="listbox" aria-label="Suggestions" hidden></div>
    </form>
  </div>
  <div class="kv-more" id="kv-more" hidden>
    <nav class="kv-more-in" aria-label="More pages">${MORE.map(([t, h]) => link(t, h)).join('')}<span id="kv-auth"></span></nav>
  </div>
</header>`);

  const $ = id => document.getElementById(id);

  function setMore(open) {
    $('kv-more').hidden = !open;
    $('kv-more-btn').setAttribute('aria-expanded', String(open));
  }
  function setSearch(open) {
    document.querySelector('.kv-header').classList.toggle('kv-searching', open);
    $('kv-search-btn').setAttribute('aria-expanded', String(open));
    if (open) $('kv-q').focus();
  }
  $('kv-more-btn').addEventListener('click', () => { setSearch(false); setMore($('kv-more').hidden); });
  $('kv-search-btn').addEventListener('click', () => {
    setMore(false); setSearch(!document.querySelector('.kv-header').classList.contains('kv-searching'));
  });
  $('kv-more').addEventListener('click', e => { if (e.target.closest('a')) setMore(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.kv-header')) { setMore(false); setSearch(false); } });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || $('kv-more').hidden) return;
    setMore(false); $('kv-more-btn').focus();
  });

  // Mark where the visitor is, in both the header and the bottom bar.
  function setActive(key) {
    document.querySelectorAll('[data-nav]').forEach(a => {
      if (a.dataset.nav === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', `
<footer class="kv-footer"><div class="kv-foot-in">
  <img src="${LOGO}-reversed.svg" alt="Kalvi Vazhi" loading="lazy">
  <nav aria-label="Footer">${FOOT.map(([t, h]) => link(t, h)).join('')}</nav>
</div></footer>
<nav class="kv-tabs" aria-label="Main, bottom bar">${link('Home', 'index.html', 'home')}${mainLinks}</nav>`);
    if (onHome) setActive('home');
  });

  window.VazhiShell = {
    onApp, setActive,
    closeSearch: () => setSearch(false),
    skip(e) {
      e.preventDefault();
      const m = document.querySelector('main, .main');
      if (m) { m.tabIndex = -1; m.focus(); m.scrollIntoView(); }
    },
  };
})();
