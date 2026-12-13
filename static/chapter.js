// Chapter pages. To add a chapter, add another entry to CHAPTERS.
const CHAPTERS = {
  py_variables: {
    title: 'Variables and Data Types',
    learn: [
      ['What is a variable?', 'A variable is a name that refers to a value. You create one with =, for example age = 20. Python works out the type for you.'],
      ['Naming rules', 'Names can use letters, digits and underscores, but cannot start with a digit. They are case-sensitive, so age and Age are different. Keywords such as for and class cannot be used.'],
      ['Basic data types', 'int is a whole number (20), float is a decimal (5.4), str is text ("Asha") and bool is True or False.'],
      ['Changing types', 'Use int(), float() and str() to convert values. input() always returns a string, so convert it before doing maths.'],
    ],
    examples: [
      ['Creating variables', `name = "Asha"
age = 20
height = 5.4
is_student = True
print(name, age, height, is_student)`],
      ['Checking types', `x = 10
print(type(x))    # <class 'int'>
x = "ten"
print(type(x))    # <class 'str'>`],
      ['Converting types', `marks = "85"
total = int(marks) + 5
print("Total: " + str(total))    # Total: 90`],
    ],
    practice: {
      task: 'Create variables name, age, height and is_student with a string, integer, float and boolean. Print each value along with its type.',
      starter: '# write your code here\n',
      solution: `name = "Asha"
age = 20
height = 5.4
is_student = True
for value in (name, age, height, is_student):
    print(value, type(value))`,
    },
    challenge: {
      task: 'A shop has price = "250" (a string) and quantity = 3. Add 18% GST to the bill and print: Total: 885.0',
      starter: 'price = "250"\nquantity = 3\n\n',
      solution: `price = "250"
quantity = 3
amount = int(price) * quantity
total = amount + amount * 18 / 100
print("Total:", total)`,
    },
  },
};

const CHAPTER_TABS = { learn: 'Learn', examples: 'Code Examples', test: 'Test Yourself', practice: 'Practice', challenge: 'Challenge' };
const chapterDrafts = {};
let chapterId = null;
let quizFromChapter = false;

const chapterPage = document.createElement('section');
chapterPage.id = 'chapterPage';
chapterPage.className = 'page';
document.body.appendChild(chapterPage);

// Topics with a chapter open here; all others work as before
const baseOpenApp = openApp;
openApp = function (id) {
  if (CHAPTERS[id]) openChapter(id);
  else baseOpenApp(id);
};

const baseCloseQuiz = closeQuiz;
closeQuiz = function () {
  if (quizFromChapter) { quizFromChapter = false; showPage('chapterPage'); }
  else baseCloseQuiz();
};

function openChapter(id) {
  chapterId = id;
  showPage('chapterPage');
  showChapterTab('learn');
}

function showChapterTab(tab) {
  const ch = CHAPTERS[chapterId];
  const tabs = Object.entries(CHAPTER_TABS).map(([key, label]) =>
    `<button class="viz-variant-btn ${key === tab ? 'active' : ''}" onclick="showChapterTab('${key}')">${label}</button>`).join('');

  let body = '';
  if (tab === 'learn') {
    body = ch.learn.map(([h, p]) => `<h4 class="reply-heading">${escHtml(h)}</h4><p class="reply-p">${escHtml(p)}</p>`).join('')
      + `<div class="controls" style="margin-top:16px"><button class="btn-primary" onclick="baseOpenApp('${chapterId}')">Visualize and ask the AI tutor</button></div>`;
  } else if (tab === 'examples') {
    body = ch.examples.map(([h, code]) => `<h4 class="reply-heading">${escHtml(h)}</h4><pre class="code-block">${escHtml(code)}</pre>`).join('');
  } else if (tab === 'test') {
    body = `<p class="reply-p">Five AI questions on this chapter.</p><button class="btn-primary" onclick="startChapterQuiz()">Start quiz</button>`;
  } else {
    body = `<p class="reply-p">${escHtml(ch[tab].task)}</p>
      <textarea id="chapterCode" class="dsa-code-input" spellcheck="false" oninput="chapterDrafts['${chapterId}${tab}'] = this.value">${escHtml(chapterDrafts[chapterId + tab] ?? ch[tab].starter)}</textarea>
      <div class="controls"><button class="btn-primary" id="chapterCheck" onclick="checkChapterCode('${tab}')">Check my code</button></div>
      <div id="chapterResult" class="dsa-rating-result" style="display:none"></div>`;
  }
  const keys = Object.keys(CHAPTER_TABS);
  const next = keys[keys.indexOf(tab) + 1];
  if (next) {
    body += `<div style="text-align:right;margin-top:18px"><button class="btn-secondary" onclick="showChapterTab('${next}'); window.scrollTo(0, 0)">Next: ${CHAPTER_TABS[next]} →</button></div>`;
  }
  
  chapterPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="goHome()">← Topics</button>
      <div class="topbar-title"><h2>${escHtml(ch.title)}</h2></div>
      <span></span>
    </nav>
    <div class="quiz-container">
      <div class="viz-variant-row">${tabs}</div>
      <div class="card">${body}</div>
    </div>`;
}

function startChapterQuiz() {
  currentModule = chapterId;
  quizFromChapter = true;
  openQuiz();
}

async function checkChapterCode(kind) {
  const ch = CHAPTERS[chapterId];
  const code = document.getElementById('chapterCode').value.trim();
  if (!code) { showToast('Write some code first'); return; }

  const box = document.getElementById('chapterResult');
  const btn = document.getElementById('chapterCheck');
  btn.disabled = true;
  box.style.display = 'block';
  box.textContent = 'Checking your code...';

  try {
    const res = await fetch('/dsa/rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        problem_title: ch.title,
        problem_statement: ch[kind].task,
        reference_solution: ch[kind].solution,
        user_code: code,
        language: 'python',
      }),
    });
    const data = await res.json();
    box.className = 'dsa-rating-result ' + (data.correct ? 'correct' : 'incorrect');
    box.innerHTML = `<div class="dsa-rating-header"><span class="dsa-rating-verdict">${escHtml(data.verdict)}</span>
      <span class="dsa-rating-score">${escHtml(data.score)}/100</span></div>
      <div class="dsa-rating-feedback">${escHtml(data.feedback)}</div>`;
  } catch {
    box.textContent = 'Could not reach the checker. Try again.';
  }
  btn.disabled = false;
}