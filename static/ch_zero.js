// ── Start from Zero ──
(function () {
  CATEGORY_DEFS.zero = {
    title: 'Start from Zero',
    icon: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    desc: 'Never studied computers? Begin here.',
    color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)',
    tags: ['Basics', 'Binary', 'Logic'],
  };
  CATEGORY_GROUPS.unshift({ title: 'New here?', ids: ['zero'] });
  ROADMAP.unshift({ id: 'zero', name: 'Start from Zero', cats: ['zero'], blurb: 'What a computer is and how it follows instructions.' });

  const flow = (label, title, actors, msgs) => ({
    label, title, actors, type: 'sequence', rows: msgs.length,
    frames: msgs.map((m, i) => ({
      msgs: msgs.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2] })),
      note: m[3],
    })),
  });

  addChapter('zero', 'z_computer', {
    title: 'What Is a Computer?',
    desc: 'Input, processing, memory and output.',
    tags: ['Input', 'CPU', 'Output'],
    lang: 'python',
    learn: [
      ['A machine that follows instructions', 'A computer takes input, processes it and gives output. It does exactly what its instructions say, no more and no less.'],
      ['The main parts', 'The CPU does the work. Memory (RAM) holds what is in use right now and is cleared when power goes off. Storage keeps files even when the computer is off.'],
      ['Programs', 'A program is a list of instructions written in a language such as Python. The computer runs them one line at a time, from top to bottom.'],
    ],
    examples: [
      ['Output: show something', 'print("Hello, world")     # Hello, world\nprint(2 + 3)              # 5'],
      ['Input, process, output', 'name = "Asha"                 # input\nmessage = "Hello " + name     # process\nprint(message)                # output'],
    ],
    practice: {
      task: 'Print the text: I am learning to code',
      starter: '# write your code here\n',
      solution: 'print("I am learning to code")',
    },
    challenge: {
      task: 'A shop sells 3 pens at 10 rupees each. Calculate the total and print it: 30',
      starter: 'pens = 3\nprice = 10\n\n',
      solution: 'pens = 3\nprice = 10\nprint(pens * price)',
    },
    viz: [flow('How it works', 'Adding two numbers', ['You', 'CPU', 'Memory', 'Screen'], [
      [0, 1, 'add 2 and 3', 'Input: you give the computer an instruction.'],
      [1, 2, 'keep 2 and 3', 'The numbers are held in memory.'],
      [2, 1, 'here they are', 'The CPU reads them and adds them.'],
      [1, 3, 'show 5', 'Output: the answer appears on screen.'],
    ])],
  });

  addChapter('zero', 'z_binary', {
    title: 'Bits and Binary',
    desc: 'How computers store everything as 0 and 1.',
    tags: ['Bits', 'Bytes', 'Binary'],
    lang: 'python',
    learn: [
      ['Bits and bytes', 'A bit is a 0 or a 1, like a switch that is off or on. Eight bits make a byte. Numbers, letters and pictures are all stored as bits.'],
      ['Reading binary', 'From the right, the places are worth 1, 2, 4, 8 and so on. Add the places that have a 1. So 101 is 4 + 1 = 5.'],
      ['Letters are numbers too', 'Each character has a number code. The letter A is 65, which is stored in binary.'],
    ],
    examples: [
      ['Convert between decimal and binary', 'print(bin(5))          # 0b101\nprint(int("101", 2))   # 5'],
      ['The code behind a letter', 'print(ord("A"))        # 65\nprint(chr(66))         # B'],
    ],
    practice: {
      task: 'Print the decimal value of the binary number 1101: 13',
      starter: '# use int(text, 2)\n',
      solution: 'print(int("1101", 2))',
    },
    challenge: {
      task: 'Print the number code of each letter in "Hi", one per line: 72 then 105',
      starter: 'word = "Hi"\n\n',
      solution: 'word = "Hi"\nfor letter in word:\n    print(ord(letter))',
    },
    viz: [flow('Reading 101', 'Turning binary 101 into 5', ['Bit', 'Place value', 'Total'], [
      [0, 1, 'right bit 1', 'The right place is worth 1.'],
      [1, 2, '+1', 'The bit is 1, so add 1.'],
      [0, 1, 'middle bit 0', 'The middle place is worth 2.'],
      [1, 2, '+0', 'The bit is 0, so add nothing.'],
      [0, 1, 'left bit 1', 'The left place is worth 4.'],
      [1, 2, '+4 = 5', 'Add 4. The total is 5.'],
    ])],
  });

  addChapter('zero', 'z_steps', {
    title: 'Thinking in Steps',
    desc: 'Algorithms: clear steps that solve a problem.',
    tags: ['Algorithm', 'Decisions', 'Repetition'],
    lang: 'python',
    learn: [
      ['Algorithms', 'An algorithm is a clear list of steps that solves a problem, like a recipe. The order matters.'],
      ['Three building blocks', 'Sequence: do steps in order. Decision: choose with if. Repetition: repeat with a loop. Every program is built from these.'],
      ['Break it down', 'When a problem feels big, split it into small steps. Write them in plain words first, then turn each into code.'],
    ],
    examples: [
      ['A decision', 'marks = 72\nif marks >= 40:\n    print("Pass")\nelse:\n    print("Fail")'],
      ['A repetition', 'for step in range(1, 4):\n    print("Step", step)'],
    ],
    practice: {
      task: 'If temperature is above 30 print Hot, otherwise print Fine. With 35 it prints: Hot',
      starter: 'temperature = 35\n\n',
      solution: 'temperature = 35\nif temperature > 30:\n    print("Hot")\nelse:\n    print("Fine")',
    },
    challenge: {
      task: 'Add the numbers from 1 to 10 using a loop and print the result: 55',
      starter: 'total = 0\n\n',
      solution: 'total = 0\nfor n in range(1, 11):\n    total += n\nprint(total)',
    },
    viz: [flow('A decision', 'Did the student pass?', ['Input', 'Check', 'Output'], [
      [0, 1, 'marks = 72', 'The data goes in.'],
      [1, 2, 'Pass', 'Is 72 at least 40? Yes, so it prints Pass.'],
    ])],
  });

  renderCategoryCards();
})();