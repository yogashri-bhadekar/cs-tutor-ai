// ── AI help buttons, report button and the Start-here card ──
const hintStep = {};
const jsonHeaders = () => (typeof auth !== 'undefined' && auth.token) ? authHeaders() : { 'Content-Type': 'application/json' };

function currentExercise(kind) {
  const ch = CHAPTERS[chapterId];
  const ex = exercises[chapterId + kind] || ch[kind];
  return { ch, ex, code: (document.getElementById('chapterCode')?.value || '').trim() };
}

async function tutorHelp(kind, mode) {
  const { ch, ex, code } = currentExercise(kind);
  const box = document.getElementById('tutorBox');
  if (mode !== 'hint' && !code) { showToast('Write an answer first'); return; }
  const step = mode === 'hint' ? Math.min((hintStep[ex.task] || 0) + 1, 3) : 1;
  box.className = 'tutor-box';
  box.textContent = 'Thinking...';
  try {
    const res = await fetch('/tutor', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, title: ch.title, task: ex.task, reference: ex.solution, answer: code, language: ch.lang || 'python', level: currentLevel, step }),
    });
    const d = await res.json();
    if (mode === 'hint') hintStep[ex.task] = step;
    const label = mode === 'hint' ? `Hint ${step} of 3` : mode === 'mistake' ? 'What went wrong' : 'Think about this';
    box.innerHTML = `<b>${label}</b><p>${escHtml(d.text || d.response || 'Please try again in a moment.')}</p>`
      + (d.followup ? `<b>Try this next</b><p>${escHtml(d.followup)}</p>` : '')
      + (mode === 'hint' && step < 3 ? `<button class="btn-secondary" onclick="tutorHelp('${kind}', 'hint')">Another hint</button>` : '');
  } catch { box.textContent = 'Could not reach the tutor. Try again.'; }
}

async function reportAnswer(kind) {
  const { ch, ex, code } = currentExercise(kind);
  const note = prompt('What is wrong with this result? (optional)');
  if (note === null) return;
  try {
    await fetch('/report', { method: 'POST', headers: jsonHeaders(), body: JSON.stringify({ title: ch.title, task: ex.task, answer: code, note: note || '' }) });
    showToast('Thanks, your report was sent');
  } catch { showToast('Could not send the report'); }
}

// Start here / Continue card on the categories page
function refreshStartCard() {
  const learn = document.getElementById('learn');
  if (!learn) return;
  let pick = null, started = false;
  for (const r of ROADMAP) {
    pick = roadChapters(r.id).find(id => { const p = chapterPercent(id); return p > 0 && p < 100; });
    if (pick) { started = true; break; }
  }
  if (!pick) for (const r of ROADMAP) { pick = roadChapters(r.id).find(id => chapterPercent(id) === 0); if (pick) break; }
  let host = document.getElementById('startHost');
  if (!host) { host = document.createElement('div'); host.id = 'startHost'; learn.insertBefore(host, learn.firstChild); }
  host.innerHTML = pick ? `<div class="start-card">
      <div><small>${started ? 'Continue where you left off' : 'Start here'}</small><b>${escHtml(CHAPTERS[pick].title)}</b><span>${chapterPercent(pick)}% done</span></div>
      <button class="btn-primary" onclick="dashOpen('${pick}')">${started ? 'Continue' : 'Start learning'}</button></div>` : '';
}
const baseOpenExploreHelp = openExplore;
openExplore = function (s) { baseOpenExploreHelp(s); refreshStartCard(); };