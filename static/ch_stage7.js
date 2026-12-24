(function () {
  const seq = (label, title, actors, list, colW) => ({
    label, type: 'sequence', title, actors, colW, rows: list.length,
    frames: list.map((m, i) => ({
      msgs: list.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2], color: x[3] })),
      note: m[4],
    })),
  });

  // Scatter plot: regression lines, clusters and centroids
  VIZ_RENDERERS.scatter = function (viz, f) {
    const W = 520, H = 320, L = 44, R = 16, T = 16, B = 34, X = viz.xMax, Y = viz.yMax;
    const sx = v => L + v / X * (W - L - R), sy = v => H - B - v / Y * (H - B - T);
    const colors = ['#1fb6e0', '#43e97b', '#facc15', '#a78bfa'];
    let grid = '';
    for (let k = 0; k <= 5; k++) {
      const gx = X * k / 5, gy = Y * k / 5;
      grid += `<line x1="${sx(gx)}" y1="${T}" x2="${sx(gx)}" y2="${H - B}" stroke="rgba(255,255,255,0.06)"/>
        <line x1="${L}" y1="${sy(gy)}" x2="${W - R}" y2="${sy(gy)}" stroke="rgba(255,255,255,0.06)"/>
        <text x="${sx(gx)}" y="${H - B + 18}" text-anchor="middle" class="viz-idx">${+gx.toFixed(1)}</text>
        <text x="${L - 8}" y="${sy(gy) + 4}" text-anchor="end" class="viz-idx">${+gy.toFixed(1)}</text>`;
    }
    const pts = f.points || viz.points;
    const line = f.line
      ? `<line x1="${sx(0)}" y1="${sy(f.line.b)}" x2="${sx(X)}" y2="${sy(f.line.m * X + f.line.b)}" stroke="#facc15" stroke-width="3"/>` : '';
    const resid = (f.line && f.errors)
      ? pts.map(p => `<line x1="${sx(p[0])}" y1="${sy(p[1])}" x2="${sx(p[0])}" y2="${sy(f.line.m * p[0] + f.line.b)}" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>`).join('') : '';
    const dots = pts.map((p, i) => {
      const c = f.cls ? colors[f.cls[i]] : (p[2] !== undefined ? colors[p[2]] : '#e2e8f0');
      const on = (f.hlPoints || []).includes(i);
      return `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="${on ? 9 : 6}" fill="${c}" stroke="${on ? '#fff' : 'none'}" stroke-width="2"/>`;
    }).join('');
    const centers = (f.centers || []).map((c, i) => {
      const x = sx(c.x), y = sy(c.y);
      return `<polygon points="${x},${y - 12} ${x + 12},${y} ${x},${y + 12} ${x - 12},${y}" fill="${colors[i]}" stroke="#fff" stroke-width="2"/>`;
    }).join('');
    const label = f.label ? `<text x="${L + 10}" y="${T + 16}" class="viz-ptr">${escHtml(f.label)}</text>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" class="viz-svg" style="max-width:${W}px">${grid}${resid}${line}${dots}${centers}${label}</svg>`;
  };

  /* ───────── Machine Learning ───────── */
  const REG = [[1, 2], [2, 4], [3, 5], [4, 4], [5, 6]];
  const KM = [[1, 1], [2, 1.5], [1.5, 2.5], [2.5, 2], [6, 6], [7, 6.5], [6.5, 7.5], [7.5, 7]];
  addChapter('emerging', 'em_ml', {
    title: 'Machine Learning Fundamentals',
    desc: 'How programs learn patterns from data.',
    tags: ['Supervised', 'Regression', 'Clustering'],
    lang: 'python',
    learn: [
      ['Learning from data', 'In machine learning a program learns patterns from examples instead of following rules a programmer wrote. A model is trained on data, then used to predict on new data it has not seen. The quality of the data matters more than almost anything else.'],
      ['Main types', 'Supervised learning uses labelled examples: regression predicts a number (a house price) and classification predicts a category (spam or not). Unsupervised learning finds structure in unlabelled data, such as clustering customers into groups. Reinforcement learning learns by trial and reward.'],
      ['Training and evaluation', 'Split the data into a training set (to learn from) and a test set (to measure on unseen data). A loss function such as mean squared error (MSE) measures how wrong the predictions are, and gradient descent adjusts the parameters to reduce it. Overfitting means memorising the training data and failing on new data; underfitting means the model is too simple to learn the pattern.'],
    ],
    examples: [
      ['A line fitted by hand (linear regression)', `xs = [1, 2, 3, 4, 5]
ys = [2, 4, 5, 4, 6]
n = len(xs)
mean_x, mean_y = sum(xs) / n, sum(ys) / n
m = sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys)) / sum((x - mean_x) ** 2 for x in xs)
b = mean_y - m * mean_x
print(round(m, 2), round(b, 2))     # 0.8 1.8
print(round(m * 6 + b, 2))          # prediction for x = 6: 6.6`],
      ['Error and one gradient descent step', `xs = [1, 2, 3]
ys = [2, 4, 6]
m, b, lr = 0.0, 0.0, 0.1

def mse(m, b):
    return sum((m * x + b - y) ** 2 for x, y in zip(xs, ys)) / len(xs)

print(round(mse(m, b), 2))          # 18.67

grad_m = sum(2 * (m * x + b - y) * x for x, y in zip(xs, ys)) / len(xs)
grad_b = sum(2 * (m * x + b - y) for x, y in zip(xs, ys)) / len(xs)
m -= lr * grad_m
b -= lr * grad_b
print(round(m, 2), round(b, 2))     # 1.87 0.8
print(round(mse(m, b), 2))          # 0.3 (much lower)`],
    ],
    practice: {
      task: 'A model predicts y = 2 * x for xs = [1, 2, 3, 4] whose true values are ys = [3, 5, 7, 9]. Print the mean squared error: 1.0',
      starter: 'xs = [1, 2, 3, 4]\nys = [3, 5, 7, 9]\n\n',
      solution: `xs = [1, 2, 3, 4]
ys = [3, 5, 7, 9]
errors = [(2 * x - y) ** 2 for x, y in zip(xs, ys)]
print(sum(errors) / len(errors))`,
    },
    challenge: {
      task: 'Write split_data(data, ratio) that returns the first ratio of the list as training data and the rest as test data. Print split_data(list(range(10)), 0.8): ([0, 1, 2, 3, 4, 5, 6, 7], [8, 9])',
      starter: '# write your code here\n',
      solution: `def split_data(data, ratio):
    n = int(len(data) * ratio)
    return data[:n], data[n:]

print(split_data(list(range(10)), 0.8))`,
    },
    viz: [
      {
        label: 'Fitting a line', type: 'scatter', xMax: 7, yMax: 8, points: REG,
        title: 'Linear regression: find the line y = m·x + b that best matches the points.',
        frames: [
          { note: 'Training data: 5 examples, each with a feature x and a label y. The goal is a line that predicts y from x.' },
          { line: { m: 0, b: 3 }, errors: true, label: 'y = 3   MSE = 3.2', note: 'A first guess, a flat line at y = 3. The dashed red lines are the errors. Mean squared error (MSE) = 3.2, which is large.' },
          { line: { m: 0.5, b: 2 }, errors: true, label: 'y = 0.5x + 2   MSE = 1.15', note: 'Tilt the line upward and the errors shrink: MSE = 1.15.' },
          { line: { m: 0.8, b: 1.8 }, errors: true, label: 'y = 0.8x + 1.8   MSE = 0.48', note: 'The best-fit line has the smallest MSE, 0.48. Training means searching for the m and b that minimise this error. Gradient descent does that in small steps.' },
          { points: [...REG, [6, 6.6, 1]], line: { m: 0.8, b: 1.8 }, hlPoints: [5], label: 'predict x = 6  →  y = 6.6', note: 'Now use the model: for a new input x = 6 it predicts 0.8 × 6 + 1.8 = 6.6 (green point). That is prediction on unseen data.' },
        ],
      },
      {
        label: 'K-means clustering', type: 'scatter', xMax: 9, yMax: 9, points: KM,
        title: 'Unsupervised learning: group 8 unlabelled points into k = 2 clusters. Diamonds are the cluster centres.',
        frames: [
          { note: 'There are no labels, only points. K-means looks for k groups of nearby points. Here k = 2.' },
          { centers: [{ x: 2, y: 6 }, { x: 7, y: 2 }], note: 'Step 1: place 2 centres at random (the diamonds). This first guess is poor.' },
          { centers: [{ x: 2, y: 6 }, { x: 7, y: 2 }], cls: [0, 0, 0, 0, 0, 1, 0, 1], note: 'Step 2: colour each point by its nearest centre. The groups are messy because the centres are in bad spots.' },
          { centers: [{ x: 3.25, y: 3.42 }, { x: 7.25, y: 6.75 }], cls: [0, 0, 0, 0, 0, 1, 0, 1], note: 'Step 3: move each centre to the average position of its points.' },
          { centers: [{ x: 3.25, y: 3.42 }, { x: 7.25, y: 6.75 }], cls: [0, 0, 0, 0, 1, 1, 1, 1], note: 'Step 4: assign again. Three points switch to the nearer, upper centre, and the groups look right.' },
          { centers: [{ x: 1.75, y: 1.75 }, { x: 6.75, y: 6.75 }], cls: [0, 0, 0, 0, 1, 1, 1, 1], note: 'Move the centres again. Reassigning now changes nothing, so the algorithm has converged on two clean clusters.' },
        ],
      },
    ],
  });

  /* ───────── AI Basics ───────── */
  const NET = [['x1', 'h1', 0.5], ['x2', 'h1', 1], ['x1', 'h2', -1], ['x2', 'h2', 0.5], ['h1', 'out', 2], ['h2', 'out', 1]];
  addChapter('emerging', 'em_ai', {
    title: 'Artificial Intelligence Basics',
    desc: 'Agents, learning and neural networks.',
    tags: ['Agents', 'Neural nets', 'Limits'],
    lang: 'text',
    learn: [
      ['What is AI?', 'Artificial intelligence is the field of building systems that do tasks that normally need human intelligence: understanding language, recognising images, planning and making decisions. Today\'s AI is narrow: it is good at specific tasks. General AI that matches humans on every task does not exist yet.'],
      ['Rules versus learning', 'Classic (symbolic) AI follows rules and search written by people, like a chess program that tries moves. Machine learning finds the rules itself from data. Deep learning uses neural networks with many layers and drives most modern advances in vision, speech and language.'],
      ['Agents and neural networks', 'An intelligent agent repeats a loop: perceive the environment, decide, act. A neural network is built from layers of simple neurons. Each neuron multiplies its inputs by weights, adds them with a bias and applies an activation function such as ReLU (max(0, value)). Training adjusts the weights to reduce errors.'],
      ['Limits and responsibility', 'AI can be wrong, can inherit bias from its training data and is often hard to explain. Good systems need quality data, testing, human oversight and clear limits on what they may decide.'],
    ],
    examples: [
      ['A single neuron', `inputs      x1 = 2, x2 = 3
weights     w1 = 0.5, w2 = -1
bias        b = 1

sum    = 2 * 0.5 + 3 * (-1) + 1 = -1
output = ReLU(-1) = max(0, -1) = 0`],
      ['The agent loop (a thermostat)', `Perceive:  the sensor reads 18 degrees
Decide:    the goal is 22, so it is too cold
Act:       switch the heater on
Repeat:    read again, and switch the heater off at 22`],
    ],
    practice: {
      task: 'A neuron has inputs 1 and 2, weights 3 and 0.5 and bias -2. Compute its output with the ReLU activation.',
      starter: '',
      solution: 'Sum = 1 * 3 + 2 * 0.5 + (-2) = 3 + 1 - 2 = 2. ReLU(2) = max(0, 2) = 2, so the output is 2.',
    },
    challenge: {
      task: 'A spam filter is trained on 10,000 emails that people labelled spam or not spam. Is this supervised or unsupervised learning, what is the label, and why might it fail on a new kind of spam?',
      starter: '',
      solution: 'It is supervised learning, because every training example has a label (spam or not spam). It learns patterns from past emails, so a new kind of spam that looks different from anything in the training data may be missed. The model then has to be retrained on fresh examples.',
    },
    viz: [
      {
        label: 'Neural network', type: 'graph', directed: true, width: 520, height: 300, radius: 30,
        title: 'A forward pass through a tiny network. The numbers on the arrows are weights. ReLU keeps positive values and turns negatives into 0.',
        nodes: { x1: { x: 70, y: 70 }, x2: { x: 70, y: 230 }, h1: { x: 260, y: 110 }, h2: { x: 260, y: 190 }, out: { x: 450, y: 150 } },
        edges: NET,
        frames: [
          { tag: { x1: '1', x2: '2' }, hl: { x1: 'blue', x2: 'blue' }, note: 'Input layer: the features are x1 = 1 and x2 = 2. Each arrow carries a weight.' },
          { tag: { x1: '1', x2: '2', h1: '2.5' }, hl: { x1: 'blue', x2: 'blue', h1: 'green' }, edges: { 'x1-h1': 'blue', 'x2-h1': 'blue' }, note: 'Hidden neuron h1: multiply each input by its weight and add: 0.5 × 1 + 1 × 2 = 2.5. ReLU keeps 2.5.' },
          { tag: { x1: '1', x2: '2', h1: '2.5', h2: '0' }, hl: { x1: 'blue', x2: 'blue', h1: 'green', h2: 'gold' }, edges: { 'x1-h2': 'gold', 'x2-h2': 'gold' }, note: 'Hidden neuron h2: −1 × 1 + 0.5 × 2 = 0. ReLU(0) = 0, so this neuron stays silent.' },
          { tag: { x1: '1', x2: '2', h1: '2.5', h2: '0', out: '5' }, hl: { h1: 'green', h2: 'gold', out: 'green' }, edges: { 'h1-out': 'blue', 'h2-out': 'blue' }, note: 'Output: 2 × 2.5 + 1 × 0 = 5. The network predicts 5.' },
          { tag: { out: '5' }, hl: { x1: 'green', x2: 'green', h1: 'green', h2: 'green', out: 'green' }, note: 'Training compares 5 with the true answer, measures the error and nudges every weight slightly (backpropagation), over thousands of examples.' },
        ],
      },
      {
        label: 'The agent loop', type: 'graph', directed: true, width: 480, height: 300, radius: 38,
        title: 'Every AI agent repeats: perceive, decide, act. Example: a thermostat with a goal of 22 °C.',
        nodes: { Env: { x: 80, y: 150 }, Sense: { x: 240, y: 50 }, Decide: { x: 400, y: 150 }, Act: { x: 240, y: 250 } },
        edges: [['Env', 'Sense'], ['Sense', 'Decide'], ['Decide', 'Act'], ['Act', 'Env']],
        frames: [
          { tag: { Env: '18 °C' }, hl: { Env: 'blue' }, note: 'The environment is a room at 18 °C. The agent\'s goal is to keep it at 22 °C.' },
          { tag: { Env: '18 °C', Sense: 'reads 18' }, hl: { Sense: 'blue' }, edges: { 'Env-Sense': 'blue' }, note: 'Perceive: a sensor reads the temperature, 18.' },
          { tag: { Env: '18 °C', Sense: 'reads 18', Decide: '18 < 22' }, hl: { Decide: 'blue' }, edges: { 'Sense-Decide': 'blue' }, note: 'Decide: 18 is below the goal of 22, so heat is needed.' },
          { tag: { Env: '18 °C', Act: 'heater ON' }, hl: { Act: 'green' }, edges: { 'Decide-Act': 'blue' }, note: 'Act: switch the heater on.' },
          { tag: { Env: '20 °C' }, hl: { Env: 'green' }, edges: { 'Act-Env': 'green' }, note: 'The action changes the environment: the room warms to 20 °C. The loop starts again with a new reading.' },
          { tag: { Env: '22 °C', Decide: '22 = goal', Act: 'heater OFF' }, hl: { Env: 'green', Decide: 'green', Act: 'gold' }, edges: { 'Act-Env': 'green' }, note: 'At 22 °C the agent decides the goal is met and switches the heater off. Perceive, decide, act is the core loop of every agent, from thermostats to self-driving cars.' },
        ],
      },
    ],
  });

  /* ───────── Cybersecurity ───────── */
  addChapter('emerging', 'em_sec', {
    title: 'Cybersecurity Fundamentals',
    desc: 'Common attacks and the basics of protecting data.',
    tags: ['CIA triad', 'Hashing', 'Encryption'],
    lang: 'python',
    learn: [
      ['The CIA triad', 'Security aims to protect Confidentiality (only authorised people can read data), Integrity (data is not changed without permission) and Availability (systems work when needed). Every security control supports at least one of these.'],
      ['Common attacks', 'Phishing tricks people into giving away passwords. SQL injection puts malicious SQL into an input field, and parameterised queries prevent it. Cross-site scripting (XSS) injects scripts into pages other users see. Malware, ransomware and denial-of-service floods are other major threats. Most attacks exploit people or unchecked input, not clever code-breaking.'],
      ['Protecting data', 'Hashing turns data into a fixed fingerprint that cannot be reversed, so passwords must be stored as salted hashes, never as plain text. Symmetric encryption uses one shared key and is fast (AES). Asymmetric encryption uses a public key to encrypt and a private key to decrypt, and is used to exchange keys and for digital signatures. Add multi-factor authentication, least privilege, updates and backups.'],
    ],
    examples: [
      ['Salted password hash', `import hashlib, os

def hash_password(password, salt=None):
    salt = salt or os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100000)
    return salt, digest

salt, stored = hash_password("S3cret!")
_, attempt = hash_password("S3cret!", salt)
print(stored == attempt)    # True: same password and salt give the same hash
_, wrong = hash_password("guess", salt)
print(stored == wrong)      # False`],
      ['SQL injection and the fix', `# Dangerous: user input is pasted into the query text
name = "x' OR '1'='1"
query = f"SELECT * FROM users WHERE name = '{name}'"
print(query)    # ... WHERE name = 'x' OR '1'='1'   (matches every user)

# Safe: a parameterised query keeps the input as data, never as SQL
# cursor.execute("SELECT * FROM users WHERE name = ?", (name,))`],
    ],
    practice: {
      task: 'Write caesar(text, shift) that moves each lowercase letter forward by shift places, wrapping from z to a, and leaves other characters unchanged. Print caesar("abc xyz", 3): def abc',
      starter: '# write your code here\n',
      solution: `def caesar(text, shift):
    result = ""
    for ch in text:
        if "a" <= ch <= "z":
            result += chr((ord(ch) - ord("a") + shift) % 26 + ord("a"))
        else:
            result += ch
    return result

print(caesar("abc xyz", 3))`,
    },
    challenge: {
      task: 'Write is_strong(password) that returns True only if the password has at least 8 characters, an uppercase letter, a lowercase letter and a digit. Print is_strong("Hello123") and is_strong("hello"): True then False',
      starter: '# write your code here\n',
      solution: `def is_strong(password):
    return (len(password) >= 8
            and any(c.isupper() for c in password)
            and any(c.islower() for c in password)
            and any(c.isdigit() for c in password))

print(is_strong("Hello123"))
print(is_strong("hello"))`,
    },
    viz: [
      seq('SQL injection', 'An attack on a login form, and the fix.', ['Attacker', 'Web app', 'Database'], [
        [0, 1, "name: x' OR '1'='1", 'red', 'The attacker types a trick value into the login form instead of a real name.'],
        [1, 2, "WHERE name='x' OR '1'='1'", 'gold', "The app pastes the input straight into the SQL text. The part OR '1'='1' is always true."],
        [2, 1, 'every user row', 'red', 'The database does exactly what the text says and returns all the rows.'],
        [1, 0, 'logged in as admin', 'red', 'The attacker is in without knowing any password.'],
        [1, 2, 'WHERE name = ?  +  data', 'green', 'The fix: a parameterised query sends the input separately, as data, so it can never change the SQL.'],
        [2, 1, '0 rows', 'green', 'Nobody has that literal name, so nothing matches and the attack fails.'],
      ], 220),
      seq('Public-key encryption', 'How two people can talk secretly without sharing a secret first.', ['Alice', 'Bob'], [
        [1, 0, 'public key', 'gold', 'Bob makes a key pair. He sends out the public key freely and keeps the private key secret.'],
        [0, 1, 'ciphertext (scrambled)', 'blue', "Alice encrypts her message with Bob's public key and sends it. A spy sees only gibberish. Bob decrypts it with his private key, which never left his machine."],
      ], 300),
    ],
  });

  /* ───────── Concurrency (under Operating Systems) ───────── */
  const conc = [
    { lane: 0, col: 0, text: 'A 1' }, { lane: 1, col: 1, text: 'B 1', color: 'gold' },
    { lane: 0, col: 2, text: 'A 2' }, { lane: 1, col: 3, text: 'B 2', color: 'gold' },
    { lane: 0, col: 4, text: 'A 3' }, { lane: 1, col: 5, text: 'B 3', color: 'gold' },
  ];
  const concNotes = [
    'One CPU core starts Task A.',
    'The scheduler switches to Task B. Task A is paused, not finished.',
    'Back to Task A for its second part.',
    'Task B continues.',
    'Task A finishes its last part.',
    'Task B finishes. Both tasks completed after 6 time units. They made progress together (concurrency) but never ran at the same instant. If A had to wait for the network, B could use that time.',
  ];
  const par = [
    [{ lane: 0, col: 0, text: 'A 1' }, { lane: 1, col: 0, text: 'B 1', color: 'gold' }],
    [{ lane: 0, col: 1, text: 'A 2' }, { lane: 1, col: 1, text: 'B 2', color: 'gold' }],
    [{ lane: 0, col: 2, text: 'A 3' }, { lane: 1, col: 2, text: 'B 3', color: 'gold' }],
  ];
  const parNotes = [
    'Two cores run Task A and Task B at the same instant.',
    'Both keep running side by side.',
    'Both finish after 3 time units, half the time. This is parallelism: true simultaneous execution on different cores.',
  ];
  addChapter('os', 'os_concurrency', {
    title: 'Concurrency and Parallelism',
    desc: 'Threads, processes and async: doing many things at once.',
    tags: ['Threads', 'GIL', 'Speed-up'],
    lang: 'python',
    learn: [
      ['Concurrency versus parallelism', 'Concurrency means handling many tasks by switching between them, even on a single CPU core. Parallelism means running several tasks at the same instant on different cores. Concurrency is about program structure; parallelism is about hardware.'],
      ['Threads, processes and async', 'Threads share memory and suit I/O-bound work, where the program mostly waits for a network or disk. Processes have separate memory and use several cores, so they suit CPU-bound work. async/await runs many I/O tasks on one thread by pausing a task while it waits. In CPython the Global Interpreter Lock (GIL) lets only one thread run Python code at a time, so CPU-heavy work needs processes.'],
      ['Pitfalls', 'Shared data causes race conditions, so protect it with locks or pass messages through queues instead. Locks can cause deadlock. Splitting work only helps when the parts are independent: some part of every program is serial, and that limits the speed-up (Amdahl\'s law).'],
    ],
    examples: [
      ['Threads for waiting', `import time
from concurrent.futures import ThreadPoolExecutor

def fetch(n):
    time.sleep(1)        # pretend to wait for a network reply
    return n * 10

start = time.time()
with ThreadPoolExecutor() as pool:
    results = list(pool.map(fetch, [1, 2, 3, 4]))
print(results)                         # [10, 20, 30, 40]
print(round(time.time() - start))      # 1 second, not 4`],
      ['Processes for CPU work', `from concurrent.futures import ProcessPoolExecutor

def square_sum(n):
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        print(list(pool.map(square_sum, [10, 100, 1000])))
        # [285, 328350, 332833500]`],
    ],
    practice: {
      task: 'Use ThreadPoolExecutor with pool.map to compute n * n for the numbers 1 to 5, and print the results as a list: [1, 4, 9, 16, 25]',
      starter: 'from concurrent.futures import ThreadPoolExecutor\n\n',
      solution: `from concurrent.futures import ThreadPoolExecutor

def square(n):
    return n * n

with ThreadPoolExecutor() as pool:
    print(list(pool.map(square, range(1, 6))))`,
    },
    challenge: {
      task: "Amdahl's law: speedup = 1 / ((1 - p) + p / cores), where p is the fraction of the program that can run in parallel. Write speedup(p, cores) and print round(speedup(0.9, 4), 2): 3.08",
      starter: '# write your code here\n',
      solution: `def speedup(p, cores):
    return 1 / ((1 - p) + p / cores)

print(round(speedup(0.9, 4), 2))`,
    },
    viz: [
      {
        label: 'Concurrent (1 core)', type: 'lanes', lanes: ['Task A', 'Task B'], cols: 6, shared: 'Time used',
        title: 'One CPU core shares its time between two tasks.',
        frames: conc.map((s, i) => ({ shared: (i + 1) + ' units', steps: conc.slice(0, i + 1), note: concNotes[i] })),
      },
      {
        label: 'Parallel (2 cores)', type: 'lanes', lanes: ['Core 1', 'Core 2'], cols: 3, shared: 'Time used',
        title: 'Two cores run two tasks at the same time.',
        frames: par.map((_, i) => ({ shared: (i + 1) + ' units', steps: par.slice(0, i + 1).flat(), note: parNotes[i] })),
      },
    ],
  });

  /* ───────── Cloud computing ───────── */
  const layers = ['Application', 'Runtime', 'Operating system', 'Servers', 'Data centre'];
  const who = youCount => ({
    'Managed by': { cols: ['Layer', 'Who manages it'], rows: layers.map((l, i) => [l, i < youCount ? 'You' : 'Provider']) },
  });
  const pick = n => ({ 'Managed by': Array.from({ length: n }, (_, i) => i) });
  addChapter('emerging', 'em_cloud', {
    title: 'Cloud Computing',
    desc: 'Renting computing power on demand: IaaS, PaaS and SaaS.',
    tags: ['IaaS', 'PaaS', 'SaaS'],
    lang: 'text',
    learn: [
      ['What is cloud computing?', 'Cloud computing means renting computing resources (servers, storage, databases, networking) over the internet and paying only for what you use, instead of buying and running your own hardware. You can get a server in minutes and release it when you no longer need it.'],
      ['Service models', 'IaaS (Infrastructure as a Service) gives you virtual machines and networks, and you manage the operating system and apps (AWS EC2). PaaS (Platform as a Service) runs your code without you managing servers (Render, Google App Engine). SaaS (Software as a Service) is a finished application you just use (Gmail, Google Docs). The higher up, the less you manage and the less control you have.'],
      ['Key ideas', 'Elasticity: capacity grows and shrinks automatically with demand (autoscaling). Regions and availability zones spread an app across data centres for reliability. Deployments can be public, private or hybrid cloud. Costs are pay-as-you-go, so unused resources waste money. Security is shared: the provider secures the data centre, and you secure your data, access and settings.'],
    ],
    examples: [
      ['Who manages what', `Layer              On-premises   IaaS       PaaS       SaaS
Application        you           you        you        provider
Runtime            you           you        provider   provider
Operating system   you           you        provider   provider
Servers            you           provider   provider   provider
Data centre        you           provider   provider   provider`],
      ['An autoscaling rule', `Minimum servers: 2      Maximum servers: 10
Add 1 server when average CPU stays above 70% for 5 minutes
Remove 1 server when average CPU stays below 30% for 10 minutes`],
    ],
    practice: {
      task: 'Match each to IaaS, PaaS or SaaS: Gmail, a virtual machine you set up yourself, and Render running your FastAPI app.',
      starter: '',
      solution: 'Gmail is SaaS. A virtual machine you set up yourself is IaaS. Render running your app is PaaS.',
    },
    challenge: {
      task: "A shop's website is busy only during a weekend sale. Give two benefits of running it in the cloud instead of buying servers, and one risk.",
      starter: '',
      solution: 'Benefits: elasticity (add servers for the sale and remove them after) and pay-as-you-go (no idle hardware to pay for the rest of the year). Risk: costs can grow unexpectedly if resources are left running, and security is shared, so a misconfiguration on your side can expose data.',
    },
    viz: [
      {
        label: 'Service models', type: 'tables', title: 'Green rows are the layers you manage yourself.',
        tables: who(5),
        frames: [
          { tables: who(5), hl: { 'Managed by': [0, 1, 2, 3, 4] }, note: 'On-premises: you own the building and the servers, and you manage every layer yourself.' },
          { tables: who(3), hl: { 'Managed by': [0, 1, 2] }, note: 'IaaS: the provider runs the data centre and the physical servers. You get a virtual machine and manage the operating system, runtime and app.' },
          { tables: who(1), hl: { 'Managed by': [0] }, note: 'PaaS: the provider also manages the operating system and runtime. You only deploy your application code.' },
          { tables: who(0), hl: { 'Managed by': [] }, note: 'SaaS: the provider manages everything. You just sign in and use the software.' },
        ],
      },
      {
        label: 'Autoscaling', type: 'graph', directed: true, width: 460, height: 340, radius: 30,
        title: 'The cloud adds and removes servers as traffic changes. The percentage is each server\'s CPU load.',
        nodes: { Users: { x: 60, y: 170 }, LB: { x: 190, y: 170 }, S1: { x: 350, y: 50 }, S2: { x: 350, y: 130 }, S3: { x: 350, y: 210 }, S4: { x: 350, y: 290 } },
        labels: { LB: 'LB' },
        edges: [['Users', 'LB'], ['LB', 'S1'], ['LB', 'S2'], ['LB', 'S3'], ['LB', 'S4']],
        frames: [
          { hide: ['S3', 'S4'], tag: { S1: '30%', S2: '30%' }, hl: { S1: 'green', S2: 'green' }, note: 'Normal traffic: the minimum of 2 servers share the load, each at 30% CPU.' },
          { hide: ['S3', 'S4'], tag: { S1: '85%', S2: '90%' }, hl: { S1: 'red', S2: 'red', Users: 'gold' }, note: 'A traffic spike (a sale starts). Both servers run hot, above the 70% rule.' },
          { hide: ['S4'], tag: { S1: '60%', S2: '60%', S3: '60%' }, hl: { S3: 'green', S1: 'green', S2: 'green' }, note: 'The autoscaler adds a third server. The load balancer spreads the traffic across three, and CPU falls to 60%.' },
          { tag: { S1: '45%', S2: '45%', S3: '45%', S4: '45%' }, hl: { S4: 'green', S1: 'green', S2: 'green', S3: 'green' }, note: 'Traffic keeps rising, so a fourth server is added. Each server is now comfortable at 45%.' },
          { hide: ['S3', 'S4'], tag: { S1: '30%', S2: '30%' }, hl: { S1: 'green', S2: 'green' }, note: 'The sale ends. The extra servers are removed, and you stop paying for them. This is elasticity.' },
        ],
      },
    ],
  });

  /* ───────── Generative AI ───────── */
  const probs = (name, rows) => ({ [name]: { cols: ['Next token', 'Probability'], rows } });
  const P1 = probs('After "The sky is"', [['blue', '70%'], ['clear', '20%'], ['falling', '10%']]);
  const P2 = probs('After "The sky is blue"', [['.', '55%'], [',', '30%'], ['today', '15%']]);
  addChapter('emerging', 'em_genai', {
    title: 'Generative AI',
    desc: 'How large language models write text, and how to use them well.',
    tags: ['LLMs', 'Tokens', 'RAG'],
    lang: 'python',
    learn: [
      ['What is generative AI?', 'Generative AI creates new content (text, images, code, audio) instead of only labelling or predicting. A large language model (LLM) is trained on huge amounts of text to predict the next token. That one simple task, repeated billions of times, produces fluent writing and reasoning-like behaviour.'],
      ['Tokens and generation', 'Text is split into tokens, which are whole words or word pieces. The model reads the tokens so far and outputs a probability for every possible next token. It picks one (temperature controls how random the pick is), appends it and repeats. The transformer architecture uses attention so each token can focus on the most relevant earlier tokens.'],
      ['Using it well', 'A prompt is your instruction: be specific, give context and examples, and say the format you want. LLMs can hallucinate, which means stating false things confidently, so check facts. Retrieval-augmented generation (RAG) finds relevant documents and puts them in the prompt so answers rest on real sources. Fine-tuning trains a model further on your own data. Watch for bias, privacy and copyright issues.'],
    ],
    examples: [
      ['A tiny next-word model (bigrams)', `text = "the cat sat on the mat the cat ate"
words = text.split()
counts = {}
for a, b in zip(words, words[1:]):
    counts.setdefault(a, {})
    counts[a][b] = counts[a].get(b, 0) + 1

print(counts["the"])                              # {'cat': 2, 'mat': 1}
print(max(counts["the"], key=counts["the"].get))  # cat: the most likely word after "the"`],
      ['What temperature does', `Probabilities after "The sky is":  blue 0.70, clear 0.20, falling 0.10

Low temperature (0.2):   almost always "blue"   (predictable, safe)
High temperature (1.5):  "falling" is chosen far more often (creative, riskier)`],
    ],
    practice: {
      task: "Given text = \"a b a c a b\", build a bigram dictionary that maps each word to a dictionary of the words that follow it and their counts. Print the entry for 'a': {'b': 2, 'c': 1}",
      starter: 'text = "a b a c a b"\n\n',
      solution: `text = "a b a c a b"
words = text.split()
counts = {}
for a, b in zip(words, words[1:]):
    counts.setdefault(a, {})
    counts[a][b] = counts[a].get(b, 0) + 1
print(counts["a"])`,
    },
    challenge: {
      task: "Write predict_next(counts, word) that returns the most likely next word using bigram counts, or None if the word has no followers. With counts = {'the': {'cat': 2, 'mat': 1}} print predict_next(counts, 'the') and predict_next(counts, 'dog'): cat then None",
      starter: "counts = {'the': {'cat': 2, 'mat': 1}}\n\n",
      solution: `counts = {'the': {'cat': 2, 'mat': 1}}

def predict_next(counts, word):
    followers = counts.get(word)
    if not followers:
        return None
    return max(followers, key=followers.get)

print(predict_next(counts, 'the'))
print(predict_next(counts, 'dog'))`,
    },
    viz: [
      {
        label: 'Next-token prediction', type: 'tables', title: 'An LLM writes one token at a time by choosing from a probability list.',
        tables: P1,
        frames: [
          { tables: P1, note: 'The model reads "The sky is" and gives every possible next token a probability (only the top 3 are shown).' },
          { tables: P1, hl: { 'After "The sky is"': [0] }, note: 'It samples a token: "blue" is the most likely. With a higher temperature it could pick "clear" or even "falling".' },
          { tables: P2, note: '"blue" is added to the text, and the model predicts again from "The sky is blue".' },
          { tables: P2, hl: { 'After "The sky is blue"': [0] }, note: 'It picks ".", so the sentence "The sky is blue." is complete. A long answer is this same loop repeated many times.' },
        ],
      },
      {
        label: 'Tokens', type: 'array', title: 'Before the model sees text, it is split into tokens, and each token becomes a number.',
        cells: ['I', 'love', 'play', 'ing', 'it'],
        frames: [
          { hl: { 2: 'gold', 3: 'gold' }, note: 'The sentence "I love playing it" becomes 5 tokens. A rare word like "playing" can be split into word pieces: "play" + "ing".' },
          { cells: [40, 1842, 3971, 278, 340], hl: { 2: 'gold', 3: 'gold' }, note: 'Each token is replaced by an ID from the model\'s vocabulary. These numbers are only labels.' },
          { cells: [40, 1842, 3971, 278, 340], hl: { 0: 'blue', 1: 'blue', 2: 'blue', 3: 'blue', 4: 'blue' }, note: 'The IDs are then turned into vectors (lists of numbers) that capture meaning, and the transformer\'s attention layers work on those vectors.' },
        ],
      },
      seq('RAG', 'Retrieval-augmented generation: answer from real documents.', ['User', 'App', 'Vector DB', 'LLM'], [
        [0, 1, 'Question', 'blue', "The user asks about the company's own documents, which the LLM never saw in training."],
        [1, 2, 'search similar text', 'gold', 'The app turns the question into numbers (an embedding) and searches the vector database for the most similar passages.'],
        [2, 1, 'top 3 passages', 'green', 'The database returns the three best-matching passages.'],
        [1, 3, 'question + passages', 'blue', 'The app builds one prompt containing the question and those passages.'],
        [3, 1, 'grounded answer', 'green', 'The LLM answers using the supplied text, so the answer rests on real sources and hallucination is less likely.'],
        [1, 0, 'answer + sources', 'green', 'The user gets the answer with links to the sources, so it can be checked.'],
      ], 170),
    ],
  });
})();