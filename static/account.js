// ── Accounts and cross-device sync ──
const AUTH_KEY = 'cs_tutor_auth';
let auth = {};
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY)) || {}; } catch {}

const acctPage = document.createElement('section');
acctPage.id = 'accountPage';
acctPage.className = 'page';
document.body.appendChild(acctPage);

const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token });
function clearAuth() { auth = {}; try { localStorage.removeItem(AUTH_KEY); } catch {} }

function snapshot() {
  return { xp, done: chapterDone, completed: [...completedModules], quiz: quizStats, days: activeDays, daily };
}

// Combine the account's progress with this device, keeping the best of both
function mergeProgress(s) {
  if (!s) return;
  xp = Math.max(xp, s.xp || 0);
  for (const [id, tabs] of Object.entries(s.done || {})) chapterDone[id] = Object.assign(chapterDone[id] || {}, tabs);
  (s.completed || []).forEach(id => completedModules.add(id));
  (s.days || []).forEach(d => { if (!activeDays.includes(d)) activeDays.push(d); });
  for (const [d, n] of Object.entries(s.daily || {})) daily[d] = Math.max(daily[d] || 0, n);
  for (const [id, q] of Object.entries(s.quiz || {})) {
    const mine = quizStats[id];
    if (!mine || (q.attempts || 0) > mine.attempts) quizStats[id] = q;
  }
}

let pushTimer = null;
function schedulePush() {
  if (!auth.token) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushNow, 2000);
}

async function pushNow() {
  if (!auth.token) return;
  try { await fetch('/progress', { method: 'PUT', headers: authHeaders(), body: JSON.stringify({ data: snapshot() }) }); } catch {}
}

async function pullNow() {
  if (!auth.token) return false;
  try {
    const res = await fetch('/progress', { headers: authHeaders() });
    if (res.status === 401) { clearAuth(); return false; }
    mergeProgress((await res.json()).data);
    updateXPDisplay();
    return true;
  } catch { return false; }
}

// Every local save also syncs to the account
const baseSaveProgress = saveProgress;
saveProgress = function () { baseSaveProgress(); schedulePush(); };

function openAccount() { renderAccount(); showPage('accountPage'); }

function renderAccount(msg = '', ok = false) {
  const note = `<div class="acct-msg ${ok ? 'ok' : ''}" id="acctMsg">${escHtml(msg)}</div>`;
  const body = auth.token ? `
    <h3 class="acct-title">Signed in as ${escHtml(auth.username)}</h3>
    <p class="dash-empty" style="margin-bottom:16px">Your progress saves to your account automatically, so it follows you to any device.</p>
    ${note}
    <div class="acct-row">
      <button class="btn-primary" onclick="syncNow()">Sync now</button>
      <button class="btn-secondary" onclick="logout()">Log out</button>
    </div>` : `
    <h3 class="acct-title">Log in or create an account</h3>
    <p class="dash-empty" style="margin-bottom:16px">Keep your progress on every device. What you have done so far is kept.</p>
    <input id="acctUser" placeholder="Username" autocomplete="username" maxlength="30">
    <input id="acctPass" type="password" placeholder="Password (6+ characters)" autocomplete="current-password" maxlength="100" onkeydown="if (event.key === 'Enter') submitAuth('login')">
    ${note}
    <div class="acct-row">
      <button class="btn-primary" id="acctLogin" onclick="submitAuth('login')">Log in</button>
      <button class="btn-secondary" id="acctRegister" onclick="submitAuth('register')">Create account</button>
    </div>`;

  acctPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="openExplore()">← Categories</button>
      <div class="topbar-title"><h2>Account</h2></div>
      <span class="xp-pill">${xp} XP</span>
    </nav>
    <div class="acct-wrap"><div class="card">${body}</div></div>`;
}

async function submitAuth(kind) {
  const username = document.getElementById('acctUser').value.trim();
  const password = document.getElementById('acctPass').value;
  const msg = document.getElementById('acctMsg');
  const buttons = [document.getElementById('acctLogin'), document.getElementById('acctRegister')];
  msg.className = 'acct-msg';
  if (username.length < 3 || password.length < 6) { msg.textContent = 'Username needs 3+ characters and password 6+.'; return; }
  buttons.forEach(b => b.disabled = true);
  msg.textContent = 'Please wait...';
  try {
    const res = await fetch('/auth/' + kind, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!data.token) {
      msg.textContent = typeof data.detail === 'string' ? data.detail : (data.response || 'Something went wrong. Try again.');
      buttons.forEach(b => b.disabled = false);
      return;
    }
    auth = { token: data.token, username: data.username };
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    await pullNow();
    showToast('Signed in');
    renderAccount('Progress synced.', true);
  } catch {
    msg.textContent = 'Could not reach the server.';
    buttons.forEach(b => b.disabled = false);
  }
}

async function syncNow() {
  await pullNow();
  await pushNow();
  renderAccount('Synced just now.', true);
}

async function logout() {
  try { await fetch('/auth/logout', { method: 'POST', headers: authHeaders() }); } catch {}
  clearAuth();
  try { localStorage.removeItem(STORE_KEY); } catch {}   // the next person on this browser starts clean
  location.reload();
}

// ── Where the login shows up ──
function addAccountButton(parent, before) {
  if (!parent) return;
  const btn = document.createElement('button');
  btn.className = 'back-to-landing top-link';
  btn.textContent = auth.token ? 'Account' : 'Log in';
  btn.onclick = openAccount;
  parent.insertBefore(btn, before || null);
}
addAccountButton(document.querySelector('#explorePage .lp-nav'), document.querySelector('#explorePage .lp-nav')?.lastElementChild);
addAccountButton(document.querySelector('#homePage .nav-links'), document.querySelector('#homePage .nav-links')?.firstElementChild);

const landingLinks = document.querySelector('#landingPage .lp-links');
if (landingLinks) {
  const a = document.createElement('a');
  a.href = '#';
  a.textContent = auth.token ? 'Account' : 'Log in';
  a.onclick = e => { e.preventDefault(); openAccount(); };
  landingLinks.appendChild(a);
}

if (typeof bottomNav !== 'undefined') {
  const tab = document.createElement('button');
  tab.dataset.page = 'accountPage';
  tab.textContent = auth.token ? 'Account' : 'Log in';
  tab.onclick = openAccount;
  bottomNav.appendChild(tab);
  BOTTOM_PAGES.push('accountPage');
}

if (auth.token) pullNow();