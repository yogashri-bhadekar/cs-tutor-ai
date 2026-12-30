// ── JavaScript ──
(function () {
  CATEGORY_DEFS.js = {
    title: 'JavaScript',
    icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 10v6q0 2-3 1M17 10h-3v3h3v4h-3"/>',
    desc: 'The language that makes web pages interactive.',
    color: 'linear-gradient(135deg,#f9ca24,#f0932b)',
    tags: ['Variables', 'Functions', 'DOM'],
  };
  CATEGORY_GROUPS.find(g => g.ids.includes('python')).ids.push('js');
  ROADMAP.splice(ROADMAP.findIndex(r => r.id === 'java') + 1, 0,
    { id: 'js', name: 'JavaScript', cats: ['js'], blurb: 'Make web pages respond to people.' });

  const add = (id, title, desc, learn, example, p, c, actors, msgs) => addChapter('js', id, {
    title, desc, tags: [title], lang: 'javascript', learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
    viz: [{
      label: 'Step by step', title, actors, type: 'sequence', rows: msgs.length,
      frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })), note: m[3] })),
    }],
  });

  add('js_basics', 'JavaScript Basics', 'Variables and output.', [
    ['Variables', 'Use const for values that are not reassigned and let for values that change.'],
    ['Output', 'console.log() prints to the browser console.'],
  ], 'const name = "Asha";\nlet score = 5;\nscore += 1;\nconsole.log(name, score);   // Asha 6',
    ['Print Hello', 'console.log("Hello");'],
    ['Make a = 4 and b = 6 and print their sum: 10', 'const a = 4, b = 6;\nconsole.log(a + b);'],
    ['Code', 'Memory', 'Console'], [[0, 1, 'let score = 5', 'The value is stored.'], [0, 1, 'score += 1', 'It changes to 6.'], [1, 2, '6', 'console.log shows it.']]);

  add('js_functions', 'Functions and Arrays', 'Reusable code and lists.', [
    ['Functions', 'A function takes inputs and can return a value. Arrow functions are a short form.'],
    ['Arrays', 'An array is an ordered list. map() builds a new array from each item.'],
  ], 'const double = n => n * 2;\nconsole.log([1, 2, 3].map(double));   // [2, 4, 6]',
    ['Write square(n) and print square(5): 25', 'const square = n => n * n;\nconsole.log(square(5));'],
    ['Print the sum of [1, 2, 3, 4]: 10', 'console.log([1, 2, 3, 4].reduce((a, b) => a + b, 0));'],
    ['Array', 'map', 'New array'], [[0, 1, '1, 2, 3', 'Each item goes in.'], [1, 2, '2, 4, 6', 'Each result goes into a new array.']]);

  add('js_dom', 'The DOM', 'Changing a web page with code.', [
    ['The page as objects', 'The DOM represents the page as objects that JavaScript can read and change.'],
    ['Events', 'An event listener runs code when something happens, such as a click.'],
  ], 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  button.textContent = "Clicked";\n});',
    ['Write one line that sets the text of the element with id "title" to "Hi"', 'document.getElementById("title").textContent = "Hi";'],
    ['Add a click listener to the element with id "btn" that prints Clicked', 'document.getElementById("btn").addEventListener("click", () => console.log("Clicked"));'],
    ['User', 'Button', 'Page'], [[0, 1, 'click', 'The user clicks.'], [1, 2, 'run listener', 'The code changes the page.']]);

  renderCategoryCards();
})();