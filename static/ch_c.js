// ── C and C++ ──
(function () {
  const langs = [
    ['c', 'C', 'The language close to the machine.', 'linear-gradient(135deg,#4facfe,#3a7dff)', ['Variables', 'Loops', 'Pointers']],
    ['cpp', 'C++', 'C with classes and a rich library.', 'linear-gradient(135deg,#a18cd1,#3a7dff)', ['Output', 'Vectors', 'Classes']],
  ];
  langs.forEach(([id, title, desc, color, tags]) => {
    CATEGORY_DEFS[id] = { title, desc, color, tags, icon: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>' };
    CATEGORY_GROUPS.find(g => g.ids.includes('python')).ids.push(id);
  });
  ROADMAP.splice(ROADMAP.findIndex(r => r.id === 'java') + 1, 0,
    { id: 'cfamily', name: 'C and C++', cats: ['c', 'cpp'], blurb: 'Learn how programs use memory.' });

  const add = (cat, id, title, learn, example, p, c) => addChapter(cat, id, {
    title, desc: learn[0][1].split('.')[0] + '.', tags: [title], lang: cat, learn, examples: [['Try it', example]],
    practice: { task: p[0], starter: '', solution: p[1] },
    challenge: { task: c[0], starter: '', solution: c[1] },
  });
  const C = body => `#include <stdio.h>\n\nint main(void) {\n${body}\n    return 0;\n}`;
  const CPP = (head, body) => `#include <iostream>\n${head}using namespace std;\n\nint main() {\n${body}\n    return 0;\n}`;

  add('c', 'c_basics', 'C Basics', [
    ['Structure', 'Every C program starts running at main(). Each statement ends with a semicolon.'],
    ['Types', 'You declare the type of every variable, such as int, float or char.'],
  ], C('    int age = 20;\n    printf("Age: %d\\n", age);'),
    ['Print Hello', C('    printf("Hello\\n");')],
    ['Print the sum of 4 and 6: 10', C('    printf("%d\\n", 4 + 6);')]);

  add('c', 'c_loops', 'Loops and Arrays', [
    ['Loops', 'A for loop has a start, a condition and a step.'],
    ['Arrays', 'An array holds a fixed number of values of one type. Indexes start at 0.'],
  ], C('    int nums[3] = {10, 20, 30};\n    for (int i = 0; i < 3; i++) {\n        printf("%d\\n", nums[i]);\n    }'),
    ['Print 1 to 5, one per line', C('    for (int i = 1; i <= 5; i++) printf("%d\\n", i);')],
    ['Print the total of {2, 4, 6}: 12', C('    int a[3] = {2, 4, 6}, total = 0;\n    for (int i = 0; i < 3; i++) total += a[i];\n    printf("%d\\n", total);')]);

  add('c', 'c_pointers', 'Pointers', [
    ['Addresses', 'A pointer stores the memory address of another variable. & gives an address.'],
    ['Dereferencing', '* reads or changes the value at that address.'],
  ], C('    int x = 5;\n    int *p = &x;\n    *p = 9;\n    printf("%d\\n", x);   // 9'),
    ['Make x = 7 and print it through a pointer: 7', C('    int x = 7;\n    int *p = &x;\n    printf("%d\\n", *p);')],
    ['Use a pointer to change x from 1 to 2 and print x: 2', C('    int x = 1;\n    int *p = &x;\n    *p = 2;\n    printf("%d\\n", x);')]);

  add('cpp', 'cpp_basics', 'C++ Basics', [
    ['Output', 'C++ prints with cout and reads with cin.'],
    ['Relation to C', 'C++ keeps most of C and adds classes and a large standard library.'],
  ], CPP('', '    int age = 20;\n    cout << "Age: " << age << endl;'),
    ['Print Hello', CPP('', '    cout << "Hello" << endl;')],
    ['Print 8 multiplied by 5: 40', CPP('', '    cout << 8 * 5 << endl;')]);

  add('cpp', 'cpp_vectors', 'Vectors', [
    ['Vectors', 'A vector is a list that can grow.'],
    ['Common methods', 'push_back() adds an item and size() gives the count.'],
  ], CPP('#include <vector>\n', '    vector<int> v = {1, 2};\n    v.push_back(3);\n    cout << v.size() << endl;   // 3'),
    ['Make a vector {5, 6} and print its size: 2', CPP('#include <vector>\n', '    vector<int> v = {5, 6};\n    cout << v.size() << endl;')],
    ['Print the total of a vector {1, 2, 3}: 6', CPP('#include <vector>\n', '    vector<int> v = {1, 2, 3};\n    int total = 0;\n    for (int n : v) total += n;\n    cout << total << endl;')]);

  add('cpp', 'cpp_classes', 'Classes', [
    ['Classes', 'A class groups data and the functions that use it.'],
    ['Objects', 'An object is one instance made from a class.'],
  ], CPP('', '    struct Dog {\n        void bark() { cout << "Woof" << endl; }\n    };\n    Dog d;\n    d.bark();'),
    ['Make a struct with a number set to 3 and print it: 3', CPP('', '    struct Box { int n = 3; };\n    Box b;\n    cout << b.n << endl;')],
    ['Make a class Square with a method area() and print the area for side 4: 16', CPP('', '    class Square {\n    public:\n        int area(int s) { return s * s; }\n    };\n    Square q;\n    cout << q.area(4) << endl;')]);

  const steps = {
    c_basics: ['Code', 'Compiler', 'Screen', 'source file', 'run program'],
    c_loops: ['Loop', 'Array', 'Screen', 'i = 0, 1, 2', '10, 20, 30'],
    c_pointers: ['p', 'x', 'Screen', '*p = 9', 'x is 9'],
    cpp_basics: ['Code', 'cout', 'Screen', '"Age: " then 20', 'Age: 20'],
    cpp_vectors: ['push_back', 'Vector', 'size()', 'add 3', '3 items'],
    cpp_classes: ['Class', 'Object', 'Screen', 'create d', 'Woof'],
  };
  Object.entries(steps).forEach(([id, [a, b, c, first, second]]) => {
    const msgs = [{ from: 0, to: 1, text: first }, { from: 1, to: 2, text: second }];
    CHAPTERS[id].viz = [{
      label: 'Step by step', title: CHAPTERS[id].title, actors: [a, b, c], type: 'sequence', rows: 2,
      frames: msgs.map((m, i) => ({ msgs: msgs.slice(0, i + 1), note: `${[a, b, c][m.from]} to ${[a, b, c][m.to]}: ${m.text}` })),
    }];
  });

  renderCategoryCards();
})();