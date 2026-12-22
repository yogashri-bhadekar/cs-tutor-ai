(function () {
  const seq = (label, title, actors, list, colW) => ({
    label, type: 'sequence', title, actors, colW, rows: list.length,
    frames: list.map((m, i) => ({
      msgs: list.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2], color: x[3] })),
      note: m[4],
    })),
  });

  // Growth curves for Big-O
  VIZ_RENDERERS.chart = function (viz, f) {
    const W = 540, H = 310, L = 48, R = 16, T = 14, B = 36, N = viz.maxN, Y = viz.maxY;
    const x = n => L + (n / N) * (W - L - R);
    const y = v => H - B - Math.min(v, Y) / Y * (H - B - T);
    const names = f.show || viz.curves.map(c => c.name);
    const curves = viz.curves.filter(c => names.includes(c.name));
    let grid = '';
    for (let k = 0; k <= 4; k++) {
      const v = Y * k / 4;
      grid += `<line x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}" stroke="rgba(255,255,255,0.08)"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="viz-idx">${Math.round(v)}</text>`;
    }
    for (let n = 0; n <= N; n += 2) grid += `<text x="${x(n)}" y="${H - B + 20}" text-anchor="middle" class="viz-idx">${n}</text>`;
    grid += `<text x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle" class="viz-idx">input size n</text>`;
    const lines = curves.map(c => {
      const pts = [];
      for (let n = 1; n <= N + 0.001; n += 0.1) pts.push(`${x(n).toFixed(1)},${y(c.fn(n)).toFixed(1)}`);
      const on = f.hl === c.name;
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c.color}" stroke-width="${on ? 5 : 3}" stroke-linecap="round" opacity="${f.hl && !on ? 0.35 : 1}"/>`;
    }).join('');
    const marker = f.n
      ? `<line x1="${x(f.n)}" y1="${T}" x2="${x(f.n)}" y2="${H - B}" stroke="#facc15" stroke-dasharray="5 4"/>` +
        curves.map(c => `<circle cx="${x(f.n)}" cy="${y(c.fn(f.n))}" r="5" fill="${c.color}"/>`).join('')
      : '';
    const legend = curves.map((c, i) => `<g><rect x="${L + 12}" y="${T + 8 + i * 20}" width="14" height="4" rx="2" fill="${c.color}"/>
      <text x="${L + 34}" y="${T + 14 + i * 20}" class="viz-idx" style="fill:#e2e8f0">${c.name}${f.n ? ' = ' + Math.round(c.fn(f.n)) : ''}</text></g>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg" style="max-width:${W}px">${grid}${lines}${marker}${legend}</svg>`;
  };

  /* ───────── Git and GitHub ───────── */
  const gs = rows => ({ 'git status': { cols: ['File', 'State'], rows } });
  addChapter('devskills', 'dev_git', {
    title: 'Git and GitHub',
    desc: 'Track changes, work in branches and collaborate.',
    tags: ['Commit', 'Branch', 'Merge'],
    lang: 'bash',
    learn: [
      ['Version control', 'Git records snapshots of your project called commits, so you can see history, undo mistakes and work in parallel. Each commit has an ID, an author, a message and a pointer to its parent. GitHub is a website that hosts Git repositories so a team can share them.'],
      ['The three areas', 'Your files live in the working directory. git add picks changes and moves them to the staging area, and git commit saves everything staged as a new commit in the repository. git status shows where each change is, and git log shows the history.'],
      ['Branches and merging', 'A branch is a movable pointer to a commit. Create one with git switch -c name, commit on it, then git merge it into main. On GitHub you propose a merge with a pull request. A merge conflict happens when both branches changed the same lines: edit the file, git add it and commit.'],
    ],
    examples: [
      ['Everyday workflow', `git init
git add index.html
git commit -m "Add home page"
git status
git log --oneline`],
      ['Branch, merge and push', `git switch -c login-page      # create a branch and move to it
git add .
git commit -m "Add login form"
git switch main
git merge login-page
git push origin main          # upload to GitHub`],
    ],
    practice: {
      task: 'Write the commands to create a new branch called feature-nav, stage all changes and commit them with the message "Add navbar".',
      starter: '# write your commands here\n',
      solution: 'git switch -c feature-nav\ngit add .\ngit commit -m "Add navbar"',
    },
    challenge: {
      task: 'Your last commit message has a typo and is not pushed yet. Write the command that changes it to "Fix login bug", and the command that shows the last 3 commits on one line each.',
      starter: '# write your commands here\n',
      solution: 'git commit --amend -m "Fix login bug"\ngit log --oneline -3',
    },
    viz: [
      {
        label: 'Branch and merge', type: 'graph', directed: true, width: 580, height: 270, radius: 24,
        title: 'Each circle is a commit. Arrows go from a commit to the next one.',
        nodes: { A: { x: 60, y: 70 }, B: { x: 180, y: 70 }, C: { x: 300, y: 70 }, D: { x: 240, y: 200 }, E: { x: 360, y: 200 }, M: { x: 490, y: 70 } },
        edges: [['A', 'B'], ['B', 'C'], ['B', 'D'], ['D', 'E'], ['C', 'M'], ['E', 'M']],
        frames: [
          { hide: ['C', 'D', 'E', 'M'], tag: { B: 'main' }, hl: { B: 'blue' }, note: 'A project with two commits (A and B) on the main branch.' },
          { hide: ['C', 'D', 'E', 'M'], tag: { B: 'main, feature' }, hl: { B: 'gold' }, note: 'git switch -c feature creates a new branch pointing at the same commit. Nothing is copied.' },
          { hide: ['C', 'E', 'M'], tag: { B: 'main', D: 'feature' }, hl: { D: 'green' }, edges: { 'B-D': 'green' }, note: 'A commit on feature (D). Only the feature branch moves forward.' },
          { hide: ['E', 'M'], tag: { C: 'main', D: 'feature' }, hl: { C: 'green' }, edges: { 'B-C': 'green' }, note: 'Meanwhile main gets its own commit (C). The two branches have diverged.' },
          { hide: ['M'], tag: { C: 'main', E: 'feature' }, hl: { E: 'green' }, edges: { 'D-E': 'green' }, note: 'Another commit on feature (E).' },
          { tag: { M: 'main', E: 'feature' }, hl: { M: 'green' }, edges: { 'C-M': 'green', 'E-M': 'green' }, note: 'git switch main, then git merge feature, makes a merge commit (M) with two parents. main now contains both lines of work.' },
        ],
      },
      {
        label: 'Staging and commit', type: 'tables', title: 'How a change travels from your editor into history.',
        tables: gs([['app.py', 'committed']]),
        frames: [
          { note: 'app.py is committed and unchanged.' },
          { tables: gs([['app.py', 'modified (not staged)'], ['notes.txt', 'untracked']]), hl: { 'git status': [0, 1] }, note: 'You edit app.py and create notes.txt. Git sees the changes but will not save them yet.' },
          { tables: gs([['app.py', 'staged'], ['notes.txt', 'untracked']]), hl: { 'git status': [0] }, note: 'git add app.py moves that change to the staging area. You choose exactly what goes into the next commit.' },
          { tables: gs([['app.py', 'committed'], ['notes.txt', 'untracked']]), hl: { 'git status': [0] }, note: 'git commit -m "Update app" saves the staged change as a new commit. notes.txt was never added, so it stays untracked.' },
        ],
      },
    ],
  });

  /* ───────── REST APIs ───────── */
  addChapter('devskills', 'dev_rest', {
    title: 'REST APIs',
    desc: 'Resources, URLs, HTTP methods and JSON.',
    tags: ['CRUD', 'JSON', 'Status codes'],
    lang: 'text',
    learn: [
      ['What is a REST API?', 'An API lets programs talk to each other. A REST API exposes resources (users, orders) at URLs and uses HTTP methods on them. It is stateless: each request carries everything the server needs, and responses are usually JSON.'],
      ['Methods and URLs', 'Use nouns in the URL and let the method say the action: GET /users lists, GET /users/7 reads one, POST /users creates, PUT /users/7 replaces, PATCH /users/7 changes part and DELETE /users/7 removes. Answer with 200 OK, 201 Created, 204 No Content, 400, 401, 404 or 500 as appropriate.'],
      ['Good practice', 'Use plural nouns, return consistent JSON errors, version the API (/v1/users), filter with query strings (/users?role=admin), paginate long lists and protect endpoints with tokens over HTTPS.'],
    ],
    examples: [
      ['A tiny API with FastAPI', `from fastapi import FastAPI
app = FastAPI()
users = {1: {"name": "Asha"}}

@app.get("/users/{user_id}")
def get_user(user_id: int):
    return users.get(user_id, {"error": "not found"})

@app.post("/users")
def create_user(user: dict):
    new_id = max(users) + 1
    users[new_id] = user
    return {"id": new_id}`],
      ['A request and a response', `POST /v1/users
Content-Type: application/json

{"name": "Ravi"}

HTTP/1.1 201 Created
{"id": 2, "name": "Ravi"}`],
    ],
    practice: {
      task: 'Write the HTTP method and URL for each: list all orders, get order 5, create an order, delete order 5.',
      starter: '',
      solution: 'GET /orders, GET /orders/5, POST /orders, DELETE /orders/5.',
    },
    challenge: {
      task: 'A client sends PUT /users/9 for a user that does not exist, and another client sends POST /users with broken JSON. Give the status code each should get and why.',
      starter: '',
      solution: 'PUT for a missing user: 404 Not Found (some APIs create it and return 201). Broken JSON: 400 Bad Request, because the request itself is malformed.',
    },
    viz: seq('CRUD', 'Create, read and delete a user through a REST API.', ['Client', 'API', 'Database'], [
      [0, 1, 'POST /users {name}', 'blue', 'The client creates a user by sending JSON to POST /users.'],
      [1, 2, 'INSERT user', 'gold', 'The API validates the data and stores it in the database.'],
      [1, 0, '201 Created {id: 2}', 'green', 'The API answers 201 Created and returns the new id.'],
      [0, 1, 'GET /users/2', 'blue', 'The client reads the user it just made.'],
      [1, 0, '200 OK {id: 2, name}', 'green', 'The API returns the user as JSON with 200 OK.'],
      [0, 1, 'DELETE /users/2', 'blue', 'The client deletes the user.'],
      [1, 0, '204 No Content', 'green', 'Deleted. 204 means success with nothing to return.'],
    ], 220),
  });

  /* ───────── System design ───────── */
  const L1 = [['User', 'A1'], ['A1', 'DB']];
  const L2 = [['User', 'LB'], ['LB', 'A1'], ['LB', 'A2'], ['A1', 'DB'], ['A2', 'DB']];
  const L3 = [['User', 'LB'], ['LB', 'A1'], ['LB', 'A2'], ['A1', 'Cache'], ['A2', 'Cache'], ['Cache', 'DB']];
  addChapter('devskills', 'dev_sysdesign', {
    title: 'System Design Basics',
    desc: 'Load balancers, caches, databases and scaling.',
    tags: ['Scaling', 'Cache', 'Trade-offs'],
    lang: 'text',
    learn: [
      ['Start with requirements', 'Ask what the system must do (functional) and how well (non-functional): number of users, delay, availability and data size. A quick estimate, such as 1 million users making 10 requests a day, is about 115 requests per second, and it shows the scale you are designing for.'],
      ['Building blocks', 'A load balancer spreads traffic over several servers. A cache such as Redis keeps hot data in memory. The database stores data, replicas copy it for reads and sharding splits it across machines. A message queue lets work happen in the background and a CDN serves static files close to the user.'],
      ['Scaling and trade-offs', 'Vertical scaling means a bigger machine; horizontal scaling means more machines, which needs stateless servers. The CAP theorem says that during a network partition you choose consistency or availability. Every choice costs something: a cache is fast but can be stale, replicas speed up reads but can lag.'],
    ],
    examples: [
      ['Estimating load', `1,000,000 users x 10 requests a day = 10,000,000 requests a day
10,000,000 / 86,400 seconds is about 115 requests per second
Peak traffic is roughly 3x the average, so plan for about 350 requests per second.`],
      ['Cache-aside read', `def get_user(user_id):
    user = cache.get(user_id)              # 1. try the cache
    if user is None:
        user = db.query(user_id)           # 2. miss: read the database
        cache.set(user_id, user, ttl=300)  # 3. remember it for 5 minutes
    return user`],
    ],
    practice: {
      task: 'An app has 5 million users who each make 20 requests a day. Estimate the average requests per second.',
      starter: '',
      solution: '5,000,000 x 20 = 100,000,000 requests a day. Divided by 86,400 seconds that is about 1,157 requests per second.',
    },
    challenge: {
      task: 'A product page is read 1000 times for every edit, and the database is slow under load. Which building blocks would you add, and what is the trade-off?',
      starter: '',
      solution: 'Add a cache (the data is read-heavy, so serve it from memory) and possibly read replicas. The trade-off is that cached data can be slightly stale until it expires or is invalidated, and the cache is another component to run.',
    },
    viz: [
      {
        label: 'Growing a web app', type: 'graph', directed: true, width: 640, height: 300, radius: 34,
        title: 'From one server to a design that can grow.',
        nodes: { User: { x: 60, y: 150 }, LB: { x: 185, y: 150 }, A1: { x: 320, y: 70 }, A2: { x: 320, y: 230 }, Cache: { x: 455, y: 70 }, DB: { x: 575, y: 150 }, DB2: { x: 455, y: 240 } },
        labels: { A1: 'App 1', A2: 'App 2', DB2: 'DB 2' },
        edges: [],
        frames: [
          { hide: ['LB', 'A2', 'Cache', 'DB2'], links: L1, hl: { A1: 'blue' }, note: 'The simplest design: users talk to one app server, which uses one database. One server is a single point of failure and has a limit.' },
          { hide: ['Cache', 'DB2'], links: L2, hl: { LB: 'green', A2: 'green' }, note: 'Add a load balancer and a second app server. Traffic is spread out, and if one server dies the other keeps working.' },
          { hide: ['DB2'], links: L3, hl: { Cache: 'green' }, note: 'Add a cache. Most reads are answered from memory, so the database is asked far less often.' },
          { links: [...L3, ['DB', 'DB2']], hl: { DB2: 'green' }, edges: { 'DB-DB2': 'green' }, note: 'Add a database replica: a copy that serves reads and takes over if the main database fails.' },
        ],
      },
      seq('Cache-aside', 'What happens on the first and second request for the same data.', ['App', 'Cache', 'Database'], [
        [0, 1, 'get user 7', 'blue', 'The app first asks the cache.'],
        [1, 0, 'miss', 'red', 'The cache does not have it yet (a cache miss).'],
        [0, 2, 'SELECT user 7', 'gold', 'The app reads the database, which is slower.'],
        [2, 0, 'row', 'green', 'The database returns the data.'],
        [0, 1, 'set user 7 (ttl 300)', 'blue', 'The app stores it in the cache for 5 minutes.'],
        [0, 1, 'get user 7', 'blue', 'The next request asks the cache again.'],
        [1, 0, 'hit: user 7', 'green', 'A cache hit: the answer comes straight from memory and the database is not touched.'],
      ], 220),
    ],
  });

  /* ───────── Big-O ───────── */
  const C = [
    { name: 'O(1)', color: '#94a3b8', fn: () => 1 },
    { name: 'O(log n)', color: '#43e97b', fn: n => Math.log2(n) },
    { name: 'O(n)', color: '#1fb6e0', fn: n => n },
    { name: 'O(n log n)', color: '#facc15', fn: n => n * Math.log2(n) },
    { name: 'O(n²)', color: '#f97316', fn: n => n * n },
    { name: 'O(2ⁿ)', color: '#ef4444', fn: n => Math.pow(2, n) },
  ];
  addChapter('devskills', 'dev_bigo', {
    title: 'Big-O Complexity',
    desc: 'How running time grows with the size of the input.',
    tags: ['O(n)', 'O(log n)', 'O(n²)'],
    lang: 'text',
    learn: [
      ['What Big-O measures', 'Big-O describes how the running time (or memory) of an algorithm grows as the input size n grows, ignoring constants and small terms. It tells you how an algorithm scales, not its exact seconds. We usually state the worst case.'],
      ['Common classes', 'O(1) constant (array index), O(log n) halving each step (binary search), O(n) one pass (linear search), O(n log n) efficient sorting (merge sort), O(n²) nested loops (bubble sort), O(2ⁿ) trying every subset and O(n!) trying every ordering. From fastest to slowest: 1 < log n < n < n log n < n² < 2ⁿ < n!.'],
      ['How to find it', 'Count the loops: one loop over n is O(n), a loop inside a loop is O(n²), halving the problem each step is O(log n). Steps one after another add, so keep the biggest. Drop constants and lower terms: 3n² + 5n + 2 is O(n²). Space complexity counts extra memory the same way.'],
    ],
    examples: [
      ['Counting loops', `def first(nums):          # O(1)
    return nums[0]

def total(nums):          # O(n)
    s = 0
    for n in nums:
        s += n
    return s

def has_pair(nums):       # O(n^2)
    for a in nums:
        for b in nums:
            if a + b == 10:
                return True
    return False

def halves(n):            # O(log n)
    while n > 1:
        n //= 2`],
      ['Dropping constants', `3n^2 + 5n + 2   ->  O(n^2)   (the biggest term wins)
n + n/2         ->  O(n)     (constants do not matter)
O(n) + O(n^2)   ->  O(n^2)   (steps one after another: keep the larger)`],
    ],
    practice: {
      task: 'Give the time complexity of: (a) one loop over n items, (b) two nested loops over n items, (c) a loop where i doubles each time (1, 2, 4, 8...) until it reaches n.',
      starter: '',
      solution: '(a) O(n). (b) O(n²). (c) O(log n), because i doubles each step.',
    },
    challenge: {
      task: 'Find the time complexity of: for i in range(n): for j in range(i): print(i, j). Explain.',
      starter: '',
      solution: 'The inner loop runs 0 + 1 + 2 + ... + (n-1) = n(n-1)/2 times, about n²/2. Dropping the constant, it is O(n²).',
    },
    viz: {
      type: 'chart', maxN: 10, maxY: 100, curves: C,
      title: 'Operations needed as the input size n grows.',
      frames: [
        { show: ['O(1)', 'O(log n)'], hl: 'O(log n)', note: 'O(1) is flat: the time does not depend on n. O(log n) grows very slowly: doubling n adds just one step.' },
        { show: ['O(1)', 'O(log n)', 'O(n)'], hl: 'O(n)', note: 'O(n) grows in a straight line: twice the data takes twice the time.' },
        { show: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], hl: 'O(n log n)', note: 'O(n log n), the cost of efficient sorting, is a little steeper than O(n).' },
        { show: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], hl: 'O(n²)', note: 'O(n²) curves upward fast: twice the data takes four times the time.' },
        { hl: 'O(2ⁿ)', note: 'O(2ⁿ) explodes: it leaves the chart by n = 7. Such algorithms only work for tiny inputs.' },
        { n: 8, note: 'At n = 8: 1, 3, 8, 24, 64 and 256 operations. Choosing the right class decides whether a program scales.' },
      ],
    },
  });

  /* ───────── Debugging and testing ───────── */
  const trow = (a, b, c) => ({ Tests: { cols: ['Input', 'Expected', 'Result'], rows: [['[3, 7, 2]', '7', a], ['[5]', '5', b], ['[-5, -2, -9]', '-2', c]] } });
  addChapter('devskills', 'dev_testing', {
    title: 'Debugging and Testing',
    desc: 'Find bugs systematically and protect code with tests.',
    tags: ['Tracebacks', 'pytest', 'Edge cases'],
    lang: 'python',
    learn: [
      ['A debugging method', 'Reproduce the bug, then read the error message and traceback: the last line names the error and the lines above show the path of calls. Form a hypothesis, test it with print statements or a debugger (breakpoints, stepping, inspecting variables), fix the cause and not the symptom, then add a test so the bug cannot return.'],
      ['Unit tests', 'A unit test checks one small piece of code: arrange the input, act by calling the function, assert the result. Test normal cases, edge cases (empty, zero, negative, very large) and error cases. pytest finds functions named test_* and reports which ones fail.'],
      ['Good habits', 'Keep tests small, independent and fast, with one reason to fail. Run them often. In test-driven development you write the failing test first, make it pass, then clean up. A passing test suite lets you change code with confidence.'],
    ],
    examples: [
      ['A pytest file', `# calc.py
def average(nums):
    return sum(nums) / len(nums)

# test_calc.py
import pytest
from calc import average

def test_average_normal():
    assert average([2, 4, 6]) == 4

def test_average_empty():
    with pytest.raises(ZeroDivisionError):
        average([])`],
      ['Reading a traceback', `Traceback (most recent call last):
  File "app.py", line 9, in <module>
    print(average([]))
  File "calc.py", line 2, in average
    return sum(nums) / len(nums)
ZeroDivisionError: division by zero

Read it from the bottom: the error type, the line that raised it
(calc.py line 2), then who called it (app.py line 9).`],
    ],
    practice: {
      task: 'Write a function is_even(n), then three assert statements that test it: one even number, one odd number and zero. End with print("all tests passed").',
      starter: '# write your code here\n',
      solution: `def is_even(n):
    return n % 2 == 0

assert is_even(4)
assert not is_even(7)
assert is_even(0)
print("all tests passed")`,
    },
    challenge: {
      task: 'This function should return the largest number: def largest(nums): best = 0; for n in nums: if n > best: best = n; return best. Give a list for which it fails, explain why, write the fixed function and an assert for that case.',
      starter: '# write your code here\n',
      solution: `# Fails for [-5, -2, -9]: it returns 0, but the answer is -2.
# Reason: best starts at 0, and no negative number is greater than 0.
def largest(nums):
    best = nums[0]
    for n in nums:
        if n > best:
            best = n
    return best

assert largest([-5, -2, -9]) == -2`,
    },
    viz: {
      type: 'tables', title: 'Running three tests against a function that has a bug.',
      tables: trow('-', '-', '-'),
      code: ['def largest(nums):', '    best = 0', '    for n in nums:', '        if n > best:', '            best = n', '    return best'],
      frames: [
        { line: 0, note: 'Three tests for largest(). Each has an input, the expected result and the actual result.' },
        { tables: trow('7 pass', '-', '-'), hl: { Tests: [0] }, line: 5, note: 'Test 1 passes: the largest of [3, 7, 2] is 7.' },
        { tables: trow('7 pass', '5 pass', '-'), hl: { Tests: [1] }, line: 5, note: 'Test 2 passes.' },
        { tables: trow('7 pass', '5 pass', '0 FAIL'), hl: { Tests: [2] }, result: { title: 'Test run', cols: ['passed', 'failed'], rows: [[2, 1]] }, line: 1, note: 'Test 3 fails: expected -2 but got 0. Every number is negative, so none is greater than the starting value 0. The bug is best = 0. The edge case found it.' },
        { tables: trow('7 pass', '5 pass', '-2 pass'), hl: { Tests: [2] }, result: { title: 'Test run', cols: ['passed', 'failed'], rows: [[3, 0]] }, line: 1, note: 'Fix: start with best = nums[0]. All three tests pass, and the failing case stays as a permanent test so the bug cannot return unnoticed.' },
      ],
    },
  });

  /* ───────── Design patterns ───────── */
  const subs = [['News', 'Asha'], ['News', 'Ravi'], ['News', 'Meera']];
  addChapter('oop', 'oop_patterns', {
    title: 'Design Patterns',
    desc: 'Reusable solutions to common design problems.',
    tags: ['Singleton', 'Factory', 'Observer'],
    lang: 'python',
    learn: [
      ['What are design patterns?', 'A design pattern is a proven, reusable solution to a common design problem, with a name so developers can discuss it quickly. Patterns are templates, not copy-paste code. They are grouped as creational (how objects are made), structural (how objects fit together) and behavioural (how objects communicate).'],
      ['Three to know first', 'Singleton: only one instance of a class exists, such as a configuration or logger. Factory: a function decides which class to create, so callers do not name the class themselves. Observer: when one object changes, every object subscribed to it is notified automatically, as in events and notifications.'],
      ['Use with care', 'Patterns add structure and indirection. Use one when it solves a real problem, for example when several places must react to the same event, not just because it exists. Singleton in particular is global state, which makes code harder to test.'],
    ],
    examples: [
      ['Singleton', `class Config:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.debug = False
        return cls._instance

a = Config()
b = Config()
print(a is b)   # True: both names refer to the same object`],
      ['Factory', `class Circle:
    def draw(self): return "drawing a circle"

class Square:
    def draw(self): return "drawing a square"

def make_shape(kind):
    shapes = {"circle": Circle, "square": Square}
    return shapes[kind]()

print(make_shape("circle").draw())   # drawing a circle`],
      ['Observer', `class Newsletter:
    def __init__(self):
        self.subscribers = []

    def subscribe(self, fn):
        self.subscribers.append(fn)

    def publish(self, news):
        for notify in self.subscribers:
            notify(news)

n = Newsletter()
n.subscribe(lambda msg: print("Asha got:", msg))
n.subscribe(lambda msg: print("Ravi got:", msg))
n.publish("New chapter!")`],
    ],
    practice: {
      task: 'Write a factory function make_animal(kind) that returns a Dog or a Cat object for "dog" or "cat". Each class has a speak() method returning "Woof" or "Meow". Print make_animal("cat").speak(): Meow',
      starter: '# write your code here\n',
      solution: `class Dog:
    def speak(self):
        return "Woof"

class Cat:
    def speak(self):
        return "Meow"

def make_animal(kind):
    animals = {"dog": Dog, "cat": Cat}
    return animals[kind]()

print(make_animal("cat").speak())`,
    },
    challenge: {
      task: 'Write a class EventBus with subscribe(fn) and publish(data) (the Observer pattern). Subscribe two functions that print "A: <data>" and "B: <data>", then publish "hello". Expected output: A: hello then B: hello',
      starter: '# write your code here\n',
      solution: `class EventBus:
    def __init__(self):
        self.handlers = []

    def subscribe(self, fn):
        self.handlers.append(fn)

    def publish(self, data):
        for fn in self.handlers:
            fn(data)

bus = EventBus()
bus.subscribe(lambda d: print("A:", d))
bus.subscribe(lambda d: print("B:", d))
bus.publish("hello")`,
    },
    viz: [
      {
        label: 'Observer', type: 'graph', directed: true, width: 460, height: 300, radius: 38,
        title: 'A publisher (News) notifies every subscriber automatically.',
        nodes: { News: { x: 90, y: 150 }, Asha: { x: 360, y: 50 }, Ravi: { x: 360, y: 150 }, Meera: { x: 360, y: 250 } },
        edges: [],
        frames: [
          { hide: ['Asha', 'Ravi', 'Meera'], links: [], hl: { News: 'blue' }, note: 'A publisher (the subject) with no subscribers yet.' },
          { hide: ['Ravi', 'Meera'], links: [subs[0]], hl: { Asha: 'green' }, edges: { 'News-Asha': 'green' }, note: 'Asha subscribes. The subject adds her to its list.' },
          { hide: ['Meera'], links: subs.slice(0, 2), hl: { Ravi: 'green' }, edges: { 'News-Ravi': 'green' }, note: 'Ravi subscribes too.' },
          { links: subs, hl: { Meera: 'green' }, edges: { 'News-Meera': 'green' }, note: 'And Meera.' },
          { links: subs, hl: { News: 'gold', Asha: 'gold', Ravi: 'gold', Meera: 'gold' }, edges: { 'News-Asha': 'gold', 'News-Ravi': 'gold', 'News-Meera': 'gold' }, note: 'publish("New chapter!") reaches every subscriber automatically. The publisher does not know what each one does with the message.' },
          { hide: ['Ravi'], links: [subs[0], subs[2]], hl: { Ravi: 'red' }, note: 'Ravi unsubscribes. Future notifications skip him, and the publisher needed no change.' },
        ],
      },
      {
        label: 'Singleton', type: 'graph', directed: true, width: 460, height: 300, radius: 38,
        title: 'Three parts of a program ask for the configuration object.',
        nodes: { A: { x: 80, y: 60 }, B: { x: 80, y: 150 }, C: { x: 80, y: 240 }, O: { x: 370, y: 150 } },
        labels: { O: 'Config' },
        edges: [],
        frames: [
          { hide: ['O'], links: [], note: 'Code A, B and C all need the configuration. No instance exists yet.' },
          { links: [['A', 'O']], hl: { A: 'blue', O: 'green' }, edges: { 'A-O': 'green' }, note: 'The first call, Config(), creates the one and only instance.' },
          { links: [['A', 'O'], ['B', 'O']], hl: { B: 'blue', O: 'green' }, edges: { 'B-O': 'gold' }, note: 'Config() in B does not create a new object. It returns the one that already exists.' },
          { links: [['A', 'O'], ['B', 'O'], ['C', 'O']], hl: { C: 'blue', O: 'green' }, edges: { 'C-O': 'gold' }, note: 'Same for C. All three names refer to the same object, so a setting changed in one place is seen everywhere. That is the Singleton: one instance with one access point.' },
        ],
      },
    ],
  });
})();