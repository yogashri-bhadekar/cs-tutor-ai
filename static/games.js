// ── Code Games ──
(() => {
  const GAMES = [
    ['runner', 'Code Runner', '{ }', 'Fill the blank to move your runner.', 'Beginner'],
    ['puzzle', 'Code Puzzle', '</>', 'Tap the lines in the right order.', 'Logic'],
    ['debug', 'Debug Quest', '!=', 'Find the broken line.', 'Logic'],
    ['arena', 'Algorithm Arena', 'O(n)', 'Answer before 30 seconds run out.', 'Algorithms'],
    ['memory', 'Memory Match', '[?]', 'Match words with meanings.', 'Beginner'],
    ['builder', 'Structure Builder', 'o-o', 'Pick the right data structure.', 'Data Structures'],
  ];

  // Choice questions: [question, code, explanation, correct answer, wrong, wrong]
  // Line questions:   [question, lines, explanation, broken line number from 0]
  const BANK = {
    runner: [
      ['Show a greeting', '____("Hello")', 'print() shows text.', 'print', 'input', 'echo'],
      ['Repeat 3 times', 'for i in ____(3):', 'range(3) gives 0, 1, 2.', 'range', 'loop', 'repeat'],
      ['Create a function', '____ greet():', 'def starts a function.', 'def', 'function', 'fun'],
      ['Is x equal to 5?', 'if x ____ 5:', '== compares, = assigns.', '==', '=', '=>'],
      ['Add 4 to the list', 'nums.____(4)', 'Lists grow with append().', 'append', 'add', 'push'],
      ['Count the letters', 'n = ____("code")', 'len() gives the length.', 'len', 'size', 'count'],
    ],
    puzzle: [
      ['Add up a list', ['total = 0', 'for n in [1, 2, 3]:', '    total += n', 'print(total)'], 'Start at 0, add in the loop, print after it.'],
      ['Even or odd', ['n = 7', 'if n % 2 == 0:', '    print("Even")', 'else:', '    print("Odd")'], 'n % 2 is 0 only for even numbers.'],
      ['Countdown from 3', ['n = 3', 'while n > 0:', '    print(n)', '    n -= 1'], 'Without n -= 1 the loop never ends.'],
      ['Square a number', ['def square(x):', '    return x * x', 'result = square(4)', 'print(result)'], 'Define first, then call.'],
      ['Find the largest', ['nums = [4, 9, 2]', 'best = nums[0]', 'for n in nums:', '    if n > best:', '        best = n', 'print(best)'], 'Keep the best value seen so far.'],
    ],
    debug: [
      ['Print 0 to 4', ['for i in range(5)', '    print(i)'], 'A for line ends with a colon.', 0],
      ['Print double the sum', ['def add(a, b):', '    print(a + b)', 'print(add(2, 3) * 2)'], 'Use return to give a value back.', 1],
      ['Print every item', ['nums = [10, 20, 30]', 'for i in range(len(nums) + 1):', '    print(nums[i])'], 'The last index is len - 1.', 1],
      ['Count the items', ['count = 0', 'for n in [4, 5, 6]:', '    count = 1', 'print(count)'], 'Use count += 1 to add up.', 2],
      ['Print 1 to 3 and stop', ['i = 1', 'while i <= 3:', '    print(i)', '    i = 1'], 'Use i += 1 or it never ends.', 3],
      ['Greet the user', ['name = "Asha"', 'print("Hi " + Name)'], 'Python is case sensitive.', 1],
    ],
    arena: [
      ['Most checks for binary search on 1000 sorted items?', '', 'Each check halves what is left.', '10', '100', '1000'],
      ['Most checks for linear search on 1000 items?', '', 'It may look at every item.', '1000', '10', '500'],
      ['What does binary search need?', '', 'Order tells it which half to drop.', 'Sorted data', 'Unique data', 'Only numbers'],
      ['A loop of n inside a loop of n is', '', 'n times n steps.', 'O(n^2)', 'O(n)', 'O(log n)'],
      ['After one bubble sort pass, [3, 1, 2] is', '', '3 is swapped to the end.', '[1, 2, 3]', '[1, 3, 2]', '[3, 2, 1]'],
    ],
    builder: [
      ['Undo in a text editor', '', 'Last in, first out.', 'Stack', 'Queue', 'Set'],
      ['Jobs waiting for a printer', '', 'First in, first out.', 'Queue', 'Stack', 'Set'],
      ['Find a phone number by name', '', 'A key leads to its value.', 'Dictionary', 'Stack', 'Queue'],
      ['Store unique visitor IDs', '', 'A set ignores duplicates.', 'Set', 'List', 'Stack'],
      ['Folders inside folders', '', 'Parents have children.', 'Tree', 'Queue', 'Set'],
      ['A network of friends', '', 'Anyone can connect to anyone.', 'Graph', 'Stack', 'Queue'],
    ],
  };
  const PAIRS = [['Variable', 'Named storage'], ['Loop', 'Repeats code'], ['Function', 'Reusable block of code'], ['List', 'Ordered collection'], ['Boolean', 'True or False'], ['Index', 'Position in a list'], ['Bug', 'Mistake in a program'], ['Recursion', 'A function calling itself']];

  const page = document.createElement('section');
  page.id = 'gamesPage';
  page.className = 'page';
  document.body.appendChild(page);

  let game, round, step, score, timer, box, run = 0;

  const el = (tag, text, cls = '', parent = box) => {
    const node = parent.appendChild(document.createElement(tag));
    node.textContent = text;
    node.className = cls;
    return node;
  };
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  // Uses the app's XP, streak, saving and account sync
  const reward = n => { xp += n; addDaily(); updateXPDisplay(); };

  function screen(title, backText, back) {
    clearInterval(timer);
    run++;
    page.innerHTML = '';
    const bar = el('nav', '', 'topbar', page);
    el('button', backText, 'back-btn', bar).onclick = back;
    el('h2', title, '', el('div', '', 'topbar-title', bar));
    el('span', `${xp} XP`, 'xp-pill', bar);
    box = el('div', '', 'cg-wrap', page);
  }

  function hub(filter = 'All Games') {
    screen('Code Games', '← Categories', () => openExplore());
    const hero = el('div', '', 'cg-hero');
    el('h1', 'Code Games', '', hero);
    el('b', 'Play. Code. Learn!', '', hero);
    el('p', 'Every answer explains itself, so you learn as you play.', '', hero);
    el('button', 'Start Playing', 'cg-btn cg-main', hero).onclick = () => start(GAMES[0]);
    const filters = el('div', '', 'cg-filters');
    ['All Games', 'Beginner', 'Logic', 'Algorithms', 'Data Structures'].forEach(f => {
      el('button', f, f === filter ? 'cg-btn cg-main' : 'cg-btn', filters).onclick = () => hub(f);
    });
    const grid = el('div', '', 'cg-grid');
    GAMES.filter(g => filter === 'All Games' || g[4] === filter).forEach(g => {
      const card = el('div', '', 'cg-card', grid);
      el('div', g[2], 'cg-art', card);
      const body = el('div', '', 'cg-body', card);
      el('h3', g[1], '', body);
      el('p', g[3], '', body);
      el('button', 'Play', 'cg-btn cg-main', body).onclick = () => start(g);
    });
  }

  function start(g) {
    game = g;
    step = score = 0;
    window.scrollTo(0, 0);
    if (g[0] === 'memory') return memory();
    round = shuffle([...BANK[g[0]]]).slice(0, 5);
    ask();
  }

  function ask() {
    screen(game[1], '← All games', () => hub());
    const [question, data, why, ...rest] = round[step];
    const status = el('p', '');
    const label = `Question ${step + 1} of ${round.length}  |  Score ${score}`;
    status.textContent = label;
    let runner;
    if (game[0] === 'runner') {
      runner = el('div', '', 'cg-runner', el('div', '', 'cg-track'));
      runner.style.left = `${score * 19}%`;
    }
    el('h3', question);

    const done = correct => {
      if (correct) { score++; reward(10); if (runner) runner.style.left = `${score * 19}%`; }
      el('p', (correct ? 'Correct! +10 XP. ' : 'Learn this: ') + why);
      const last = step === round.length - 1;
      el('button', last ? 'See result' : 'Next', 'cg-btn cg-main').onclick = () => {
        if (!last) { step++; return ask(); }
        screen(game[1], '← All games', () => hub());
        el('h3', `You got ${score} out of ${round.length}`);
        el('button', 'Play again', 'cg-btn cg-main').onclick = () => start(game);
      };
    };

    if (game[0] === 'puzzle') {
      const built = el('pre', '', 'cg-code');
      let next = 0, mistakes = 0;
      shuffle([...data]).forEach(line => {
        const b = el('button', line, 'cg-btn cg-choice');
        b.onclick = () => {
          b.classList.remove('cg-wrong');
          if (line !== data[next]) {
            mistakes++;
            void b.offsetWidth;   // restarts the shake
            return b.classList.add('cg-wrong');
          }
          built.textContent += line + '\n';
          b.remove();
          if (++next === data.length) done(!mistakes);
        };
      });
      return;
    }

    const lines = game[0] === 'debug';
    if (!lines && data) el('pre', data, 'cg-code');
    const texts = lines ? data : shuffle([...rest]);
    const right = lines ? rest[0] : texts.indexOf(rest[0]);
    const buttons = texts.map(t => el('button', t, 'cg-btn cg-choice'));
    const finish = picked => {
      clearInterval(timer);
      buttons.forEach(b => b.disabled = true);
      if (picked >= 0 && picked !== right) buttons[picked].classList.add('cg-wrong');
      buttons[right].classList.add('cg-right');
      done(picked === right);
    };
    buttons.forEach((b, i) => b.onclick = () => finish(i));

    if (game[0] === 'arena') {
      let left = 30;
      const mine = run;
      const tick = () => status.textContent = `${label}  |  ${left}s left`;
      tick();
      timer = setInterval(() => {
        if (mine !== run || !page.classList.contains('active')) return clearInterval(timer);
        left--;
        tick();
        if (!left) finish(-1);
      }, 1000);
    }
  }

  function memory() {
    screen(game[1], '← All games', () => hub());
    const status = el('p', 'Moves: 0');
    const grid = el('div', '', 'cg-tiles');
    const cards = shuffle(shuffle([...PAIRS]).slice(0, 6).flatMap((p, i) => [[p[0], i], [p[1], i]]));
    const mine = run;
    let first = null, locked = false, found = 0, moves = 0;
    cards.forEach(([text, pair]) => {
      const b = el('button', '?', 'cg-btn cg-tile', grid);
      b.onclick = () => {
        if (locked || b.textContent !== '?') return;
        b.textContent = text;
        if (!first) { first = { b, pair }; return; }
        const a = first;
        first = null;
        status.textContent = `Moves: ${++moves}`;
        if (a.pair === pair) {
          a.b.classList.add('cg-right');
          b.classList.add('cg-right');
          reward(5);
          if (++found === 6) {
            el('p', `All matched in ${moves} moves.`);
            el('button', 'Play again', 'cg-btn cg-main').onclick = () => start(game);
          }
        } else {
          locked = true;
          setTimeout(() => {
            if (mine !== run) return;
            a.b.textContent = b.textContent = '?';
            locked = false;
          }, 1200);
        }
      };
    });
  }

  window.openGames = () => { hub(); showPage('gamesPage'); };

  // Buttons in the top bars and the phone bottom bar
  const addButton = (parent, before) => {
    if (!parent) return;
    const b = document.createElement('button');
    b.className = 'back-to-landing top-link';
    b.textContent = 'Games';
    b.onclick = openGames;
    parent.insertBefore(b, before || null);
  };
  const explore = document.querySelector('#explorePage .lp-nav');
  addButton(explore, explore?.lastElementChild);
  const topics = document.querySelector('#homePage .nav-links');
  addButton(topics, topics?.firstElementChild);

  const tab = document.createElement('button');
  tab.dataset.page = 'gamesPage';
  tab.textContent = 'Games';
  tab.onclick = openGames;
  bottomNav.appendChild(tab);
  BOTTOM_PAGES.push('gamesPage');
})();