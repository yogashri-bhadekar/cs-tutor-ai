// ── Theory of Computation ──
(function () {
  CATEGORY_DEFS.toc = {
    title: 'Theory of Computation',
    icon: '<circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="4"/><path d="M10 12h4"/>',
    desc: 'What machines can and cannot compute.',
    color: 'linear-gradient(135deg,#a18cd1,#3a7dff)',
    tags: ['Automata', 'Regex', 'Turing'],
  };
  CATEGORY_GROUPS.find(g => g.ids.includes('os')).ids.push('toc');
  ROADMAP.find(r => r.id === 'core').cats.push('toc');

  const add = (id, title, desc, learn, example, p, c, actors, msgs) => addChapter('toc', id, {
    title, desc, tags: [title], lang: 'python', learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
    viz: [{
      label: 'Step by step', title, actors, type: 'sequence', rows: msgs.length,
      frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })), note: m[3] })),
    }],
  });

  add('toc_automata', 'Finite Automata', 'Machines with a fixed number of states.', [
    ['States', 'A finite automaton reads one symbol at a time and moves between states.'],
    ['Accepting', 'If it ends in an accepting state, the input is accepted.'],
  ], 'state = "even"\nfor bit in "1101":\n    if bit == "1":\n        state = "odd" if state == "even" else "even"\nprint(state)   # odd',
    ['Print how many 1s are in "1101": 3', 'print("1101".count("1"))'],
    ['Print True if "1001" has an even number of 1s: True', 'print("1001".count("1") % 2 == 0)'],
    ['Even', 'Odd'], [[0, 1, 'read 1', 'One 1 so far: odd.'], [1, 0, 'read 1', 'Two 1s: even.']]);

  add('toc_regex', 'Regular Expressions', 'Patterns that describe text.', [
    ['Patterns', 'a* means zero or more a, a+ means one or more, and a|b means a or b.'],
    ['Link to automata', 'Every regular expression can be turned into a finite automaton.'],
  ], 'import re\nprint(bool(re.fullmatch("ab*", "abbb")))   # True\nprint(bool(re.fullmatch("ab*", "ba")))     # False',
    ['Print True if "aaa" matches a+: True', 'import re\nprint(bool(re.fullmatch("a+", "aaa")))'],
    ['Print all the numbers in "a1b22" as a list: [\'1\', \'22\']', 'import re\nprint(re.findall("[0-9]+", "a1b22"))'],
    ['Text', 'Pattern ab*', 'Result'], [[0, 1, 'abbb', 'The text is checked.'], [1, 2, 'match', 'One a, then any number of b.']]);

  add('toc_turing', 'Turing Machines', 'A simple model of any computer.', [
    ['The machine', 'A Turing machine has a tape, a head that reads and writes, and a set of rules.'],
    ['Limits', 'Some problems, such as the halting problem, cannot be solved by any such machine.'],
  ], 'tape = list("1011")\nfor i in range(len(tape)):\n    tape[i] = "0" if tape[i] == "1" else "1"\nprint("".join(tape))   # 0100',
    ['Print "000" with every 0 changed to 1: 111', 'print("000".replace("0", "1"))'],
    ['Add one more 1 to the unary number "111" and print it: 1111', 'print("111" + "1")'],
    ['Tape', 'Head', 'Rules'], [[0, 1, 'read 1', 'The head reads a cell.'], [1, 2, 'which rule?', 'The rules decide.'], [2, 0, 'write 0, move right', 'The tape changes.']]);

  renderCategoryCards();
})();