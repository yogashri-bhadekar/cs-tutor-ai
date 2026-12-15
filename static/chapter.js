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
    py_loops: {
    title: 'Loops and Conditions',
    learn: [
      ['Making decisions with if', 'if runs a block only when its condition is True. Add elif for more conditions and else for everything else. Python uses indentation, not braces, to mark a block.'],
      ['The for loop', 'for repeats a block once for each item in a sequence. range(5) gives 0 to 4, and range(1, 6) gives 1 to 5.'],
      ['The while loop', 'while repeats as long as its condition stays True. Something inside the loop must change the condition, or it will never stop.'],
      ['break and continue', 'break leaves the loop immediately. continue skips the rest of the current round and moves on to the next one.'],
    ],
    examples: [
      ['if, elif, else', `marks = 72
if marks >= 90:
    print("Grade A")
elif marks >= 60:
    print("Grade B")
else:
    print("Grade C")`],
      ['for loop with range', `for i in range(1, 6):
    print(i, "squared is", i * i)`],
      ['while loop with break', `count = 0
while True:
    count += 1
    if count == 3:
        continue
    if count > 5:
        break
    print(count)    # 1 2 4 5`],
    ],
    practice: {
      task: 'Use a for loop to print the numbers from 1 to 10. Next to each number, print whether it is even or odd.',
      starter: '# write your code here\n',
      solution: `for n in range(1, 11):
    if n % 2 == 0:
        print(n, "even")
    else:
        print(n, "odd")`,
    },
    challenge: {
      task: 'FizzBuzz: for numbers 1 to 15, print Fizz if divisible by 3, Buzz if divisible by 5, FizzBuzz if divisible by both, otherwise the number.',
      starter: '# write your code here\n',
      solution: `for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`,
    },
  },
    py_functions: {
    title: 'Functions',
    learn: [
      ['What is a function?', 'A function is a named block of code you can run whenever you need it. You write it once with def and call it as many times as you like, which avoids repeating code.'],
      ['Parameters and return', 'Parameters are the inputs a function receives. return sends a result back to the caller. A function without return gives back None.'],
      ['Default and keyword arguments', 'A parameter can have a default value, such as def greet(name, greeting="Hello"). You can also pass arguments by name, which makes calls easier to read.'],
      ['Scope', 'A variable created inside a function is local and disappears when the function ends. Variables created outside are global and can be read, but not changed, inside a function without the global keyword.'],
    ],
    examples: [
      ['Defining and calling', `def greet(name):
    return "Hello, " + name

print(greet("Asha"))    # Hello, Asha`],
      ['Default and keyword arguments', `def power(base, exponent=2):
    return base ** exponent

print(power(5))                 # 25
print(power(2, 3))              # 8
print(power(exponent=4, base=2))  # 16`],
      ['Local scope', `def counter():
    count = 10      # local variable
    return count

print(counter())    # 10
# print(count)      # NameError: count only exists inside the function`],
    ],
    practice: {
      task: 'Write a function rectangle_area(length, width) that returns the area. Call it with 5 and 3 and print the result.',
      starter: '# write your code here\n',
      solution: `def rectangle_area(length, width):
    return length * width

print(rectangle_area(5, 3))`,
    },
    challenge: {
      task: 'Write a function count_vowels(text) that returns how many vowels (a, e, i, o, u, in any case) the text contains. Print count_vowels("Programming"), which should give 3.',
      starter: '# write your code here\n',
      solution: `def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch in "aeiou":
            count += 1
    return count

print(count_vowels("Programming"))`,
    },
  },

  py_lists: {
    title: 'Lists and Tuples',
    learn: [
      ['What is a list?', 'A list stores an ordered collection of items inside square brackets, such as [10, 20, 30]. Items are numbered from 0, and a list can be changed after it is created.'],
      ['Common list methods', 'append() adds an item at the end, insert() adds at a position, remove() deletes a value, pop() removes and returns an item, and sort() orders the list. len() gives the number of items.'],
      ['Slicing', 'list[1:4] gives the items at positions 1, 2 and 3. list[:3] gives the first three, and list[::-1] gives the list reversed. Slicing always returns a new list.'],
      ['Tuples', 'A tuple looks like a list but uses round brackets and cannot be changed once created. Use it for fixed data, such as coordinates or days of the week.'],
    ],
    examples: [
      ['Creating and changing a list', `fruits = ["apple", "banana", "cherry"]
fruits.append("mango")
fruits[0] = "grape"
print(fruits)         # ['grape', 'banana', 'cherry', 'mango']
print(len(fruits))    # 4`],
      ['Slicing', `nums = [10, 20, 30, 40, 50]
print(nums[1:4])    # [20, 30, 40]
print(nums[:2])     # [10, 20]
print(nums[::-1])   # [50, 40, 30, 20, 10]`],
      ['Tuples cannot change', `point = (4, 7)
x, y = point
print(x, y)         # 4 7
# point[0] = 9      # TypeError: tuples do not support item assignment`],
    ],
    practice: {
      task: 'Given marks = [45, 78, 92, 60, 33], print the highest mark, the lowest mark and the average.',
      starter: 'marks = [45, 78, 92, 60, 33]\n\n',
      solution: `marks = [45, 78, 92, 60, 33]
print("Highest:", max(marks))
print("Lowest:", min(marks))
print("Average:", sum(marks) / len(marks))`,
    },
    challenge: {
      task: 'Given nums = [3, 8, 1, 9, 4, 7], build a new list with the squares of only the even numbers, sorted from largest to smallest. Print [64, 16].',
      starter: 'nums = [3, 8, 1, 9, 4, 7]\n\n',
      solution: `nums = [3, 8, 1, 9, 4, 7]
result = sorted([n * n for n in nums if n % 2 == 0], reverse=True)
print(result)`,
    },
  },
    py_dictsets: {
    title: 'Dictionaries and Sets',
    learn: [
      ['What is a dictionary?', 'A dictionary stores data as key-value pairs inside curly brackets, such as {"name": "Asha", "age": 20}. You look up a value by its key instead of by a position, and lookups are very fast.'],
      ['Common dictionary methods', 'get() reads a value without crashing if the key is missing. keys(), values() and items() give you the contents for looping. update() adds or changes several pairs, and pop() removes a key.'],
      ['What is a set?', 'A set is an unordered collection of unique items. Adding a duplicate does nothing, so converting a list to a set is the quickest way to remove duplicates.'],
      ['Set operations', 'a | b is the union (everything), a & b is the intersection (only what both share) and a - b is the difference (in a but not in b).'],
    ],
    examples: [
      ['Creating and reading a dictionary', `student = {"name": "Asha", "age": 20}
student["course"] = "BCS"
print(student["name"])              # Asha
print(student.get("city", "N/A"))   # N/A (key is missing)
print(student)`],
      ['Looping through a dictionary', `marks = {"maths": 85, "physics": 72, "python": 91}
for subject, score in marks.items():
    print(subject, "->", score)`],
      ['Sets', `a = {1, 2, 3, 3, 2}
b = {3, 4, 5}
print(a)        # {1, 2, 3}
print(a | b)    # {1, 2, 3, 4, 5}
print(a & b)    # {3}
print(a - b)    # {1, 2}`],
    ],
    practice: {
      task: 'Create a dictionary student with name, age and course. Add a city key, then print every key and value on its own line.',
      starter: '# write your code here\n',
      solution: `student = {"name": "Asha", "age": 20, "course": "BCS"}
student["city"] = "Mumbai"
for key, value in student.items():
    print(key, ":", value)`,
    },
    challenge: {
      task: 'Count how many times each word appears in text = "the cat and the dog and the bird". Store the counts in a dictionary and print it. Expected: {"the": 3, "cat": 1, "and": 2, "dog": 1, "bird": 1}',
      starter: 'text = "the cat and the dog and the bird"\n\n',
      solution: `text = "the cat and the dog and the bird"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)`,
    },
  },

  py_strings: {
    title: 'Strings',
    learn: [
      ['What is a string?', 'A string is text inside single or double quotes. Each character has a position starting from 0, so "Python"[0] is "P" and "Python"[-1] is "n".'],
      ['Strings cannot be changed', 'Strings are immutable. Methods such as upper() or replace() never change the original, they return a new string, so you must store the result in a variable.'],
      ['Useful methods', 'strip() removes extra spaces, lower() and upper() change case, split() breaks text into a list, join() builds text from a list, replace() swaps text and find() gives the position of a word.'],
      ['f-strings', 'Put f before the quotes and write variables inside curly brackets, such as f"Hello {name}". It is the cleanest way to build messages from values.'],
    ],
    examples: [
      ['Indexing and slicing', `word = "Python"
print(word[0])      # P
print(word[-1])     # n
print(word[1:4])    # yth
print(word[::-1])   # nohtyP`],
      ['String methods', `text = "  Hello World  "
print(text.strip())             # Hello World
print(text.strip().upper())     # HELLO WORLD
print(text.replace("World", "Python"))
print("a,b,c".split(","))       # ['a', 'b', 'c']
print("-".join(["x", "y", "z"]))  # x-y-z`],
      ['f-strings', `name = "Asha"
marks = 87.5
print(f"{name} scored {marks}%")
print(f"Next year: {20 + 1}")`],
    ],
    practice: {
      task: 'Given name = "  asha patil  ", remove the extra spaces, convert it to title case and print the result and its length. Expected: Asha Patil 10',
      starter: 'name = "  asha patil  "\n\n',
      solution: `name = "  asha patil  "
clean = name.strip().title()
print(clean, len(clean))`,
    },
    challenge: {
      task: 'Write a function is_palindrome(text) that returns True if the text reads the same backwards, ignoring spaces and upper or lower case. Print is_palindrome("Never odd or even"), which should give True.',
      starter: '# write your code here\n',
      solution: `def is_palindrome(text):
    cleaned = text.replace(" ", "").lower()
    return cleaned == cleaned[::-1]

print(is_palindrome("Never odd or even"))`,
    },
  },

  py_oop: {
    title: 'OOP in Python',
    learn: [
      ['Classes and objects', 'A class is a blueprint and an object is something built from it. If Dog is the class, then your pet Rex is an object of that class. You can create as many objects as you like from one class.'],
      ['__init__ and self', '__init__ runs automatically when an object is created and sets up its starting values. self means "this object", and every method in a class must take it as its first parameter.'],
      ['Methods', 'A method is a function defined inside a class. It can read and change the object data using self, for example self.name.'],
      ['Inheritance', 'A child class can reuse everything from a parent class and add or change what it needs. Write class Dog(Animal) and use super() to call the parent version of a method.'],
    ],
    examples: [
      ['A simple class', `class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        return self.name + " says Woof!"

rex = Dog("Rex")
print(rex.bark())    # Rex says Woof!`],
      ['Many objects, separate data', `class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

a = Student("Asha", 85)
b = Student("Ravi", 72)
print(a.name, a.marks)
print(b.name, b.marks)`],
      ['Inheritance', `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Cat(Animal):
    def speak(self):
        return self.name + " says Meow!"

print(Cat("Kitty").speak())    # Kitty says Meow!`],
    ],
    practice: {
      task: 'Create a class Rectangle with width and height set in __init__ and a method area() that returns width * height. Make Rectangle(4, 5) and print its area.',
      starter: '# write your code here\n',
      solution: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

print(Rectangle(4, 5).area())`,
    },
    challenge: {
      task: 'Create a class BankAccount that starts with a balance, with methods deposit(amount) and withdraw(amount). If a withdrawal is more than the balance, print "Insufficient balance" and leave the balance unchanged. Start with 1000, deposit 500, try to withdraw 2000, withdraw 300, then print the balance (1200).',
      starter: '# write your code here\n',
      solution: `class BankAccount:
    def __init__(self, balance):
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient balance")
        else:
            self.balance -= amount

account = BankAccount(1000)
account.deposit(500)
account.withdraw(2000)
account.withdraw(300)
print(account.balance)`,
    },
  },

  py_fileio: {
    title: 'File Handling',
    learn: [
      ['Opening a file', 'open("name.txt", mode) gives you access to a file. The mode decides what you can do: "r" reads, "w" writes (and erases old content) and "a" appends to the end.'],
      ['The with statement', 'Write with open(...) as f: and Python closes the file for you, even if an error happens. Always prefer it to opening and closing manually.'],
      ['Reading', 'f.read() returns the whole file as one string, f.readline() returns one line and f.readlines() returns a list of lines. You can also loop over f directly, which handles big files well.'],
      ['Handling errors', 'Opening a file that does not exist raises FileNotFoundError. Wrap the code in try and except so your program can show a friendly message instead of crashing.'],
    ],
    examples: [
      ['Writing a file', `with open("notes.txt", "w") as f:
    f.write("First line\\n")
    f.write("Second line\\n")`],
      ['Reading a file', `with open("notes.txt", "r") as f:
    for line in f:
        print(line.strip())`],
      ['Appending and handling a missing file', `with open("notes.txt", "a") as f:
    f.write("Third line\\n")

try:
    with open("missing.txt", "r") as f:
        print(f.read())
except FileNotFoundError:
    print("File not found")`],
    ],
    practice: {
      task: 'Write three lines of text to a file called notes.txt, then read the file back and print each line with its line number, like "1: First line".',
      starter: '# write your code here\n',
      solution: `with open("notes.txt", "w") as f:
    f.write("First line\\n")
    f.write("Second line\\n")
    f.write("Third line\\n")

with open("notes.txt", "r") as f:
    for number, line in enumerate(f, start=1):
        print(f"{number}: {line.strip()}")`,
    },
    challenge: {
      task: 'Write a function count_words(filename) that returns the number of words in a file. If the file does not exist, print "File not found" and return 0. Test it with notes.txt and with a file name that does not exist.',
      starter: '# write your code here\n',
      solution: `def count_words(filename):
    try:
        with open(filename, "r") as f:
            return len(f.read().split())
    except FileNotFoundError:
        print("File not found")
        return 0

print(count_words("notes.txt"))
print(count_words("nothing.txt"))`,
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
// Sidebar clicks open the chapter too (the Visualize button still opens the tutor page)
// "Back to chapter" button on the tutor page (only shown for topics that have a chapter)
const chapterBackBtn = document.createElement('button');
chapterBackBtn.className = 'level-btn';
chapterBackBtn.textContent = 'Back to chapter';
chapterBackBtn.style.display = 'none';
chapterBackBtn.onclick = () => { cancelViz(); openChapter(currentModule); };
document.querySelector('#appPage .topbar-right').prepend(chapterBackBtn);

// Sidebar clicks open the chapter too (the Visualize button still opens the tutor page)
const baseSwitchModule = switchModule;
switchModule = function (id, skipPageSwitch) {
  if (CHAPTERS[id] && !skipPageSwitch) {
    cancelViz();
    openChapter(id);
    return;
  }
  baseSwitchModule(id, skipPageSwitch);
  chapterBackBtn.style.display = CHAPTERS[id] ? '' : 'none';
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
    if (tab === 'learn' || tab === 'examples') markChapterDone(tab);
  const tabs = Object.entries(CHAPTER_TABS).map(([key, label]) =>
    `<button class="viz-variant-btn ${key === tab ? 'active' : ''} ${chapterDone[chapterId]?.[key] ? 'done' : ''}" data-tab="${key}" onclick="showChapterTab('${key}')">${label}</button>`).join('');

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
            <button class="level-btn" onclick="cycleLevel(); showChapterTab('${tab}')">${LEVEL_LABELS[currentLevel]}</button>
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
        if (data.correct) markChapterDone(kind);
    box.className = 'dsa-rating-result ' + (data.correct ? 'correct' : 'incorrect');
    box.innerHTML = `<div class="dsa-rating-header"><span class="dsa-rating-verdict">${escHtml(data.verdict)}</span>
      <span class="dsa-rating-score">${escHtml(data.score)}/100</span></div>
      <div class="dsa-rating-feedback">${escHtml(data.feedback)}</div>`;
  } catch {
    box.textContent = 'Could not reach the checker. Try again.';
  }
  btn.disabled = false;
}
// ── Saved progress (kept in this browser) ──
const STORE_KEY = 'cs_tutor_progress';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch {}
const chapterDone = saved.done || {};
const quizStats = saved.quiz || {};
const activeDays = saved.days || [];
const daily = saved.daily || {};
xp = saved.xp || 0;
(saved.completed || []).forEach(id => completedModules.add(id));

function saveProgress() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      xp, done: chapterDone, completed: [...completedModules], quiz: quizStats, days: activeDays, daily,
    }));
  } catch {}
}

function chapterPercent(id) {
  const tabs = Object.keys(CHAPTER_TABS);
  return Math.round(tabs.filter(t => chapterDone[id]?.[t]).length / tabs.length * 100);
}

function markChapterDone(tab) {
  chapterDone[chapterId] = chapterDone[chapterId] || {};
  if (chapterDone[chapterId][tab]) return;
  chapterDone[chapterId][tab] = true;
  xp += 10;
  updateXPDisplay();   // also saves
  document.querySelectorAll('#chapterPage .viz-variant-btn').forEach(b => {
    if (b.dataset.tab === tab) b.classList.add('done');
  });
  if (chapterPercent(chapterId) === 100) {
    completedModules.add(chapterId);
    updateProgress();
    showToast('Chapter complete');
  }
}

// Save whenever XP or module progress changes
const baseUpdateXP = updateXPDisplay;
updateXPDisplay = function () { baseUpdateXP(); saveProgress(); };

const baseUpdateProgress = updateProgress;
updateProgress = function () { baseUpdateProgress(); saveProgress(); };

// Finishing a quiz started from a chapter ticks "Test Yourself"
const baseRenderResult = renderResult;
renderResult = function () {
  baseRenderResult();
  const total = quizQuestions.length;
  if (total) {
    const pct = Math.round(quizScore / total * 100);
    const s = quizStats[currentModule] || { attempts: 0, best: 0, last: 0 };
    s.attempts++; s.last = pct; s.best = Math.max(s.best, pct);
    quizStats[currentModule] = s;
        addDaily();
  }
  if (quizFromChapter) markChapterDone('test');
};

// Topic cards show the chapter percentage
const baseRenderModuleCards = renderModuleCards;
renderModuleCards = function () {
  baseRenderModuleCards();
  document.querySelectorAll('#modulesGrid .module-card').forEach(card => {
    const id = (card.getAttribute('onclick') || '').match(/'(.+)'/)?.[1];
    if (!id || !CHAPTERS[id]) return;
    const pct = chapterPercent(id);
    card.querySelector('.progress-fill').style.width = pct + '%';
    card.querySelector('.progress-label span:last-child').textContent = pct + '%';
    card.querySelector('.module-btn').textContent = pct === 100 ? 'Review' : pct > 0 ? 'Continue' : 'Start Learning →';
    card.classList.toggle('completed', pct === 100);
  });
};
// ── Keep the scroll position of the topics list ──
let topicsScroll = 0;

function restoreTopicsScroll() {
  const go = () => window.scrollTo({ top: topicsScroll, behavior: 'instant' });
  go();
  requestAnimationFrame(go);
}

const openAppRemembering = openApp;
openApp = function (id) {
  if (document.getElementById('homePage').classList.contains('active')) topicsScroll = window.scrollY;
  openAppRemembering(id);
};

const baseGoHome = goHome;
goHome = function () {
  baseGoHome();
  restoreTopicsScroll();
};

const baseSelectCategory = selectCategory;
selectCategory = function (id) {
  topicsScroll = 0;
  baseSelectCategory(id);
};

// ── Learning streak ──
function dayKey(d) { return d.toLocaleDateString('en-CA'); }

function markActiveToday() {
  const today = dayKey(new Date());
  if (!activeDays.includes(today)) { activeDays.push(today); saveProgress(); }
}

function currentStreak() {
  let count = 0;
  const d = new Date();
  if (!activeDays.includes(dayKey(d))) d.setDate(d.getDate() - 1);
  while (activeDays.includes(dayKey(d))) { count++; d.setDate(d.getDate() - 1); }
  return count;
}

const baseMarkChapterDone = markChapterDone;
markChapterDone = function (tab) {
  const already = chapterDone[chapterId]?.[tab];
  baseMarkChapterDone(tab);
  if (!already) addDaily(); else markActiveToday();
};

function addDaily() {
  const today = dayKey(new Date());
  daily[today] = (daily[today] || 0) + 1;
  markActiveToday();
  saveProgress();
}

// ── Progress dashboard ──
const dashPage = document.createElement('section');
dashPage.id = 'dashboardPage';
dashPage.className = 'page';
document.body.appendChild(dashPage);

function topicTitle(id) {
  return CHAPTERS[id]?.title ||
    Object.values(ALL_MODULES).flat().find(m => m.id === id)?.title || id;
}

function dashOpen(id) {
  const cat = Object.entries(ALL_MODULES).find(([, list]) => list.some(m => m.id === id))?.[0];
  if (cat) selectCategory(cat);
  openChapter(id);
}

function openDashboard() {
  renderDashboard();
  showPage('dashboardPage');
}

let dashFilter = 'all';

const STATUS_INFO = {
  done:     { label: 'Completed',   color: '#43e97b' },
  progress: { label: 'In progress', color: '#1fb6e0' },
  new:      { label: 'Not started', color: '#475569' },
};

function chapterStatus(id) {
  const p = chapterPercent(id);
  return p === 100 ? 'done' : p > 0 ? 'progress' : 'new';
}

function setDashFilter(key) {
  dashFilter = dashFilter === key ? 'all' : key;
  renderDashboard();
}

function donutSVG(counts, centerText) {
  const R = 70, C = 2 * Math.PI * R;
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  let offset = 0;
  const arcs = Object.keys(STATUS_INFO).map(key => {
    const len = counts[key] / total * C;
    if (!len) return '';
    const arc = `<circle class="donut-arc ${dashFilter === key ? 'selected' : ''}" cx="100" cy="100" r="${R}" fill="none"
      stroke="${STATUS_INFO[key].color}" stroke-width="26" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}"
      transform="rotate(-90 100 100)" onclick="setDashFilter('${key}')"><title>${STATUS_INFO[key].label}: ${counts[key]}</title></circle>`;
    offset += len;
    return arc;
  }).join('');
  return `<svg viewBox="0 0 200 200" class="donut">
    <circle cx="100" cy="100" r="${R}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="26"/>
    ${arcs}
    <text x="100" y="100" text-anchor="middle" class="donut-big">${centerText}</text>
    <text x="100" y="120" text-anchor="middle" class="donut-small">overall</text>
  </svg>`;
}

function weekSVG() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({ key: dayKey(d), label: d.toLocaleDateString('en-US', { weekday: 'short' }), n: daily[dayKey(d)] || 0 });
  }
  const max = Math.max(...days.map(d => d.n), 4);
  const W = 420, H = 190, base = 150, bw = 38, gap = (W - 7 * bw) / 8;
  const bars = days.map((d, i) => {
    const h = d.n / max * 110, x = gap + i * (bw + gap);
    return `<g class="week-bar ${i === 6 ? 'today' : ''}">
      <rect x="${x}" y="${base - Math.max(h, 2)}" width="${bw}" height="${Math.max(h, 2)}" rx="6"><title>${d.key}: ${d.n} finished</title></rect>
      ${d.n ? `<text x="${x + bw / 2}" y="${base - h - 8}" text-anchor="middle" class="bar-val">${d.n}</text>` : ''}
      <text x="${x + bw / 2}" y="${base + 22}" text-anchor="middle" class="bar-label">${d.label}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="weekchart">${bars}</svg>`;
}

function renderDashboard() {
  const ids = Object.keys(CHAPTERS);
  const tabKeys = Object.keys(CHAPTER_TABS);
  const lessonsDone = ids.reduce((n, id) => n + tabKeys.filter(t => chapterDone[id]?.[t]).length, 0);
  const lessonsTotal = ids.length * tabKeys.length;
  const overall = lessonsTotal ? Math.round(lessonsDone / lessonsTotal * 100) : 0;
  const chaptersDone = ids.filter(id => chapterPercent(id) === 100).length;
  const codingDone = ids.reduce((n, id) => n + ['practice', 'challenge'].filter(t => chapterDone[id]?.[t]).length, 0);
  const quizEntries = Object.entries(quizStats);
  const avgQuiz = quizEntries.length
    ? Math.round(quizEntries.reduce((n, [, s]) => n + s.last, 0) / quizEntries.length) + '%' : '-';
  const weak = quizEntries.filter(([, s]) => s.last < 60);
  const streakDays = currentStreak();

  const counts = { done: 0, progress: 0, new: 0 };
  ids.forEach(id => counts[chapterStatus(id)]++);

  const stat = (value, label) => `<div class="dash-stat"><b>${value}</b><span>${label}</span></div>`;

  const legend = Object.entries(STATUS_INFO).map(([key, info]) =>
    `<button class="legend-item ${dashFilter === key ? 'selected' : ''}" onclick="setDashFilter('${key}')">
       <i style="background:${info.color}"></i>${info.label}<b>${counts[key]}</b></button>`).join('');

  const shown = ids.filter(id => dashFilter === 'all' || chapterStatus(id) === dashFilter);
  const chapterRows = shown.map(id => {
    const p = chapterPercent(id);
    return `<div class="dash-row">
      <span class="dash-name">${escHtml(CHAPTERS[id].title)}</span>
      <div class="progress-bar dash-bar"><div class="progress-fill" style="width:${p}%"></div></div>
      <span class="dash-pct">${p}%</span>
      <button class="btn-secondary dash-open" onclick="dashOpen('${id}')">${p ? 'Continue' : 'Start'}</button>
    </div>`;
  }).join('') || '<p class="dash-empty">No chapters in this group.</p>';

  const filterNote = dashFilter === 'all' ? '' :
    `<span class="dash-filter">${STATUS_INFO[dashFilter].label}<button onclick="setDashFilter('${dashFilter}')">show all</button></span>`;

  const quizRows = quizEntries.map(([id, s]) => `<div class="dash-row">
      <span class="dash-name">${escHtml(topicTitle(id))}</span>
      <div class="progress-bar dash-bar"><div class="progress-fill" style="width:${s.last}%"></div></div>
      <span class="dash-pct">${s.last}%</span>
      <span class="dash-note">best ${s.best}% · ${s.attempts} ${s.attempts === 1 ? 'try' : 'tries'}</span>
    </div>`).join('');

  const weakRows = weak.map(([id, s]) => `<div class="dash-row">
      <span class="dash-name">${escHtml(topicTitle(id))}</span>
      <span class="dash-note">Last quiz score: ${s.last}%</span>
      ${CHAPTERS[id] ? `<button class="btn-secondary dash-open" onclick="dashOpen('${id}')">Revise</button>` : ''}
    </div>`).join('');

  dashPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="openExplore()">← Categories</button>
      <div class="topbar-title"><h2>My Progress</h2></div>
      <span class="xp-pill">${xp} XP</span>
    </nav>
    <div class="dash-wrap">
      <div class="dash-stats">
        ${stat(streakDays + (streakDays === 1 ? ' day' : ' days'), 'Learning streak')}
        ${stat(chaptersDone + ' / ' + ids.length, 'Chapters completed')}
        ${stat(lessonsDone + ' / ' + lessonsTotal, 'Lessons completed')}
        ${stat(codingDone + ' / ' + ids.length * 2, 'Coding exercises solved')}
        ${stat(avgQuiz, 'Average quiz score')}
      </div>

      <div class="dash-charts">
        <div class="card">
          <h3>Chapter status</h3>
          <div class="donut-wrap">
            ${donutSVG(counts, overall + '%')}
            <div class="legend">${legend}</div>
          </div>
        </div>
        <div class="card">
          <h3>Activity this week</h3>
          ${weekSVG()}
        </div>
      </div>

      <h3>Chapters ${filterNote}</h3>
      <div class="card">${chapterRows}</div>

      <h3>Quiz performance</h3>
      <div class="card">${quizRows || '<p class="dash-empty">Take a quiz and your scores will appear here.</p>'}</div>

      <h3>Weak topics</h3>
      <div class="card">${weakRows || '<p class="dash-empty">Nothing here yet. Topics where your latest quiz score is below 60% will show up for revision.</p>'}</div>
    </div>`;
}