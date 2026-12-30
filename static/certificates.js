// ── Certificates: one for each finished roadmap stage ──
(() => {
  const page = document.createElement('section');
  page.id = 'certPage';
  page.className = 'page';
  document.body.appendChild(page);

  const progress = stage => {
    const ids = roadChapters(stage.id);
    const done = ids.filter(id => chapterPercent(id) === 100).length;
    return { done, total: ids.length, complete: ids.length > 0 && done === ids.length };
  };

  function download(stage) {
    const name = document.getElementById('certName').value.trim();
    if (!name) return showToast('Type your name first');
    const c = document.createElement('canvas');
    c.width = 1400;
    c.height = 990;
    const x = c.getContext('2d');
    x.fillStyle = '#0b1426';
    x.fillRect(0, 0, 1400, 990);
    x.strokeStyle = '#22e4f5';
    x.lineWidth = 8;
    x.strokeRect(40, 40, 1320, 910);
    x.textAlign = 'center';
    const write = (text, y, size, color = '#e6f1ff') => {
      x.fillStyle = color;
      x.font = `${size}px Georgia, serif`;
      x.fillText(text, 700, y, 1200);
    };
    write('CS Tutor AI', 170, 42, '#22e4f5');
    write('Certificate of Completion', 290, 68);
    write('This certifies that', 400, 30, '#94a3b8');
    write(name, 500, 76, '#22e4f5');
    write('has completed all chapters in', 600, 30, '#94a3b8');
    write(stage.name, 690, 56);
    write(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 840, 28, '#94a3b8');
    const a = document.createElement('a');
    a.download = `certificate-${stage.id}.png`;
    a.href = c.toDataURL('image/png');
    a.click();
  }

  window.openCertificates = () => {
    page.innerHTML = `
      <nav class="topbar">
        <button class="back-btn" onclick="openExplore()">← Categories</button>
        <div class="topbar-title"><h2>Certificates</h2></div>
      </nav>
      <div class="dash-wrap"><div class="card">
        <input id="certName" class="pg-field" maxlength="60" placeholder="Your name as it should appear">
        <div id="certList"></div>
      </div></div>`;
    ROADMAP.forEach(stage => {
      const p = progress(stage);
      const row = document.getElementById('certList').appendChild(document.createElement('div'));
      row.className = 'dash-row';
      row.innerHTML = `<span class="dash-name">${escHtml(stage.name)}</span>
        <span class="dash-pct">${p.done}/${p.total}</span>
        <button class="btn-secondary dash-open">${p.complete ? 'Download' : 'Locked'}</button>`;
      const button = row.querySelector('button');
      button.disabled = !p.complete;
      button.onclick = () => download(stage);
    });
    showPage('certPage');
  };

  // Card on the Learn page (works on phone and laptop)
  const learn = document.getElementById('learn');
  if (learn) {
    const card = document.createElement('div');
    card.innerHTML = `<div class="start-card">
      <div><small>Achievements</small><b>Certificates</b><span>Finish a roadmap stage to unlock one</span></div>
      <button class="btn-primary" onclick="openCertificates()">View</button></div>`;
    learn.appendChild(card);
  }
})();