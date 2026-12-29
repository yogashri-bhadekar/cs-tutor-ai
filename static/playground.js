// ── Code playground: Python runs in the browser, checked by test cases ──
const PG_PROBLEMS = [
  { id: 'free', title: 'Free play', task: 'Write any Python and press Run.', starter: 'name = input("Your name: ")\nprint("Hello,", name)\n' },
  { id: 'sum', title: 'Sum of a list', fn: 'total', task: 'Return the sum of all numbers in the list.', starter: 'def total(numbers):\n    pass\n',
    tests: [[[[1, 2, 3]], 6], [[[10, -5]], 5], [[[]], 0], [[[7]], 7]] },
  { id: 'even', title: 'Even or odd', fn: 'check', task: 'Return "Even" or "Odd" for the number n.', starter: 'def check(n):\n    pass\n',
    tests: [[[4], 'Even'], [[7], 'Odd'], [[0], 'Even'], [[-3], 'Odd']] },
  { id: 'vowels', title: 'Count vowels', fn: 'count_vowels', task: 'Return how many vowels (a, e, i, o, u) the text has. Capital letters count too.', starter: 'def count_vowels(text):\n    pass\n',
    tests: [[['hello'], 2], [['PYTHON'], 1], [['rhythm'], 0], [['AeIoU'], 5]] },
  { id: 'palindrome', title: 'Palindrome', fn: 'is_palindrome', task: 'Return True if the word reads the same backwards, ignoring capital letters.', starter: 'def is_palindrome(word):\n    pass\n',
    tests: [[['madam'], true], [['python'], false], [['Level'], true], [['a'], true]] },
  { id: 'largest', title: 'Second largest', fn: 'second_largest', task: 'Return the second largest distinct number. Return None if there is none.', starter: 'def second_largest(numbers):\n    pass\n',
    tests: [[[[3, 1, 4, 2]], 3], [[[5, 5, 2]], 2], [[[9]], null], [[[-1, -2, -3]], -2]] },
  { id: 'fizz', title: 'FizzBuzz', fn: 'fizzbuzz', task: 'Return a list for 1 to n: "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, otherwise the number.', starter: 'def fizzbuzz(n):\n    pass\n',
    tests: [[[3], [1, 2, 'Fizz']], [[5], [1, 2, 'Fizz', 4, 'Buzz']], [[1], [1]], [[15], [1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz']]] },
];
const PG_VISIBLE = 2;   // the rest are hidden tests

const pgPage = document.createElement('section');
pgPage.id = 'playgroundPage';
pgPage.className = 'page';
document.body.appendChild(pgPage);

let pgId = 'free', pgWorker = null, pgReady = false, pgJob = null, pgTimer = null;

const pgProblem = () => PG_PROBLEMS.find(p => p.id === pgId);
const pgSolved = id => !!chapterDone.__playground?.[id];
const pgPy = v => v === null ? 'None' : v === true ? 'True' : v === false ? 'False'
  : Array.isArray(v) ? '[' + v.map(pgPy).join(', ') + ']' : JSON.stringify(v);
const pgCall = (p, args) => `${p.fn}(${args.map(pgPy).join(', ')})`;

function pgStartWorker() {
  if (pgWorker) return;
  pgReady = false;
  pgWorker = new Worker('/static/pyworker.js');
  pgWorker.onmessage = e => {
    if (e.data.ready) { pgReady = true; pgStatus(''); if (pgJob) pgSend(); }
    else if (e.data.failed) pgFail('Python could not load. Check your internet and press Run again.');
    else pgShow(e.data.result);
  };
  pgWorker.onerror = () => pgFail('Python could not load. Check your internet and press Run again.');
}

function pgStopWorker() {
  clearTimeout(pgTimer);
  pgWorker?.terminate();
  pgWorker = null;
  pgJob = null;
}

function pgSend() {
  pgStatus('Running...');
  pgWorker.postMessage(pgJob);
  pgTimer = setTimeout(() => pgFail('Stopped after 5 seconds. Check for a loop that never ends.'), 5000);
}

function pgBusy(on) { pgPage.querySelectorAll('.pg-go').forEach(b => b.disabled = on); }
function pgStatus(text) { const el = document.getElementById('pgStatus'); if (el) el.textContent = text; }
function pgFail(text) { pgStopWorker(); pgBusy(false); pgStatus(text); }

function pgRun(withTests, trace) {
  const p = pgProblem();
  pgJob = {
    id: p.id, code: document.getElementById('pgCode').value,
    stdin: document.getElementById('pgInput')?.value || '',
    fn: p.fn, tests: withTests ? p.tests : null, trace,
  };
  pgBusy(true);
  document.getElementById('pgResult').innerHTML = '';
  pgStartWorker();
  if (pgReady) pgSend();
  else pgStatus('Loading Python (only slow the first time)...');
}

function pgShow(r) {
  clearTimeout(pgTimer);
  const job = pgJob;
  pgJob = null;
  pgBusy(false);
  pgStatus('');
  if (!job || job.id !== pgId) return;
  const p = pgProblem();
    if (r.steps) return vxShow(r);
  let html = '';
  if (r.output) html += `<h4 class="reply-heading">Output</h4><pre class="code-block">${escHtml(r.output)}</pre>`;
  if (r.error) html += `<div class="pg-test fail">${escHtml(r.error)}</div>`;
  if (r.tests.length) {
    const passed = r.tests.filter(t => t.ok).length;
    html += `<h4 class="reply-heading">${passed} of ${r.tests.length} tests passed</h4>`;
    html += r.tests.map((t, i) => {
      const [args, expected] = p.tests[i];
      const detail = i < PG_VISIBLE
        ? `<code>${escHtml(pgCall(p, args))}</code><span>Expected ${escHtml(pgPy(expected))} · Got ${escHtml(t.got)}</span>`
        : '<span>Hidden test</span>';
      return `<div class="pg-test ${t.ok ? 'pass' : 'fail'}"><b>${t.ok ? 'Passed' : 'Failed'}</b>${detail}</div>`;
    }).join('');
    if (passed === r.tests.length) pgMarkSolved(p.id);
  } else if (!r.error && !r.output) {
    html = '<p class="dash-empty">Ran with no output. Use print() to see a value.</p>';
  }
  document.getElementById('pgResult').innerHTML = html;
}

function pgMarkSolved(id) {
  if (pgSolved(id)) return;
  chapterDone.__playground = chapterDone.__playground || {};
  chapterDone.__playground[id] = true;
  xp += 20;
  addDaily();
  updateXPDisplay();   // also saves and syncs
  showToast('Solved: +20 XP');
  const opt = document.querySelector(`#pgPick option[value="${id}"]`);
  if (opt) opt.textContent = pgProblem().title + ' (solved)';
}

function pgDraft(value) { try { localStorage.setItem('cs_tutor_pg_' + pgId, value); } catch {} }

function pgKey(e) {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); pgRun(false); return; }
  if (e.key !== 'Tab' || e.shiftKey) return;
  e.preventDefault();
  const t = e.target;
  t.setRangeText('    ', t.selectionStart, t.selectionEnd, 'end');
  pgDraft(t.value);
}

function pgReset() {
  document.getElementById('pgCode').value = pgProblem().starter;
  pgDraft(pgProblem().starter);
  document.getElementById('pgResult').innerHTML = '';
}

function openPlayground(id) {
  if (pgJob) pgStopWorker();
  pgId = id || pgId;
  const p = pgProblem();
  let code = null;
  try { code = localStorage.getItem('cs_tutor_pg_' + pgId); } catch {}
  pgPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="openExplore()">← Categories</button>
      <div class="topbar-title"><h2>Code Playground</h2></div>
    </nav>
    <div class="quiz-container"><div class="card">
      <select id="pgPick" class="pg-field" onchange="openPlayground(this.value)">
        ${PG_PROBLEMS.map(q => `<option value="${q.id}" ${q.id === pgId ? 'selected' : ''}>${q.title}${pgSolved(q.id) ? ' (solved)' : ''}</option>`).join('')}
      </select>
      <p class="reply-p">${escHtml(p.task)}</p>
      ${p.tests ? `<pre class="code-block">${escHtml(p.tests.slice(0, PG_VISIBLE).map(([a, x]) => `${pgCall(p, a)}  ->  ${pgPy(x)}`).join('\n'))}</pre>` : ''}
      <textarea id="pgCode" class="dsa-code-input" spellcheck="false" autocapitalize="off" autocomplete="off" oninput="pgDraft(this.value)" onkeydown="pgKey(event)">${escHtml(code ?? p.starter)}</textarea>
      ${p.tests ? '' : '<textarea id="pgInput" class="pg-field" rows="2" placeholder="Input for input(), one value per line"></textarea>'}
      <div class="controls">
        <button class="btn-primary pg-go" onclick="pgRun(false)">Run</button>
        ${p.tests ? '<button class="btn-primary pg-go" onclick="pgRun(true)">Run tests</button>' : ''}
        <button class="btn-secondary" onclick="pgReset()">Reset</button>
      </div>
      <p class="dash-empty" id="pgStatus"></p>
      <div id="pgResult"></div>
    </div></div>`;
  showPage('playgroundPage');
  if (pgPage.classList.contains('active')) pgStartWorker();   // skipped if the login gate redirected
}

// Card on the categories page
const baseOpenExplorePg = openExplore;
openExplore = function (s) {
  baseOpenExplorePg(s);
  const learn = document.getElementById('learn');
  if (!learn || document.getElementById('pgHost')) return;
  const host = document.createElement('div');
  host.id = 'pgHost';
  host.innerHTML = `<div class="start-card">
    <div><small>Practice</small><b>Code Playground</b><span>Run Python here and pass the tests</span></div>
    <button class="btn-primary" onclick="openPlayground()">Open</button></div>`;
  const daily = document.getElementById('dailyHost');
  learn.insertBefore(host, daily ? daily.nextSibling : learn.firstChild);
};