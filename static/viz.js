// ── Step-through visualizer: each topic supplies frames, this draws them ──
const VIZ_COLORS = { blue: '#1fb6e0', green: '#43e97b', red: '#ef4444', gold: '#facc15', purple: '#a78bfa' };
const PROC_COLORS = ['#1fb6e0', '#43e97b', '#facc15', '#a78bfa', '#f97316', '#ef4444'];
const vizState = { frame: 0, variant: 0, timer: null };
const VIZ_RENDERERS = {};   // later stages add more types here

function stopViz() {
  clearInterval(vizState.timer);
  vizState.timer = null;
}

function vizList(spec) { return Array.isArray(spec) ? spec : [spec]; }
function currentViz() {
  const list = vizList(CHAPTERS[chapterId].viz);
  return list[Math.min(vizState.variant, list.length - 1)];
}

function renderViz(spec) {
  const list = vizList(spec);
  vizState.frame = 0;
  vizState.variant = 0;
  const tabs = list.length > 1
    ? `<div class="viz-variants">${list.map((v, i) =>
        `<button class="viz-variant-btn ${i === 0 ? 'active' : ''}" onclick="vizVariant(${i})">${escHtml(v.label || 'Option ' + (i + 1))}</button>`).join('')}</div>`
    : '';
  return `${tabs}
    <p class="reply-p" id="vizCaption"></p>
    <div class="viz-layout" id="vizLayout">
      <div class="viz-stage" id="vizStage"></div>
      <pre class="viz-code" id="vizCode"></pre>
    </div>
    <p class="viz-note" id="vizNote"></p>
    <div class="controls viz-controls">
      <button class="btn-secondary" onclick="vizStep(-1)">Previous</button>
      <button class="btn-primary" id="vizPlay" onclick="vizTogglePlay()">Play</button>
      <button class="btn-secondary" onclick="vizStep(1)">Next</button>
      <button class="btn-secondary" onclick="vizGo(0)">Restart</button>
      <span class="viz-count" id="vizCount"></span>
    </div>`;
}

function vizVariant(i) {
  stopViz();
  vizState.variant = i;
  document.querySelectorAll('.viz-variants .viz-variant-btn').forEach((b, k) => b.classList.toggle('active', k === i));
  vizGo(0);
}

function vizGo(i) {
  const viz = currentViz();
  if (!viz || !document.getElementById('vizStage')) return;
  const n = viz.frames.length;
  vizState.frame = Math.max(0, Math.min(n - 1, i));
  const f = viz.frames[vizState.frame];
  const render = VIZ_RENDERERS[viz.type];
  document.getElementById('vizCaption').textContent = viz.title || '';
  document.getElementById('vizLayout').classList.toggle('with-code', !!viz.code);
  document.getElementById('vizStage').innerHTML = render ? render(viz, f) : '';
  document.getElementById('vizNote').textContent = f.note || '';
  document.getElementById('vizCount').textContent = `Step ${vizState.frame + 1} of ${n}`;
  const codeEl = document.getElementById('vizCode');
  codeEl.style.display = viz.code ? '' : 'none';
  if (viz.code) {
    codeEl.innerHTML = viz.code.map((line, k) =>
      `<span class="${k === f.line ? 'on' : ''}">${escHtml(line) || ' '}</span>`).join('');
  }
  const play = document.getElementById('vizPlay');
  if (play) play.textContent = vizState.timer ? 'Pause' : (vizState.frame >= n - 1 ? 'Replay' : 'Play');
}

function vizTogglePlay() {
  const viz = currentViz();
  if (vizState.timer) { stopViz(); vizGo(vizState.frame); return; }
  if (vizState.frame >= viz.frames.length - 1) vizState.frame = -1;
  vizState.timer = setInterval(() => {
    if (vizState.frame >= viz.frames.length - 1) { stopViz(); vizGo(vizState.frame); return; }
    vizGo(vizState.frame + 1);
  }, 1400);
  vizGo(vizState.frame + 1);
}

// Row of cells with pointers, dimmed cells and an optional window
VIZ_RENDERERS.array = function (viz, f) {
  const cells = f.cells || viz.cells;
  const n = cells.length, cw = 62, W = Math.max(n * cw + 40, 474), H = 150;
  const ox = (W - (n * cw - 8)) / 2;
  const hl = f.hl || {}, dim = f.dim || [], ptr = f.ptr || {};
  const [rs, re] = f.range || [-1, -1];
  const ptrAt = {};
  Object.entries(ptr).forEach(([name, idx]) => (ptrAt[idx] = ptrAt[idx] || []).push(name));

  const boxes = cells.map((v, i) => {
    const x = ox + i * cw, mid = x + (cw - 8) / 2;
    const filled = hl[i] || ptrAt[i];
    const color = hl[i] ? (VIZ_COLORS[hl[i]] || hl[i]) : ptrAt[i] ? VIZ_COLORS.blue : '#64748b';
    return `<g opacity="${dim.includes(i) ? 0.3 : 1}">
      <rect x="${x}" y="40" width="${cw - 8}" height="50" rx="8" fill="${filled ? color + '33' : 'rgba(255,255,255,0.04)'}" stroke="${color}" stroke-width="${filled ? 2.5 : 1.2}"/>
      <text x="${mid}" y="72" text-anchor="middle" class="viz-val">${escHtml(v)}</text>
      <text x="${mid}" y="108" text-anchor="middle" class="viz-idx">${i}</text>
      ${ptrAt[i] ? `<text x="${mid}" y="132" text-anchor="middle" class="viz-ptr">↑ ${ptrAt[i].join(', ')}</text>` : ''}
    </g>`;
  }).join('');

  const win = rs >= 0
    ? `<rect x="${ox + rs * cw - 4}" y="32" width="${(re - rs + 1) * cw}" height="66" rx="12" fill="none" stroke="${VIZ_COLORS.gold}" stroke-width="2.5" stroke-dasharray="6 4"/>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg">${boxes}${win}</svg>`;
};

// Timeline of blocks (CPU scheduling, threads, transactions)
VIZ_RENDERERS.gantt = function (viz, f) {
  const total = viz.total, pad = 24, W = 640, H = 120;
  const unit = (W - pad * 2) / total;
  const blocks = (f.blocks || []).map(b => {
    const x = pad + b.start * unit, w = (b.end - b.start) * unit;
    const color = PROC_COLORS[viz.processes.indexOf(b.p) % PROC_COLORS.length];
    return `<rect x="${x}" y="30" width="${w - 2}" height="46" rx="6" fill="${color}44" stroke="${color}" stroke-width="2"/>
      <text x="${x + (w - 2) / 2}" y="58" text-anchor="middle" class="viz-val">${escHtml(b.p)}</text>`;
  }).join('');
  let ticks = '';
  for (let t = 0; t <= total; t++) {
    const x = pad + t * unit;
    ticks += `<line x1="${x}" y1="80" x2="${x}" y2="88" stroke="#64748b"/><text x="${x}" y="104" text-anchor="middle" class="viz-idx">${t}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg">${ticks}${blocks}</svg>`;
};
// ── Visualize and Ask AI Tutor live inside the chapter page ──
const tutorHolder = document.createElement('div');
tutorHolder.style.display = 'none';
document.body.appendChild(tutorHolder);

const speedRowEl = document.querySelector('#appPage .speed-row');
const vizCardEl = document.querySelector('#appPage .viz-card');
const explainCardEl = document.getElementById('explainCard');
const chatCardEl = document.getElementById('chatCard');
let tutorFor = null;

// Moves the old cards out of the way before a tab is redrawn
function parkTutorNodes() {
  if (chatCardEl.classList.contains('expanded')) toggleChatExpand();
  [speedRowEl, vizCardEl, explainCardEl, chatCardEl].forEach(el => tutorHolder.appendChild(el));
}
parkTutorNodes();

function mountViz(id) {
  const host = document.getElementById('tutorHost');
  host.append(speedRowEl, vizCardEl);
  speedRowEl.style.display = '';
  vizCardEl.style.display = '';
  currentModule = id;
  const mod = Object.values(ALL_MODULES).flat().find(m => m.id === id);
  document.getElementById('vizTitle').textContent = (mod ? mod.title : id) + ' Visualization';
  const tags = document.getElementById('vizTags');
  if (tags && mod) tags.innerHTML = mod.tags.map(t => `<span class="viz-tag">${t}</span>`).join('');
  renderVizVariants(id);
  initVizData();
  drawStaticViz();
  document.getElementById('vizStatus').textContent = 'Click Visualize to start the animation';
}

function mountTutor(id) {
  const host = document.getElementById('tutorHost');
  host.append(explainCardEl, chatCardEl);
  currentModule = id;
  if (tutorFor !== id) {   // a new topic starts a fresh chat; the same topic keeps its chat
    tutorFor = id;
    explainHistory = [];
    document.getElementById('explainContent').innerHTML = 'Click <strong>Explain This</strong> to get an AI-powered explanation at your level';
    document.getElementById('levelIndicator').textContent = currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1);
    resetChatGreeting();
    renderSuggestions();
  }
}
// Nodes and edges, with a small label under each node (distance, in-degree...)
VIZ_RENDERERS.graph = function (viz, f) {
  const W = viz.width || 480, H = viz.height || 280, R = viz.radius || 24;
  const hl = f.hl || {}, eh = f.edges || {}, tag = f.tag || {}, hide = f.hide || [];
  const pos = n => (f.pos && f.pos[n]) || viz.nodes[n];
  const label = n => (viz.labels && viz.labels[n] !== undefined) ? viz.labels[n] : n;
  const links = f.links || viz.edges;

  const lines = links.filter(([a, b]) => !hide.includes(a) && !hide.includes(b)).map(([a, b, w]) => {
    const p = pos(a), q = pos(b);
    const key = eh[a + '-' + b] || eh[b + '-' + a];
    const color = key ? (VIZ_COLORS[key] || key) : '#475569';
    const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const x1 = p.x + ux * R, y1 = p.y + uy * R;
    const tx = q.x - ux * R, ty = q.y - uy * R;
    const bx = tx - ux * 11, by = ty - uy * 11;
    const x2 = viz.directed ? bx : tx, y2 = viz.directed ? by : ty;
    const arrow = viz.directed
      ? `<polygon points="${tx},${ty} ${bx - uy * 5},${by + ux * 5} ${bx + uy * 5},${by - ux * 5}" fill="${color}"/>` : '';
    const text = w !== undefined
      ? `<text x="${(p.x + q.x) / 2 - uy * 14}" y="${(p.y + q.y) / 2 + ux * 14 + 4}" text-anchor="middle" class="viz-w">${escHtml(w)}</text>` : '';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${key ? 4 : 2}" stroke-linecap="round"/>${arrow}${text}`;
  }).join('');

  const nodes = Object.keys(viz.nodes).filter(n => !hide.includes(n)).map(name => {
    const p = pos(name);
    const c = hl[name] ? (VIZ_COLORS[hl[name]] || hl[name]) : '#64748b';
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="${R}" fill="${hl[name] ? c + '33' : 'rgba(255,255,255,0.04)'}" stroke="${c}" stroke-width="${hl[name] ? 3 : 1.5}"/>
      <text x="${p.x}" y="${p.y + 6}" text-anchor="middle" class="viz-node-name">${escHtml(label(name))}</text>
      ${tag[name] !== undefined ? `<text x="${p.x}" y="${p.y + R + 20}" text-anchor="middle" class="viz-ptr">${escHtml(tag[name])}</text>` : ''}
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg">${lines}${nodes}</svg>`;
};
function vizStep(d) {
  stopViz();
  vizGo(vizState.frame + d);
}
// Page requests and memory frames (page replacement)
VIZ_RENDERERS.frames = function (viz, f) {
  const refs = viz.refs, cw = 56, pad = 20, n = viz.size;
  const W = Math.max(refs.length * cw + pad * 2, 380), H = 250;
  const i = f.i === undefined ? -1 : f.i;
  const top = refs.map((r, k) => {
    const x = pad + k * cw, on = k === i, c = on ? VIZ_COLORS.gold : '#64748b';
    return `<g opacity="${k <= i ? 1 : 0.45}"><rect x="${x}" y="34" width="${cw - 8}" height="42" rx="8" fill="${on ? c + '33' : 'rgba(255,255,255,0.04)'}" stroke="${c}" stroke-width="${on ? 2.5 : 1.2}"/><text x="${x + (cw - 8) / 2}" y="62" text-anchor="middle" class="viz-val">${escHtml(r)}</text></g>`;
  }).join('');
  const frames = f.frames || Array(n).fill('');
  const slots = frames.map((v, s) => {
    const x = pad + s * 92, on = f.changed === s || f.hit === s;
    const c = f.changed === s ? VIZ_COLORS.red : f.hit === s ? VIZ_COLORS.green : '#64748b';
    return `<g><rect x="${x}" y="150" width="80" height="54" rx="8" fill="${on ? c + '33' : 'rgba(255,255,255,0.04)'}" stroke="${c}" stroke-width="${on ? 2.5 : 1.2}"/>
      <text x="${x + 40}" y="185" text-anchor="middle" class="viz-val">${escHtml(v)}</text>
      <text x="${x + 40}" y="222" text-anchor="middle" class="viz-idx">Frame ${s + 1}</text></g>`;
  }).join('');
  const status = f.result === 'hit' ? ['Hit', VIZ_COLORS.green] : f.result === 'fault' ? ['Page fault', VIZ_COLORS.red] : ['', '#64748b'];
  return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg">
    <text x="${pad}" y="22" class="viz-idx">Page requests</text>${top}
    <text x="${pad}" y="125" class="viz-idx">Memory frames</text>
    <text x="${W - pad}" y="125" text-anchor="end" class="viz-ptr" style="fill:${status[1]}">${status[0]}${f.faults !== undefined ? '   Faults: ' + f.faults : ''}</text>
    ${slots}</svg>`;
};

// Threads as rows, steps as boxes on a shared timeline
VIZ_RENDERERS.lanes = function (viz, f) {
  const cols = viz.cols, cw = 98, lx = 104, rowH = 72;
  const W = lx + cols * cw + 10, H = 56 + viz.lanes.length * rowH;
  const lanes = viz.lanes.map((name, i) => `<text x="6" y="${84 + i * rowH}" class="viz-node-name">${escHtml(name)}</text>
    <line x1="${lx}" y1="${106 + i * rowH}" x2="${W - 8}" y2="${106 + i * rowH}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>`).join('');
  const steps = (f.steps || []).map(s => {
    const c = VIZ_COLORS[s.color] || VIZ_COLORS.blue;
    const x = lx + s.col * cw, y = 56 + s.lane * rowH;
    return `<rect x="${x}" y="${y}" width="${cw - 8}" height="44" rx="8" fill="${c}33" stroke="${c}" stroke-width="2"/>
      <text x="${x + (cw - 8) / 2}" y="${y + 27}" text-anchor="middle" class="viz-step">${escHtml(s.text)}</text>`;
  }).join('');
  const shared = viz.shared ? `<text x="${lx}" y="26" class="viz-ptr">${escHtml(viz.shared)}: ${escHtml(f.shared ?? '')}</text>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg">${shared}${lanes}${steps}</svg>`;
};
// Database tables with highlighted rows and a result table
VIZ_RENDERERS.tables = function (viz, f) {
  const tables = f.tables || viz.tables, hl = f.hl || {};
  const grid = (name, t, on, cls) => `<div class="vt ${cls || ''}"><div class="vt-name">${escHtml(name)}</div><table>
    <tr>${t.cols.map(c => `<th>${escHtml(c)}</th>`).join('')}</tr>
    ${t.rows.map((r, i) => `<tr class="${(on || []).includes(i) ? 'on' : ''}">${r.map(v => `<td class="${v === null ? 'nul' : ''}">${escHtml(v === null ? 'NULL' : v)}</td>`).join('')}</tr>`).join('')}
  </table></div>`;
  const main = Object.entries(tables).map(([n, t]) => grid(n, t, hl[n])).join('');
  const out = f.result ? grid(f.result.title || 'Result', f.result, f.result.on, 'res') : '';
  return `<div class="vt-wrap">${main}${out}</div>`;
};
// Message arrows between actors (network protocols)
VIZ_RENDERERS.sequence = function (viz, f) {
  const n = viz.actors.length, colW = viz.colW || 190, pad = 70;
  const W = pad * 2 + (n - 1) * colW, H = 70 + (viz.rows || 6) * 44;
  const xs = viz.actors.map((_, i) => pad + i * colW);
  const heads = viz.actors.map((a, i) => `<rect x="${xs[i] - 52}" y="8" width="104" height="32" rx="8" fill="rgba(31,182,224,0.15)" stroke="#1fb6e0"/>
    <text x="${xs[i]}" y="29" text-anchor="middle" class="viz-step">${escHtml(a)}</text>
    <line x1="${xs[i]}" y1="40" x2="${xs[i]}" y2="${H - 10}" stroke="rgba(255,255,255,0.15)" stroke-dasharray="5 5"/>`).join('');
  const msgs = (f.msgs || []).map((m, k) => {
    const y = 74 + k * 44, x1 = xs[m.from], x2 = xs[m.to], dir = x2 > x1 ? 1 : -1;
    const c = VIZ_COLORS[m.color] || VIZ_COLORS.blue;
    return `<line x1="${x1}" y1="${y}" x2="${x2 - dir * 8}" y2="${y}" stroke="${c}" stroke-width="2.5"/>
      <polygon points="${x2},${y} ${x2 - dir * 10},${y - 5} ${x2 - dir * 10},${y + 5}" fill="${c}"/>
      <text x="${(x1 + x2) / 2}" y="${y - 8}" text-anchor="middle" class="viz-step" style="fill:${c}">${escHtml(m.text)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg">${heads}${msgs}</svg>`;
};

// Keep every diagram at (or below) its natural size. Leave this block last in the file.
Object.keys(VIZ_RENDERERS).forEach(type => {
  const draw = VIZ_RENDERERS[type];
  VIZ_RENDERERS[type] = function (viz, f) {
    return draw(viz, f).replace(/<svg viewBox="0 0 ([\d.]+) ([\d.]+)"/, (m, w, h) =>
      `<svg viewBox="0 0 ${w} ${h}" style="max-width:${Math.min(+w, 720)}px"`);
  };
});