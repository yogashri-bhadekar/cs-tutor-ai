// ── Search: chapters by title or topic ──
(() => {
  const matches = word => Object.entries(ALL_MODULES)
    .flatMap(([, list]) => list)
    .filter(m => CHAPTERS[m.id] && `${m.title} ${m.desc || ''} ${(m.tags || []).join(' ')}`.toLowerCase().includes(word))
    .slice(0, 8);

  function makeSearch(parent, before) {
    if (!parent) return;
    const box = document.createElement('div');
    box.className = 'search-box';
    box.innerHTML = '<input type="search" placeholder="Search topics" aria-label="Search topics"><div class="search-list"></div>';
    parent.insertBefore(box, before || null);
    const [input, list] = box.children;
    input.oninput = () => {
      const word = input.value.trim().toLowerCase();
      list.innerHTML = '';
      if (!word) return;
      const found = matches(word);
      if (!found.length) list.textContent = 'Nothing found';
      found.forEach(m => {
        const b = list.appendChild(document.createElement('button'));
        b.textContent = m.title;
        b.onclick = () => { input.value = ''; list.innerHTML = ''; dashOpen(m.id); };
      });
    };
    input.onkeydown = e => { if (e.key === 'Enter') list.querySelector('button')?.click(); };
  }

  const side = document.getElementById('sideBar');
  makeSearch(side, side?.children[1]);                 // laptop
  const learn = document.getElementById('learn');
  makeSearch(learn, learn?.firstChild);                // phone
  learn?.querySelector('.search-box')?.classList.add('phone-only');
})();