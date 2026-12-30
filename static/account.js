// ── Accounts, login gate and cross-device sync ──
const AUTH_KEY = 'cs_tutor_auth';
const EMAIL_OK = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
let auth = {};
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY)) || {}; } catch {}
let acctMode = 'login', acctEmail = '';

const acctPage = document.createElement('section');
acctPage.id = 'accountPage';
acctPage.className = 'page';
document.body.appendChild(acctPage);

const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token });
function clearAuth() { auth = {}; try { localStorage.removeItem(AUTH_KEY); sessionStorage.removeItem(AUTH_KEY); } catch {} }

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

const BOLT = '<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg>';
const ICON_MAIL = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg>';
const ICON_LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const ICON_CODE = '<svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>';

const textField = (id, ph, icon, extra) => `<div class="af"><span class="af-icon">${icon}</span><input id="${id}" placeholder="${ph}" ${extra}></div>`;
const pwField = (id, ph, auto, enter) => `<div class="af"><span class="af-icon">${ICON_LOCK}</span>
  <input id="${id}" type="password" placeholder="${ph}" autocomplete="${auto}" maxlength="100"${enter ? ` onkeydown="if (event.key === 'Enter') ${enter}"` : ''}>
  <button type="button" class="pw-toggle" onclick="togglePw('${id}', this)">Show</button></div>`;

const PHONES = `<div class="phones">
  <div class="phone p1">
    <div class="ph-h">Your Progress</div>
    <div class="ph-card ph-row">
      <svg viewBox="0 0 44 44" class="ph-ring"><circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round" stroke-dasharray="88 113" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle">78%</text></svg>
      <div><b>You are growing strong</b><span>Keep the streak alive</span></div>
    </div>
    <div class="ph-sub">Your learning streak</div>
    <div class="ph-card"><b>5-day streak</b><div class="ph-days">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<i class="${i < 5 ? 'on' : ''}">${BOLT}<em>${d}</em></i>`).join('')}</div></div>
    <div class="ph-sub">Achievements</div>
    <div class="ph-card ph-ach"><div><b>Active Learner</b><span>3 chapters this week</span></div><u>3/5</u></div>
    <div class="ph-card ph-ach"><div><b>Consistency Champ</b><span>On track this week</span></div><u>100%</u></div>
  </div>
  <div class="phone p2">
    <div class="ph-h">Good morning</div>
    <div class="ph-sub" style="margin-top:0">What do you want to achieve today?</div>
    <div class="ph-tiles">
      <div class="ph-tile"><b>Learn</b><span>Chapters at your level</span></div>
      <div class="ph-tile"><b>Visualize</b><span>Watch it step by step</span></div>
      <div class="ph-tile"><b>Practice</b><span>Code and get feedback</span></div>
      <div class="ph-tile"><b>AI Tutor</b><span>Ask any doubt</span></div>
    </div>
    <div class="ph-sub">Recommended for you</div>
    <div class="ph-reco">Dynamic Programming</div>
  </div>
</div>`;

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

  const email = `<label class="af-label">Email</label>` + textField('acctEmail', 'Enter your email', ICON_MAIL,
    `type="email" autocomplete="email" maxlength="100" value="${escHtml(acctEmail)}"`);
  const remember = withForgot => `<div class="af-row"><label class="af-check"><input type="checkbox" id="acctRemember" checked> Remember me on this device</label>${withForgot ? `<a onclick="setMode('forgot')">Forgot password</a>` : '<span></span>'}</div>`;
  const go = (label, fn) => `<button class="auth-go" id="acctGo" onclick="${fn}">${label}</button>`;

  const modes = {
    login: [`<h1>Log in to your account</h1><p class="auth-sub">Welcome back. Please enter your details.</p>
      ${email}<label class="af-label">Password</label>${pwField('acctPass', 'Enter your password', 'current-password', "submitAuth('login')")}
      ${remember(true)}${note}${go('Sign in', "submitAuth('login')")}`,
      `Don't have an account? <a onclick="setMode('register')">Sign up</a>`],
    register: [`<h1>Create your account</h1><p class="auth-sub">Free. Your progress is saved to your account.</p>
      ${email}<label class="af-label">Password</label>${pwField('acctPass', 'At least 6 characters', 'new-password', "submitAuth('register')")}
      ${remember(false)}${note}${go('Create account', "submitAuth('register')")}`,
      `Already have an account? <a onclick="setMode('login')">Log in</a>`],
    forgot: [`<h1>Reset your password</h1><p class="auth-sub">Enter your email and we will send you a 6-digit code.</p>
      ${email}${note}${go('Send code', 'sendCode()')}`,
      `<a onclick="setMode('login')">Back to log in</a>`],
    reset: [`<h1>Enter the code</h1><p class="auth-sub">We sent a 6-digit code to ${escHtml(acctEmail)}. It is valid for 15 minutes.</p>
      <label class="af-label">Code</label>${textField('acctCode', '6-digit code', ICON_CODE, 'inputmode="numeric" maxlength="6" autocomplete="one-time-code"')}
      <label class="af-label">New password</label>${pwField('acctPass', 'At least 6 characters', 'new-password', 'submitReset()')}
      ${note}${go('Reset password', 'submitReset()')}`,
      `<a onclick="setMode('forgot')">Send a new code</a> &nbsp;·&nbsp; <a onclick="setMode('login')">Back to log in</a>`],
  };
  const [inner, below] = modes[acctMode];

  acctPage.innerHTML = `<div class="auth-split">
    <div class="auth-left">
      <div class="auth-brand">${BOLT}<span>CS Tutor AI</span></div>
      <div class="auth-form">${inner}<div class="auth-switch">${below}</div></div>
      <div class="auth-foot"><span>© 2026 CS Tutor AI · Yogashri Bhadekar</span><a onclick="showPage('landingPage')">← Home</a></div>
    </div>
    <div class="auth-right">${PHONES}</div>
  </div>`;
}

// ── Actions ──
async function finishLogin(data) {
  auth = { token: data.token, username: data.username };
    const keep = document.getElementById('acctRemember');
  (keep && !keep.checked ? sessionStorage : localStorage).setItem(AUTH_KEY, JSON.stringify(auth));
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

function openAccount() { acctMode = 'login'; renderAccount(); showPage('accountPage'); }

function setMode(mode) {
  acctEmail = document.getElementById('acctEmail')?.value.trim() || acctEmail;
  acctMode = mode;
  renderAccount();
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