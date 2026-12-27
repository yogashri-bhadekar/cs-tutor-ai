// ── Accounts, login gate and cross-device sync ──
const AUTH_KEY = 'cs_tutor_auth';
const EMAIL_OK = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
let auth = {};
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY)) || {}; } catch {}
let acctMode = 'login', acctEmail = '';

const acctPage = document.createElement('section');
acctPage.id = 'accountPage';
acctPage.className = 'page';
document.body.appendChild(acctPage);

const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token });
function clearAuth() { auth = {}; try { localStorage.removeItem(AUTH_KEY); } catch {} }

// ── Progress sync ──
function snapshot() {
  return { xp, done: chapterDone, completed: [...completedModules], quiz: quizStats, days: activeDays, daily };
}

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

const baseSaveProgress = saveProgress;
saveProgress = function () { baseSaveProgress(); schedulePush(); };

// ── Login gate: only the landing page and the login page are public ──
const PUBLIC_PAGES = ['landingPage', 'accountPage'];
const gatedShowPage = showPage;
showPage = function (id) {
  if (!auth.token && !PUBLIC_PAGES.includes(id)) { acctMode = 'login'; renderAccount(); id = 'accountPage'; }
  gatedShowPage(id);
  if (!auth.token) {
    bottomNav.classList.remove('show');
    document.body.classList.remove('has-bottom-nav');
  }
  if (id === 'landingPage' && landingAuthLink) landingAuthLink.textContent = auth.token ? 'Account' : 'Log in';
};

// ── Helpers ──
async function postJson(path, body) {
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return await res.json();
  } catch { return { detail: 'Could not reach the server.' }; }
}
const errText = d => typeof d.detail === 'string' ? d.detail : (d.response || 'Please check your details and try again.');
const busy = on => { const b = document.getElementById('acctGo'); if (b) b.disabled = on; };

function togglePw(id, btn) {
  const el = document.getElementById(id);
  const show = el.type === 'password';
  el.type = show ? 'text' : 'password';
  btn.textContent = show ? 'Hide' : 'Show';
}

const pwField = (id, ph, auto, enter) => `<div class="pw-wrap">
  <input id="${id}" type="password" placeholder="${ph}" autocomplete="${auto}" maxlength="100"${enter ? ` onkeydown="if (event.key === 'Enter') ${enter}"` : ''}>
  <button type="button" class="pw-toggle" onclick="togglePw('${id}', this)">Show</button></div>`;

function setMode(mode) {
  const el = document.getElementById('acctEmail');
  if (el && el.value.trim()) acctEmail = el.value.trim();
  acctMode = mode;
  renderAccount();
}

// ── Pages ──
function openAccount() { acctMode = 'login'; renderAccount(); showPage('accountPage'); }

function renderAccount(msg = '', ok = false) {
  const note = `<div class="acct-msg ${ok ? 'ok' : ''}" id="acctMsg">${escHtml(msg)}</div>`;

  if (auth.token) {
    acctPage.innerHTML = `
      <nav class="topbar">
        <button class="back-btn" onclick="openExplore()">← Categories</button>
        <div class="topbar-title"><h2>Account</h2></div>
        <span class="xp-pill">${xp} XP</span>
      </nav>
      <div class="acct-wrap"><div class="card">
        <h3 class="acct-title">Signed in</h3>
        <p class="dash-empty" style="margin-bottom:4px">${escHtml(auth.username)}</p>
        <p class="dash-empty" style="margin-bottom:16px">Your progress saves automatically, so it follows you to any device.</p>
        ${note}
        <div class="acct-row">
          <button class="btn-primary" onclick="syncNow()">Sync now</button>
          <button class="btn-secondary" onclick="logout()">Log out</button>
        </div>
      </div></div>`;
    return;
  }

  const email = `<input id="acctEmail" type="email" placeholder="Email" autocomplete="email" maxlength="100" value="${escHtml(acctEmail)}">`;
  const forms = {
    login: `
      <h3 class="acct-title">Welcome back</h3>
      <p class="dash-empty" style="margin-bottom:16px">Log in to continue learning.</p>
      ${email}${pwField('acctPass', 'Password', 'current-password', "submitAuth('login')")}${note}
      <div class="acct-row"><button class="btn-primary" id="acctGo" onclick="submitAuth('login')">Log in</button></div>
      <div class="acct-links"><a onclick="setMode('forgot')">Forgot password?</a><a onclick="setMode('register')">Create an account</a></div>`,
    register: `
      <h3 class="acct-title">Create your account</h3>
      <p class="dash-empty" style="margin-bottom:16px">Free. Your progress is saved to your account.</p>
      ${email}${pwField('acctPass', 'Password (6+ characters)', 'new-password', "submitAuth('register')")}${note}
      <div class="acct-row"><button class="btn-primary" id="acctGo" onclick="submitAuth('register')">Create account</button></div>
      <div class="acct-links"><span></span><a onclick="setMode('login')">I already have an account</a></div>`,
    forgot: `
      <h3 class="acct-title">Reset your password</h3>
      <p class="dash-empty" style="margin-bottom:16px">Enter your email and we will send you a 6-digit code.</p>
      ${email}${note}
      <div class="acct-row"><button class="btn-primary" id="acctGo" onclick="sendCode()">Send code</button></div>
      <div class="acct-links"><span></span><a onclick="setMode('login')">Back to log in</a></div>`,
    reset: `
      <h3 class="acct-title">Enter the code</h3>
      <p class="dash-empty" style="margin-bottom:16px">We sent a 6-digit code to ${escHtml(acctEmail)}. It is valid for 15 minutes.</p>
      <input id="acctCode" inputmode="numeric" placeholder="6-digit code" maxlength="6" autocomplete="one-time-code">
      ${pwField('acctPass', 'New password (6+ characters)', 'new-password', 'submitReset()')}${note}
      <div class="acct-row"><button class="btn-primary" id="acctGo" onclick="submitReset()">Reset password</button></div>
      <div class="acct-links"><a onclick="setMode('forgot')">Send a new code</a><a onclick="setMode('login')">Back to log in</a></div>`,
  };

  acctPage.innerHTML = `
    <nav class="lp-nav">
      <div class="nav-logo"><svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg><span class="logo-text">CS Tutor AI</span></div>
      <button class="back-to-landing" onclick="showPage('landingPage')">← Home</button>
    </nav>
    <div class="acct-wrap"><div class="card">${forms[acctMode]}</div></div>`;
}

// ── Actions ──
async function finishLogin(data) {
  auth = { token: data.token, username: data.username };
  localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  acctMode = 'login';
  await pullNow();
  showToast('Signed in');
  openExplore();
}

async function submitAuth(kind) {
  const email = document.getElementById('acctEmail').value.trim().toLowerCase();
  const password = document.getElementById('acctPass').value;
  const msg = document.getElementById('acctMsg');
  msg.className = 'acct-msg';
  if (!EMAIL_OK.test(email)) { msg.textContent = 'Please enter a valid email address.'; return; }
  if (password.length < 6) { msg.textContent = 'Password needs at least 6 characters.'; return; }
  acctEmail = email;
  busy(true);
  msg.textContent = 'Please wait...';
  const data = await postJson('/auth/' + kind, { email, password });
  if (!data.token) { msg.textContent = errText(data); busy(false); return; }
  await finishLogin(data);
}

async function sendCode() {
  const email = document.getElementById('acctEmail').value.trim().toLowerCase();
  const msg = document.getElementById('acctMsg');
  msg.className = 'acct-msg';
  if (!EMAIL_OK.test(email)) { msg.textContent = 'Please enter a valid email address.'; return; }
  busy(true);
  msg.textContent = 'Sending...';
  const data = await postJson('/auth/forgot', { email });
  if (!data.ok) { msg.textContent = errText(data); busy(false); return; }
  acctEmail = email;
  acctMode = 'reset';
  renderAccount('If that email has an account, a code is on its way.', true);
}

async function submitReset() {
  const code = document.getElementById('acctCode').value.trim();
  const password = document.getElementById('acctPass').value;
  const msg = document.getElementById('acctMsg');
  msg.className = 'acct-msg';
  if (!/^\d{6}$/.test(code)) { msg.textContent = 'Enter the 6-digit code from the email.'; return; }
  if (password.length < 6) { msg.textContent = 'Password needs at least 6 characters.'; return; }
  busy(true);
  msg.textContent = 'Please wait...';
  const data = await postJson('/auth/reset', { email: acctEmail, code, password });
  if (!data.token) { msg.textContent = errText(data); busy(false); return; }
  await finishLogin(data);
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
  btn.textContent = 'Account';
  btn.onclick = openAccount;
  parent.insertBefore(btn, before || null);
}
const exploreNavEl = document.querySelector('#explorePage .lp-nav');
addAccountButton(exploreNavEl, exploreNavEl?.lastElementChild);
const topicsNavEl = document.querySelector('#homePage .nav-links');
addAccountButton(topicsNavEl, topicsNavEl?.firstElementChild);

let landingAuthLink = null;
const landingLinks = document.querySelector('#landingPage .lp-links');
if (landingLinks) {
  landingAuthLink = document.createElement('a');
  landingAuthLink.href = '#';
  landingAuthLink.textContent = auth.token ? 'Account' : 'Log in';
  landingAuthLink.onclick = e => { e.preventDefault(); openAccount(); };
  landingLinks.appendChild(landingAuthLink);
}

if (typeof bottomNav !== 'undefined') {
  const tab = document.createElement('button');
  tab.dataset.page = 'accountPage';
  tab.textContent = 'Account';
  tab.onclick = openAccount;
  bottomNav.appendChild(tab);
  BOTTOM_PAGES.push('accountPage');
}

if (auth.token) pullNow();