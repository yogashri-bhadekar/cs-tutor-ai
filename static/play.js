// ── Levels, badges and the daily challenge ──
const LEVEL_XP = [0, 100, 250, 500, 900, 1400, 2000, 3000, 4500, 6500];
const LEVEL_NAMES = ['Newcomer', 'Learner', 'Explorer', 'Coder', 'Builder', 'Problem Solver', 'Engineer', 'Architect', 'Expert', 'Master'];

function levelInfo() {
  let i = 0;
  while (i + 1 < LEVEL_XP.length && xp >= LEVEL_XP[i + 1]) i++;
  return { n: i + 1, name: LEVEL_NAMES[i], from: LEVEL_XP[i], to: LEVEL_XP[i + 1] ?? null };
}

// Counters that the badges are based on (the daily challenge is stored under chapterDone.__daily)
const lessonCount = () => Object.keys(CHAPTERS).reduce((n, id) => n + Object.keys(chapterDone[id] || {}).length, 0);
const codingCount = () => Object.keys(CHAPTERS).reduce((n, id) => n + ['practice', 'challenge'].filter(t => chapterDone[id]?.[t]).length, 0);
const chapterTotal = () => Object.keys(CHAPTERS).filter(id => chapterPercent(id) === 100).length;
const dailyCount = () => Object.keys(chapterDone.__daily || {}).length;

const BADGES = [
  { id: 'first',   name: 'First Step',       desc: 'Finish your first lesson',        test: () => lessonCount() >= 1 },
  { id: 'quiz',    name: 'Quiz Taker',       desc: 'Complete a quiz',                 test: () => Object.keys(quizStats).length >= 1 },
  { id: 'perfect', name: 'Perfect Score',    desc: 'Score 100% on a quiz',            test: () => Object.values(quizStats).some(s => s.best >= 100) },
  { id: 'coder',   name: 'Code Solver',      desc: 'Solve 5 coding exercises',        test: () => codingCount() >= 5 },
  { id: 'chapter', name: 'Chapter Complete', desc: 'Finish a whole chapter',          test: () => chapterTotal() >= 1 },
  { id: 'five',    name: 'Five Chapters',    desc: 'Finish 5 chapters',               test: () => chapterTotal() >= 5 },
  { id: 'streak3', name: '3-Day Streak',     desc: 'Learn 3 days in a row',           test: () => currentStreak() >= 3 },
  { id: 'streak7', name: 'Week Warrior',     desc: 'Learn 7 days in a row',           test: () => currentStreak() >= 7 },
  { id: 'daily',   name: 'Daily Challenger', desc: 'Complete a daily challenge',      test: () => dailyCount() >= 1 },
  { id: 'daily7',  name: 'Daily Habit',      desc: 'Complete 7 daily challenges',     test: () => dailyCount() >= 7 },
  { id: 'xp500',   name: 'XP 500',           desc: 'Earn 500 XP',                     test: () => xp >= 500 },
  { id: 'xp1000',  name: 'XP 1000',          desc: 'Earn 1000 XP',                    test: () => xp >= 1000 },
];

// ── Level-ups and new badges announce themselves ──
const SEEN_KEY = 'cs_tutor_seen_badges';
let seenBadges = null;
try { seenBadges = JSON.parse(localStorage.getItem(SEEN_KEY)); } catch {}
if (!seenBadges) {   // first run: existing badges are marked as seen, not announced
  seenBadges = BADGES.filter(b => b.test()).map(b => b.id);
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(seenBadges)); } catch {}
}
let lastLevel = levelInfo().n;

function checkProgressEvents() {
  const lv = levelInfo();
  if (lv.n > lastLevel) showToast(`Level up! You are now level ${lv.n}: ${lv.name}`);
  lastLevel = lv.n;
  const fresh = BADGES.filter(b => b.test() && !seenBadges.includes(b.id));
  if (fresh.length) {
    seenBadges = [...seenBadges, ...fresh.map(b => b.id)];
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(seenBadges)); } catch {}
    showToast(`Badge earned: ${fresh[0].name}${fresh.length > 1 ? ` (+${fresh.length - 1} more)` : ''}`, 3200);
  }
}

const baseUpdateXPPlay = updateXPDisplay;
updateXPDisplay = function () {
  baseUpdateXPPlay();
  const lv = levelInfo();
  ['xpBadge', 'xpDisplay', 'xpDisplay2', 'xpDisplay3', 'dsaXpBadge'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `Lv ${lv.n} · ${xp} XP`;
  });
  checkProgressEvents();
};

// ── Dashboard: level card on top, badges at the bottom ──
const baseRenderDashboardPlay = renderDashboard;
renderDashboard = function () {
  baseRenderDashboardPlay();
  const wrap = dashPage.querySelector('.dash-wrap');
  if (!wrap) return;
  const lv = levelInfo();
  const pct = lv.to ? Math.round((xp - lv.from) / (lv.to - lv.from) * 100) : 100;
  wrap.insertAdjacentHTML('afterbegin', `<div class="card level-card">
    <div><small>Level ${lv.n}</small><b>${lv.name}</b></div>
    <div class="level-bar"><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    <span>${lv.to ? `${xp - lv.from} / ${lv.to - lv.from} XP to level ${lv.n + 1}` : 'Top level reached'}</span></div></div>`);
  const have = BADGES.filter(b => b.test()).length;
  wrap.insertAdjacentHTML('beforeend', `<h3>Badges <span class="dash-filter">${have} of ${BADGES.length}</span></h3>
    <div class="badges">${BADGES.map(b => `<div class="badge ${b.test() ? 'on' : ''}"><b>${escHtml(b.name)}</b><span>${escHtml(b.desc)}</span></div>`).join('')}</div>`);
};

// ── Daily challenge: the same question for everyone each day ──
const dcPage = document.createElement('section');
dcPage.id = 'dailyPage';
dcPage.className = 'page';
document.body.appendChild(dcPage);

function dailyPick() {
  const key = dayKey(new Date());
  const ids = Object.keys(CHAPTERS).sort();
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { key, id: ids[h % ids.length], kind: (h >> 3) % 2 ? 'challenge' : 'practice' };
}
const dailyDone = key => !!(chapterDone.__daily && chapterDone.__daily[key]);

function openDaily() { renderDaily(); showPage('dailyPage'); }

function renderDaily() {
  const { key, id, kind } = dailyPick();
  chapterId = id;   // lets Hint and Explain my mistake work on this question
  const ch = CHAPTERS[id], ex = ch[kind];
  const isText = ch.lang === 'text';
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  dcPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="openExplore()">← Categories</button>
      <div class="topbar-title"><h2>Daily Challenge</h2></div>
      <span class="xp-pill">${currentStreak()} day streak</span>
    </nav>
    <div class="quiz-container"><div class="card">
      <div class="ex-head"><b>${date}</b><span class="card-badge">${escHtml(ch.title)}</span></div>
      <p class="reply-p">${escHtml(ex.task)}</p>
      <textarea id="chapterCode" class="dsa-code-input ${isText ? 'answer-box' : ''}" spellcheck="false">${escHtml(ex.starter)}</textarea>
      <div class="controls">
        <button class="btn-primary" id="dcCheck" onclick="checkDaily()">${isText ? 'Check my answer' : 'Check my code'}</button>
        <button class="btn-secondary" onclick="tutorHelp('${kind}', 'hint')">Hint</button>
      </div>
      <div id="dcResult" class="dsa-rating-result" style="display:none"></div>
      <div id="tutorBox"></div>
      ${dailyDone(key) ? '<p class="dash-empty" style="margin-top:14px">You have completed today\'s challenge. A new one arrives tomorrow.</p>' : '<p class="dash-empty" style="margin-top:14px">Complete it for +30 XP and to keep your streak going.</p>'}
    </div></div>`;
}

async function checkDaily() {
  const { key, id, kind } = dailyPick();
  const ch = CHAPTERS[id], ex = ch[kind];
  const isText = ch.lang === 'text';
  const code = document.getElementById('chapterCode').value.trim();
  if (!code) { showToast(isText ? 'Write your answer first' : 'Write some code first'); return; }
  const box = document.getElementById('dcResult'), btn = document.getElementById('dcCheck');
  btn.disabled = true;
  box.style.display = 'block';
  box.className = 'dsa-rating-result';
  box.textContent = 'Checking...';
  try {
    const res = await fetch('/check', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: ch.title, task: ex.task, reference: ex.solution, answer: code, language: ch.lang || 'python' }),
    });
    const d = await res.json();
    box.className = 'dsa-rating-result ' + (d.correct ? 'correct' : 'incorrect');
    box.innerHTML = `<div class="dsa-rating-header"><span class="dsa-rating-verdict">${escHtml(d.verdict || '')}</span>
      <span class="dsa-rating-score">${escHtml(d.score ?? 0)}/100</span></div>
      <div class="dsa-rating-feedback">${escHtml(d.feedback || '')}</div>`;
    if (d.correct) {
      chapterDone.__daily = chapterDone.__daily || {};
      if (!chapterDone.__daily[key]) {
        chapterDone.__daily[key] = true;
        xp += 30;
        addDaily();            // counts for the streak and the weekly chart
        updateXPDisplay();
        showToast('Daily challenge complete: +30 XP');
      }
      box.innerHTML += '<p class="dash-empty" style="margin-top:10px">Done for today. Come back tomorrow for a new challenge.</p>';
    } else {
      box.innerHTML += `<div class="help-row"><button class="btn-secondary" onclick="tutorHelp('${kind}', 'mistake')">Explain my mistake</button><button class="btn-secondary" onclick="tutorHelp('${kind}', 'socratic')">Guide me with a question</button></div>`;
    }
  } catch { box.textContent = 'Could not reach the checker. Try again.'; }
  btn.disabled = false;
}

// Daily card on the categories page, under the Start here card
function refreshDailyCard() {
  const learn = document.getElementById('learn');
  if (!learn) return;
  let host = document.getElementById('dailyHost');
  if (!host) {
    host = document.createElement('div');
    host.id = 'dailyHost';
    const start = document.getElementById('startHost');
    learn.insertBefore(host, start ? start.nextSibling : learn.firstChild);
  }
  const { key, id } = dailyPick();
  const done = dailyDone(key);
  host.innerHTML = `<div class="start-card daily">
    <div><small>Daily challenge${done ? ' (done)' : ''}</small><b>${escHtml(CHAPTERS[id].title)}</b><span>${currentStreak()} day streak</span></div>
    <button class="btn-primary" onclick="openDaily()">${done ? 'View' : 'Start'}</button></div>`;
}
const baseOpenExplorePlay = openExplore;
openExplore = function (s) { baseOpenExplorePlay(s); refreshDailyCard(); };

updateXPDisplay();   // show the level in the XP pills right away