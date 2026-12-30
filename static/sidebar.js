// ── Side panel (laptop screens) ──
(() => {
  const ITEMS = [
    ['Learn', 'explorePage', () => openExplore()],
    ['Roadmap', 'roadmapPage', () => openRoadmap()],
    ['Code Games', 'gamesPage', () => openGames()],
    ['Playground', 'playgroundPage', () => openPlayground()],
    ['My Progress', 'dashboardPage', () => openDashboard()],
    ['Certificates', 'certPage', () => openCertificates()],
    ['Account', 'accountPage', () => openAccount()],
    ['Home', 'landingPage', () => showPage('landingPage')],
  ];
  const bar = document.createElement('aside');
  bar.id = 'sideBar';
  bar.innerHTML = '<div class="sb-logo">CS Tutor AI</div>';
  ITEMS.forEach(([name, page, go]) => {
    const b = bar.appendChild(document.createElement('button'));
    b.textContent = name;
    b.dataset.page = page;
    b.onclick = go;
  });
  document.body.appendChild(bar);

  const update = id => {
    document.body.classList.toggle('has-sidebar', !!auth.token && id !== 'landingPage');
    const current = ITEMS.some(i => i[1] === id) ? id : 'explorePage';
    bar.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.page === current));
  };
  const before = showPage;
  showPage = id => { before(id); update(document.querySelector('.page.active')?.id); };
  update(document.querySelector('.page.active')?.id);
})();