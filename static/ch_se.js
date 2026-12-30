// ── Software Engineering ──
(function () {
  CATEGORY_DEFS.se = {
    title: 'Software Engineering',
    icon: '<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="16" r="3"/>',
    desc: 'How software is planned, built and tested.',
    color: 'linear-gradient(135deg,#f9ca24,#3a7dff)',
    tags: ['SDLC', 'Agile', 'Testing'],
  };
  CATEGORY_GROUPS.find(g => g.ids.includes('devskills')).ids.push('se');
  ROADMAP.find(r => r.id === 'skills').cats.push('se');

  const add = (id, title, desc, learn, example, p, c, actors, msgs) => addChapter('se', id, {
    title, desc, tags: [title], lang: 'python', learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
    viz: [{
      label: 'Step by step', title, actors, type: 'sequence', rows: msgs.length,
      frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })), note: m[3] })),
    }],
  });

  add('se_sdlc', 'Software Life Cycle', 'The stages of building software.', [
    ['Stages', 'Requirements, design, coding, testing, deployment and maintenance.'],
    ['Why plan', 'A mistake found early is much cheaper to fix than one found after release.'],
  ], 'stages = ["Requirements", "Design", "Code", "Test", "Deploy"]\nfor number, stage in enumerate(stages, 1):\n    print(number, stage)',
    ['Print the first stage, Requirements', 'print("Requirements")'],
    ['From ["Design", "Code", "Test"], print the stage after Code: Test', 's = ["Design", "Code", "Test"]\nprint(s[s.index("Code") + 1])'],
    ['User', 'Team', 'App'], [[0, 1, 'needs', 'Requirements: what the user wants.'], [1, 2, 'design, code, test', 'The team builds it.'], [2, 0, 'release', 'The user gets the app.']]);

  add('se_agile', 'Agile', 'Building in small repeated steps.', [
    ['Sprints', 'Agile teams work in short cycles called sprints, often one to four weeks long.'],
    ['Feedback', 'Each sprint delivers something usable, so users can respond early.'],
  ], 'backlog = ["login", "quiz", "games"]\nsprint = backlog[:2]\nprint(sprint)',
    ['Print how many tasks are in ["login", "quiz", "games"]: 3', 'print(len(["login", "quiz", "games"]))'],
    ['Tasks take 3, 5 and 2 points. Print the total: 10', 'print(sum([3, 5, 2]))'],
    ['Backlog', 'Sprint', 'Users'], [[0, 1, 'pick tasks', 'Choose a few tasks.'], [1, 2, 'deliver', 'Ship something small.'], [2, 0, 'feedback', 'Feedback updates the backlog.']]);

  add('se_testing', 'Testing', 'Checking that code does what it should.', [
    ['Unit tests', 'A unit test checks one small piece of code, such as a single function.'],
    ['Edge cases', 'Try unusual inputs such as zero, empty lists and negative numbers.'],
  ], 'def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nprint("Test passed")',
    ['Write add(a, b) and print add(4, 5): 9', 'def add(a, b):\n    return a + b\nprint(add(4, 5))'],
    ['Write is_even(n) and print is_even(0): True', 'def is_even(n):\n    return n % 2 == 0\nprint(is_even(0))'],
    ['Test', 'Function', 'Result'], [[0, 1, 'add(2, 3)', 'The test calls the function.'], [1, 2, '5', 'The result matches, so it passes.']]);

  renderCategoryCards();
})();