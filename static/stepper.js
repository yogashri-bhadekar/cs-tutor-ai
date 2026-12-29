// ── Visual execution: step through Python line by line ──
let vxSteps = [], vxLines = [], vxAt = 0, vxTimer = null, vxError = null;

function vxStop() {
  clearInterval(vxTimer);
  vxTimer = null;
  const b = document.getElementById('vxPlay');
  if (b) b.textContent = 'Play';
}

function vxRun() {
  vxStop();
  vxLines = document.getElementById('pgCode').value.split('\n');
  pgRun(false, true);
}

const vxValue = v => v.items
  ? `<span class="vx-list">${v.items.map((x, i) => `<i><small>${i}</small>${escHtml(x)}</i>`).join('') || 'empty'}</span>`
  : `<code>${escHtml(v.text)}</code>`;

function vxDraw() {
  const s = vxSteps[vxAt], prev = vxSteps[vxAt - 1];
  const before = {};
  (prev?.frames || []).forEach((f, d) => Object.entries(f.vars).forEach(([k, v]) => before[d + f.name + k] = JSON.stringify(v)));
  document.getElementById('vxCode').innerHTML = vxLines.map((l, i) =>
    `<div class="${i + 1 === s.line ? 'on' : ''}"><small>${i + 1}</small>${escHtml(l) || ' '}</div>`).join('');
  document.getElementById('vxVars').innerHTML = s.frames.map((f, d) => `<div class="vx-frame"><b>${escHtml(f.name)}</b>
    ${Object.entries(f.vars).map(([k, v]) => `<div class="vx-var ${before[d + f.name + k] !== JSON.stringify(v) ? 'new' : ''}"><span>${escHtml(k)}</span>${vxValue(v)}</div>`).join('') || '<div class="dash-empty">No variables yet</div>'}</div>`).join('');
  const note = s.returned !== undefined ? `Returns ${s.returned}` : s.end ? 'Program finished' : `About to run line ${s.line}`;
  const last = vxAt === vxSteps.length - 1;
  document.getElementById('vxNote').textContent = `Step ${vxAt + 1} of ${vxSteps.length}: ${last && vxError ? vxError : note}`;
  document.getElementById('vxOut').textContent = s.output || ' ';
  document.getElementById('vxSlider').value = vxAt;
}

function vxGo(i) {
  vxAt = Math.max(0, Math.min(vxSteps.length - 1, i));
  vxDraw();
}

function vxPlay() {
  if (vxTimer) return vxStop();
  if (vxAt === vxSteps.length - 1) vxGo(0);
  document.getElementById('vxPlay').textContent = 'Pause';
  vxTimer = setInterval(() => {
    if (!document.getElementById('vxCode') || vxAt >= vxSteps.length - 1) return vxStop();
    vxGo(vxAt + 1);
  }, 800);
}

function vxShow(r) {
  const box = document.getElementById('pgResult');
  if (!r.steps.length) {
    box.innerHTML = `<div class="pg-test fail">${escHtml(r.error || 'Nothing to step through.')}</div>`;
    return;
  }
  vxSteps = r.steps;
  vxError = r.error;
  box.innerHTML = `
    <div class="code-block vx-code" id="vxCode"></div>
    <div class="controls">
      <button class="btn-secondary" onclick="vxStop(); vxGo(vxAt - 1)">Back</button>
      <button class="btn-primary" id="vxPlay" onclick="vxPlay()">Play</button>
      <button class="btn-secondary" onclick="vxStop(); vxGo(vxAt + 1)">Next</button>
    </div>
    <input type="range" id="vxSlider" class="vx-slider" min="0" max="${vxSteps.length - 1}" oninput="vxStop(); vxGo(+this.value)">
    <p class="reply-p" id="vxNote"></p>
    <div id="vxVars"></div>
    <h4 class="reply-heading">Output</h4><pre class="code-block" id="vxOut"></pre>`;
  vxGo(0);
}

// Add the Visualize button each time the playground opens
const baseOpenPlaygroundVx = openPlayground;
openPlayground = function (id) {
  vxStop();
  baseOpenPlaygroundVx(id);
  const row = pgPage.querySelector('.controls');
  row?.lastElementChild.insertAdjacentHTML('beforebegin', '<button class="btn-secondary pg-go" onclick="vxRun()">Visualize</button>');
};