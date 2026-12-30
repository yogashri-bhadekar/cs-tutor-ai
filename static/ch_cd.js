// ── Compiler Design ──
(function () {
  CATEGORY_DEFS.cd = {
    title: 'Compiler Design',
    icon: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
    desc: 'How source code becomes something a machine can run.',
    color: 'linear-gradient(135deg,#f5576c,#3a7dff)',
    tags: ['Lexer', 'Parser', 'Code'],
  };
  CATEGORY_GROUPS.find(g => g.ids.includes('os')).ids.push('cd');
  ROADMAP.find(r => r.id === 'core').cats.push('cd');

  const add = (id, title, desc, learn, example, p, c, actors, msgs) => addChapter('cd', id, {
    title, desc, tags: [title], lang: 'python', learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
    viz: [{
      label: 'Step by step', title, actors, type: 'sequence', rows: msgs.length,
      frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })), note: m[3] })),
    }],
  });

  add('cd_lexer', 'Lexical Analysis', 'Splitting code into tokens.', [
    ['Tokens', 'The lexer reads characters and groups them into tokens such as names, numbers and operators.'],
    ['Spaces', 'Extra spaces and comments are usually thrown away at this stage.'],
  ], 'import re\nprint(re.findall(r"\\d+|\\w+|\\S", "x = 10 + y"))',
    ['Split "a + b" on spaces and print the list: [\'a\', \'+\', \'b\']', 'print("a + b".split())'],
    ['Print how many tokens "x = 5 * 2" has: 5', 'print(len("x = 5 * 2".split()))'],
    ['Source', 'Lexer', 'Tokens'], [[0, 1, 'x = 10', 'The lexer reads the text.'], [1, 2, 'x, =, 10', 'It produces three tokens.']]);

  add('cd_parser', 'Parsing', 'Checking the structure of code.', [
    ['Grammar', 'The parser checks that tokens follow the rules of the language.'],
    ['Syntax tree', 'It builds a tree showing which operations belong together.'],
  ], 'import ast\nprint(ast.dump(ast.parse("2 + 3 * 4", mode="eval")))',
    ['Print the result of 2 + 3 * 4: 14', 'print(2 + 3 * 4)'],
    ['Print True if the brackets in "(()" are balanced, else False: False', 's = "(()"\nprint(s.count("(") == s.count(")"))'],
    ['Tokens', 'Parser', 'Tree'], [[0, 1, '2 + 3 * 4', 'The parser gets the tokens.'], [1, 2, '3 * 4 first', 'Multiplication binds tighter.'], [1, 2, 'then add 2', 'The tree is complete.']]);

  add('cd_codegen', 'Code Generation', 'Producing instructions to run.', [
    ['Output', 'The compiler turns the tree into lower level instructions.'],
    ['Optimisation', 'It may simplify work, for example computing 2 * 3 before the program runs.'],
  ], 'import dis\ndef f(a, b):\n    return a + b\ndis.dis(f)',
    ['Print the value the compiler could work out early for 2 * 3: 6', 'print(2 * 3)'],
    ['Run [("push", 2), ("push", 3), ("add", None)] on a stack and print the result: 5', 'stack = []\nfor op, v in [("push", 2), ("push", 3), ("add", None)]:\n    if op == "push":\n        stack.append(v)\n    else:\n        stack.append(stack.pop() + stack.pop())\nprint(stack[-1])'],
    ['Tree', 'Compiler', 'Machine'], [[0, 1, '2 + 3', 'The tree goes in.'], [1, 2, 'push, push, add', 'Instructions come out.']]);

  renderCategoryCards();
})();