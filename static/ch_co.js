// ── Computer Organization ──
(function () {
  CATEGORY_DEFS.co = {
    title: 'Computer Organization',
    icon: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4"/>',
    desc: 'Logic gates, the CPU and memory.',
    color: 'linear-gradient(135deg,#f093fb,#3a7dff)',
    tags: ['Gates', 'CPU', 'Memory'],
  };
  CATEGORY_GROUPS.find(g => g.ids.includes('os')).ids.push('co');
  ROADMAP.find(r => r.id === 'core').cats.push('co');

  const flow = (title, actors, msgs) => [{
    label: 'How it works', title, actors, type: 'sequence', rows: msgs.length,
    frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })), note: m[3] })),
  }];
  const add = (id, title, tags, learn, example, p, c, viz) => addChapter('co', id, {
    title, desc: learn[0][1].split('.')[0] + '.', tags, lang: 'python', learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
    viz,
  });

  add('co_gates', 'Logic Gates', ['AND', 'OR', 'NOT'], [
    ['Gates', 'Logic gates are tiny circuits that take bits and give a bit. Every chip is built from them.'],
    ['The basic three', 'AND gives 1 only if both inputs are 1. OR gives 1 if any input is 1. NOT flips the bit.'],
  ], 'a, b = 1, 0\nprint(a & b)   # AND: 0\nprint(a | b)   # OR: 1\nprint(1 - a)   # NOT: 0',
    ['Print 1 AND 1: 1', 'print(1 & 1)'],
    ['XOR is 1 when the inputs differ. Print XOR of 1 and 0: 1', 'print(1 ^ 0)'],
    []);

  add('co_cpu', 'How the CPU Works', ['Fetch', 'Decode', 'Execute'], [
    ['The cycle', 'The CPU repeats three steps: fetch an instruction, decode it and execute it.'],
    ['Inside the CPU', 'The ALU does maths and logic. Registers hold values being worked on. The control unit directs the steps.'],
  ], 'program = [("add", 5), ("add", 3)]\ntotal = 0\nfor op, value in program:   # fetch\n    if op == "add":          # decode\n        total += value       # execute\nprint(total)                 # 8',
    ['Add 7 and 8 and print the result: 15', 'print(7 + 8)'],
    ['Run [("add", 10), ("sub", 4)] from 0 and print the result: 6', 'total = 0\nfor op, v in [("add", 10), ("sub", 4)]:\n    total += v if op == "add" else -v\nprint(total)'],
    flow('Fetch, decode, execute', ['Memory', 'Control unit', 'ALU'], [
      [0, 1, 'fetch ADD', 'The instruction comes from memory.'], [1, 2, 'decode: add', 'The control unit works out what it means.'], [2, 0, 'store result', 'The ALU executes it and the result is saved.'],
    ]));

  add('co_memory', 'Memory Hierarchy', ['Cache', 'RAM', 'Storage'], [
    ['Levels', 'Registers are fastest and smallest, then cache, then RAM, then storage, which is slowest and largest.'],
    ['Why cache helps', 'Data you just used is likely to be used again, so the CPU keeps a copy close by.'],
  ], 'cache = {}\ndef read(key):\n    if key in cache:\n        return "hit"\n    cache[key] = True\n    return "miss"\n\nprint(read("x"))   # miss\nprint(read("x"))   # hit',
    ['Print the number of bytes in 1 KB: 1024', 'print(2 ** 10)'],
    ['For requests "a", "b", "a", "a" and an empty cache, count the hits: 2', 'cache, hits = set(), 0\nfor k in ["a", "b", "a", "a"]:\n    hits += k in cache\n    cache.add(k)\nprint(hits)'],
    flow('Reading data', ['CPU', 'Cache', 'RAM'], [
      [0, 1, 'need x', 'The CPU checks the cache first.'], [1, 2, 'miss', 'Not there, so it asks RAM.'], [2, 1, 'x', 'RAM sends it and the cache keeps a copy.'], [1, 0, 'x', 'Next time it is a fast hit.'],
    ]));

  // Gate symbol plus truth table, with the current row lit up
  VIZ_RENDERERS.gate = function (viz, f) {
    const line = 'fill="none" stroke="#22e4f5" stroke-width="3"';
    const path = d => `<path d="${d}" ${line}/>`;
    const name = viz.label, one = viz.rows[0][0].length === 1;
    const neg = ['NOT', 'NAND', 'NOR', 'XNOR'].includes(name);
    let shape, tip = 270;
    if (one) { shape = path('M190 40 L260 75 L190 110 Z'); tip = 260; }
    else if (name.endsWith('AND')) shape = path('M190 35 H230 A40 40 0 0 1 230 115 H190 Z');
    else {
      shape = path('M190 35 Q230 35 270 75 Q230 115 190 115 Q212 75 190 35 Z');
      if (name.startsWith('X')) shape += path('M178 35 Q200 75 178 115');
    }
    const end = name.startsWith('X') ? 189 : name.endsWith('OR') ? 201 : 190;
    const wires = one ? path('M140 75 H190') : path(`M140 55 H${end} M140 95 H${end}`);
    const bubble = neg ? `<circle cx="${tip + 8}" cy="75" r="8" ${line}/>` : '';
    const out = path(`M${tip + (neg ? 16 : 0)} 75 H340`);
    const heads = one ? ['A', 'OUTPUT'] : ['A', 'B', 'OUTPUT'];
    const w = 360 / heads.length;
    const row = (cells, y, color, fill) => `<rect x="60" y="${y}" width="360" height="30" fill="${fill}" stroke="#23395c"/>` +
      cells.map((c, i) => `<text x="${60 + w * (i + 0.5)}" y="${y + 20}" text-anchor="middle" fill="${color}" font-size="15">${c}</text>`).join('');
    const table = row(heads, 140, '#22e4f5', '#10305a') +
      viz.rows.map((r, i) => row([...r[0], r[1]], 170 + i * 30, '#e6f1ff', i === f.row ? '#14532d' : 'none')).join('');
    return `<svg viewBox="0 0 480 300" class="viz-svg" style="max-width:480px">${wires}${shape}${bubble}${out}${table}</svg>`;
  };
  const gate = (label, rule, fn, inputs) => {
    const rows = inputs.map(i => [i, fn(...i)]);
    return {
      label, rows, type: 'gate', title: `${label} gate: ${rule}`,
      frames: rows.map((r, row) => ({ row, note: `Input ${r[0].join(', ')} gives output ${r[1]}.` })),
    };
  };
  const one = [[0], [1]], two = [[0, 0], [0, 1], [1, 0], [1, 1]];
  CHAPTERS.co_gates.viz = [
    gate('YES', 'output equals input', a => a, one),
    gate('NOT', 'flips the bit', a => 1 - a, one),
    gate('AND', '1 only if both are 1', (a, b) => a & b, two),
    gate('OR', '1 if any is 1', (a, b) => a | b, two),
    gate('XOR', '1 if the inputs differ', (a, b) => a ^ b, two),
    gate('NAND', 'opposite of AND', (a, b) => 1 - (a & b), two),
    gate('NOR', 'opposite of OR', (a, b) => 1 - (a | b), two),
    gate('XNOR', '1 if the inputs match', (a, b) => 1 - (a ^ b), two),
  ];

  renderCategoryCards();
})();