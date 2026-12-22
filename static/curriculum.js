// Brighten the dim greys used by the canvas animations
(function () {
  const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'fillStyle');
  const map = { '#475569': '#cbd5e1', '#334155': '#94a3b8', '#64748b': '#cbd5e1', '#94a3b8': '#e2e8f0' };
  Object.defineProperty(CanvasRenderingContext2D.prototype, 'fillStyle', {
    get() { return d.get.call(this); },
    set(v) { d.set.call(this, (typeof v === 'string' && map[v.toLowerCase()]) || v); },
  });
})();
// ── Curriculum helpers: new categories and chapters are registered here ──
const CATEGORY_DEFS = {
  os: {
    title: 'Operating Systems',
    icon: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
    desc: 'Processes, scheduling, memory and synchronization: how the OS runs your programs.',
    color: 'linear-gradient(135deg,#f093fb,#f5576c)',
    tags: ['Processes', 'Scheduling', 'Memory'],
  },
  dbms: {
    title: 'Databases',
    icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    desc: 'SQL, normalization, indexing and transactions.',
    color: 'linear-gradient(135deg,#43e97b,#38f9d7)',
    tags: ['SQL', 'Normalization', 'Indexing'],
  },
  networks: {
    title: 'Computer Networks',
    icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    desc: 'TCP/IP, HTTP, DNS and addressing: how data travels across the internet.',
    color: 'linear-gradient(135deg,#4facfe,#00f2fe)',
    tags: ['TCP/IP', 'HTTP', 'DNS'],
  },
  devskills: {
    title: 'Practical Skills',
    icon: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 5-6 3-12 7"/>',
    desc: 'Git, REST APIs, system design, Big-O and debugging.',
    color: 'linear-gradient(135deg,#f9ca24,#f0932b)',
    tags: ['Git', 'REST', 'Big-O'],
  },
  emerging: {
    title: 'Emerging Technologies',
    icon: '<path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z"/>',
    desc: 'Machine learning, AI, cybersecurity, cloud and generative AI.',
    color: 'linear-gradient(135deg,#a18cd1,#fbc2eb)',
    tags: ['ML', 'AI', 'Cloud'],
  },
};

// Adds a chapter, plus its topic card and category (the category appears with its first chapter)
function addChapter(cat, id, data) {
  if (!CATEGORIES.find(c => c.id === cat) && CATEGORY_DEFS[cat]) {
    CATEGORIES.push({ id: cat, emoji: '', ...CATEGORY_DEFS[cat] });
  }
  const { desc, tags, ...chapter } = data;
  ALL_MODULES[cat] = ALL_MODULES[cat] || [];
  if (!ALL_MODULES[cat].find(m => m.id === id)) {
    const color = CATEGORIES.find(c => c.id === cat)?.color || 'linear-gradient(135deg,#1fb6e0,#3a7dff)';
    ALL_MODULES[cat].push({ id, title: data.title, emoji: '', category: cat, desc, tags, color });
  }
  CHAPTERS[id] = chapter;
}

// Categories page: grouped sections
const CATEGORY_GROUPS = [
  { title: 'Programming', ids: ['python', 'java', 'oop'] },
  { title: 'Data Structures and Algorithms', ids: ['dsa', 'algorithms', 'dsa_problems'] },
  { title: 'Core Computer Science', ids: ['os', 'dbms', 'networks'] },
  { title: 'Practical Skills', ids: ['devskills'] },
  { title: 'Emerging Technologies', ids: ['emerging'] },
];

renderCategoryCards = function () {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;
  const card = cat => `
    <div class="category-card" style="--cat-color:${cat.color}" onclick="selectCategory('${cat.id}')">
      <div class="cat-icon"><svg viewBox="0 0 24 24">${cat.icon}</svg></div>
      <div class="cat-title">${cat.title}</div>
      <div class="cat-desc">${cat.desc}</div>
      <div class="cat-tags">${cat.tags.map(t => `<span class="cat-tag">${t}</span>`).join('')}</div>
      <button class="cat-btn">Explore ${cat.title} →</button>
    </div>`;
  grid.innerHTML = CATEGORY_GROUPS.map(g => {
    const cards = g.ids.map(id => CATEGORIES.find(c => c.id === id)).filter(Boolean).map(card).join('');
    return cards ? `<h3 class="cat-group">${g.title}</h3><div class="cat-row">${cards}</div>` : '';
  }).join('');
};

// Topics without a canvas animation hide the old visualization card
const baseDrawStaticViz = drawStaticViz;
drawStaticViz = function () {
  if (VIZ_FNS[currentModule]) baseDrawStaticViz();
};

const baseSwitchModuleViz = switchModule;
switchModule = function (id, skipPageSwitch) {
  baseSwitchModuleViz(id, skipPageSwitch);
  const has = !!VIZ_FNS[id];
  const card = document.querySelector('#appPage .viz-card');
  const speed = document.querySelector('#appPage .speed-row');
  if (card) card.style.display = has ? '' : 'none';
  if (speed) speed.style.display = has ? '' : 'none';
};