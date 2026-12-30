// ── Discrete Math ──
(function () {
  CATEGORY_DEFS.dm = {
    title: 'Discrete Math',
    icon: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
    desc: 'Sets, logic and counting.',
    color: 'linear-gradient(135deg,#43e97b,#3a7dff)',
    tags: ['Sets', 'Logic', 'Counting'],
  };
  CATEGORY_GROUPS.find(g => g.ids.includes('os')).ids.push('dm');
  ROADMAP.find(r => r.id === 'core').cats.push('dm');

  const add = (id, title, desc, learn, example, p, c, title2, actors, msgs) => addChapter('dm', id, {
    title, desc, tags: [title], lang: 'python', learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
    viz: [{
      label: 'Step by step', title: title2, actors, type: 'sequence', rows: msgs.length,
      frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })), note: m[3] })),
    }],
  });

  add('dm_sets', 'Sets', 'Collections without duplicates.', [
    ['What is a set?', 'A set is a collection of different items. Order does not matter and nothing repeats.'],
    ['Operations', 'Union is everything in either set. Intersection is what both share. Difference is what is only in the first.'],
  ], 'a = {1, 2, 3}\nb = {3, 4}\nprint(a | b)   # {1, 2, 3, 4}\nprint(a & b)   # {3}\nprint(a - b)   # {1, 2}',
    ['Print how many different numbers are in [1, 2, 2, 3, 3]: 3', 'print(len(set([1, 2, 2, 3, 3])))'],
    ['Print the common items of {1, 2, 3} and {2, 3, 4} as a sorted list: [2, 3]', 'print(sorted({1, 2, 3} & {2, 3, 4}))'],
    'Intersection', ['Set A', 'Result', 'Set B'], [[0, 1, 'has 1, 2, 3', 'Look at set A.'], [2, 1, 'has 3, 4', 'Only 3 is in both sets.']]);

  add('dm_logic', 'Logic', 'True, False and how they combine.', [
    ['Statements', 'A statement is either True or False. and, or and not combine statements.'],
    ['Implication', '"If p then q" is False only when p is True and q is False.'],
  ], 'for p in (True, False):\n    for q in (True, False):\n        print(p, q, p and q, p or q)',
    ['Print the value of True and not False: True', 'print(True and not False)'],
    ['Print the result of "if p then q" for p = True, q = False: False', 'p, q = True, False\nprint((not p) or q)'],
    'p and q', ['p', 'and', 'q'], [[0, 1, 'True', 'p is True.'], [2, 1, 'False', 'q is False, so p and q is False.']]);

  add('dm_count', 'Counting', 'How many ways can something happen?', [
    ['Multiply choices', 'With 3 shirts and 2 pants there are 3 x 2 = 6 outfits.'],
    ['Order matters or not', 'Permutations count arrangements where order matters. Combinations count selections where it does not.'],
  ], 'from math import perm, comb\nprint(perm(4, 2))   # 12\nprint(comb(4, 2))   # 6',
    ['Print the number of ways to arrange 3 books: 6', 'from math import factorial\nprint(factorial(3))'],
    ['Print the number of ways to choose 2 students from 5: 10', 'from math import comb\nprint(comb(5, 2))'],
    'Outfits', ['Shirts', 'Outfits', 'Pants'], [[0, 1, '3 choices', 'Pick a shirt.'], [2, 1, '2 choices', '3 x 2 = 6 outfits.']]);

  renderCategoryCards();
})();