// @ts-nocheck
/* =============================================
   CS Tutor — app.js
   ============================================= */

// ─── State ───────────────────────────────────
let currentCategory  = null;
let currentModule    = 'arrays';
let currentLevel     = 'beginner';
let vizData          = [];
let vizAnimId        = null;
let currentVizVariant = null; // sub-topic selection for modules with multiple visualizations

// ─── DSA Problems state ──
let currentProblem      = null;
let currentProblemLang  = 'python';
let solvedProblems      = new Set();   // problem ids rated "correct" at least once
let attemptedProblems   = new Set();   // problem ids submitted at least once
let lastRating          = null;        // last AI rating result for the open problem
let quizQuestions    = [];
let quizIndex        = 0;
let quizScore        = 0;
let quizAnswered     = false;
let completedModules = new Set();
let xp               = 0;
let streak           = 0;
let chatHistory      = [];
let explainHistory = [];
let animSpeed        = 500;
let tipIndex         = 0;

const LEVELS = ['beginner', 'intermediate', 'advanced'];
const LEVEL_LABELS = {
  beginner:     'Beginner',
  intermediate: 'Intermediate',
  advanced:     'Advanced',
};

// ─── Categories ──────────────────────────────
const CATEGORIES = [
  {
    id: 'dsa', title: 'Data Structures', emoji: '',
    icon: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    desc: 'Arrays, Linked Lists, Stacks, Trees, Graphs and more — the building blocks of every program.',
    color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)',
    tags: ['Arrays', 'Trees', 'Graphs', 'Hashing'],
  },
  {
    id: 'algorithms', title: 'Algorithms', emoji: '',
    icon: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 12H11l5.5-6M11 12l5.5 6"/>',
    desc: 'Searching, sorting, and problem-solving techniques that power modern software.',
    color: 'linear-gradient(135deg,#43e97b,#38f9d7)',
    tags: ['Binary Search', 'Bubble Sort', 'Merge Sort'],
  },
  {
    id: 'python', title: 'Python', emoji: '',
    icon: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    desc: 'Learn Python from scratch — variables, functions, loops, OOP and more.',
    color: 'linear-gradient(135deg,#f9ca24,#f0932b)',
    tags: ['Variables', 'Functions', 'Lists', 'OOP'],
  },
  {
    id: 'java', title: 'Java', emoji: '',
    icon: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1a3 3 0 0 1 0 6h-2M8 3v3M12 3v3"/>',
    desc: 'Core Java concepts — classes, inheritance, exception handling and collections.',
    color: 'linear-gradient(135deg,#5ee7ff,#f5576c)',
    tags: ['Classes', 'Inheritance', 'Collections'],
  },
  {
    id: 'oop', title: 'OOP Concepts', emoji: '',
    icon: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
    desc: 'Master Object-Oriented Programming — the design principles behind every modern language.',
    color: 'linear-gradient(135deg,#4facfe,#00f2fe)',
    tags: ['Classes', 'Inheritance', 'Polymorphism'],
  },
  {
    id: 'dsa_problems', title: 'DSA Problems', emoji: '',
    icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    desc: 'Practice coding problems in Python or Java. Submit your solution and get AI-rated feedback.',
    color: 'linear-gradient(135deg,#fa709a,#fee140)',
    tags: ['Easy', 'Medium', 'Hard', 'AI-Graded'],
  },
];

// ─── Modules per Category ─────────────────────
const ALL_MODULES = {
  dsa: [
    { id: 'arrays',     title: 'Arrays',         emoji: '', category: 'dsa',
      desc: 'The building block of every data structure. Learn how elements are stored and accessed.',
      tags: ['O(1) access', 'Indexing', 'Iteration'],
      color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)' },
    { id: 'linkedlist', title: 'Linked Lists',    emoji: '', category: 'dsa',
      desc: 'Nodes chained by pointers. Great for dynamic insertion and deletion.',
      tags: ['Pointers', 'O(n) search', 'Dynamic'],
      color: 'linear-gradient(135deg,#5ee7ff,#f5576c)' },
    { id: 'stacks',     title: 'Stacks & Queues', emoji: '', category: 'dsa',
      desc: 'LIFO and FIFO structures that power undo systems, browser history, and schedulers.',
      tags: ['LIFO', 'FIFO', 'O(1) ops'],
      color: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
    { id: 'trees',      title: 'Binary Trees',    emoji: '', category: 'dsa',
      desc: 'Hierarchical structures used in databases, file systems, and expression parsing.',
      tags: ['BST', 'Traversal', 'O(log n)'],
      color: 'linear-gradient(135deg,#a8edea,#fed6e3)' },
    { id: 'graphs',     title: 'Graphs',          emoji: '', category: 'dsa',
      desc: 'Nodes and edges that model networks, maps, and social connections.',
      tags: ['BFS', 'DFS', 'Edges & Nodes'],
      color: 'linear-gradient(135deg,#667eea,#764ba2)' },
    { id: 'hashing',    title: 'Hash Tables',     emoji: '', category: 'dsa',
      desc: 'O(1) average lookup using hash functions. The secret behind Python dicts.',
      tags: ['O(1)', 'Collisions', 'Hash Function'],
      color: 'linear-gradient(135deg,#f77062,#fe5196)' },
    { id: 'ds_strings', title: 'Strings',         emoji: '', category: 'dsa',
      desc: 'String operations, character arrays, and common string manipulation problems.',
      tags: ['Operations', 'Char Arrays', 'StringBuilder'],
      color: 'linear-gradient(135deg,#30cfd0,#330867)' },
    { id: 'heaps',       title: 'Heaps (Priority Queues)', emoji: '', category: 'dsa',
      desc: 'Min-heap and max-heap structures for fast priority-based access — a coding interview staple.',
      tags: ['Min Heap', 'Max Heap', 'Priority Queue'],
      color: 'linear-gradient(135deg,#ff9a8b,#ff6a88)' },
  ],
  algorithms: [
    { id: 'binarysearch', title: 'Binary Search',      emoji: '', category: 'algorithms',
      desc: 'Divide and conquer a sorted array. Find any element in O(log n).',
      tags: ['O(log n)', 'Sorted', 'Divide & Conquer'],
      color: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
    { id: 'sorting',      title: 'Sorting Algorithms', emoji: '', category: 'algorithms',
      desc: 'Bubble, selection, and merge sort animated. See why O(n log n) beats O(n²).',
      tags: ['Bubble Sort', 'Merge Sort', 'Comparisons'],
      color: 'linear-gradient(135deg,#f9ca24,#f0932b)' },
    { id: 'recursion',    title: 'Recursion',          emoji: '', category: 'algorithms',
      desc: 'A function that calls itself — the foundation behind trees, sorting, and divide & conquer.',
      tags: ['Base Case', 'Call Stack', 'Recursion Tree'],
      color: 'linear-gradient(135deg,#a18cd1,#fbc2eb)' },
  ],
  python: [
    { id: 'py_variables', title: 'Variables & Data Types', emoji: '', category: 'python',
      desc: 'Integers, floats, strings, booleans — how Python stores and manages data.',
      tags: ['int', 'str', 'bool', 'float'],
      color: 'linear-gradient(135deg,#f9ca24,#f0932b)' },
    { id: 'py_functions', title: 'Functions',              emoji: '', category: 'python',
      desc: 'Write reusable blocks of code with parameters, return values, and scope.',
      tags: ['def', 'return', 'scope', 'lambda'],
      color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)' },
    { id: 'py_lists',     title: 'Lists & Tuples',         emoji: '', category: 'python',
      desc: "Python's most versatile data structures for storing ordered collections.",
      tags: ['append', 'slice', 'tuple', 'comprehension'],
      color: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
    { id: 'py_loops',     title: 'Loops & Conditions',     emoji: '', category: 'python',
      desc: 'Control flow with for, while, if-elif-else and logical operators.',
      tags: ['for', 'while', 'if-else', 'break'],
      color: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
    { id: 'py_oop',       title: 'OOP in Python',          emoji: '', category: 'python',
      desc: 'Classes, objects, inheritance and encapsulation in Python.',
      tags: ['class', '__init__', 'self', 'inherit'],
      color: 'linear-gradient(135deg,#5ee7ff,#f5576c)' },
    { id: 'py_fileio',    title: 'File Handling',          emoji: '', category: 'python',
      desc: "Read, write and manage files using Python's built-in file I/O.",
      tags: ['open()', 'read()', 'write()', 'with'],
      color: 'linear-gradient(135deg,#f77062,#fe5196)' },
    { id: 'py_dictsets',  title: 'Dictionaries & Sets',    emoji: '', category: 'python',
      desc: 'Key-value storage with dict, and unique unordered collections with set.',
      tags: ['dict', 'set', 'keys()', 'hashing'],
      color: 'linear-gradient(135deg,#30cfd0,#330867)' },
    { id: 'py_strings',   title: 'Strings',                emoji: '', category: 'python',
      desc: 'String methods, slicing, formatting, and why strings are immutable in Python.',
      tags: ['Methods', 'Slicing', 'f-strings', 'Immutable'],
      color: 'linear-gradient(135deg,#ff9a8b,#ff6a88)' },
  ],
  java: [
    { id: 'java_basics',  title: 'Java Basics',        emoji: '', category: 'java',
      desc: 'Variables, data types, operators and your first Java program.',
      tags: ['main()', 'System.out', 'types'],
      color: 'linear-gradient(135deg,#5ee7ff,#f5576c)' },
    { id: 'java_oop',     title: 'Classes & Objects',  emoji: '', category: 'java',
      desc: 'Create classes, instantiate objects and use constructors in Java.',
      tags: ['class', 'new', 'constructor', 'this'],
      color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)' },
    { id: 'java_inherit', title: 'Inheritance',        emoji: '', category: 'java',
      desc: 'Extend classes, override methods and use super in Java.',
      tags: ['extends', 'super', 'override'],
      color: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
    { id: 'java_except',  title: 'Exception Handling', emoji: '', category: 'java',
      desc: 'Handle errors gracefully with try-catch-finally blocks.',
      tags: ['try', 'catch', 'finally', 'throws'],
      color: 'linear-gradient(135deg,#f9ca24,#f0932b)' },
    { id: 'java_collect', title: 'Collections',        emoji: '', category: 'java',
      desc: "ArrayList, HashMap, HashSet — Java's powerful built-in data structures.",
      tags: ['ArrayList', 'HashMap', 'Iterator'],
      color: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
    { id: 'java_control', title: 'Control Flow & Loops', emoji: '', category: 'java',
      desc: 'if-else, switch, for, while, do-while, break and continue.',
      tags: ['if-else', 'switch', 'for', 'while'],
      color: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
    { id: 'java_methods',  title: 'Methods',             emoji: '', category: 'java',
      desc: 'Declaring methods, parameters, return types, overloading, and static methods.',
      tags: ['Parameters', 'Return Types', 'Overloading'],
      color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)' },
    { id: 'java_arrays',   title: 'Arrays',              emoji: '', category: 'java',
      desc: '1D and 2D arrays, traversal, searching, and basic array operations in Java.',
      tags: ['1D Arrays', '2D Arrays', 'Traversal'],
      color: 'linear-gradient(135deg,#f9ca24,#f0932b)' },
  ],
  oop: [
    { id: 'oop_classes',  title: 'Classes & Objects', emoji: '', category: 'oop',
      desc: 'The blueprint and instance model — understanding classes vs objects.',
      tags: ['Blueprint', 'Instance', 'State'],
      color: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
    { id: 'oop_constructors', title: 'Constructors', emoji: '', category: 'oop',
      desc: 'Special methods that initialize a new object — default, parameterized, overloaded, and chained.',
      tags: ['Default', 'Parameterized', 'Overloading', 'this()'],
      color: 'linear-gradient(135deg,#fa709a,#fee140)' },
    { id: 'oop_inherit',  title: 'Inheritance',       emoji: '', category: 'oop',
      desc: 'Reuse and extend code through parent-child class relationships.',
      tags: ['Parent', 'Child', 'extends', 'super'],
      color: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
    { id: 'oop_poly',     title: 'Polymorphism',      emoji: '', category: 'oop',
      desc: 'One interface, many implementations. Overloading vs overriding.',
      tags: ['Overload', 'Override', 'Interface'],
      color: 'linear-gradient(135deg,#5ee7ff,#f5576c)' },
    { id: 'oop_encap',    title: 'Encapsulation',     emoji: '', category: 'oop',
      desc: 'Hide internal details using access modifiers and getters/setters.',
      tags: ['private', 'public', 'getter', 'setter'],
      color: 'linear-gradient(135deg,#1fb6e0,#3a7dff)' },
    { id: 'oop_abstract', title: 'Abstraction',       emoji: '', category: 'oop',
      desc: 'Show only what matters. Abstract classes and interfaces explained.',
      tags: ['abstract', 'interface', 'implements'],
      color: 'linear-gradient(135deg,#f9ca24,#f0932b)' },
  ],
};

// Active category modules list
let MODULES = [];

// ─── DSA Problems (LeetCode-style, original problems) ─────
const DSA_PROBLEMS = [
  {
    id: 'two-sum-pairs',
    title: 'Pair Sum Check',
    difficulty: 'Easy',
    tags: ['Array', 'Hashing'],
    statement: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to \`target\`.

You may assume each input has exactly one solution, and you may not use the same element twice.`,
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', note: 'nums[0] + nums[1] = 2 + 7 = 9' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]', note: '' },
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Exactly one valid answer exists'],
    starter: {
      python: 'def pair_sum(nums, target):\n    # your code here\n    pass',
      java:   'public int[] pairSum(int[] nums, int target) {\n    // your code here\n    return new int[]{};\n}',
    },
    solution: {
      python: 'def pair_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n    return []',
      java:   'public int[] pairSum(int[] nums, int target) {\n    Map<Integer, Integer> seen = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        int complement = target - nums[i];\n        if (seen.containsKey(complement)) {\n            return new int[]{seen.get(complement), i};\n        }\n        seen.put(nums[i], i);\n    }\n    return new int[]{};\n}',
    },
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String In-Place',
    difficulty: 'Easy',
    tags: ['String', 'Two Pointers'],
    statement: `Write a function that reverses a string. The input is given as an array of characters \`s\`. Modify the array in-place (don't return a new array).`,
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]', note: '' },
    ],
    constraints: ['1 <= s.length <= 10^5'],
    starter: {
      python: 'def reverse_string(s):\n    # modify s in-place\n    pass',
      java:   'public void reverseString(char[] s) {\n    // modify s in-place\n}',
    },
    solution: {
      python: 'def reverse_string(s):\n    left, right = 0, len(s) - 1\n    while left < right:\n        s[left], s[right] = s[right], s[left]\n        left += 1\n        right -= 1',
      java:   'public void reverseString(char[] s) {\n    int left = 0, right = s.length - 1;\n    while (left < right) {\n        char temp = s[left];\n        s[left] = s[right];\n        s[right] = temp;\n        left++;\n        right--;\n    }\n}',
    },
  },
  {
    id: 'reverse-linked-list',
    title: 'Reverse a Linked List',
    difficulty: 'Easy',
    tags: ['Linked List'],
    statement: `Given the head of a singly linked list, reverse the list and return the new head.

Assume a Node class with \`.val\` and \`.next\` attributes already exists.`,
    examples: [
      { input: '1 → 2 → 3 → 4 → 5', output: '5 → 4 → 3 → 2 → 1', note: '' },
    ],
    constraints: ['0 <= number of nodes <= 5000'],
    starter: {
      python: 'def reverse_list(head):\n    # head is the first Node, return new head\n    pass',
      java:   'public Node reverseList(Node head) {\n    // return new head\n    return null;\n}',
    },
    solution: {
      python: 'def reverse_list(head):\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    return prev',
      java:   'public Node reverseList(Node head) {\n    Node prev = null;\n    Node curr = head;\n    while (curr != null) {\n        Node next = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = next;\n    }\n    return prev;\n}',
    },
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    tags: ['Stack', 'String'],
    statement: `Given a string \`s\` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

A string is valid if every opening bracket has a matching closing bracket of the same type, in the correct order.`,
    examples: [
      { input: 's = "()[]{}"', output: 'true', note: '' },
      { input: 's = "(]"', output: 'false', note: '' },
    ],
    constraints: ['1 <= s.length <= 10^4'],
    starter: {
      python: 'def is_valid(s):\n    # return True or False\n    pass',
      java:   'public boolean isValid(String s) {\n    return false;\n}',
    },
    solution: {
      python: 'def is_valid(s):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        else:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack',
      java:   'public boolean isValid(String s) {\n    Deque<Character> stack = new ArrayDeque<>();\n    for (char c : s.toCharArray()) {\n        if (c == \'(\' || c == \'[\' || c == \'{\') {\n            stack.push(c);\n        } else {\n            if (stack.isEmpty()) return false;\n            char top = stack.pop();\n            if ((c == \')\' && top != \'(\') ||\n                (c == \']\' && top != \'[\') ||\n                (c == \'}\' && top != \'{\')) return false;\n        }\n    }\n    return stack.isEmpty();\n}',
    },
  },
  {
    id: 'binary-search-impl',
    title: 'Implement Binary Search',
    difficulty: 'Easy',
    tags: ['Binary Search'],
    statement: `Given a sorted array of distinct integers \`nums\` and a \`target\`, return the index of \`target\` if found, otherwise return -1. Must run in O(log n).`,
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', note: '' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', note: '' },
    ],
    constraints: ['1 <= nums.length <= 10^4', 'nums is sorted in ascending order'],
    starter: {
      python: 'def binary_search(nums, target):\n    pass',
      java:   'public int binarySearch(int[] nums, int target) {\n    return -1;\n}',
    },
    solution: {
      python: 'def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1',
      java:   'public int binarySearch(int[] nums, int target) {\n    int lo = 0, hi = nums.length - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return mid;\n        else if (nums[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}',
    },
  },
  {
    id: 'max-subarray',
    title: 'Maximum Subarray Sum',
    difficulty: 'Medium',
    tags: ['Array', 'Dynamic Programming'],
    statement: `Given an integer array \`nums\`, find the contiguous subarray with the largest sum, and return its sum.`,
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', note: 'subarray [4,-1,2,1] has the largest sum 6' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    starter: {
      python: 'def max_subarray(nums):\n    pass',
      java:   'public int maxSubArray(int[] nums) {\n    return 0;\n}',
    },
    solution: {
      python: 'def max_subarray(nums):\n    best = curr = nums[0]\n    for n in nums[1:]:\n        curr = max(n, curr + n)\n        best = max(best, curr)\n    return best',
      java:   'public int maxSubArray(int[] nums) {\n    int best = nums[0], curr = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n        curr = Math.max(nums[i], curr + nums[i]);\n        best = Math.max(best, curr);\n    }\n    return best;\n}',
    },
  },
  {
    id: 'linked-list-cycle',
    title: 'Detect a Cycle in a Linked List',
    difficulty: 'Medium',
    tags: ['Linked List', 'Two Pointers'],
    statement: `Given the head of a linked list, determine if the list has a cycle. Use O(1) extra memory (Floyd's cycle detection).`,
    examples: [
      { input: '3 → 2 → 0 → -4 → (back to 2)', output: 'true', note: '' },
      { input: '1 → 2 → null', output: 'false', note: '' },
    ],
    constraints: ['0 <= number of nodes <= 10^4'],
    starter: {
      python: 'def has_cycle(head):\n    pass',
      java:   'public boolean hasCycle(Node head) {\n    return false;\n}',
    },
    solution: {
      python: 'def has_cycle(head):\n    slow, fast = head, head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            return True\n    return False',
      java:   'public boolean hasCycle(Node head) {\n    Node slow = head, fast = head;\n    while (fast != null && fast.next != null) {\n        slow = slow.next;\n        fast = fast.next.next;\n        if (slow == fast) return true;\n    }\n    return false;\n}',
    },
  },
  {
    id: 'level-order-traversal',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    tags: ['Tree', 'BFS'],
    statement: `Given the root of a binary tree, return the level-order traversal of its node values (i.e., from left to right, level by level), as a list of lists.`,
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]', note: '' },
    ],
    constraints: ['0 <= number of nodes <= 2000'],
    starter: {
      python: 'def level_order(root):\n    # return list of lists\n    pass',
      java:   'public List<List<Integer>> levelOrder(TreeNode root) {\n    return new ArrayList<>();\n}',
    },
    solution: {
      python: 'def level_order(root):\n    if not root:\n        return []\n    result, queue = [], [root]\n    while queue:\n        level = []\n        next_queue = []\n        for node in queue:\n            level.append(node.val)\n            if node.left: next_queue.append(node.left)\n            if node.right: next_queue.append(node.right)\n        result.append(level)\n        queue = next_queue\n    return result',
      java:   'public List<List<Integer>> levelOrder(TreeNode root) {\n    List<List<Integer>> result = new ArrayList<>();\n    if (root == null) return result;\n    Queue<TreeNode> queue = new LinkedList<>();\n    queue.add(root);\n    while (!queue.isEmpty()) {\n        int size = queue.size();\n        List<Integer> level = new ArrayList<>();\n        for (int i = 0; i < size; i++) {\n            TreeNode node = queue.poll();\n            level.add(node.val);\n            if (node.left != null) queue.add(node.left);\n            if (node.right != null) queue.add(node.right);\n        }\n        result.add(level);\n    }\n    return result;\n}',
    },
  },
  {
    id: 'group-anagrams',
    title: 'Group Anagrams',
    difficulty: 'Medium',
    tags: ['Hashing', 'String'],
    statement: `Given an array of strings \`strs\`, group the anagrams together. You can return the answer in any order.`,
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]', note: '' },
    ],
    constraints: ['1 <= strs.length <= 10^4', '0 <= strs[i].length <= 100'],
    starter: {
      python: 'def group_anagrams(strs):\n    pass',
      java:   'public List<List<String>> groupAnagrams(String[] strs) {\n    return new ArrayList<>();\n}',
    },
    solution: {
      python: 'def group_anagrams(strs):\n    groups = {}\n    for s in strs:\n        key = "".join(sorted(s))\n        groups.setdefault(key, []).append(s)\n    return list(groups.values())',
      java:   'public List<List<String>> groupAnagrams(String[] strs) {\n    Map<String, List<String>> groups = new HashMap<>();\n    for (String s : strs) {\n        char[] chars = s.toCharArray();\n        Arrays.sort(chars);\n        String key = new String(chars);\n        groups.computeIfAbsent(key, k -> new ArrayList<>()).add(s);\n    }\n    return new ArrayList<>(groups.values());\n}',
    },
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    difficulty: 'Hard',
    tags: ['Graph', 'DFS', 'Matrix'],
    statement: `Given an \`m x n\` 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.`,
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: '2', note: '' },
    ],
    constraints: ['1 <= m, n <= 300'],
    starter: {
      python: 'def num_islands(grid):\n    pass',
      java:   'public int numIslands(char[][] grid) {\n    return 0;\n}',
    },
    solution: {
      python: 'def num_islands(grid):\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    count = 0\n    def dfs(r, c):\n        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":\n            return\n        grid[r][c] = "0"\n        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == "1":\n                count += 1\n                dfs(r, c)\n    return count',
      java:   'public int numIslands(char[][] grid) {\n    int count = 0;\n    for (int r = 0; r < grid.length; r++) {\n        for (int c = 0; c < grid[0].length; c++) {\n            if (grid[r][c] == \'1\') {\n                count++;\n                dfs(grid, r, c);\n            }\n        }\n    }\n    return count;\n}\nprivate void dfs(char[][] grid, int r, int c) {\n    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != \'1\') return;\n    grid[r][c] = \'0\';\n    dfs(grid, r+1, c); dfs(grid, r-1, c); dfs(grid, r, c+1); dfs(grid, r, c-1);\n}',
    },
  },
  {
    id: 'merge-intervals',
    title: 'Merge Overlapping Intervals',
    difficulty: 'Hard',
    tags: ['Array', 'Sorting'],
    statement: `Given an array of intervals where \`intervals[i] = [starti, endi]\`, merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the input intervals.`,
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', note: '' },
    ],
    constraints: ['1 <= intervals.length <= 10^4'],
    starter: {
      python: 'def merge_intervals(intervals):\n    pass',
      java:   'public int[][] merge(int[][] intervals) {\n    return new int[][]{};\n}',
    },
    solution: {
      python: 'def merge_intervals(intervals):\n    intervals.sort(key=lambda x: x[0])\n    merged = []\n    for start, end in intervals:\n        if merged and start <= merged[-1][1]:\n            merged[-1][1] = max(merged[-1][1], end)\n        else:\n            merged.append([start, end])\n    return merged',
      java:   'public int[][] merge(int[][] intervals) {\n    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);\n    List<int[]> merged = new ArrayList<>();\n    for (int[] interval : intervals) {\n        if (!merged.isEmpty() && interval[0] <= merged.get(merged.size()-1)[1]) {\n            merged.get(merged.size()-1)[1] = Math.max(merged.get(merged.size()-1)[1], interval[1]);\n        } else {\n            merged.add(interval);\n        }\n    }\n    return merged.toArray(new int[0][]);\n}',
    },
  },
  {
    id: 'lru-cache',
    title: 'Design an LRU Cache',
    difficulty: 'Hard',
    tags: ['Hashing', 'Linked List', 'Design'],
    statement: `Design a data structure that follows the Least Recently Used (LRU) cache eviction policy.

Implement \`get(key)\` (return value or -1) and \`put(key, value)\` (insert/update; evict the least recently used item if capacity is exceeded). Both operations must run in O(1) average time.`,
    examples: [
      { input: 'capacity=2; put(1,1); put(2,2); get(1)→1; put(3,3) evicts key 2; get(2)→-1', output: 'see description', note: '' },
    ],
    constraints: ['1 <= capacity <= 3000'],
    starter: {
      python: 'class LRUCache:\n    def __init__(self, capacity):\n        pass\n    def get(self, key):\n        pass\n    def put(self, key, value):\n        pass',
      java:   'class LRUCache {\n    public LRUCache(int capacity) {}\n    public int get(int key) { return -1; }\n    public void put(int key, int value) {}\n}',
    },
    solution: {
      python: 'from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cache = OrderedDict()\n        self.capacity = capacity\n    def get(self, key):\n        if key not in self.cache:\n            return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n    def put(self, key, value):\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.capacity:\n            self.cache.popitem(last=False)',
      java:   'class LRUCache {\n    private LinkedHashMap<Integer, Integer> cache;\n    private int capacity;\n    public LRUCache(int capacity) {\n        this.capacity = capacity;\n        this.cache = new LinkedHashMap<>(capacity, 0.75f, true);\n    }\n    public int get(int key) {\n        return cache.getOrDefault(key, -1);\n    }\n    public void put(int key, int value) {\n        if (cache.size() >= capacity && !cache.containsKey(key)) {\n            int oldestKey = cache.keySet().iterator().next();\n            cache.remove(oldestKey);\n        }\n        cache.put(key, value);\n    }\n}',
    },
  },
];



// ─── Tips per module ─────────────────────────
const TIPS = {
  arrays:       ['Arrays have O(1) access but O(n) search!', 'Array indices always start from 0!', 'Arrays are stored in contiguous memory!'],
  linkedlist:   ['Linked lists have O(1) insertion at head!', 'No random access — must traverse from head.', 'Each node stores data + pointer to next node.'],
  stacks:       ['Stack = LIFO (Last In, First Out)!', 'Browser back button uses a stack!', 'Function calls use a call stack!'],
  binarysearch: ['Array MUST be sorted for binary search!', 'Binary search is O(log n) — super fast!', 'Each step cuts the search space in half!'],
  sorting:      ["Bubble sort is O(n²) — slow for large data!", 'Merge sort is O(n log n) — much better!', "Python's built-in sort uses Timsort!"],
  trees:        ['BST left child is always smaller than parent!', 'In-order traversal of BST gives sorted output!', 'File systems use tree structures!'],
  graphs:       ['BFS uses a queue, DFS uses a stack!', 'Google Maps uses graph algorithms!', 'A tree is a special type of graph!'],
  hashing:      ['Hash tables have O(1) average lookup!', 'Python dicts are implemented as hash tables!', 'Load factor > 0.7 triggers resizing!'],
  py_variables: ['Python is dynamically typed — no need to declare types!', 'Use type() to check the type of a variable.', 'Variables are case-sensitive in Python!'],
  py_functions: ['Functions are defined using the def keyword!', 'Use *args for variable positional arguments.', 'Lambda functions are one-line anonymous functions!'],
  py_lists:     ['Lists are mutable — you can change them after creation!', 'list[::-1] reverses a list in Python!', 'List comprehensions are faster than for loops!'],
  py_loops:     ["range(start, stop, step) controls your for loop!", 'Use break to exit a loop early.', "else on a loop runs if it wasn't broken!"],
  py_oop:       ['__init__ is the constructor in Python!', 'self refers to the current instance of the class.', 'Use super() to call the parent class method!'],
  py_fileio:    ['Always use with open() to auto-close files!', 'r=read, w=write, a=append file modes.', 'readlines() returns a list of all lines!'],
  java_basics:  ['Java is strongly typed — you must declare variable types!', 'Every Java program starts from main()!', 'Java is platform independent via the JVM!'],
  java_oop:     ['Everything in Java is inside a class!', 'Constructors have the same name as the class.', 'Use this to refer to the current object!'],
  java_inherit: ['Java uses extends for inheritance!', 'super() calls the parent constructor.', 'Java does not support multiple inheritance!'],
  java_except:  ['Checked exceptions must be handled or declared!', 'finally always runs, even after an exception.', 'Use custom exceptions for business logic!'],
  java_collect: ['ArrayList is like a dynamic array in Java!', 'HashMap stores key-value pairs.', 'Use Iterator to safely remove while looping!'],
  oop_classes:  ["A class is a blueprint; an object is an instance!", "Objects have state (fields) and behavior (methods).", "Constructor initializes the object's state!"],
  oop_inherit:  ['Inheritance promotes code reuse!', 'Child class inherits all public members of parent.', 'Method overriding changes parent behavior in child!'],
  oop_poly:     ['Polymorphism means "many forms"!', 'Overloading = same name, different parameters.', 'Overriding = same signature, different implementation!'],
  oop_encap:    ['Encapsulation hides internal implementation!', 'Use private fields with public getters/setters.', 'Encapsulation makes code easier to maintain!'],
  oop_abstract: ['Abstract classes cannot be instantiated!', 'Interfaces define a contract to implement.', 'A class can implement multiple interfaces!'],
  ds_strings:   ['Strings are immutable in most languages!', 'StringBuilder avoids creating new strings on every change!', 'String comparison is O(n) — not O(1)!'],
  heaps:        ['A min-heap always has the smallest item at the root!', 'Heaps give O(log n) insert and remove!', 'Priority queues use heaps under the hood!'],
  recursion:    ['Every recursive function needs a base case!', 'Each call adds a frame to the call stack!', 'Recursion can be rewritten as iteration (and vice versa)!'],
  py_dictsets:  ['Dict keys must be hashable (immutable)!', 'Sets automatically remove duplicates!', 'dict lookup is O(1) average case!'],
  py_strings:   ['Strings are immutable in Python!', 's[::-1] reverses a string instantly!', "f-strings are the fastest way to format in Python!"],
  java_control: ['switch can fall through without a break!', 'do-while runs the body at least once!', 'continue skips to the next iteration!'],
  java_methods: ['Method overloading = same name, different parameters!', 'static methods belong to the class, not an instance!', 'void methods return nothing!'],
  java_arrays:  ['Java arrays have a fixed size once created!', 'array.length is a field, not a method!', '2D arrays are arrays of arrays in Java!'],
  oop_constructors: ['A constructor has the same name as the class!', 'this() calls another constructor in the same class!', 'If you define no constructor, Java gives you a default one!'],
};

const SUGGESTIONS = {
  arrays:       ['What is O(1) access?', 'When to use arrays vs lists?', 'How does indexing work?'],
  linkedlist:   ['Singly vs doubly linked?', 'How to reverse a linked list?', 'Memory vs arrays?'],
  stacks:       ['What is LIFO?', 'Real-world stack examples?', 'Stack vs Queue?'],
  binarysearch: ['Why must array be sorted?', 'What is O(log n)?', 'When to use binary search?'],
  sorting:      ['Bubble vs merge sort?', 'What is O(n²)?', 'Best sorting algorithm?'],
  trees:        ['What is a BST?', 'In-order vs pre-order?', 'When are trees used?'],
  graphs:       ['BFS vs DFS?', 'What is a directed graph?', 'Real-world graph uses?'],
  hashing:      ['What is a hash collision?', 'How does hash function work?', 'Hash table vs array?'],
  py_variables: ['What is dynamic typing?', 'int vs float in Python?', 'What are f-strings?'],
  py_functions: ['What is a lambda function?', 'What is *args?', 'Global vs local scope?'],
  py_lists:     ['List vs tuple difference?', 'How to sort a list?', 'What is list comprehension?'],
  py_loops:     ['For vs while loop?', 'What does break do?', 'How to loop with index?'],
  py_oop:       ['What is self in Python?', 'How does inheritance work?', 'What is __init__?'],
  py_fileio:    ['How to read a file?', 'What is with open()?', 'CSV file handling?'],
  java_basics:  ['Java vs Python differences?', 'What is the JVM?', 'What are primitive types?'],
  java_oop:     ['What is a constructor?', 'Class vs object?', 'What is this keyword?'],
  java_inherit: ['What is super()?', 'Abstract vs interface?', 'Method overriding?'],
  java_except:  ['Checked vs unchecked?', 'What is finally?', 'Custom exceptions?'],
  java_collect: ['ArrayList vs LinkedList?', 'HashMap vs TreeMap?', 'What is an Iterator?'],
  oop_classes:  ['Class vs object?', 'What is a constructor?', 'Static vs instance?'],
  oop_inherit:  ['Single vs multiple inheritance?', 'What is method overriding?', 'Is-a relationship?'],
  oop_poly:     ['Overloading vs overriding?', 'Runtime polymorphism?', 'What is an interface?'],
  oop_encap:    ['Why use private?', 'Getter vs setter?', 'Data hiding vs abstraction?'],
  oop_abstract: ['Abstract class vs interface?', 'When to use abstraction?', 'What is implements?'],
  ds_strings:   ['Why are strings immutable?', 'String vs char array?', 'When to use StringBuilder?'],
  heaps:        ['Min heap vs max heap?', 'How does heapify work?', 'Heap vs sorted array?'],
  recursion:    ['What is a base case?', 'How does the call stack work?', 'What is tail recursion?'],
  py_dictsets:  ['Dict vs set difference?', 'Why must keys be hashable?', 'How to merge two dicts?'],
  py_strings:   ['How does string slicing work?', 'Why are strings immutable?', 'f-strings vs .format()?'],
  java_control: ['switch vs if-else?', 'do-while vs while?', 'break vs continue?'],
  java_methods: ['What is method overloading?', 'static vs instance methods?', 'What are return types?'],
  java_arrays:  ['1D vs 2D arrays?', 'How to traverse a 2D array?', 'Array length vs size()?'],
  oop_constructors: ['Default vs parameterized constructor?', 'What is constructor overloading?', 'What does this() do?'],
};

// ─── Boot ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderCategoryCards();
  updateXPDisplay();
});

// ─── Speed Control ────────────────────────────
const SPEED_LABELS = { 1: 'Slowest', 2: 'Slow', 3: 'Normal', 4: 'Fast', 5: 'Fastest' };
const SPEED_MAP    = { 1: 1200, 2: 800, 3: 500, 4: 250, 5: 100 };

function updateSpeed(val) {
  animSpeed = SPEED_MAP[val];
  document.getElementById('speedLabel').textContent = SPEED_LABELS[val];
}

// ─── Toast ────────────────────────────────────
function showToast(msg, duration = 2400) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ─── XP ───────────────────────────────────────
function updateXPDisplay() {
  // FIX: update every XP display element across all pages
  ['xpBadge', 'xpDisplay', 'xpDisplay2', 'xpDisplay3', 'dsaXpBadge'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${xp} XP`;
  });
}

// ─── Page Navigation ──────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById(id);
  if (pg) pg.classList.add('active');
  window.scrollTo(0, 0);
}

// ─── Category Landing Page ────────────────────
function renderCategoryCards() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card" style="--cat-color:${cat.color}" onclick="selectCategory('${cat.id}')">
            <div class="cat-icon"><svg viewBox="0 0 24 24">${cat.icon}</svg></div>
      <div class="cat-title">${cat.title}</div>
      <div class="cat-desc">${cat.desc}</div>
      <div class="cat-tags">${cat.tags.map(t => `<span class="cat-tag">${t}</span>`).join('')}</div>
      <button class="cat-btn">Explore ${cat.title} →</button>
    </div>
  `).join('');
}

function selectCategory(catId) {
  currentCategory = catId;
  if (catId === 'dsa_problems') {
    showPage('dsaListPage');
    renderDsaProblemList();
    return;
  }
  MODULES = ALL_MODULES[catId] || [];
  const cat = CATEGORIES.find(c => c.id === catId);
  document.getElementById('homeTitle').textContent    = cat.title;
  document.getElementById('homeSubtitle').textContent = cat.desc;
  showPage('homePage');
  renderModuleCards();
}

function openExplore(sectionId) {
  showPage('explorePage');
  if (sectionId) document.getElementById(sectionId).scrollIntoView();
}

function goToLanding() {
  openExplore();   // "All Categories" now returns to the learning paths
}

// ─── Home Page ────────────────────────────────
function renderModuleCards() {
  const grid = document.getElementById('modulesGrid');
  if (!grid) return;
  grid.innerHTML = MODULES.map(m => `
    <div class="module-card ${completedModules.has(m.id) ? 'completed' : ''}"
         style="--module-color:${m.color}"
         onclick="openApp('${m.id}')">
      <div class="module-emoji">${m.emoji}</div>
      <div class="module-title">${m.title}</div>
      <div class="module-desc">${m.desc}</div>
      <div class="module-tags">${m.tags.map(t => `<span class="module-tag">${t}</span>`).join('')}</div>
      <div class="module-progress">
        <div class="progress-label">
          <span>Progress</span>
          <span>${completedModules.has(m.id) ? '100%' : '0%'}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${completedModules.has(m.id) ? 100 : 0}%"></div>
        </div>
      </div>
      <button class="module-btn">${completedModules.has(m.id) ? 'Review' : 'Start Learning →'}</button>
    </div>
  `).join('');
}

function goHome() {
  cancelViz();
  showPage('homePage');
  renderModuleCards();
}

function scrollToModules() {
  document.getElementById('modulesSection')?.scrollIntoView({ behavior: 'smooth' });
}

// ─── Open App ─────────────────────────────────
function openApp(moduleId) {
  currentModule = moduleId || MODULES[0]?.id || 'arrays';
  buildSidebarNav();
  showPage('appPage');
  switchModule(currentModule, true);
}

function buildSidebarNav() {
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;
  nav.innerHTML = MODULES.map(m => `
    <button class="module-nav-btn" data-module="${m.id}" onclick="switchModule('${m.id}')">
      ${m.emoji} ${m.title}
    </button>
  `).join('');
}

function switchModule(id, skipPageSwitch) {
  currentModule = id;
  cancelViz();

  document.querySelectorAll('.module-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.module === id);
  });

  const mod = MODULES.find(m => m.id === id) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === id);

  if (mod) {
    document.getElementById('appTitle').textContent    = mod.emoji + ' ' + mod.title;
    document.getElementById('appSubtitle').textContent = mod.desc;
    document.getElementById('vizTitle').textContent    = mod.title + ' Visualization';
    const tagsEl = document.getElementById('vizTags');
    if (tagsEl) tagsEl.innerHTML = mod.tags.map(t => `<span class="viz-tag">${t}</span>`).join('');
  }

  if (!skipPageSwitch) showPage('appPage');

  document.getElementById('explainContent').innerHTML =
    'Click <strong>Explain This</strong> to get an AI-powered explanation at your level ';
  document.getElementById('explainContent').classList.remove('loading');
  document.getElementById('levelIndicator').textContent =
    currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1);

  resetChatGreeting();
  renderSuggestions();
  renderVizVariants(id);
  initVizData();
  drawStaticViz();
  document.getElementById('vizStatus').textContent = 'Click ▶ Visualize to start the animation';
  showTip();
}

// ─── Chat Suggestions ─────────────────────────
function renderSuggestions() {
  const el = document.getElementById('chatSuggestions');
  if (!el) return;
  el.innerHTML = (SUGGESTIONS[currentModule] || [])
    .map(q => `<button class="suggestion-chip" onclick="useSuggestion(this,'${escHtml(q)}')">${escHtml(q)}</button>`)
    .join('');
}

function useSuggestion(btn, text) {
  document.getElementById('chatInput').value = text;
  btn.remove();
  sendChat();
}

// ─── Level Toggle ─────────────────────────────
function cycleLevel() {
  const idx = LEVELS.indexOf(currentLevel);
  currentLevel = LEVELS[(idx + 1) % LEVELS.length];
  document.getElementById('levelBadge').textContent    = LEVEL_LABELS[currentLevel];
  document.getElementById('levelIndicator').textContent =
    currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1);
  showToast(`Level switched to ${currentLevel} `);
}

// ─── Progress ─────────────────────────────────
function updateProgress() {
  const total = MODULES.length || 1;
  const pct   = Math.round((completedModules.size / total) * 100);
  document.getElementById('progressPct').textContent  = pct + '%';
  document.getElementById('overallFill').style.width  = pct + '%';
  document.getElementById('progressSub').textContent  =
    `${completedModules.size} of ${total} modules completed`;
  document.getElementById('sidebarPct').textContent   = pct + '%';
  document.getElementById('sidebarFill').style.width  = pct + '%';
  setTimeout(() => {
    drawPieChartFixed('progressPie', completedModules.size, total,                    '#1fb6e0', '#3a7dff', 50);
    drawPieChartFixed('xpPie',       Math.min(xp, 200),    200,                      '#5ee7ff', '#f5576c', 50);
    drawPieChartFixed('quizPie',     quizScore, Math.max(quizQuestions.length, 1),   '#43e97b', '#38f9d7', 50);
  }, 200);
}

// ─── Markdown Renderer ────────────────────────
function formatBotReply(text, withFollowup) {
    let html = escHtml(text)
    .replace(/```(\w+)?\n?([\s\S]*?)```/g, '<pre class="code-block"><code>$2</code></pre>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^### (.*?)$/gm, '<h4 class="reply-heading">$1</h4>')
    .replace(/^## (.*?)$/gm,  '<h3 class="reply-heading">$1</h3>')
    .replace(/^\* (.*?)$/gm,  '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g, '<ul class="reply-list">$&</ul>')
    .replace(/\n{2,}/g, '</p><p class="reply-p">')
    .replace(/\n/g, '<br>');

  html = `<p class="reply-p">${html}</p>`;

  // Follow-up answer box is opt-in (only the Explanation card uses it).
  // The Chat widget already has its own input bar at the bottom, so it never gets this box.
  if (withFollowup && text.includes('?')) {
    const id = 'followup_' + Date.now();
    html += `
      <div class="followup-box" id="${id}">
        <p style="font-size:12px;color:#8fe6ff;margin-bottom:6px;">Your answer:</p>
        <textarea class="followup-input" placeholder="Type your answer here…" rows="3"></textarea>
        <button class="btn-primary followup-btn" onclick="submitExplainFollowup('${id}')">Submit Answer ↑</button>
      </div>`;
  }
  return html;
}

// Handles the follow-up question INSIDE the AI Explanation card.
// This never touches the Chat widget or its input — the reply renders right here.
async function submitExplainFollowup(boxId) {
  const box      = document.getElementById(boxId);
  const textarea = box.querySelector('.followup-input');
  const answer   = textarea.value.trim();
  if (!answer) return;

  const submitBtn = box.querySelector('.followup-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Checking...';

  const mod = MODULES.find(m => m.id === currentModule) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === currentModule);

  try {
    const res = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: answer,
        topic: mod?.title || currentModule,
        level: currentLevel,
        history: explainHistory,
      }),
    });
    const data = await res.json();
    const reply = data.response || 'Sorry, no feedback available.';

    explainHistory.push({ role: 'user', content: answer });
    explainHistory.push({ role: 'assistant', content: reply });
    explainHistory = explainHistory.slice(-10);

    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'followup-feedback';
    // true = if the tutor asks another question, show a new answer box
    feedbackDiv.innerHTML = `<p style="font-size:12px;color:#43e97b;margin-bottom:6px;">Feedback:</p>${formatBotReply(reply, true)}`;
    box.replaceWith(feedbackDiv);
    xp += 3; updateXPDisplay();
  } catch {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Answer';
    showToast('Could not reach the tutor. Try again.');
  }
}
// ─── Canvas Visualization ─────────────────────
const VIZ_FNS = {
  // DSA
  arrays: vizArrays, linkedlist: vizLinkedList, stacks: vizStack,
  binarysearch: vizBinarySearch, sorting: vizSorting,
  trees: vizTree, graphs: vizGraph, hashing: vizHashing,
  ds_strings: vizDsStrings, heaps: vizHeaps,
  // Algorithms
  recursion: vizRecursion,
  // Python
  py_variables: vizPyVariables,
  py_functions: vizPyFunctions,
  py_lists:     vizPyLists,
  py_loops:     vizPyLoops,
  py_oop:       vizPyOOP,
  py_fileio:    vizPyFileIO,
  py_dictsets:  vizPyDictSets,
  py_strings:   vizPyStrings,
  // Java
  java_basics:  vizJavaBasics,
  java_oop:     vizJavaOOP,
  java_inherit: vizJavaInherit,
  java_except:  vizJavaExcept,
  java_collect: vizJavaCollect,
  java_control: vizJavaControl,
  java_methods: vizJavaMethods,
  java_arrays:  vizJavaArrays,
  // OOP
  oop_classes:  vizOopClasses,
  oop_inherit:  vizOopInherit,
  oop_poly:     vizOopPoly,
  oop_encap:    vizOopEncap,
  oop_abstract: vizOopAbstract,
  oop_constructors: vizOopConstructors,
};

// ─── Modules with selectable visualization variants ──
const VIZ_VARIANTS = {
  py_loops: [
    { id: 'for',    label: 'for' },
    { id: 'while',  label: 'while' },
    { id: 'ifelse', label: 'if-else' },
    { id: 'break',  label: 'break' },
  ],
  sorting: [
    { id: 'bubble', label: 'Bubble Sort' },
    { id: 'merge',  label: 'Merge Sort' },
  ],
  py_lists: [
    { id: 'list',  label: 'List (mutable)' },
    { id: 'tuple', label: 'Tuple (immutable)' },
  ],
  py_fileio: [
    { id: 'write',  label: 'Write Mode (w)' },
    { id: 'read',   label: 'Read Mode (r)' },
    { id: 'append', label: 'Append Mode (a)' },
  ],
  arrays: [
    { id: 'access',    label: 'O(1) Access' },
    { id: 'indexing',  label: 'Indexing' },
    { id: 'iteration', label: 'Iteration' },
  ],
  linkedlist: [
    { id: 'traverse', label: 'Traversal' },
    { id: 'insert',   label: 'Insertion' },
    { id: 'delete',   label: 'Deletion' },
  ],
  stacks: [
    { id: 'stack', label: 'Stack (LIFO)' },
    { id: 'queue', label: 'Queue (FIFO)' },
  ],
  trees: [
    { id: 'insert',  label: 'Insert' },
    { id: 'inorder', label: 'In-order Traversal' },
    { id: 'search',  label: 'Search' },
  ],
  graphs: [
    { id: 'bfs', label: 'BFS' },
    { id: 'dfs', label: 'DFS' },
  ],
  hashing: [
    { id: 'insert',    label: 'Insertion' },
    { id: 'collision', label: 'Collision Handling' },
  ],
  binarysearch: [
    { id: 'found',    label: 'Found Case' },
    { id: 'notfound', label: 'Not Found Case' },
  ],
  java_oop: [
    { id: 'define', label: 'Define Class' },
    { id: 'create', label: 'Create Object' },
  ],
  java_inherit: [
    { id: 'single',   label: 'Single Inheritance' },
    { id: 'override', label: 'Method Overriding' },
  ],
  oop_inherit: [
    { id: 'single',   label: 'Single Inheritance' },
    { id: 'multiple', label: 'Multiple Children' },
  ],
  oop_poly: [
    { id: 'overload',  label: 'Overloading' },
    { id: 'override',  label: 'Overriding' },
  ],
  oop_encap: [
    { id: 'private',    label: 'Private Fields' },
    { id: 'getterSetter', label: 'Getter/Setter Access' },
  ],
  oop_abstract: [
    { id: 'abstractclass', label: 'Abstract Class' },
    { id: 'interface',     label: 'Interface' },
  ],
  ds_strings: [
    { id: 'operations',   label: 'String Operations' },
    { id: 'chararray',    label: 'Character Array' },
    { id: 'builder',      label: 'StringBuilder' },
  ],
  heaps: [
    { id: 'minheap', label: 'Min Heap' },
    { id: 'maxheap', label: 'Max Heap' },
  ],
  recursion: [
    { id: 'basecase', label: 'Base Case & Calls' },
    { id: 'tree',     label: 'Recursion Tree' },
    { id: 'tail',     label: 'Tail Recursion' },
  ],
  py_dictsets: [
    { id: 'dict', label: 'dict' },
    { id: 'set',  label: 'set' },
  ],
  py_strings: [
    { id: 'methods',     label: 'String Methods' },
    { id: 'slicing',     label: 'Slicing' },
    { id: 'immutable',   label: 'Immutability' },
  ],
  java_control: [
    { id: 'ifelse',  label: 'if-else / switch' },
    { id: 'loops',   label: 'for / while / do-while' },
    { id: 'breakcontinue', label: 'break / continue' },
  ],
  java_methods: [
    { id: 'declare',    label: 'Declaration & Params' },
    { id: 'overload',   label: 'Overloading' },
    { id: 'staticmethod', label: 'Static Methods' },
  ],
  java_arrays: [
    { id: '1d', label: '1D Array' },
    { id: '2d', label: '2D Array' },
  ],
  oop_constructors: [
    { id: 'default',      label: 'Default' },
    { id: 'parameterized', label: 'Parameterized' },
    { id: 'overload',     label: 'Overloading' },
    { id: 'chaining',     label: 'Chaining (this())' },
  ],
};

function renderVizVariants(moduleId) {
  const row = document.getElementById('vizVariantRow');
  if (!row) return;
  const options = VIZ_VARIANTS[moduleId];
  if (!options || !options.length) {
    row.innerHTML = '';
    currentVizVariant = null;
    return;
  }
  // Default to the first option whenever we land on a module with variants
  if (!options.some(o => o.id === currentVizVariant)) {
    currentVizVariant = options[0].id;
  }
  row.innerHTML = options.map(o => `
    <button class="viz-variant-btn ${o.id === currentVizVariant ? 'active' : ''}"
            data-variant="${o.id}"
            onclick="selectVizVariant('${o.id}')">${escHtml(o.label)}</button>
  `).join('');
}

function selectVizVariant(variantId) {
  currentVizVariant = variantId;
  document.querySelectorAll('#vizVariantRow .viz-variant-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.variant === variantId);
  });
  cancelViz();
  initVizData();
  drawStaticViz();
  document.getElementById('vizStatus').textContent = 'Click ▶ Visualize to start the animation';
}

function getCanvas() { return document.getElementById('vizCanvas'); }

function initVizData() {
  switch (currentModule) {
    case 'arrays':
    case 'sorting':
      vizData = Array.from({ length: 8 }, () => Math.floor(Math.random() * 80) + 10);
      break;
    case 'binarysearch':
      vizData = Array.from({ length: 9 }, (_, i) => (i + 1) * 10);
      break;
    case 'hashing':
      vizData = ['cat', 'dog', 'fish', 'bird', 'fox']
        .map(k => ({ key: k, val: Math.floor(Math.random() * 99) + 1 }));
      break;
    default:
      vizData = [];
  }
}

function drawStaticViz() {
  const fn = VIZ_FNS[currentModule];
  if (fn) fn(false);
  else drawConceptPlaceholder();
}

function drawConceptPlaceholder() {
  const canvas = getCanvas();
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w   = canvas.parentElement.clientWidth - 44;
  canvas.style.width  = w + 'px';
  canvas.style.height = '230px';
  canvas.width  = w * (window.devicePixelRatio || 1);
  canvas.height = 230 * (window.devicePixelRatio || 1);
  ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
  ctx.clearRect(0, 0, w, 230);
  ctx.fillStyle   = 'rgba(31,182,224,0.15)';
  ctx.font        = '16px Inter';
  ctx.textAlign   = 'center';
  ctx.fillText('Click "Explain This" to learn about this topic ', w / 2, 115);
}

function runVisualization() {
  cancelViz();
  const fn = VIZ_FNS[currentModule];
  if (fn) {
    fn(true);
  } else {
    document.getElementById('vizStatus').textContent = 'Use AI Explanation for this concept topic!';
    return;
  }
  if (!completedModules.has(currentModule)) {
    xp += 20;
    updateXPDisplay();
    showToast('+20 XP for visualizing!');
  }
  completedModules.add(currentModule);
  updateProgress();
  document.getElementById('streakCount').textContent = streak;
}

function resetVisualization() {
  cancelViz();
  initVizData();
  drawStaticViz();
  document.getElementById('vizStatus').textContent = 'Click ▶ Visualize to start the animation';
}

function randomizeData() {
  initVizData();
  resetVisualization();
  showToast('Data randomized!');
}

function cancelViz() {
  if (vizAnimId) {
    clearTimeout(vizAnimId);
    cancelAnimationFrame(vizAnimId);
    vizAnimId = null;
  }
}

function setupCanvas() {
  const canvas = getCanvas();
  const dpr = window.devicePixelRatio || 1;
  const w   = canvas.parentElement.clientWidth - 44;
  canvas.style.width  = w + 'px';
  canvas.style.height = '230px';
  canvas.width  = w * dpr;
  canvas.height = 230 * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, 230);
  return { ctx, w, h: 230 };
}

// ── Arrays (variant dispatcher) ──
function vizArrays(animate) {
  const variant = currentVizVariant || 'access';
  if (variant === 'indexing')  return vizArraysIndexing(animate);
  if (variant === 'iteration') return vizArraysIteration(animate);
  return vizArraysAccess(animate);
}

function drawArrayBoxes(ctx, w, n, startX, bw, gap, hlIndex, labelTop) {
  ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
  ctx.fillText(labelTop, startX, 20);
  for (let i = 0; i < n; i++) {
    const x = startX + i * (bw + gap), hl = i === hlIndex;
    ctx.fillStyle   = hl ? 'rgba(31,182,224,0.5)' : 'rgba(31,182,224,0.15)';
    ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.3)';
    ctx.lineWidth   = hl ? 2 : 1;
    roundRect(ctx, x, 35, bw, 60, 6);
    ctx.fillStyle = hl ? '#fff' : '#8fe6ff';
    ctx.font      = `${hl ? 700 : 600} 16px Inter`;
    ctx.textAlign = 'center';
    ctx.fillText(vizData[i], x + bw / 2, 72);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter';
    ctx.fillText(i, x + bw / 2, 110);
  }
  ctx.textAlign = 'left';
}

// ── O(1) Access — jump directly to a random index ──
function vizArraysAccess(animate) {
  const { ctx, w } = setupCanvas();
  const n = vizData.length;
  const bw = Math.min(70, (w - 80) / n), gap = 8, startX = (w - n * (bw + gap) + gap) / 2;
  const target = Math.floor(Math.random() * n);
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    drawArrayBoxes(ctx, w, n, startX, bw, gap, phase >= 1 ? target : -1, 'O(1) Direct Access — no searching needed!');
    if (phase >= 1) {
      const x = startX + target * (bw + gap);
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText('instant!', x + bw / 2, 130);
      ctx.fillText(`arr[${target}]`, x + bw / 2, 150);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (phase >= 1) {
      document.getElementById('vizStatus').textContent =
        `arr[${target}] = ${vizData[target]} — fetched in O(1), no matter the array size!`;
      return;
    }
    phase = 1;
    document.getElementById('vizStatus').textContent = `Jumping straight to index ${target} (no scanning!)`;
    draw();
  }
  draw(); setTimeout(next, 500);
}

// ── Indexing — static map of index to value ──
function vizArraysIndexing(animate) {
  const { ctx, w } = setupCanvas();
  const n = vizData.length;
  const bw = Math.min(70, (w - 80) / n), gap = 8, startX = (w - n * (bw + gap) + gap) / 2;
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    drawArrayBoxes(ctx, w, n, startX, bw, gap, animate ? step : -1, 'Index ↔ Value Mapping');
    // Draw mapping arrows below
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'center';
    for (let i = 0; i <= Math.min(step, n - 1); i++) {
      const x = startX + i * (bw + gap);
      ctx.fillStyle = i === step ? '#8fe6ff' : '#475569';
      ctx.fillText(`arr[${i}]=${vizData[i]}`, x + bw / 2, 200);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= n) {
      document.getElementById('vizStatus').textContent = 'Every index maps to exactly one value — that mapping IS the array.';
      return;
    }
    document.getElementById('vizStatus').textContent = `arr[${step}] → ${vizData[step]}`;
    draw(); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Iteration — visit every element in order ──
function vizArraysIteration(animate) {
  const { ctx, w } = setupCanvas();
  const n = vizData.length;
  const bw = Math.min(70, (w - 80) / n), gap = 8, startX = (w - n * (bw + gap) + gap) / 2;
  let step = 0;
  function draw() {
    ctx.clearRect(0, 0, w, 230);
    drawArrayBoxes(ctx, w, n, startX, bw, gap, animate ? step : -1, 'Iteration — visiting each element in order');
  }
  if (!animate) { draw(); return; }
  function next() {
    if (step < n - 1) {
      document.getElementById('vizStatus').textContent = `Accessing index ${step}: value = ${vizData[step]}`;
      draw(); step++;
      vizAnimId = setTimeout(next, animSpeed);
    } else {
      draw();
      document.getElementById('vizStatus').textContent =
        `Traversal complete! Visited all ${n} elements in O(n) time.`;
    }
  }
  draw(); setTimeout(next, 400);
}


// ── Linked List (variant dispatcher) ──
function vizLinkedList(animate) {
  const variant = currentVizVariant || 'traverse';
  if (variant === 'insert') return vizLinkedListInsert(animate);
  if (variant === 'delete') return vizLinkedListDelete(animate);
  return vizLinkedListTraverse(animate);
}

function drawLLNodes(ctx, values, sx, y, bw, bh, gap, activeIdx, highlightColor, label) {
  ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
  ctx.fillText(label, sx - 4, y - 14);
  for (let i = 0; i < values.length; i++) {
    const x = sx + i * (bw + gap), hl = i === activeIdx;
    const hc = highlightColor || '#3a7dff';
    ctx.fillStyle   = hl ? hc + '4D' : 'rgba(31,182,224,0.12)';
    ctx.strokeStyle = hl ? hc : 'rgba(31,182,224,0.4)';
    ctx.lineWidth   = hl ? 2 : 1;
    roundRect(ctx, x, y, bw * 0.6, bh, 6);
    ctx.fillStyle   = 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = 1;
    roundRect(ctx, x + bw * 0.6, y, bw * 0.4, bh, 6);
    ctx.fillStyle = hl ? '#fff' : '#8fe6ff';
    ctx.font      = `${hl ? 700 : 600} 15px Inter`;
    ctx.textAlign = 'center';
    ctx.fillText(values[i], x + bw * 0.3, y + 27);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter';
    ctx.fillText(i < values.length - 1 ? '→' : '∅', x + bw * 0.8, y + 27);
    if (i < values.length - 1) {
      const ax = x + bw, ay = y + bh / 2;
      ctx.strokeStyle = hl ? hc : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = 1.5;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + gap - 4, ay); ctx.stroke();
      arrowHead(ctx, ax + gap - 4, ay, hl ? hc : 'rgba(31,182,224,0.3)');
    }
  }
  ctx.textAlign = 'left';
  const lastX = sx + (values.length - 1) * (bw + gap) + bw;
  ctx.fillStyle = '#334155'; ctx.font = '11px Inter';
  ctx.fillText('NULL', lastX + 4, y + bh / 2 + 4);
}

// ── Traversal ──
function vizLinkedListTraverse(animate) {
  const { ctx, w } = setupCanvas();
  const values = [12, 37, 55, 8, 21];
  const bw = 80, bh = 46, gap = 32;
  const total = values.length * (bw + gap) - gap;
  const sx = (w - total) / 2, y = 90;
  let active = -1, step = 0;
  function draw(isFinal) {
    ctx.clearRect(0, 0, w, 230);
    drawLLNodes(ctx, values, sx, y, bw, bh, gap, active, '#3a7dff', 'HEAD');
    if (!animate || isFinal) return;
    if (step < values.length) {
      active = step;
      document.getElementById('vizStatus').textContent =
        `Traversing… Node ${step}: value = ${values[step]}`;
      vizAnimId = setTimeout(() => { step++; requestAnimationFrame(draw); }, animSpeed);
    } else {
      active = -1;
      draw(true);
      document.getElementById('vizStatus').textContent =
        'Traversal complete! O(n) — must visit each node.';
    }
  }
  draw();
}

// ── Insertion (insert a new node in the middle) ──
function vizLinkedListInsert(animate) {
  const { ctx, w } = setupCanvas();
  const original = [12, 37, 55, 8, 21];
  const insertAfter = 1; // insert after index 1 (value 37)
  const newVal = 99;
  let values = [...original];
  const bw = 78, bh = 46, gap = 36;
  let phase = 0; // 0=before, 1=node appears, 2=relinked

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    const total = values.length * (bw + gap) - gap;
    const sx = (w - total) / 2, y = 90;
    const activeIdx = phase >= 1 ? insertAfter + 1 : -1;
    drawLLNodes(ctx, values, sx, y, bw, bh, gap, activeIdx, '#43e97b', 'HEAD');
    if (phase === 1) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      const x = sx + (insertAfter + 1) * (bw + gap);
      ctx.fillText('new node', x + bw * 0.3, y - 6);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (phase === 0) {
      phase = 1;
      values = [...original.slice(0, insertAfter + 1), newVal, ...original.slice(insertAfter + 1)];
      document.getElementById('vizStatus').textContent = `Creating new node with value ${newVal}…`;
      draw();
      vizAnimId = setTimeout(next, animSpeed);
    } else if (phase === 1) {
      phase = 2;
      document.getElementById('vizStatus').textContent =
        `Relinking: node[${insertAfter}].next → new node → node[${insertAfter}]'s old next`;
      draw();
    } else {
      document.getElementById('vizStatus').textContent =
        `Inserted! O(1) if you have the pointer — no shifting needed (unlike arrays).`;
    }
  }
  draw(); setTimeout(next, 500);
}

// ── Deletion (remove a node from the middle) ──
function vizLinkedListDelete(animate) {
  const { ctx, w } = setupCanvas();
  const original = [12, 37, 55, 8, 21];
  const deleteIdx = 2; // delete value 55
  let values = [...original];
  const bw = 78, bh = 46, gap = 36;
  let phase = 0; // 0=before, 1=mark target, 2=removed

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    const total = values.length * (bw + gap) - gap;
    const sx = (w - total) / 2, y = 90;
    const activeIdx = phase === 1 ? deleteIdx : -1;
    drawLLNodes(ctx, values, sx, y, bw, bh, gap, activeIdx, '#ef4444', 'HEAD');
    if (phase === 1) {
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      const x = sx + deleteIdx * (bw + gap);
      ctx.fillText('removing', x + bw * 0.3, y - 6);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (phase === 0) {
      phase = 1;
      document.getElementById('vizStatus').textContent = `Targeting node[${deleteIdx}] = ${original[deleteIdx]} for deletion…`;
      draw();
      vizAnimId = setTimeout(next, animSpeed);
    } else if (phase === 1) {
      phase = 2;
      values = original.filter((_, i) => i !== deleteIdx);
      document.getElementById('vizStatus').textContent =
        `Relinking: node[${deleteIdx - 1}].next now skips straight to node[${deleteIdx + 1}]`;
      draw();
    } else {
      document.getElementById('vizStatus').textContent =
        `Deleted! Just update one pointer — O(1) once you've found the node.`;
    }
  }
  draw(); setTimeout(next, 500);
}


// ── Stack & Queue (variant dispatcher) ──
function vizStack(animate) {
  const variant = currentVizVariant || 'stack';
  if (variant === 'queue') return vizQueue(animate);
  return vizStackLIFO(animate);
}

// ── Stack (LIFO) ──
function vizStackLIFO(animate) {
  const { ctx, w } = setupCanvas();
  const items = ['push(A)', 'push(B)', 'push(C)', 'pop()'];
  const stack = [], bh = 36, cx = w / 2;
  let step = 0;
  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.strokeStyle = 'rgba(79,195,247,0.3)'; ctx.lineWidth = 1;
    ctx.strokeRect(cx - 70, 20, 140, 190);
    ctx.fillStyle = '#334155'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('STACK (LIFO)', cx, 14);
    stack.forEach((val, i) => {
      const sy = 195 - i * (bh + 4), hl = i === stack.length - 1;
      ctx.fillStyle   = hl ? 'rgba(79,195,247,0.3)' : 'rgba(79,195,247,0.1)';
      ctx.strokeStyle = hl ? '#4fc3f7' : 'rgba(79,195,247,0.3)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, cx - 58, sy, 116, bh - 2, 5);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff';
      ctx.font      = `${hl ? 700 : 500} 13px Inter`;
      ctx.fillText(val, cx, sy + 22);
    });
    if (step < items.length) {
      ctx.fillStyle = '#4fc3f7'; ctx.font = '700 12px Inter';
      ctx.fillText(`Operation: ${items[step]}`, cx, 220);
    }
    ctx.textAlign = 'left';
  }
  if (!animate) { draw(); return; }
  function next() {
    if (step >= items.length) {
      document.getElementById('vizStatus').textContent = 'Stack demo complete! LIFO = Last In, First Out.';
      return;
    }
    const op = items[step];
    if (op.startsWith('push')) {
      const val = op.match(/\((.+)\)/)[1];
      stack.push(val);
      document.getElementById('vizStatus').textContent = `push(${val}) → added to top`;
    } else {
      const popped = stack.pop();
      document.getElementById('vizStatus').textContent = `pop() → removed "${popped}" from top`;
    }
    step++; draw();
    if (step < items.length) vizAnimId = setTimeout(next, animSpeed);
    else document.getElementById('vizStatus').textContent = 'Stack demo complete! LIFO = Last In, First Out.';
  }
  draw(); setTimeout(next, 600);
}

// ── Queue (FIFO) ──
function vizQueue(animate) {
  const { ctx, w } = setupCanvas();
  const ops3 = ['enqueue(A)', 'enqueue(B)', 'enqueue(C)', 'dequeue()'];
  const queue = [], bw = 70, bh = 44, cx = w / 2;
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#334155'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('QUEUE (FIFO)', cx, 14);
    ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
    ctx.fillText('FRONT', cx - 130, 70); ctx.fillText('REAR', cx + 130, 70);

    const total = queue.length * (bw + 10) - 10;
    const sx = cx - total / 2;
    queue.forEach((val, i) => {
      const x = sx + i * (bw + 10);
      const hl = i === 0; // front element is highlighted (next to leave)
      ctx.fillStyle   = hl ? 'rgba(67,233,123,0.35)' : 'rgba(79,195,247,0.15)';
      ctx.strokeStyle = hl ? '#43e97b' : 'rgba(79,195,247,0.4)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 90, bw, bh, 6);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff';
      ctx.font      = `${hl ? 700 : 500} 13px Inter`;
      ctx.fillText(val, x + bw / 2, 90 + bh / 2 + 5);
    });

    // Arrows showing direction of flow
    ctx.fillStyle = '#475569'; ctx.font = '16px Inter';
    ctx.fillText('→', cx - 165, 112);
    ctx.fillText('→', cx + 150, 112);

    if (step < ops3.length) {
      ctx.fillStyle = '#4facfe'; ctx.font = '700 12px Inter';
      ctx.fillText(`Operation: ${ops3[step]}`, cx, 175);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops3.length) {
      document.getElementById('vizStatus').textContent = 'Queue demo complete! FIFO = First In, First Out.';
      return;
    }
    const op = ops3[step];
    if (op.startsWith('enqueue')) {
      const val = op.match(/\((.+)\)/)[1];
      queue.push(val);
      document.getElementById('vizStatus').textContent = `enqueue(${val}) → added at the rear`;
    } else {
      const removed = queue.shift();
      document.getElementById('vizStatus').textContent = `dequeue() → removed "${removed}" from the front`;
    }
    step++; draw();
    if (step < ops3.length) vizAnimId = setTimeout(next, animSpeed);
    else document.getElementById('vizStatus').textContent = 'Queue demo complete! FIFO = First In, First Out.';
  }
  draw(); setTimeout(next, 600);
}


// ── Binary Search (variant dispatcher) ──
function vizBinarySearch(animate) {
  const variant = currentVizVariant || 'found';
  if (variant === 'notfound') return vizBinarySearchNotFound(animate);
  return vizBinarySearchFound(animate);
}

function drawBinarySearchFrame(ctx, w, arr, n, sx, bw, gap, lo, hi, mid, target, phase) {
  ctx.clearRect(0, 0, w, 230);
  ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
  ctx.fillText(`Target: ${target}`, sx, 18);
  for (let i = 0; i < n; i++) {
    const x = sx + i * (bw + gap);
    let bg = 'rgba(31,182,224,0.1)', border = 'rgba(31,182,224,0.25)', txtCol = '#8fe6ff';
    if (phase === 'found' && i === mid)      { bg = 'rgba(67,233,123,0.3)';  border = '#43e97b'; txtCol = '#fff'; }
    else if (i === mid && phase !== 'found') { bg = 'rgba(255,101,132,0.3)'; border = '#3a7dff'; txtCol = '#fff'; }
    else if (i < lo || i > hi)               { bg = 'rgba(255,255,255,0.02)'; border = 'rgba(255,255,255,0.06)'; txtCol = '#334155'; }
    ctx.fillStyle = bg; ctx.strokeStyle = border; ctx.lineWidth = 2;
    roundRect(ctx, x, 30, bw, 50, 6);
    ctx.fillStyle = txtCol; ctx.font = '700 14px Inter'; ctx.textAlign = 'center';
    ctx.fillText(arr[i], x + bw / 2, 62);
    ctx.fillStyle = '#334155'; ctx.font = '10px Inter';
    ctx.fillText(i, x + bw / 2, 96);
  }
  if (lo <= hi) {
    ctx.fillStyle = '#1fb6e0'; ctx.font = '700 10px Inter';
    if (lo >= 0)  ctx.fillText('lo',  sx + lo  * (bw + gap) + bw / 2 - 6, 112);
    if (hi < n)   ctx.fillText('hi',  sx + hi  * (bw + gap) + bw / 2 - 6, 122);
    if (mid >= 0) { ctx.fillStyle = '#3a7dff'; ctx.fillText('mid', sx + mid * (bw + gap) + bw / 2 - 9, 132); }
  }
  if (phase === 'notfound') {
    ctx.fillStyle = '#ef4444'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
    ctx.fillText('lo > hi → search space exhausted', w / 2, 155);
  }
  ctx.textAlign = 'left';
}

// ── Found Case ──
function vizBinarySearchFound(animate) {
  const { ctx, w } = setupCanvas();
  const arr = vizData.slice().sort((a, b) => a - b);
  const target = arr[Math.floor(Math.random() * arr.length)]; // guaranteed present
  const n  = arr.length;
  const bw = Math.min(64, (w - 60) / n), gap = 6, sx = (w - n * (bw + gap) + gap) / 2;
  let lo = 0, hi = n - 1, mid = -1, step = 0;

  function draw(phase) { drawBinarySearchFrame(ctx, w, arr, n, sx, bw, gap, lo, hi, mid, target, phase); }
  if (!animate) { draw('init'); return; }
  function stepFn() {
    mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) {
      draw('found');
      document.getElementById('vizStatus').textContent =
        `Found ${target} at index ${mid} in ${step + 1} step(s)! O(log n).`;
      return;
    }
    draw('search');
    if (arr[mid] < target) {
      document.getElementById('vizStatus').textContent =
        `Step ${step + 1}: arr[${mid}]=${arr[mid]} < ${target} → search right`;
      lo = mid + 1;
    } else {
      document.getElementById('vizStatus').textContent =
        `Step ${step + 1}: arr[${mid}]=${arr[mid]} > ${target} → search left`;
      hi = mid - 1;
    }
    step++;
    vizAnimId = setTimeout(stepFn, animSpeed);
  }
  draw('init'); setTimeout(stepFn, 400);
}

// ── Not Found Case ──
function vizBinarySearchNotFound(animate) {
  const { ctx, w } = setupCanvas();
  const arr = vizData.slice().sort((a, b) => a - b);
  const n = arr.length;
  // Pick a target guaranteed absent: halfway between two adjacent values
  let target = arr[0] - 1;
  for (let i = 0; i < n - 1; i++) {
    if (arr[i + 1] - arr[i] > 1) { target = arr[i] + 1; break; }
  }
  const bw = Math.min(64, (w - 60) / n), gap = 6, sx = (w - n * (bw + gap) + gap) / 2;
  let lo = 0, hi = n - 1, mid = -1, step = 0;

  function draw(phase) { drawBinarySearchFrame(ctx, w, arr, n, sx, bw, gap, lo, hi, mid, target, phase); }
  if (!animate) { draw('init'); return; }
  function stepFn() {
    if (lo > hi) {
      draw('notfound');
      document.getElementById('vizStatus').textContent =
        `Target ${target} not found after ${step} step(s) — lo crossed hi, search space exhausted.`;
      return;
    }
    mid = Math.floor((lo + hi) / 2);
    draw('search');
    if (arr[mid] < target) {
      document.getElementById('vizStatus').textContent =
        `Step ${step + 1}: arr[${mid}]=${arr[mid]} < ${target} → search right`;
      lo = mid + 1;
    } else {
      document.getElementById('vizStatus').textContent =
        `Step ${step + 1}: arr[${mid}]=${arr[mid]} > ${target} → search left`;
      hi = mid - 1;
    }
    step++;
    vizAnimId = setTimeout(stepFn, animSpeed);
  }
  draw('init'); setTimeout(stepFn, 400);
}

// ── Sorting (variant dispatcher) ──
function vizSorting(animate) {
  const variant = currentVizVariant || 'bubble';
  if (variant === 'merge') return vizSortingMerge(animate);
  return vizSortingBubble(animate);
}

// ── Bubble Sort ──
function vizSortingBubble(animate) {
  const { ctx, w } = setupCanvas();
  const arr = vizData.slice(), n = arr.length;
  const bw = Math.min(55, (w - 60) / n), gap = 8, sx = (w - n * (bw + gap) + gap) / 2;
  const maxH = 150, maxVal = Math.max(...arr);
  let i = 0, j = 0, swaps = 0;
  function barH(v) { return Math.max(20, (v / maxVal) * maxH); }
  function draw(ci, cj) {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Bubble Sort — compare adjacent pairs, swap if out of order', w / 2, 16);
    for (let k = 0; k < n; k++) {
      const x = sx + k * (bw + gap), h = barH(arr[k]);
      const hl = k === ci || k === cj, done = i >= n - 1;
      ctx.fillStyle   = done ? 'rgba(34,197,94,0.5)' : (hl ? '#3a7dff' : 'rgba(31,182,224,0.5)');
      ctx.strokeStyle = hl ? '#3a7dff' : 'rgba(31,182,224,0.2)';
      ctx.lineWidth   = 1;
      roundRect(ctx, x, 210 - h, bw, h, 4);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
      ctx.fillText(arr[k], x + bw / 2, 226);
    }
    ctx.textAlign = 'left';
  }
  if (!animate) { draw(-1, -1); return; }
  function stepFn() {
    if (i >= n - 1) {
      draw(-1, -1);
      document.getElementById('vizStatus').textContent =
        `Sorted in ${swaps} swaps! Bubble Sort = O(n²).`;
      return;
    }
    draw(j, j + 1);
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      swaps++;
      document.getElementById('vizStatus').textContent = `Swap! (total: ${swaps})`;
    } else {
      document.getElementById('vizStatus').textContent =
        `Compare [${j}] & [${j + 1}]: ${arr[j]} ≤ ${arr[j + 1]} — no swap`;
    }
    j++;
    if (j >= n - 1 - i) { j = 0; i++; }
    vizAnimId = setTimeout(stepFn, animSpeed);
  }
  draw(-1, -1); setTimeout(stepFn, 300);
}

// ── Merge Sort ──
function vizSortingMerge(animate) {
  const { ctx, w } = setupCanvas();
  const arr = vizData.slice(), n = arr.length;
  const bw = Math.min(48, (w - 60) / n), gap = 6, sx = (w - n * (bw + gap) + gap) / 2;
  const maxVal = Math.max(...arr), maxH = 90;
  function barH(v) { return Math.max(16, (v / maxVal) * maxH); }

  // Pre-compute merge sort steps as a list of "snapshots" for animation
  const frames = [];
  function mergeSort(a, lo, hi) {
    if (hi - lo <= 1) return;
    const mid = Math.floor((lo + hi) / 2);
    mergeSort(a, lo, mid);
    mergeSort(a, mid, hi);
    const left = a.slice(lo, mid), right = a.slice(mid, hi);
    frames.push({ type: 'split', lo, mid, hi, snapshot: a.slice() });
    let i2 = 0, j2 = 0, k2 = lo;
    const merged = [];
    while (i2 < left.length && j2 < right.length) {
      if (left[i2] <= right[j2]) merged.push(left[i2++]);
      else merged.push(right[j2++]);
    }
    while (i2 < left.length) merged.push(left[i2++]);
    while (j2 < right.length) merged.push(right[j2++]);
    for (let m = 0; m < merged.length; m++) a[lo + m] = merged[m];
    frames.push({ type: 'merge', lo, mid, hi, snapshot: a.slice() });
  }
  const working = arr.slice();
  mergeSort(working, 0, n);
  let frameIdx = 0;

  function draw(frame) {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Merge Sort — divide into halves, then merge sorted halves', w / 2, 16);

    const data = frame ? frame.snapshot : arr;
    for (let k = 0; k < n; k++) {
      const x = sx + k * (bw + gap), h = barH(data[k]);
      let inRange = frame && k >= frame.lo && k < frame.hi;
      let color = 'rgba(31,182,224,0.45)';
      if (inRange) color = frame.type === 'merge' ? 'rgba(67,233,123,0.55)' : 'rgba(255,101,132,0.5)';
      ctx.fillStyle   = color;
      ctx.strokeStyle = inRange ? (frame.type === 'merge' ? '#43e97b' : '#3a7dff') : 'rgba(31,182,224,0.2)';
      ctx.lineWidth   = inRange ? 2 : 1;
      roundRect(ctx, x, 130 - h, bw, h, 4);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
      ctx.fillText(data[k], x + bw / 2, 146);
    }

    // Divider line for split ranges
    if (frame && frame.type === 'split') {
      const midX = sx + frame.mid * (bw + gap) - gap / 2;
      ctx.strokeStyle = '#3a7dff'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(midX, 10); ctx.lineTo(midX, 150); ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = '#64748b'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    if (frame) {
      const label = frame.type === 'split'
        ? `Dividing range [${frame.lo}..${frame.hi - 1}] at midpoint`
        : `Merging range [${frame.lo}..${frame.hi - 1}] back together, sorted`;
      ctx.fillText(label, w / 2, 175);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(null); return; }
  function next() {
    if (frameIdx >= frames.length) {
      draw({ type: 'merge', lo: 0, mid: 0, hi: n, snapshot: working });
      document.getElementById('vizStatus').textContent =
        `Fully merged & sorted! Merge Sort = O(n log n) — much faster than O(n²).`;
      return;
    }
    const frame = frames[frameIdx];
    draw(frame);
    document.getElementById('vizStatus').textContent =
      frame.type === 'split'
        ? `Splitting [${frame.lo}..${frame.hi - 1}] into two halves`
        : `Merging halves back into [${frame.lo}..${frame.hi - 1}] in sorted order`;
    frameIdx++;
    vizAnimId = setTimeout(next, animSpeed * 1.3);
  }
  draw(null); setTimeout(next, 400);
}

// ── Binary Tree (variant dispatcher) ──
function vizTree(animate) {
  const variant = currentVizVariant || 'inorder';
  if (variant === 'insert') return vizTreeInsert(animate);
  if (variant === 'search') return vizTreeSearch(animate);
  return vizTreeInOrder(animate);
}

const TREE_NODES = [
  { v: 50, x: 0.5,  y: 18,  parent: null, left: 1, right: 2 },
  { v: 30, x: 0.27, y: 78,  parent: 0,    left: 3, right: 4 },
  { v: 70, x: 0.73, y: 78,  parent: 0,    left: 5, right: 6 },
  { v: 20, x: 0.16, y: 138, parent: 1,    left: null, right: null },
  { v: 40, x: 0.38, y: 138, parent: 1,    left: null, right: null },
  { v: 60, x: 0.62, y: 138, parent: 2,    left: null, right: null },
  { v: 80, x: 0.84, y: 138, parent: 2,    left: null, right: null },
];

function drawTreeNodes(ctx, w, nodes, activeSet, extraNode) {
  ctx.clearRect(0, 0, w, 230);
  nodes.forEach((n, i) => {
    if (n.parent === null) return;
    const p = nodes[n.parent];
    ctx.strokeStyle = activeSet.has(i) ? 'rgba(31,182,224,0.7)' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth   = 1.5;
    ctx.beginPath(); ctx.moveTo(p.x * w, p.y + 14); ctx.lineTo(n.x * w, n.y + 14); ctx.stroke();
  });
  nodes.forEach((n, i) => {
    const hl = activeSet.has(i);
    ctx.fillStyle   = hl ? '#1fb6e0' : 'rgba(31,182,224,0.15)';
    ctx.strokeStyle = hl ? '#8fe6ff' : 'rgba(31,182,224,0.3)';
    ctx.lineWidth   = hl ? 2 : 1;
    ctx.beginPath(); ctx.arc(n.x * w, n.y + 14, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hl ? '#fff' : '#8fe6ff';
    ctx.font      = `${hl ? 700 : 500} 13px Inter`;
    ctx.textAlign = 'center';
    ctx.fillText(n.v, n.x * w, n.y + 19);
  });
  if (extraNode) {
    ctx.fillStyle   = '#43e97b33';
    ctx.strokeStyle = '#43e97b';
    ctx.lineWidth   = 2;
    ctx.beginPath(); ctx.arc(extraNode.x * w, extraNode.y + 14, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#43e97b'; ctx.font = '700 13px Inter'; ctx.textAlign = 'center';
    ctx.fillText(extraNode.v, extraNode.x * w, extraNode.y + 19);
    ctx.font = '10px Inter';
    ctx.fillText('new!', extraNode.x * w, extraNode.y - 6);
  }
  ctx.textAlign = 'left';
}

// ── In-order Traversal ──
function vizTreeInOrder(animate) {
  const { ctx, w } = setupCanvas();
  let active = new Set(), step = 0;
  const order = [0, 1, 3, 4, 2, 5, 6];
  function draw() { drawTreeNodes(ctx, w, TREE_NODES, active, null); }
  if (!animate) { draw(); return; }
  function next() {
    if (step >= order.length) {
      document.getElementById('vizStatus').textContent =
        'In-order traversal complete! BST in-order = sorted output.';
      return;
    }
    active.add(order[step]);
    const n = TREE_NODES[order[step]];
    document.getElementById('vizStatus').textContent =
      `Visiting node: ${n.v} (depth ${step < 1 ? 0 : step < 3 ? 1 : 2})`;
    draw(); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Insert ──
function vizTreeInsert(animate) {
  const { ctx, w } = setupCanvas();
  const newVal = 65; // goes: 65 < 70? No wait 65<70 yes -> right of 50 (70), then 65<70 -> left of 70's left(60)... let's route via comparisons below
  // Path: root(50) -> 65>50 go right(70) -> 65<70 go left(60) -> 65>60 -> insert as right child of 60
  const path = [0, 2, 5];
  let step = 0;
  const newNode = { v: newVal, x: 0.74, y: 198 };

  function draw(showNew) {
    drawTreeNodes(ctx, w, TREE_NODES, new Set(path.slice(0, step)), showNew ? newNode : null);
    if (showNew) {
      ctx.strokeStyle = '#43e97b'; ctx.lineWidth = 1.5;
      const parent = TREE_NODES[5];
      ctx.beginPath(); ctx.moveTo(parent.x * w, parent.y + 14); ctx.lineTo(newNode.x * w, newNode.y + 14); ctx.stroke();
    }
  }

  if (!animate) { draw(false); return; }
  const msgs9 = [
    `Compare ${newVal} vs root (50): ${newVal} > 50 → go right`,
    `Compare ${newVal} vs 70: ${newVal} < 70 → go left`,
    `Compare ${newVal} vs 60: ${newVal} > 60 → insert as right child!`,
  ];
  function next() {
    if (step >= path.length) {
      draw(true);
      document.getElementById('vizStatus').textContent =
        `Inserted ${newVal}! BST insertion is O(log n) on a balanced tree.`;
      return;
    }
    document.getElementById('vizStatus').textContent = msgs9[step];
    step++; draw(false);
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(false); setTimeout(next, 400);
}

// ── Search ──
function vizTreeSearch(animate) {
  const { ctx, w } = setupCanvas();
  const target = 60;
  const path = [0, 2, 5]; // root(50) -> 70 -> 60 found
  let step = 0;

  function draw(found) {
    const activeSet = new Set(path.slice(0, step + (found ? 1 : 0)));
    drawTreeNodes(ctx, w, TREE_NODES, activeSet, null);
    if (found) {
      const n = TREE_NODES[path[path.length - 1]];
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      ctx.fillText('found!', n.x * w, n.y - 6);
      ctx.textAlign = 'left';
    }
  }

  if (!animate) { draw(false); return; }
  const msgs10 = [
    `Searching for ${target}. Compare vs root (50): ${target} > 50 → go right`,
    `Compare vs 70: ${target} < 70 → go left`,
    `Compare vs 60: match! Found ${target}.`,
  ];
  function next() {
    if (step >= path.length) {
      draw(true);
      document.getElementById('vizStatus').textContent =
        `Found ${target} in ${path.length} comparisons — O(log n) on a balanced BST!`;
      return;
    }
    document.getElementById('vizStatus').textContent = msgs10[step];
    step++;
    draw(step === path.length);
    if (step < path.length) vizAnimId = setTimeout(next, animSpeed);
    else vizAnimId = setTimeout(next, animSpeed);
  }
  draw(false); setTimeout(next, 400);
}


// ── Graph (variant dispatcher) ──
function vizGraph(animate) {
  const variant = currentVizVariant || 'bfs';
  if (variant === 'dfs') return vizGraphDFS(animate);
  return vizGraphBFS(animate);
}

const GRAPH_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];
const GRAPH_EDGES  = [[0,1],[0,2],[1,3],[1,4],[2,4],[4,5],[3,5]];

function getGraphPositions(w, cx, cy, r) {
  const angles = GRAPH_LABELS.map((_, i) => (i / GRAPH_LABELS.length) * Math.PI * 2 - Math.PI / 2);
  return angles.map(a => ({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }));
}

function drawGraphNodes(ctx, w, positions, visited, visitOrder) {
  ctx.clearRect(0, 0, w, 230);
  GRAPH_EDGES.forEach(([a, b]) => {
    const both = visited.has(a) && visited.has(b);
    ctx.strokeStyle = both ? 'rgba(31,182,224,0.6)' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth   = both ? 2 : 1;
    ctx.beginPath(); ctx.moveTo(positions[a].x, positions[a].y);
    ctx.lineTo(positions[b].x, positions[b].y); ctx.stroke();
  });
  positions.forEach((p, i) => {
    const hl = visited.has(i);
    ctx.fillStyle   = hl ? '#1fb6e0' : 'rgba(31,182,224,0.12)';
    ctx.strokeStyle = hl ? '#8fe6ff' : 'rgba(31,182,224,0.3)';
    ctx.lineWidth   = hl ? 2 : 1;
    ctx.beginPath(); ctx.arc(p.x, p.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hl ? '#fff' : '#94a3b8';
    ctx.font      = `${hl ? 700 : 500} 14px Inter`;
    ctx.textAlign = 'center';
    ctx.fillText(GRAPH_LABELS[i], p.x, p.y + 5);
    if (hl && visitOrder) {
      const order = visitOrder.indexOf(i);
      if (order >= 0) {
        ctx.fillStyle = '#43e97b'; ctx.font = 'bold 10px Inter';
        ctx.fillText(order + 1, p.x, p.y - 26);
      }
    }
  });
  ctx.textAlign = 'left';
}

// ── BFS ──
function vizGraphBFS(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2, cy = 110, r = 75;
  const positions = getGraphPositions(w, cx, cy, r);
  let visited = new Set(), step = 0;

  if (!animate) { drawGraphNodes(ctx, w, positions, visited, null); return; }

  const bfsOrder = [], seen = new Set([0]), q = [0];
  while (q.length) {
    const v = q.shift(); bfsOrder.push(v);
    GRAPH_EDGES.forEach(([a, b]) => {
      if (a === v && !seen.has(b)) { seen.add(b); q.push(b); }
      if (b === v && !seen.has(a)) { seen.add(a); q.push(a); }
    });
  }
  function next() {
    if (step >= bfsOrder.length) {
      document.getElementById('vizStatus').textContent =
        `BFS complete! Visited: ${bfsOrder.map(i => GRAPH_LABELS[i]).join(' → ')} (uses a queue — explores level by level)`;
      return;
    }
    visited.add(bfsOrder[step]);
    document.getElementById('vizStatus').textContent =
      `BFS: Node ${GRAPH_LABELS[bfsOrder[step]]} (step ${step + 1}/${bfsOrder.length})`;
    drawGraphNodes(ctx, w, positions, visited, bfsOrder);
    step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  drawGraphNodes(ctx, w, positions, visited, null);
  setTimeout(next, 400);
}

// ── DFS ──
function vizGraphDFS(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2, cy = 110, r = 75;
  const positions = getGraphPositions(w, cx, cy, r);
  let visited = new Set(), step = 0;

  if (!animate) { drawGraphNodes(ctx, w, positions, visited, null); return; }

  // Pre-compute DFS order (recursive, depth-first)
  const dfsOrder = [], seenDfs = new Set();
  function dfsVisit(v) {
    seenDfs.add(v); dfsOrder.push(v);
    GRAPH_EDGES.forEach(([a, b]) => {
      if (a === v && !seenDfs.has(b)) dfsVisit(b);
      if (b === v && !seenDfs.has(a)) dfsVisit(a);
    });
  }
  dfsVisit(0);

  function next() {
    if (step >= dfsOrder.length) {
      document.getElementById('vizStatus').textContent =
        `DFS complete! Visited: ${dfsOrder.map(i => GRAPH_LABELS[i]).join(' → ')} (uses a stack/recursion — explores deep first)`;
      return;
    }
    visited.add(dfsOrder[step]);
    document.getElementById('vizStatus').textContent =
      `DFS: Node ${GRAPH_LABELS[dfsOrder[step]]} (step ${step + 1}/${dfsOrder.length}) — going as deep as possible`;
    drawGraphNodes(ctx, w, positions, visited, dfsOrder);
    step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  drawGraphNodes(ctx, w, positions, visited, null);
  setTimeout(next, 400);
}


// ── Hash Table (variant dispatcher) ──
function vizHashing(animate) {
  const variant = currentVizVariant || 'insert';
  if (variant === 'collision') return vizHashingCollision(animate);
  return vizHashingInsert(animate);
}

function hashFn7(key) {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 7;
  return h;
}

function drawHashBuckets(ctx, w, buckets, hlIdx, title) {
  ctx.clearRect(0, 0, w, 230);
  ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
  ctx.fillText(title, 20, 15);
  const bw = 90, bh = 28, cols = 4;
  buckets.forEach((bucket, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = 20 + col * (bw + 10), y = 28 + row * (bh + 6 + (bucket && bucket.length > 1 ? (bucket.length - 1) * 22 : 0));
    const h = i === hlIdx;
    const filled = bucket && bucket.length > 0;
    ctx.fillStyle   = h ? 'rgba(67,233,123,0.3)' : (filled ? 'rgba(31,182,224,0.2)' : 'rgba(255,255,255,0.03)');
    ctx.strokeStyle = h ? '#43e97b' : (filled ? 'rgba(31,182,224,0.5)' : 'rgba(255,255,255,0.08)');
    ctx.lineWidth   = h ? 2 : 1;
    const boxH = filled ? bh + (bucket.length - 1) * 20 : bh;
    roundRect(ctx, x, y, bw, boxH, 5);
    ctx.fillStyle = filled ? '#8fe6ff' : '#334155';
    ctx.font      = filled ? '700 10px Inter' : '10px Inter';
    ctx.textAlign = 'center';
    if (filled) {
      bucket.forEach((entry, ei) => ctx.fillText(entry, x + bw / 2, y + 17 + ei * 18));
    } else {
      ctx.fillText(`[${i}] empty`, x + bw / 2, y + 18);
    }
  });
  ctx.textAlign = 'left';
}

// ── Insertion ──
function vizHashingInsert(animate) {
  const { ctx, w } = setupCanvas();
  const size = 7;
  const buckets = Array.from({ length: size }, () => []);
  const items = vizData;
  let step = 0;

  function draw(hl = -1) {
    drawHashBuckets(ctx, w, buckets, hl, 'Hash Table (size 7) — Insertion');
  }
  if (!animate) { draw(); return; }
  function next() {
    if (step >= items.length) {
      document.getElementById('vizStatus').textContent = 'All keys inserted! Average O(1) lookup.';
      return;
    }
    const { key, val } = items[step], idx = hashFn7(key);
    buckets[idx] = [`${key}:${val}`];
    document.getElementById('vizStatus').textContent =
      `hash("${key}") = ${idx} → stored at bucket [${idx}]`;
    draw(idx); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Collision Handling (chaining) ──
function vizHashingCollision(animate) {
  const { ctx, w } = setupCanvas();
  const size = 7;
  const buckets = Array.from({ length: size }, () => []);
  // Hand-picked keys: "cat" and "act" are anagrams that may or may not collide
  // depending on hash; pick keys verified to collide under hashFn7.
  const candidateKeys = ['cat', 'dog', 'fish', 'bird', 'fox', 'owl', 'bee', 'cow', 'ant', 'rat'];
  const keyed = candidateKeys.map(k => ({ key: k, idx: hashFn7(k) }));
  // Group by bucket index, pick two keys that share a bucket plus a few others
  const byBucket = {};
  keyed.forEach(({ key, idx }) => { (byBucket[idx] = byBucket[idx] || []).push(key); });
  const collidingBucket = Object.keys(byBucket).find(k => byBucket[k].length >= 2);
  let items;
  if (collidingBucket) {
    const collidingKeys = byBucket[collidingBucket].slice(0, 2);
    const others = keyed.filter(k => !collidingKeys.includes(k.key)).slice(0, 2).map(k => k.key);
    items = [...others, ...collidingKeys].map((k, i) => ({ key: k, val: (i + 1) * 11 }));
  } else {
    // fallback: force a collision manually by reusing index of first key for second
    items = [{ key: 'cat', val: 11 }, { key: 'dog', val: 22 }, { key: 'fish', val: 33 }];
  }
  let step = 0;

  function draw(hl = -1) {
    drawHashBuckets(ctx, w, buckets, hl, 'Hash Table (size 7) — Collision via Chaining');
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= items.length) {
      const collided = buckets.some(b => b.length > 1);
      document.getElementById('vizStatus').textContent = collided
        ? 'Collision handled with chaining — multiple keys share a bucket as a small list!'
        : 'All keys inserted (no collision this run — try Randomize for different keys).';
      return;
    }
    const { key, val } = items[step], idx = hashFn7(key);
    const collided = buckets[idx].length > 0;
    buckets[idx].push(`${key}:${val}`);
    document.getElementById('vizStatus').textContent = collided
      ? `Collision! hash("${key}") = ${idx} — bucket already has an entry, so we CHAIN it.`
      : `hash("${key}") = ${idx} → stored at bucket [${idx}]`;
    draw(idx); step++;
    vizAnimId = setTimeout(next, animSpeed * 1.3);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  PYTHON VISUALIZATIONS
// ══════════════════════════════════════════════

// ── Python Variables ──
function vizPyVariables(animate) {
  const { ctx, w } = setupCanvas();
  const vars = [
    { name: 'age',    value: '25',      type: 'int',   color: '#1fb6e0' },
    { name: 'price',  value: '9.99',    type: 'float', color: '#43e97b' },
    { name: 'name',   value: '"Alice"', type: 'str',   color: '#5ee7ff' },
    { name: 'active', value: 'True',    type: 'bool',  color: '#f9ca24' },
  ];
  const bw = Math.min(160, (w - 60) / vars.length - 12);
  const gap = 16, sx = (w - vars.length * (bw + gap) + gap) / 2;
  let active = -1, step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Python Variables — Memory Boxes', w / 2, 16);

    vars.forEach((v, i) => {
      const x = sx + i * (bw + gap), hl = animate && i === active;
      // Box
      ctx.fillStyle   = hl ? v.color + '44' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? v.color : 'rgba(255,255,255,0.12)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 30, bw, 140, 10);
      // Type badge
      ctx.fillStyle   = v.color + '33';
      ctx.strokeStyle = v.color + '88';
      ctx.lineWidth   = 1;
      roundRect(ctx, x + 8, 40, bw - 16, 24, 6);
      ctx.fillStyle = v.color; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      ctx.fillText(v.type, x + bw / 2, 57);
      // Value
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff';
      ctx.font      = `bold ${hl ? 17 : 15}px Inter`;
      ctx.fillText(v.value, x + bw / 2, 105);
      // Variable name
      ctx.fillStyle = '#64748b'; ctx.font = '11px Inter';
      ctx.fillText(v.name + ' =', x + bw / 2, 150);
      // Arrow pointing up
      if (hl) {
        ctx.fillStyle = v.color;
        ctx.font = '18px Inter';
        ctx.fillText('▲', x + bw / 2, 185);
        ctx.font = '11px Inter';
        ctx.fillText('assigned!', x + bw / 2, 200);
      }
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= vars.length) {
      active = -1; draw();
      document.getElementById('vizStatus').textContent = 'All 4 data types shown! Python is dynamically typed.';
      return;
    }
    active = step;
    document.getElementById('vizStatus').textContent =
      `${vars[step].name} = ${vars[step].value}  →  type: ${vars[step].type}`;
    draw(); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Python Functions ──
function vizPyFunctions(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const steps = [
    { label: 'def greet(name):', color: '#1fb6e0', y: 30 },
    { label: '  msg = "Hello, " + name', color: '#8fe6ff', y: 72 },
    { label: '  return msg', color: '#43e97b', y: 114 },
    { label: 'greet("Alice")', color: '#5ee7ff', y: 170, call: true },
  ];
  let active = -1, step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Function Definition & Call', cx, 16);

    steps.forEach((s, i) => {
      const hl = animate && i === active;
      const bh = 32, bw2 = Math.min(400, w - 60), bx = cx - bw2 / 2;
      ctx.fillStyle   = hl ? s.color + '33' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? s.color : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx, s.y, bw2, bh, 6);
      ctx.fillStyle = hl ? '#fff' : (i === 3 ? '#5ee7ff' : '#8fe6ff');
      ctx.font      = `${hl ? 'bold' : '500'} 13px 'Courier New', monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(s.label, cx, s.y + 21);
    });

    if (animate && active >= 3) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText('→ Returns: "Hello, Alice"', cx, 215);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs = [
    'Step 1: Define function with def keyword',
    'Step 2: Function body executes',
    'Step 3: return sends value back',
    'Step 4: Calling greet("Alice") runs the function!',
  ];
  function next() {
    if (step >= steps.length) {
      document.getElementById('vizStatus').textContent = 'Function complete! def → body → return → call';
      return;
    }
    active = step;
    document.getElementById('vizStatus').textContent = msgs[step];
    draw(); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Python Lists & Tuples (variant dispatcher) ──
function vizPyLists(animate) {
  const variant = currentVizVariant || 'list';
  if (variant === 'tuple') return vizPyTuple(animate);
  return vizPyListMutable(animate);
}

// ── List (mutable) ──
function vizPyListMutable(animate) {
  const { ctx, w } = setupCanvas();
  const items = [10, 20, 30, 40, 50];
  const ops   = ['append(60)', 'pop()', 'insert(0,5)', 'reverse()'];
  const bw = 58, gap = 10;
  let list = [...items], step = 0, hl = -1;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Python List — Mutable, Dynamic Array', w / 2, 16);
    ctx.fillStyle = '#1fb6e0'; ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('my_list =', 20, 68);

    const startX = (w - list.length * (bw + gap) + gap) / 2;
    list.forEach((val, i) => {
      const x = startX + i * (bw + gap), isHl = i === hl;
      ctx.fillStyle   = isHl ? 'rgba(31,182,224,0.5)' : 'rgba(31,182,224,0.15)';
      ctx.strokeStyle = isHl ? '#1fb6e0' : 'rgba(31,182,224,0.35)';
      ctx.lineWidth   = isHl ? 2 : 1;
      roundRect(ctx, x, 40, bw, 48, 8);
      ctx.fillStyle = isHl ? '#fff' : '#8fe6ff';
      ctx.font      = `bold ${isHl ? 16 : 14}px Inter`;
      ctx.textAlign = 'center';
      ctx.fillText(val, x + bw / 2, 70);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
      ctx.fillText(i, x + bw / 2, 100);
    });

    if (step < ops.length) {
      ctx.fillStyle = '#5ee7ff'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Next: my_list.' + ops[step], w / 2, 130);
    } else {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Lists CAN be changed after creation', w / 2, 130);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops.length) {
      hl = -1; draw();
      document.getElementById('vizStatus').textContent = 'List operations done! Lists are mutable & dynamic.';
      return;
    }
    const op = ops[step];
    if (op === 'append(60)')      { list.push(60); hl = list.length - 1; }
    else if (op === 'pop()')      { list.pop();    hl = list.length - 1; }
    else if (op === 'insert(0,5)') { list.unshift(5); hl = 0; }
    else if (op === 'reverse()')  { list.reverse(); hl = -1; }
    document.getElementById('vizStatus').textContent = `my_list.${op}  →  list now has ${list.length} items`;
    draw(); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ── Tuple (immutable) ──
function vizPyTuple(animate) {
  const { ctx, w } = setupCanvas();
  const items = [10, 20, 30, 40, 50];
  const bw = 58, gap = 10;
  const startX = (w - items.length * (bw + gap) + gap) / 2;
  let phase = 0; // 0 = normal, 1 = attempt mutation, 2 = error shown

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Python Tuple — Immutable, Fixed Sequence', w / 2, 16);
    ctx.fillStyle = '#5ee7ff'; ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('my_tuple =', 20, 68);

    const locked = phase >= 1;
    items.forEach((val, i) => {
      const x = startX + i * (bw + gap);
      ctx.fillStyle   = locked ? 'rgba(239,68,68,0.18)' : 'rgba(240,147,251,0.15)';
      ctx.strokeStyle = locked ? '#ef4444' : 'rgba(240,147,251,0.4)';
      ctx.lineWidth   = locked ? 2 : 1;
      roundRect(ctx, x, 40, bw, 48, 8);
      ctx.fillStyle = locked ? '#fca5a5' : '#5ee7ff';
      ctx.font      = 'bold 14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(val, x + bw / 2, 70);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
      ctx.fillText(i, x + bw / 2, 100);
      if (locked) {
        ctx.fillStyle = '#ef4444'; ctx.font = '14px Inter';
        ctx.fillText('', x + bw / 2, 28);
      }
    });

    if (phase === 1) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText('my_tuple[0] = 99', w / 2, 130);
    } else if (phase === 2) {
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText('TypeError: tuples do not support item assignment', w / 2, 132);
    } else {
      ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Tuples use parentheses ( ) instead of [ ]', w / 2, 130);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (phase >= 2) {
      document.getElementById('vizStatus').textContent =
        'Tuples are locked once created — use them for fixed, constant data!';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent =
      phase === 1
        ? 'Attempting to modify index 0…'
        : 'Blocked! Tuples cannot be changed after creation.';
    draw();
    vizAnimId = setTimeout(next, animSpeed * 1.3);
  }
  draw(); setTimeout(next, 500);
}

// ── Python Loops & Conditions (variant dispatcher) ──
function vizPyLoops(animate) {
  const variant = currentVizVariant || 'for';
  if (variant === 'while')  return vizPyLoopsWhile(animate);
  if (variant === 'ifelse') return vizPyLoopsIfElse(animate);
  if (variant === 'break')  return vizPyLoopsBreak(animate);
  return vizPyLoopsFor(animate);
}

// ── for loop ──
function vizPyLoopsFor(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2, total = 6;
  let current = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('for i in range(6): — Loop Iteration', cx, 16);

    const bw2 = Math.min(360, w - 60), bx = cx - bw2 / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.strokeStyle = 'rgba(31,182,224,0.3)'; ctx.lineWidth = 1;
    roundRect(ctx, bx, 26, bw2, 30, 6);
    ctx.fillStyle = '#8fe6ff'; ctx.font = '13px "Courier New", monospace'; ctx.textAlign = 'center';
    ctx.fillText(`for i in range(${total}):  print(i)`, cx, 46);

    const r = 22, spacing = Math.min(50, (w - 80) / total);
    const startX2 = cx - (total * spacing) / 2 + spacing / 2;
    for (let i = 0; i < total; i++) {
      const x = startX2 + i * spacing, hl = i < current;
      ctx.fillStyle   = hl ? '#1fb6e0' : 'rgba(255,255,255,0.05)';
      ctx.strokeStyle = hl ? '#8fe6ff' : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      ctx.beginPath(); ctx.arc(x, 105, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hl ? '#fff' : '#475569';
      ctx.font      = 'bold 14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(i, x, 110);
    }

    const pct = current / total;
    const pw = Math.min(360, w - 60), px = cx - pw / 2;
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    roundRect(ctx, px, 148, pw, 10, 5);
    ctx.fillStyle = '#1fb6e0';
    if (pct > 0) roundRect(ctx, px, 148, pw * pct, 10, 5);

    ctx.fillStyle = '#64748b'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText(`i = ${current - 1 >= 0 ? current - 1 : '—'}   |   Iterations: ${current}/${total}`, cx, 178);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (current > total) {
      document.getElementById('vizStatus').textContent = `Loop finished! Ran ${total} iterations (i = 0 to ${total - 1}).`;
      return;
    }
    document.getElementById('vizStatus').textContent =
      current < total ? `Iteration ${current + 1}: i = ${current}` : 'Loop complete ';
    draw(); current++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── while loop ──
function vizPyLoopsWhile(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  let count = 0;
  const limit = 5;

  function draw(checked, conditionTrue) {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('while count < 5: — Condition-Controlled Loop', cx, 16);

    const bw2 = Math.min(340, w - 60), bx = cx - bw2 / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.strokeStyle = 'rgba(31,182,224,0.3)'; ctx.lineWidth = 1;
    roundRect(ctx, bx, 26, bw2, 60, 6);
    ctx.fillStyle = '#8fe6ff'; ctx.font = '12px "Courier New", monospace'; ctx.textAlign = 'center';
    ctx.fillText('while count < 5:', cx, 46);
    ctx.fillText('  print(count); count += 1', cx, 64);

    // Condition diamond
    const dCx = cx, dCy = 130, dW = 130, dH = 50;
    const diamondColor = checked ? (conditionTrue ? '#43e97b' : '#ef4444') : 'rgba(255,255,255,0.1)';
    ctx.fillStyle   = checked ? diamondColor + '33' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = diamondColor;
    ctx.lineWidth   = checked ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(dCx, dCy - dH / 2);
    ctx.lineTo(dCx + dW / 2, dCy);
    ctx.lineTo(dCx, dCy + dH / 2);
    ctx.lineTo(dCx - dW / 2, dCy);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = checked ? '#fff' : '#475569';
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`count = ${count}`, dCx, dCy + 4);

    ctx.fillStyle = '#64748b'; ctx.font = '11px Inter';
    ctx.fillText(checked ? (conditionTrue ? 'condition TRUE → loop body runs' : 'condition FALSE → loop exits') : 'evaluating condition…', cx, 200);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(false, false); return; }
  let phase = 'check';
  function next() {
    if (count >= limit && phase === 'check') {
      draw(true, false);
      document.getElementById('vizStatus').textContent = `count (${count}) < ${limit} is False → while loop stops.`;
      return;
    }
    if (phase === 'check') {
      draw(true, true);
      document.getElementById('vizStatus').textContent = `Check: count (${count}) < ${limit} → True, run body`;
      phase = 'body';
    } else {
      document.getElementById('vizStatus').textContent = `print(${count}); count += 1 → count is now ${count + 1}`;
      count++;
      draw(false, false);
      phase = 'check';
    }
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(false, false); setTimeout(next, 400);
}

// ── if-else ──
function vizPyLoopsIfElse(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const tests = [3, -2, 0, 8];
  let step = 0;

  function draw(idx, branch) {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('if-elif-else — Branching Logic', cx, 16);

    const bw2 = Math.min(320, w - 60), bx = cx - bw2 / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.strokeStyle = 'rgba(31,182,224,0.3)'; ctx.lineWidth = 1;
    roundRect(ctx, bx, 26, bw2, 76, 6);
    ctx.fillStyle = '#8fe6ff'; ctx.font = '11px "Courier New", monospace'; ctx.textAlign = 'left';
    const lines2 = ['if n > 0:', '  print("positive")', 'elif n == 0:', '  print("zero")', 'else:', '  print("negative")'];
    lines2.forEach((l, i) => ctx.fillText(l, bx + 16, 42 + i * 12));

    // Current value box
    const vx = cx, vy = 130;
    ctx.fillStyle = 'rgba(31,182,224,0.15)'; ctx.strokeStyle = '#1fb6e0'; ctx.lineWidth = 1.5;
    roundRect(ctx, vx - 50, vy - 18, 100, 36, 8);
    ctx.fillStyle = '#8fe6ff'; ctx.font = 'bold 14px Inter'; ctx.textAlign = 'center';
    ctx.fillText(idx >= 0 ? `n = ${tests[idx]}` : 'n = ?', vx, vy + 5);

    // Branch result
    if (branch) {
      const colorMap = { positive: '#43e97b', zero: '#f9ca24', negative: '#ef4444' };
      ctx.fillStyle = colorMap[branch] + '33';
      ctx.strokeStyle = colorMap[branch];
      ctx.lineWidth = 2;
      roundRect(ctx, cx - 90, 175, 180, 36, 8);
      ctx.fillStyle = colorMap[branch]; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText(`→ "${branch}"`, cx, 197);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(-1, null); return; }
  function branchFor(n) { return n > 0 ? 'positive' : n === 0 ? 'zero' : 'negative'; }
  function next() {
    if (step >= tests.length) {
      document.getElementById('vizStatus').textContent = 'if-elif-else complete! Only one branch runs per check.';
      return;
    }
    const n = tests[step], branch = branchFor(n);
    document.getElementById('vizStatus').textContent = `n = ${n}  →  branch taken: "${branch}"`;
    draw(step, branch);
    step++;
    vizAnimId = setTimeout(next, animSpeed * 1.4);
  }
  draw(-1, null); setTimeout(next, 400);
}

// ── break ──
function vizPyLoopsBreak(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2, total = 8, breakAt = 4;
  let current = 0, broke = false;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('break — Exit the loop early', cx, 16);

    const bw2 = Math.min(360, w - 60), bx = cx - bw2 / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.strokeStyle = 'rgba(31,182,224,0.3)'; ctx.lineWidth = 1;
    roundRect(ctx, bx, 26, bw2, 46, 6);
    ctx.fillStyle = '#8fe6ff'; ctx.font = '12px "Courier New", monospace'; ctx.textAlign = 'center';
    ctx.fillText('for i in range(8):', cx, 44);
    ctx.fillText(`  if i == ${breakAt}: break`, cx, 60);

    const r = 18, spacing = Math.min(42, (w - 80) / total);
    const startX2 = cx - (total * spacing) / 2 + spacing / 2;
    for (let i = 0; i < total; i++) {
      const x = startX2 + i * spacing;
      const visited = i < current;
      const isBreakPoint = i === breakAt;
      let fill = 'rgba(255,255,255,0.05)', stroke = 'rgba(255,255,255,0.1)', txt = '#475569';
      if (visited) {
        if (isBreakPoint && broke) { fill = 'rgba(239,68,68,0.4)'; stroke = '#ef4444'; txt = '#fff'; }
        else { fill = 'rgba(31,182,224,0.5)'; stroke = '#8fe6ff'; txt = '#fff'; }
      }
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = visited ? 2 : 1;
      ctx.beginPath(); ctx.arc(x, 110, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = txt; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText(i, x, 114);
      if (i > current) { ctx.fillStyle = '#334155'; ctx.fillText('skipped', x, 140); }
    }
    if (broke) {
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText(`break triggered at i = ${breakAt}!`, cx, 180);
      ctx.fillStyle = '#64748b'; ctx.font = '11px Inter';
      ctx.fillText(`Remaining values ${breakAt + 1}–${total - 1} never run.`, cx, 198);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (broke) {
      document.getElementById('vizStatus').textContent = `break exits the loop instantly — i never reached ${total - 1}.`;
      return;
    }
    if (current === breakAt) {
      broke = true;
      document.getElementById('vizStatus').textContent = `i == ${breakAt} → break! Exiting loop immediately.`;
      draw();
      return;
    }
    document.getElementById('vizStatus').textContent = `i = ${current}: condition false, continue looping…`;
    draw(); current++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Python OOP ──
function vizPyOOP(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const classBox = { x: cx - 200, y: 20, w: 180, h: 130, label: 'class Dog:' };
  const objBox   = { x: cx + 20,  y: 20, w: 180, h: 130, label: 'my_dog = Dog(...)' };
  const steps2 = [
    { label: 'Class Definition',  target: 'class' },
    { label: 'Constructor __init__', target: 'class' },
    { label: 'Create Object',     target: 'obj' },
    { label: 'Call Method',       target: 'both' },
  ];
  let step = 0;

  function draw(phase) {
    ctx.clearRect(0, 0, w, 230);
    // Class box
    const clsHl = phase === 'class' || phase === 'both';
    ctx.fillStyle   = clsHl ? 'rgba(31,182,224,0.25)' : 'rgba(31,182,224,0.08)';
    ctx.strokeStyle = clsHl ? '#1fb6e0' : 'rgba(31,182,224,0.3)';
    ctx.lineWidth   = clsHl ? 2 : 1;
    roundRect(ctx, classBox.x, classBox.y, classBox.w, classBox.h, 10);
    ctx.fillStyle = clsHl ? '#8fe6ff' : '#475569';
    ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('class Dog:', classBox.x + classBox.w / 2, classBox.y + 24);
    ctx.fillStyle = '#64748b'; ctx.font = '11px "Courier New"';
    ['  def __init__(self,name):', '    self.name = name', '  def bark(self):', '    return "Woof!"'].forEach((line, i) => {
      ctx.fillText(line, classBox.x + classBox.w / 2, classBox.y + 46 + i * 18);
    });

    // Object box
    const objHl = phase === 'obj' || phase === 'both';
    ctx.fillStyle   = objHl ? 'rgba(67,233,123,0.2)' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = objHl ? '#43e97b' : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = objHl ? 2 : 1;
    roundRect(ctx, objBox.x, objBox.y, objBox.w, objBox.h, 10);
    ctx.fillStyle = objHl ? '#43e97b' : '#475569';
    ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('my_dog = Dog("Rex")', objBox.x + objBox.w / 2, objBox.y + 24);
    ctx.fillStyle = '#64748b'; ctx.font = '11px Inter';
    ['Instance of Dog', 'name = "Rex"', '.bark() → "Woof!"'].forEach((line, i) => {
      ctx.fillStyle = objHl ? '#8fe6ff' : '#475569';
      ctx.fillText(line, objBox.x + objBox.w / 2, objBox.y + 50 + i * 22);
    });

    // Arrow between
    if (phase === 'both' || phase === 'obj') {
      ctx.strokeStyle = '#43e97b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(classBox.x + classBox.w, classBox.y + 65);
      ctx.lineTo(objBox.x, objBox.y + 65); ctx.stroke();
      arrowHead(ctx, objBox.x, objBox.y + 65, '#43e97b');
      ctx.fillStyle = '#43e97b'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
      ctx.fillText('instantiates', cx, classBox.y + 58);
    }

    // Labels
    ctx.fillStyle = '#1fb6e0'; ctx.font = 'bold 11px Inter';
    ctx.fillText('BLUEPRINT', classBox.x + classBox.w / 2, classBox.y + classBox.h + 16);
    ctx.fillStyle = '#43e97b';
    ctx.fillText('OBJECT (Instance)', objBox.x + objBox.w / 2, objBox.y + objBox.h + 16);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw('none'); return; }
  const phases = ['class', 'class', 'obj', 'both'];
  const msgs2  = [
    'Step 1: Define the class — it\'s a blueprint',
    'Step 2: __init__ is the constructor (runs on creation)',
    'Step 3: Create an object → my_dog = Dog("Rex")',
    'Step 4: Call method → my_dog.bark() = "Woof!"',
  ];
  function next() {
    if (step >= steps2.length) {
      document.getElementById('vizStatus').textContent = 'OOP complete! Class = blueprint, Object = instance.';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs2[step];
    draw(phases[step]); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw('none'); setTimeout(next, 400);
}

// ── Python File I/O (variant dispatcher) ──
function vizPyFileIO(animate) {
  const variant = currentVizVariant || 'write';
  if (variant === 'read')   return vizPyFileRead(animate);
  if (variant === 'append') return vizPyFileAppend(animate);
  return vizPyFileWrite(animate);
}

function drawFileOpsTimeline(ctx, w, cx, title, ops2, step, fileContentBefore, fileContentAfter, showAfter) {
  ctx.clearRect(0, 0, w, 230);
  ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
  ctx.fillText(title, cx, 16);

  // File icon + content preview
  ctx.font = '34px serif'; ctx.fillText('', cx - 150, 60);
  ctx.fillStyle = '#334155'; ctx.font = '10px "Courier New"'; ctx.textAlign = 'left';
  const content = showAfter ? fileContentAfter : fileContentBefore;
  content.forEach((line, i) => ctx.fillText(line, cx - 195, 75 + i * 13));

  // Current operation box
  if (step > 0 && step <= ops2.length) {
    const op = ops2[step - 1];
    ctx.fillStyle   = op.color + '33';
    ctx.strokeStyle = op.color;
    ctx.lineWidth   = 2;
    const bw2 = Math.min(280, w - 220), bx = cx + 10;
    roundRect(ctx, bx, 36, bw2, 50, 8);
    ctx.fillStyle = op.color; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText(op.label, bx + bw2 / 2, 58);
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
    ctx.fillText(`${op.icon}  ${op.desc}`, bx + bw2 / 2, 76);
  }

  // Step progress dots
  const dotR = 8, totalW = ops2.length * 42, startX3 = cx - totalW / 2;
  ops2.forEach((op, i) => {
    const x = startX3 + i * 42, done = i < step;
    ctx.fillStyle   = done ? op.color : 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = done ? op.color : 'rgba(255,255,255,0.15)';
    ctx.lineWidth   = 1;
    ctx.beginPath(); ctx.arc(x, 190, dotR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (i < ops2.length - 1) {
      ctx.strokeStyle = done ? op.color : 'rgba(255,255,255,0.1)';
      ctx.beginPath(); ctx.moveTo(x + dotR, 190); ctx.lineTo(x + 42 - dotR, 190); ctx.stroke();
    }
  });
  ctx.textAlign = 'left';
}

// ── Write Mode ("w") ──
function vizPyFileWrite(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const ops2 = [
    { label: 'open("data.txt", "w")', color: '#f9ca24', icon: '', desc: 'Creates file (or wipes existing!)' },
    { label: 'file.write("Hello!")',  color: '#1fb6e0', icon: '', desc: 'Writes data to the file' },
    { label: 'file.close()',          color: '#5ee7ff', icon: '', desc: 'Saves & closes the file' },
  ];
  let step = 0;
  const before = ['(file did not exist', ' or had old content)'];
  const after   = ['Hello!'];

  function draw() {
    drawFileOpsTimeline(ctx, w, cx, 'Write Mode "w" — creates new / overwrites file', ops2, step, before, after, step >= 2);
    if (step >= 2) {
      ctx.fillStyle = '#ef4444'; ctx.font = '10px Inter'; ctx.textAlign = 'left';
      ctx.fillText('"w" erases old content!', cx - 195, 120);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops2.length) {
      document.getElementById('vizStatus').textContent = 'Write mode complete! "w" overwrites — use "a" to keep old data.';
      return;
    }
    document.getElementById('vizStatus').textContent = `${ops2[step].icon} ${ops2[step].desc}: ${ops2[step].label}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Read Mode ("r") ──
function vizPyFileRead(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const ops2 = [
    { label: 'open("data.txt", "r")', color: '#43e97b', icon: '', desc: 'Opens file for reading only' },
    { label: 'file.read()',           color: '#4facfe', icon: '', desc: 'Reads entire file as a string' },
    { label: 'file.close()',          color: '#5ee7ff', icon: '', desc: 'Closes the file' },
  ];
  let step = 0;
  const fileLines = ['Hello!', 'Welcome to Python.'];

  function draw() {
    drawFileOpsTimeline(ctx, w, cx, 'Read Mode "r" — reads existing file content', ops2, step, fileLines, fileLines, false);
    if (step >= 2) {
      ctx.fillStyle = '#4facfe'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      ctx.fillText('→ Returned: "Hello!\\nWelcome to Python."', cx, 165);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops2.length) {
      document.getElementById('vizStatus').textContent = 'Read complete! "r" requires the file to already exist.';
      return;
    }
    document.getElementById('vizStatus').textContent = `${ops2[step].icon} ${ops2[step].desc}: ${ops2[step].label}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Append Mode ("a") ──
function vizPyFileAppend(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const ops2 = [
    { label: 'open("data.txt", "a")',    color: '#f9ca24', icon: '', desc: 'Opens file, cursor at the end' },
    { label: 'file.write("More text!")', color: '#1fb6e0', icon: '', desc: 'Adds new content at the end' },
    { label: 'file.close()',             color: '#5ee7ff', icon: '', desc: 'Saves & closes the file' },
  ];
  let step = 0;
  const before = ['Hello!'];
  const after   = ['Hello!', 'More text!'];

  function draw() {
    drawFileOpsTimeline(ctx, w, cx, 'Append Mode "a" — adds to the end, keeps old data', ops2, step, before, after, step >= 2);
    if (step >= 2) {
      ctx.fillStyle = '#43e97b'; ctx.font = '10px Inter'; ctx.textAlign = 'left';
      ctx.fillText('Old content preserved!', cx - 195, 110);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops2.length) {
      document.getElementById('vizStatus').textContent = 'Append complete! "a" keeps existing data and adds to the end.';
      return;
    }
    document.getElementById('vizStatus').textContent = `${ops2[step].icon} ${ops2[step].desc}: ${ops2[step].label}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  JAVA VISUALIZATIONS
// ══════════════════════════════════════════════

// ── Java Basics ──
function vizJavaBasics(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const vars = [
    { type: 'int',     name: 'age',    value: '25',      color: '#1fb6e0' },
    { type: 'double',  name: 'price',  value: '9.99',    color: '#43e97b' },
    { type: 'String',  name: 'name',   value: '"Alice"', color: '#5ee7ff' },
    { type: 'boolean', name: 'active', value: 'true',    color: '#f9ca24' },
  ];
  let step = 0, activeIdx = -1;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Java Primitive & Reference Types — Strongly Typed', cx, 16);

    const bw2 = Math.min(150, (w - 60) / vars.length - 12);
    const sx = (w - vars.length * (bw2 + 12) + 12) / 2;
    vars.forEach((v, i) => {
      const x = sx + i * (bw2 + 12), hl = i === activeIdx;
      ctx.fillStyle   = hl ? v.color + '44' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? v.color : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 28, bw2, 140, 10);
      // Type
      ctx.fillStyle = v.color; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(v.type, x + bw2 / 2, 52);
      // Value
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = `bold 14px Inter`;
      ctx.fillText(v.value, x + bw2 / 2, 100);
      // Name
      ctx.fillStyle = '#64748b'; ctx.font = '11px "Courier New"';
      ctx.fillText(v.name, x + bw2 / 2, 148);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= vars.length) {
      activeIdx = -1; draw();
      document.getElementById('vizStatus').textContent = 'Java is strongly typed — every variable has a declared type!';
      return;
    }
    activeIdx = step;
    document.getElementById('vizStatus').textContent =
      `${vars[step].type} ${vars[step].name} = ${vars[step].value};  ← must declare type!`;
    draw(); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Java OOP ──
// ── Java Classes & Objects (variant dispatcher) ──
function vizJavaOOP(animate) {
  const variant = currentVizVariant || 'define';
  if (variant === 'create') return vizJavaCreateObject(animate);
  return vizJavaDefineClass(animate);
}

// ── Define Class ──
function vizJavaDefineClass(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const lines = [
    { text: 'class Car {',                  color: '#1fb6e0', indent: 0 },
    { text: '  String brand;',              color: '#8fe6ff', indent: 1 },
    { text: '  Car(String b) {',            color: '#5ee7ff', indent: 1 },
    { text: '    this.brand = b; }',        color: '#8fe6ff', indent: 2 },
    { text: '  void drive() {',             color: '#43e97b', indent: 1 },
    { text: '    System.out.println(brand); } }', color: '#8fe6ff', indent: 2 },
    { text: 'Car c = new Car("Toyota");',   color: '#f9ca24', indent: 0 },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
    ctx.fillText('Java Class Definition', 20, 16);
    lines.forEach((line, i) => {
      const hl = animate && i < step;
      ctx.fillStyle = hl ? line.color : '#334155';
      ctx.font = `${hl ? 'bold' : '500'} 12px "Courier New"`;
      ctx.fillText(line.text, 24 + line.indent * 10, 38 + i * 26);
    });
  }

  if (!animate) { draw(); return; }
  const msgs3 = [
    'class keyword defines the blueprint',
    'Fields store the object\'s state',
    'Constructor has same name as class',
    'this.brand refers to the current object',
    'Methods define behaviour',
    'Method body — System.out prints output',
    'new keyword creates an object instance!',
  ];
  function next() {
    if (step >= lines.length) {
      document.getElementById('vizStatus').textContent = 'Java OOP: class → constructor → method → new object!';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs3[step];
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Create Object (multiple instances from one class) ──
function vizJavaCreateObject(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const classDef = { x: cx - 90, y: 16, w: 180, h: 64 };
  const objects = [
    { brand: 'Toyota', color: '#43e97b', x: cx - 220, y: 130 },
    { brand: 'Honda',  color: '#5ee7ff', x: cx - 60,  y: 130 },
    { brand: 'Tesla',  color: '#4facfe', x: cx + 100, y: 130 },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    // class box
    ctx.fillStyle = 'rgba(31,182,224,0.15)'; ctx.strokeStyle = '#1fb6e0'; ctx.lineWidth = 1.5;
    roundRect(ctx, classDef.x, classDef.y, classDef.w, classDef.h, 8);
    ctx.fillStyle = '#8fe6ff'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('class Car { String brand; }', cx, classDef.y + 26);
    ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
    ctx.fillText('ONE blueprint', cx, classDef.y + 46);

    objects.forEach((obj, i) => {
      const hl = animate && i < step;
      const bw2 = 130;
      ctx.fillStyle   = hl ? obj.color + '33' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? obj.color : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, obj.x, obj.y, bw2, 60, 8);
      ctx.fillStyle = hl ? obj.color : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`new Car("${obj.brand}")`, obj.x + bw2 / 2, obj.y + 22);
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px Inter';
      ctx.fillText(`brand = "${obj.brand}"`, obj.x + bw2 / 2, obj.y + 42);
      if (hl) {
        ctx.strokeStyle = obj.color; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cx, classDef.y + classDef.h);
        ctx.lineTo(obj.x + bw2 / 2, obj.y); ctx.stroke();
      }
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs3b = [
    'new Car("Toyota") — first independent object created',
    'new Car("Honda") — second object, separate memory & state',
    'new Car("Tesla") — third object, same blueprint, different data',
  ];
  function next() {
    if (step >= objects.length) {
      document.getElementById('vizStatus').textContent =
        'One class, many objects — each has its own copy of the fields!';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs3b[step];
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ── Java Inheritance ──
// ── Java Inheritance (variant dispatcher) ──
function vizJavaInherit(animate) {
  const variant = currentVizVariant || 'single';
  if (variant === 'override') return vizJavaOverride(animate);
  return vizJavaInheritSingle(animate);
}

// ── Single Inheritance ──
function vizJavaInheritSingle(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const parent = { x: cx - 110, y: 20,  w: 220, h: 70, label: 'class Animal',  sub: ['String name;', 'void eat() { ... }'], color: '#1fb6e0' };
  const child  = { x: cx - 95,  y: 140, w: 190, h: 60, label: 'class Dog extends Animal', sub: ['void bark() { ... }'],     color: '#43e97b' };
  let step = 0;

  function drawBox(box, hl) {
    ctx.fillStyle   = hl ? box.color + '33' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = hl ? box.color : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = hl ? 2 : 1;
    roundRect(ctx, box.x, box.y, box.w, box.h, 8);
    ctx.fillStyle = hl ? box.color : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText(box.label, box.x + box.w / 2, box.y + 20);
    box.sub.forEach((s, i) => {
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px "Courier New"';
      ctx.fillText(s, box.x + box.w / 2, box.y + 36 + i * 16);
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    const hl0 = step >= 1, hl1 = step >= 2;
    drawBox(parent, hl0);
    drawBox(child, hl1);
    if (hl1) {
      ctx.strokeStyle = '#43e97b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx, child.y); ctx.lineTo(cx, parent.y + parent.h); ctx.stroke();
      ctx.fillStyle = '#43e97b'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
      ctx.fillText('extends', cx + 36, 118);
    }
    if (hl1) {
      ctx.fillStyle = '#94a3b8'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Dog now has BOTH name & eat() (inherited) PLUS bark() (its own)', cx, 215);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs4 = [
    'Parent class Animal defines shared fields and methods',
    'class Dog extends Animal — inherits name and eat()!',
  ];
  function next() {
    if (step >= 2) {
      document.getElementById('vizStatus').textContent = 'Single inheritance: one child reuses one parent\'s code via extends!';
      return;
    }
    step++;
    document.getElementById('vizStatus').textContent = msgs4[step - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Method Overriding ──
function vizJavaOverride(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const parent = { x: cx - 110, y: 16, w: 220, h: 56, label: 'class Animal', sub: ['void makeSound() { print("...") }'], color: '#1fb6e0' };
  const child  = { x: cx - 110, y: 120, w: 220, h: 70, label: 'class Dog extends Animal', sub: ['@Override', 'void makeSound() { print("Woof!") }'], color: '#43e97b' };
  let phase = 0;

  function drawBox(box, hl, accent) {
    ctx.fillStyle   = hl ? (accent || box.color) + '33' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = hl ? (accent || box.color) : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = hl ? 2 : 1;
    roundRect(ctx, box.x, box.y, box.w, box.h, 8);
    ctx.fillStyle = hl ? (accent || box.color) : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText(box.label, box.x + box.w / 2, box.y + 20);
    box.sub.forEach((s, i) => {
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px "Courier New"';
      ctx.fillText(s, box.x + box.w / 2, box.y + 38 + i * 16);
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    drawBox(parent, phase >= 1, '#1fb6e0');
    drawBox(child, phase >= 2, '#43e97b');
    if (phase >= 3) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText('Animal a = new Dog();  a.makeSound();', cx, 210);
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 11px Inter';
      ctx.fillText('→ prints "Woof!" — Dog\'s version runs, not Animal\'s!', cx, 226);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs4b = [
    'Parent defines a generic makeSound() method',
    '@Override — Dog provides its OWN version of makeSound()',
    'Same method signature, different behavior — that\'s overriding!',
  ];
  function next() {
    if (phase >= 3) {
      document.getElementById('vizStatus').textContent =
        'Overriding: child redefines a parent method — chosen at runtime!';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent = msgs4b[phase - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Java Exception Handling ──
function vizJavaExcept(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const blocks = [
    { label: 'try {',            sub: '  int x = 10 / 0;', color: '#1fb6e0', y: 20  },
    { label: '} catch (Exception e) {', sub: '  System.out.println(e);', color: '#ef4444', y: 90  },
    { label: '} finally {',      sub: '  System.out.println("done");', color: '#43e97b', y: 160 },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Java Exception Handling — try / catch / finally', cx, 14);
    const bw2 = Math.min(400, w - 60), bx = cx - bw2 / 2;
    blocks.forEach((b, i) => {
      const hl = animate && i < step;
      ctx.fillStyle   = hl ? b.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? b.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx, b.y, bw2, 60, 8);
      ctx.fillStyle = hl ? b.color : '#475569'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(b.label, bx + 14, b.y + 22);
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '11px "Courier New"';
      ctx.fillText(b.sub, bx + 14, b.y + 44);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs5 = [
    'try block — code that might throw an exception',
    'catch block — handles the exception if thrown',
    'finally block — ALWAYS runs, exception or not!',
  ];
  function next() {
    if (step >= blocks.length) {
      document.getElementById('vizStatus').textContent = 'try → catch → finally. finally always runs!';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs5[step];
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Java Collections ──
function vizJavaCollect(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const items2 = ['Apple', 'Banana', 'Cherry', 'Date'];
  const map2   = [['name', '"Alice"'], ['age', '25'], ['city', '"NY"']];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Java Collections — ArrayList & HashMap', cx, 14);

    // ArrayList
    ctx.fillStyle = '#1fb6e0'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'left';
    ctx.fillText('ArrayList<String>', 20, 35);
    items2.forEach((item, i) => {
      const hl = animate && i < step;
      const bw2 = 90, bx2 = 20 + i * 98;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.4)' : 'rgba(31,182,224,0.1)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.25)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx2, 44, bw2, 36, 6);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = `${hl ? 'bold' : '500'} 11px Inter`; ctx.textAlign = 'center';
      ctx.fillText(item, bx2 + bw2 / 2, 66);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
      ctx.fillText(i, bx2 + bw2 / 2, 90);
    });

    // HashMap
    ctx.fillStyle = '#43e97b'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'left';
    ctx.fillText('HashMap<String, Object>', 20, 118);
    map2.forEach(([k, v], i) => {
      const hl = animate && i + items2.length < step + items2.length && step > items2.length + i - 1;
      const by2 = 126 + i * 32;
      const kbw = 80, vbw = 100, gap2 = 8, bx3 = 20;
      ctx.fillStyle   = hl ? 'rgba(67,233,123,0.25)' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? '#43e97b' : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx3, by2, kbw, 24, 4);
      ctx.fillStyle = hl ? '#43e97b' : '#475569'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`"${k}"`, bx3 + kbw / 2, by2 + 16);
      ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
      ctx.fillText('→', bx3 + kbw + 3, by2 + 16);
      ctx.fillStyle   = hl ? 'rgba(67,233,123,0.25)' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? '#43e97b' : 'rgba(255,255,255,0.08)';
      roundRect(ctx, bx3 + kbw + gap2 + 14, by2, vbw, 24, 4);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(v, bx3 + kbw + gap2 + 14 + vbw / 2, by2 + 16);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= items2.length + map2.length) {
      document.getElementById('vizStatus').textContent = 'Collections: ArrayList = ordered list, HashMap = key-value pairs!';
      return;
    }
    if (step < items2.length)
      document.getElementById('vizStatus').textContent = `ArrayList.add("${items2[step]}") at index ${step}`;
    else
      document.getElementById('vizStatus').textContent = `HashMap.put("${map2[step - items2.length][0]}", ${map2[step - items2.length][1]})`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  OOP VISUALIZATIONS
// ══════════════════════════════════════════════

// ── OOP Classes & Objects ──
function vizOopClasses(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const classItems  = ['Fields (state)', 'Methods (behavior)', 'Constructor'];
  const objectItems = ['name = "Rex"', 'age = 3', 'bark() → "Woof!"'];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    // Class box
    const bw2 = Math.min(200, w / 2 - 30), bx1 = cx - bw2 - 20;
    ctx.fillStyle   = step >= 1 ? 'rgba(31,182,224,0.2)' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = step >= 1 ? '#1fb6e0' : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = step >= 1 ? 2 : 1;
    roundRect(ctx, bx1, 20, bw2, 150, 10);
    ctx.fillStyle = '#1fb6e0'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
    ctx.fillText('CLASS (Blueprint)', bx1 + bw2 / 2, 42);
    ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
    ctx.fillText('— — — — — — — —', bx1 + bw2 / 2, 58);
    classItems.forEach((item, i) => {
      ctx.fillStyle = step >= 1 ? '#8fe6ff' : '#334155'; ctx.font = '11px Inter';
      ctx.fillText('• ' + item, bx1 + bw2 / 2, 78 + i * 22);
    });

    // Object box
    const bx2 = cx + 20;
    ctx.fillStyle   = step >= 2 ? 'rgba(67,233,123,0.2)' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = step >= 2 ? '#43e97b' : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = step >= 2 ? 2 : 1;
    roundRect(ctx, bx2, 20, bw2, 150, 10);
    ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
    ctx.fillText('OBJECT (Instance)', bx2 + bw2 / 2, 42);
    ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
    ctx.fillText('— — — — — — — —', bx2 + bw2 / 2, 58);
    objectItems.forEach((item, i) => {
      ctx.fillStyle = step >= 2 ? '#8fe6ff' : '#334155'; ctx.font = '11px Inter';
      ctx.fillText(item, bx2 + bw2 / 2, 78 + i * 22);
    });

    // Arrow
    if (step >= 3) {
      ctx.strokeStyle = '#f9ca24'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx1 + bw2, 95); ctx.lineTo(bx2, 95); ctx.stroke();
      arrowHead(ctx, bx2, 95, '#f9ca24');
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 10px Inter'; ctx.textAlign = 'center';
      ctx.fillText('new Dog()', cx, 87);
      ctx.fillText('instantiates', cx, 110);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs6 = [
    'A Class is a blueprint — defines structure',
    'An Object is created from the class blueprint',
    'new keyword instantiates the object!',
  ];
  function next() {
    if (step >= 3) {
      document.getElementById('vizStatus').textContent = 'Class = blueprint, Object = real instance with actual data!';
      return;
    }
    step++;
    document.getElementById('vizStatus').textContent = msgs6[step - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── OOP Inheritance (variant dispatcher) ──
function vizOopInherit(animate) {
  const variant = currentVizVariant || 'single';
  if (variant === 'multiple') return vizOopInheritMultiple(animate);
  return vizJavaInheritSingle(animate); // reuse the generic single-inheritance visual
}

// ── Multiple Children (one parent, several subclasses) ──
function vizOopInheritMultiple(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const parent = { x: cx - 110, y: 16, w: 220, h: 64, label: 'class Animal', sub: ['String name;', 'void eat() { ... }'], color: '#1fb6e0' };
  const child1 = { x: cx - 235, y: 130, w: 175, h: 60, label: 'class Dog extends Animal', sub: ['void bark() { ... }'], color: '#43e97b' };
  const child2 = { x: cx - 40,  y: 130, w: 175, h: 60, label: 'class Cat extends Animal', sub: ['void meow() { ... }'], color: '#5ee7ff' };
  const child3 = { x: cx + 155, y: 130, w: 175, h: 60, label: 'class Bird extends Animal', sub: ['void fly() { ... }'], color: '#f9ca24' };
  let step = 0;

  function drawBox(box, hl) {
    ctx.fillStyle   = hl ? box.color + '33' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = hl ? box.color : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = hl ? 2 : 1;
    roundRect(ctx, box.x, box.y, box.w, box.h, 8);
    ctx.fillStyle = hl ? box.color : '#475569'; ctx.font = 'bold 10px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText(box.label, box.x + box.w / 2, box.y + 18);
    box.sub.forEach((s, i) => {
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '9px "Courier New"';
      ctx.fillText(s, box.x + box.w / 2, box.y + 34 + i * 14);
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    const hl0 = step >= 1;
    drawBox(parent, hl0);
    [child1, child2, child3].forEach((c, i) => {
      const hl = step >= i + 2;
      drawBox(c, hl);
      if (hl) {
        ctx.strokeStyle = c.color; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(c.x + c.w / 2, c.y); ctx.lineTo(cx, parent.y + parent.h); ctx.stroke();
      }
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs4c = [
    'Parent class Animal — shared by ALL subclasses',
    'class Dog extends Animal',
    'class Cat extends Animal',
    'class Bird extends Animal',
  ];
  function next() {
    if (step >= 4) {
      document.getElementById('vizStatus').textContent =
        'One parent, many children — each inherits the same base, adds its own behavior!';
      return;
    }
    step++;
    document.getElementById('vizStatus').textContent = msgs4c[step - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── OOP Polymorphism ──
// ── OOP Polymorphism (variant dispatcher) ──
function vizOopPoly(animate) {
  const variant = currentVizVariant || 'override';
  if (variant === 'overload') return vizOopOverloading(animate);
  return vizOopOverriding(animate);
}

// ── Overloading (same name, different parameters) ──
function vizOopOverloading(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const calls = [
    { sig: 'add(int a, int b)',           call: 'add(2, 3)',      result: '5',   color: '#1fb6e0' },
    { sig: 'add(int a, int b, int c)',    call: 'add(2, 3, 4)',   result: '9',   color: '#43e97b' },
    { sig: 'add(double a, double b)',     call: 'add(2.5, 3.5)',  result: '6.0', color: '#5ee7ff' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Overloading — same method name, different parameter lists', cx, 14);
    ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 11px Inter';
    ctx.fillText('class Calculator { ... }', cx, 33);

    const bw2 = Math.min(380, w - 60), bx = cx - bw2 / 2;
    calls.forEach((c, i) => {
      const y = 46 + i * 54;
      const hl = animate && i < step;
      ctx.fillStyle   = hl ? c.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? c.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx, y, bw2, 46, 8);
      ctx.fillStyle = hl ? c.color : '#475569'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(c.sig, bx + 14, y + 18);
      ctx.fillStyle = hl ? '#fff' : '#334155'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'right';
      ctx.fillText(hl ? `${c.call} → ${c.result}` : '', bx + bw2 - 14, y + 36);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= calls.length) {
      document.getElementById('vizStatus').textContent =
        'Overloading: same name, different parameters — Java picks the right one at compile time!';
      return;
    }
    document.getElementById('vizStatus').textContent =
      `${calls[step].call} → matches ${calls[step].sig} → returns ${calls[step].result}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ── Overriding (same signature, different implementation) ──
function vizOopOverriding(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const shapes = [
    { name: 'Circle',    method: 'area()',  result: 'π × r²',  color: '#1fb6e0', x: cx - 250 },
    { name: 'Rectangle', method: 'area()',  result: 'w × h',   color: '#43e97b', x: cx - 70  },
    { name: 'Triangle',  method: 'area()',  result: '½ b × h', color: '#5ee7ff', x: cx + 110 },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Overriding — same method signature, different behavior', cx, 14);

    ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 11px Inter';
    ctx.fillText('interface Shape { double area(); }', cx, 35);

    shapes.forEach((s, i) => {
      const hl = animate && i < step;
      const bw2 = 130;
      ctx.fillStyle   = hl ? s.color + '33' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? s.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, s.x, 48, bw2, 110, 10);
      ctx.fillStyle = hl ? s.color : '#475569'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText(s.name, s.x + bw2 / 2, 70);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
      ctx.fillText('@Override', s.x + bw2 / 2, 88);
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '11px "Courier New"';
      ctx.fillText(s.method, s.x + bw2 / 2, 108);
      ctx.fillStyle = hl ? '#fff' : '#475569'; ctx.font = 'bold 13px Inter';
      ctx.fillText('→ ' + s.result, s.x + bw2 / 2, 135);
    });

    if (step >= shapes.length) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Same call: shape.area() — different results! ', cx, 185);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= shapes.length) {
      document.getElementById('vizStatus').textContent = 'Overriding: one method signature, many implementations!';
      return;
    }
    document.getElementById('vizStatus').textContent =
      `${shapes[step].name}.area() → ${shapes[step].result}  (same method, different logic!)`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── OOP Encapsulation ──
// ── OOP Encapsulation (variant dispatcher) ──
function vizOopEncap(animate) {
  const variant = currentVizVariant || 'private';
  if (variant === 'getterSetter') return vizOopGetterSetter(animate);
  return vizOopPrivateFields(animate);
}

// ── Private Fields ──
function vizOopPrivateFields(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const bw2 = Math.min(340, w - 60), bx = cx - bw2 / 2;
  const layers = [
    { label: 'private String name;   // hidden inside', color: '#ef4444', y: 30 },
    { label: 'private int age;       // hidden inside',  color: '#ef4444', y: 62 },
    { label: 'public String getName() { return name; }', color: '#43e97b', y: 110 },
    { label: 'public void setAge(int a) { age = a; }',  color: '#43e97b', y: 142 },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Private Fields — hide data, expose controlled access', cx, 14);

    layers.forEach((l, i) => {
      const hl = animate && i < step;
      ctx.fillStyle   = hl ? l.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? l.color : 'rgba(255,255,255,0.07)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx, l.y, bw2, 28, 6);
      ctx.fillStyle = hl ? l.color : '#334155'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(l.label, bx + 12, l.y + 19);
    });

    if (step >= 1) {
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'right';
      ctx.fillText('private = hidden', bx + bw2, 58);
    }
    if (step >= 3) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'right';
      ctx.fillText('public getter/setter = controlled access', bx + bw2, 170);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs7 = [
    'private field — hidden from outside the class',
    'private field — only accessible inside class',
    'public getter — controlled read access',
    'public setter — controlled write access',
  ];
  function next() {
    if (step >= layers.length) {
      document.getElementById('vizStatus').textContent = 'Encapsulation: private hides data, public methods control access!';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs7[step];
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Getter/Setter Access (calling code interacting through methods) ──
function vizOopGetterSetter(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Calling Code — direct access vs getter/setter', cx, 14);

    // Blocked direct access attempt
    const blocked = phase >= 1;
    ctx.fillStyle   = blocked ? 'rgba(239,68,68,0.18)' : 'rgba(255,255,255,0.03)';
    ctx.strokeStyle = blocked ? '#ef4444' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth   = blocked ? 2 : 1;
    roundRect(ctx, cx - 180, 34, 360, 40, 8);
    ctx.fillStyle = blocked ? '#fca5a5' : '#334155'; ctx.font = '12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('account.balance = -500;   // direct field access', cx, 58);
    if (blocked) {
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 10px Inter';
      ctx.fillText('Compile error — balance is private!', cx, 86);
    }

    // Successful setter call
    const allowed = phase >= 2;
    ctx.fillStyle   = allowed ? 'rgba(67,233,123,0.18)' : 'rgba(255,255,255,0.03)';
    ctx.strokeStyle = allowed ? '#43e97b' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth   = allowed ? 2 : 1;
    roundRect(ctx, cx - 180, 110, 360, 40, 8);
    ctx.fillStyle = allowed ? '#86efac' : '#334155'; ctx.font = '12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('account.setBalance(-500);   // via setter method', cx, 134);
    if (allowed) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 10px Inter';
      ctx.fillText('setter validates: "Balance cannot be negative" → rejected safely', cx, 162);
    }

    if (phase >= 3) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Getters/setters let you add validation logic — raw fields can\'t!', cx, 195);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs7b = [
    'Attempting direct field access from outside the class…',
    'Blocked! private fields cannot be touched directly.',
    'Using setBalance() instead — goes through controlled logic.',
  ];
  function next() {
    if (phase >= 3) {
      document.getElementById('vizStatus').textContent =
        'Getters/setters protect data integrity — they can validate, log, or transform values.';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent = msgs7b[phase - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed * 1.2);
  }
  draw(); setTimeout(next, 400);
}

// ── OOP Abstraction ──
// ── OOP Abstraction (variant dispatcher) ──
function vizOopAbstract(animate) {
  const variant = currentVizVariant || 'abstractclass';
  if (variant === 'interface') return vizOopInterface(animate);
  return vizOopAbstractClass(animate);
}

// ── Abstract Class ──
function vizOopAbstractClass(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const bw2 = Math.min(260, w - 60), bx = cx - bw2 / 2;
  const abstractBox = { y: 18,  label: 'abstract class Vehicle',  methods: ['abstract void start();', 'abstract void stop();', 'void refuel() { ... }'], color: '#f9ca24' };
  const concBox1    = { x: cx - 220, y: 148, w: 170, label: 'class Car',  impl: ['start() { turn key }', 'stop() { brake }'],    color: '#1fb6e0' };
  const concBox2    = { x: cx + 50,  y: 148, w: 170, label: 'class Bike', impl: ['start() { kick }',     'stop() { brake }'],    color: '#43e97b' };
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle   = step >= 1 ? abstractBox.color + '22' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = step >= 1 ? abstractBox.color : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = step >= 1 ? 2 : 1;
    roundRect(ctx, bx, abstractBox.y, bw2, 100, 10);
    ctx.fillStyle = step >= 1 ? abstractBox.color : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('«abstract» ' + abstractBox.label, cx, abstractBox.y + 20);
    abstractBox.methods.forEach((m, i) => {
      ctx.fillStyle = step >= 1 ? (m.startsWith('abstract') ? '#5ee7ff' : '#8fe6ff') : '#334155';
      ctx.font = '10px "Courier New"';
      ctx.fillText(m, cx, abstractBox.y + 38 + i * 20);
    });

    [concBox1, concBox2].forEach((box, bi) => {
      const hl = step >= bi + 2;
      ctx.fillStyle   = hl ? box.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? box.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, box.x, box.y, box.w, 68, 8);
      ctx.fillStyle = hl ? box.color : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(box.label, box.x + box.w / 2, box.y + 18);
      box.impl.forEach((m, i) => {
        ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px "Courier New"';
        ctx.fillText(m, box.x + box.w / 2, box.y + 34 + i * 18);
      });
      if (hl) {
        ctx.strokeStyle = box.color; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(box.x + box.w / 2, box.y);
        ctx.lineTo(cx, abstractBox.y + 100); ctx.stroke();
      }
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs8 = [
    'Abstract class — cannot be instantiated directly',
    'class Car extends Vehicle, implements the abstract methods',
    'class Bike has its own implementation — abstraction in action!',
  ];
  function next() {
    if (step >= 3) {
      document.getElementById('vizStatus').textContent = 'Abstraction: hide complexity, enforce a contract via abstract!';
      return;
    }
    step++;
    document.getElementById('vizStatus').textContent = msgs8[step - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ── Interface (unrelated classes sharing a contract) ──
function vizOopInterface(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const bw2 = Math.min(260, w - 60), bx = cx - bw2 / 2;
  const iface = { y: 18, label: 'interface Flyable', methods: ['void fly();'], color: '#f9ca24' };
  const impl1 = { x: cx - 230, y: 130, w: 165, label: 'class Bird implements Flyable',     impl: ['fly() { flap wings }'],     color: '#43e97b' };
  const impl2 = { x: cx + 65,  y: 130, w: 165, label: 'class Airplane implements Flyable', impl: ['fly() { use engines }'],   color: '#4facfe' };
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle   = step >= 1 ? iface.color + '22' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = step >= 1 ? iface.color : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = step >= 1 ? 2 : 1;
    roundRect(ctx, bx, iface.y, bw2, 64, 10);
    ctx.fillStyle = step >= 1 ? iface.color : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('«interface» ' + iface.label, cx, iface.y + 22);
    ctx.fillStyle = step >= 1 ? '#5ee7ff' : '#334155'; ctx.font = '10px "Courier New"';
    ctx.fillText(iface.methods[0] + '   (no body — just a contract)', cx, iface.y + 44);

    [impl1, impl2].forEach((box, bi) => {
      const hl = step >= bi + 2;
      ctx.fillStyle   = hl ? box.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? box.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, box.x, box.y, box.w, 60, 8);
      ctx.fillStyle = hl ? box.color : '#475569'; ctx.font = 'bold 10px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(box.label, box.x + box.w / 2, box.y + 18);
      box.impl.forEach((m, i) => {
        ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px "Courier New"';
        ctx.fillText(m, box.x + box.w / 2, box.y + 36 + i * 18);
      });
      if (hl) {
        ctx.strokeStyle = box.color; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(box.x + box.w / 2, box.y);
        ctx.lineTo(cx, iface.y + 64); ctx.stroke();
        ctx.setLineDash([]);
      }
    });

    if (step >= 3) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 10px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Bird and Airplane are UNRELATED classes — interface just enforces the same contract!', cx, 210);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs8b = [
    'interface Flyable — declares a method with no implementation',
    'class Bird implements Flyable — flies by flapping wings',
    'class Airplane implements Flyable — flies completely differently!',
  ];
  function next() {
    if (step >= 3) {
      document.getElementById('vizStatus').textContent =
        'Interfaces let totally unrelated classes share a common contract!';
      return;
    }
    step++;
    document.getElementById('vizStatus').textContent = msgs8b[step - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  DATA STRUCTURES — STRINGS
// ══════════════════════════════════════════════

function vizDsStrings(animate) {
  const variant = currentVizVariant || 'operations';
  if (variant === 'chararray') return vizDsStringsCharArray(animate);
  if (variant === 'builder')   return vizDsStringsBuilder(animate);
  return vizDsStringsOperations(animate);
}

function vizDsStringsOperations(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const str = 'HELLO';
  const ops4 = [
    { label: 'length()',     result: '5',      color: '#1fb6e0' },
    { label: 'charAt(1)',    result: "'E'",    color: '#43e97b' },
    { label: 'indexOf("L")', result: '2',      color: '#5ee7ff' },
    { label: 'toLowerCase()', result: '"hello"', color: '#f9ca24' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('String Operations — common built-in methods', cx, 16);

    const bw = 44, gap = 6, sx = cx - (str.length * (bw + gap) - gap) / 2;
    str.split('').forEach((ch, i) => {
      const x = sx + i * (bw + gap);
      const hl = step >= 1 && i === 1 && step === 2;
      ctx.fillStyle   = hl ? 'rgba(67,233,123,0.4)' : 'rgba(31,182,224,0.15)';
      ctx.strokeStyle = hl ? '#43e97b' : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 32, bw, 44, 6);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = 'bold 16px Inter'; ctx.textAlign = 'center';
      ctx.fillText(ch, x + bw / 2, 60);
      ctx.fillStyle = '#475569'; ctx.font = '9px Inter';
      ctx.fillText(i, x + bw / 2, 88);
    });

    if (step > 0 && step <= ops4.length) {
      const op = ops4[step - 1];
      ctx.fillStyle   = op.color + '22';
      ctx.strokeStyle = op.color;
      ctx.lineWidth   = 2;
      roundRect(ctx, cx - 150, 110, 300, 50, 8);
      ctx.fillStyle = op.color; ctx.font = 'bold 13px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`s.${op.label}`, cx, 132);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Inter';
      ctx.fillText(`→ ${op.result}`, cx, 152);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops4.length) {
      document.getElementById('vizStatus').textContent = 'Strings have many built-in methods for inspection and transformation!';
      return;
    }
    document.getElementById('vizStatus').textContent = `s.${ops4[step].label} → ${ops4[step].result}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizDsStringsCharArray(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const str = 'CODE';
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('char[] arr = s.toCharArray();', cx, 16);

    const bw = 56, gap = 10, sx = cx - (str.length * (bw + gap) - gap) / 2;
    str.split('').forEach((ch, i) => {
      const x = sx + i * (bw + gap), hl = i === step;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.5)' : 'rgba(31,182,224,0.15)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 40, bw, 54, 8);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = 'bold 18px Inter'; ctx.textAlign = 'center';
      ctx.fillText(ch, x + bw / 2, 73);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
      ctx.fillText(`arr[${i}]`, x + bw / 2, 110);
    });

    ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
    ctx.fillText('Unlike a String, individual characters CAN be modified in a char[]', cx, 160);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= str.length) {
      document.getElementById('vizStatus').textContent =
        'char[] gives index-based mutable access — strings themselves stay immutable!';
      return;
    }
    document.getElementById('vizStatus').textContent = `arr[${step}] = '${str[step]}'`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

function vizDsStringsBuilder(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const ops5 = ['append("Hi")', 'append(" there")', 'append("!")', 'toString()'];
  let built = '', step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('StringBuilder — mutable buffer, avoids creating new strings', cx, 16);

    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.strokeStyle = 'rgba(31,182,224,0.3)'; ctx.lineWidth = 1;
    roundRect(ctx, cx - 180, 40, 360, 50, 8);
    ctx.fillStyle = '#8fe6ff'; ctx.font = 'bold 16px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText(built ? `"${built}"` : '(empty buffer)', cx, 70);

    if (step < ops5.length) {
      ctx.fillStyle = '#5ee7ff'; ctx.font = 'bold 12px Inter';
      ctx.fillText(`sb.${ops5[step]}`, cx, 120);
    }

    // Comparison note
    ctx.fillStyle = '#43e97b'; ctx.font = '10px Inter';
    ctx.fillText('No new String object created on each append — same buffer reused!', cx, 165);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops5.length) {
      document.getElementById('vizStatus').textContent =
        'StringBuilder is far more efficient than repeated string concatenation!';
      return;
    }
    const op = ops5[step];
    if (op.startsWith('append')) built += op.match(/"(.+)"/)[1];
    document.getElementById('vizStatus').textContent = `sb.${op} → buffer: "${built}"`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ══════════════════════════════════════════════
//  DATA STRUCTURES — HEAPS
// ══════════════════════════════════════════════

function vizHeaps(animate) {
  const variant = currentVizVariant || 'minheap';
  if (variant === 'maxheap') return vizHeapVariant(animate, true);
  return vizHeapVariant(animate, false);
}

function vizHeapVariant(animate, isMax) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const raw = [5, 3, 8, 1, 9, 2];
  // Build heap via simple insertion simulation (array-based, level order)
  const heapArr = [];
  function siftUp(arr, i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      const better = isMax ? arr[i] > arr[parent] : arr[i] < arr[parent];
      if (better) { [arr[i], arr[parent]] = [arr[parent], arr[i]]; i = parent; }
      else break;
    }
  }
  let step = 0;
  const positions = [
    { x: 0.5,  y: 16 }, { x: 0.30, y: 70 }, { x: 0.70, y: 70 },
    { x: 0.15, y: 124 }, { x: 0.40, y: 124 }, { x: 0.60, y: 124 }, { x: 0.85, y: 124 },
  ];

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText(`${isMax ? 'Max' : 'Min'}-Heap — building by inserting one element at a time`, cx, 14);

    // edges
    heapArr.forEach((_, i) => {
      if (i === 0) return;
      const parent = Math.floor((i - 1) / 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(positions[parent].x * w, positions[parent].y + 36);
      ctx.lineTo(positions[i].x * w, positions[i].y + 36);
      ctx.stroke();
    });
    // nodes
    heapArr.forEach((val, i) => {
      const hl = i === heapArr.length - 1;
      const color = isMax ? '#3a7dff' : '#43e97b';
      ctx.fillStyle   = hl ? color : 'rgba(31,182,224,0.18)';
      ctx.strokeStyle = hl ? color : 'rgba(31,182,224,0.35)';
      ctx.lineWidth   = hl ? 2 : 1;
      ctx.beginPath(); ctx.arc(positions[i].x * w, positions[i].y + 36, 20, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = 'bold 14px Inter'; ctx.textAlign = 'center';
      ctx.fillText(val, positions[i].x * w, positions[i].y + 41);
    });

    if (heapArr.length) {
      ctx.fillStyle = isMax ? '#3a7dff' : '#43e97b'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      ctx.fillText(`Root = ${heapArr[0]} (${isMax ? 'largest' : 'smallest'} value, always)`, cx, 190);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= raw.length) {
      document.getElementById('vizStatus').textContent =
        `${isMax ? 'Max' : 'Min'}-heap complete! Insert and remove-root both run in O(log n).`;
      return;
    }
    heapArr.push(raw[step]);
    siftUp(heapArr, heapArr.length - 1);
    document.getElementById('vizStatus').textContent =
      `Inserted ${raw[step]} → sifted up to maintain heap property`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed * 1.3);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  ALGORITHMS — RECURSION
// ══════════════════════════════════════════════

function vizRecursion(animate) {
  const variant = currentVizVariant || 'basecase';
  if (variant === 'tree') return vizRecursionTree(animate);
  if (variant === 'tail') return vizRecursionTail(animate);
  return vizRecursionBaseCase(animate);
}

// factorial(4) call-stack growth and unwind
function vizRecursionBaseCase(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const n = 4;
  let phase = 'calling', depth = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('factorial(4) — Call Stack Growth & Base Case', cx, 14);

    const frameH = 30, frameW = 220, startY = 28;
    for (let i = 0; i <= depth; i++) {
      const arg = n - i;
      const y = startY + i * (frameH + 4);
      const isBase = arg === 0 && phase !== 'calling';
      ctx.fillStyle   = isBase ? 'rgba(67,233,123,0.3)' : 'rgba(31,182,224,0.18)';
      ctx.strokeStyle = isBase ? '#43e97b' : 'rgba(31,182,224,0.4)';
      ctx.lineWidth   = 1.5;
      roundRect(ctx, cx - frameW / 2, y, frameW, frameH, 6);
      ctx.fillStyle = isBase ? '#43e97b' : '#8fe6ff'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`factorial(${arg})` + (isBase ? '  ← base case!' : ''), cx, y + 20);
    }
    if (phase === 'returning') {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 11px Inter';
      ctx.fillText('Unwinding: each call multiplies by its n and returns', cx, 215);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (phase === 'calling') {
      if (depth < n) {
        document.getElementById('vizStatus').textContent =
          `factorial(${n - depth}) calls factorial(${n - depth - 1})…`;
        depth++; draw();
        vizAnimId = setTimeout(next, animSpeed);
      } else {
        document.getElementById('vizStatus').textContent =
          'factorial(0) = 1 — base case reached! No more recursive calls.';
        phase = 'returning';
        draw();
        vizAnimId = setTimeout(next, animSpeed * 1.4);
      }
    } else if (phase === 'returning') {
      if (depth > 0) {
        document.getElementById('vizStatus').textContent =
          `factorial(${n - depth + 1}) returns ${n - depth + 1} × factorial(${n - depth})`;
        depth--; draw();
        vizAnimId = setTimeout(next, animSpeed);
      } else {
        document.getElementById('vizStatus').textContent =
          `factorial(${n}) = 24 — stack unwound completely!`;
      }
    }
  }
  draw(); setTimeout(next, 500);
}

// fibonacci(4) branching recursion tree
function vizRecursionTree(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  // Static tree layout for fib(4)
  const nodes2 = [
    { label: 'fib(4)', x: 0.5,  y: 16 },
    { label: 'fib(3)', x: 0.30, y: 64 },  { label: 'fib(2)', x: 0.70, y: 64 },
    { label: 'fib(2)', x: 0.16, y: 112 }, { label: 'fib(1)', x: 0.40, y: 112 },
    { label: 'fib(1)', x: 0.60, y: 112 }, { label: 'fib(0)', x: 0.80, y: 112 },
    { label: 'fib(1)', x: 0.08, y: 160 }, { label: 'fib(0)', x: 0.22, y: 160 },
  ];
  const edges2 = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]];
  let step = 0;
  const order = [0,1,3,7,8,4,2,5,6];

  function draw(active) {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('fib(4) — Recursion Tree (notice repeated subproblems!)', cx, 14);
    edges2.forEach(([a, b]) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(nodes2[a].x * w, nodes2[a].y + 30); ctx.lineTo(nodes2[b].x * w, nodes2[b].y + 30); ctx.stroke();
    });
    nodes2.forEach((nd, i) => {
      const hl = active.has(i);
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.5)' : 'rgba(31,182,224,0.12)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, nd.x * w - 28, nd.y + 16, 56, 26, 6);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = `${hl ? 'bold' : '500'} 10px "Courier New"`;
      ctx.textAlign = 'center';
      ctx.fillText(nd.label, nd.x * w, nd.y + 33);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(new Set()); return; }
  const active = new Set();
  function next() {
    if (step >= order.length) {
      document.getElementById('vizStatus').textContent =
        'fib(2) was computed TWICE — this is why naive recursion is O(2ⁿ). Memoization fixes this!';
      return;
    }
    active.add(order[step]);
    document.getElementById('vizStatus').textContent = `Expanding: ${nodes2[order[step]].label}`;
    draw(active); step++;
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(active); setTimeout(next, 400);
}

// Tail recursion (sum) — accumulator pattern
function vizRecursionTail(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const n = 4;
  let depth = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('sumTail(n, acc) — Tail Recursion (accumulator carries the answer)', cx, 14);

    const frameH = 30, frameW = 260, startY = 30;
    for (let i = 0; i <= depth; i++) {
      const arg = n - i;
      const acc = (n + (n - 1) + (n - 2)) - ((n - i) > 0 ? (Array.from({length: i}, (_, k) => n - k).reduce((a,b)=>a+b,0)) : 0);
      const accVal = Array.from({length: i}, (_, k) => n - k).reduce((a, b) => a + b, 0);
      const y = startY + i * (frameH + 4);
      const isLast = i === depth;
      ctx.fillStyle   = isLast ? 'rgba(67,233,123,0.25)' : 'rgba(31,182,224,0.12)';
      ctx.strokeStyle = isLast ? '#43e97b' : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = isLast ? 2 : 1;
      roundRect(ctx, cx - frameW / 2, y, frameW, frameH, 6);
      ctx.fillStyle = isLast ? '#43e97b' : '#8fe6ff'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`sumTail(${arg}, acc=${accVal})`, cx, y + 20);
    }
    ctx.fillStyle = '#f9ca24'; ctx.font = '10px Inter';
    ctx.fillText('No pending math after the call — the result is just passed along!', cx, 215);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (depth >= n) {
      document.getElementById('vizStatus').textContent =
        'Tail call! Smart compilers can reuse the SAME stack frame — no growing call stack.';
      return;
    }
    document.getElementById('vizStatus').textContent =
      `sumTail(${n - depth}, acc) → acc updated BEFORE the recursive call, then tail-calls itself`;
    depth++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ══════════════════════════════════════════════
//  PYTHON — DICTIONARIES & SETS
// ══════════════════════════════════════════════

function vizPyDictSets(animate) {
  const variant = currentVizVariant || 'dict';
  if (variant === 'set') return vizPySet(animate);
  return vizPyDict(animate);
}

function vizPyDict(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const entries = [['name', '"Alice"'], ['age', '25'], ['city', '"NY"']];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('dict — key-value pairs, O(1) average lookup', cx, 14);

    entries.forEach(([k, v], i) => {
      const hl = i < step;
      const y = 34 + i * 44;
      const kbw = 110, vbw = 130, gap = 10, bx = cx - (kbw + gap + vbw) / 2;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.3)' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, bx, y, kbw, 32, 6);
      ctx.fillStyle = hl ? '#fff' : '#475569'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`"${k}"`, bx + kbw / 2, y + 21);
      ctx.fillStyle = '#94a3b8'; ctx.font = '14px Inter';
      ctx.fillText('→', bx + kbw + gap / 2, y + 21);
      ctx.fillStyle   = hl ? 'rgba(67,233,123,0.25)' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? '#43e97b' : 'rgba(255,255,255,0.1)';
      roundRect(ctx, bx + kbw + gap, y, vbw, 32, 6);
      ctx.fillStyle = hl ? '#8fe6ff' : '#475569'; ctx.font = '12px "Courier New"';
      ctx.fillText(v, bx + kbw + gap + vbw / 2, y + 21);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= entries.length) {
      document.getElementById('vizStatus').textContent =
        'd["name"] → instant lookup via hashing, regardless of dict size!';
      return;
    }
    document.getElementById('vizStatus').textContent =
      `d["${entries[step][0]}"] = ${entries[step][1]}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 450);
}

function vizPySet(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const inputs = [3, 1, 4, 1, 5, 9, 3];
  const seen = [];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('set — automatically removes duplicates', cx, 14);

    // Input stream
    const bw = 38, gap = 6, sx = cx - (inputs.length * (bw + gap) - gap) / 2;
    inputs.forEach((val, i) => {
      const x = sx + i * (bw + gap), hl = i === step - 1;
      const isDup = i < step && seen.filter(s => s === val).length > 1;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.5)' : (i < step ? 'rgba(31,182,224,0.15)' : 'rgba(255,255,255,0.03)');
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.25)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 32, bw, 36, 6);
      ctx.fillStyle = i < step ? '#8fe6ff' : '#334155'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText(val, x + bw / 2, 55);
    });

    // Resulting set
    const unique = [...new Set(inputs.slice(0, step))];
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
    ctx.fillText('my_set =', 20, 110);
    const bw2 = 40, sx2 = 100;
    unique.forEach((val, i) => {
      const x = sx2 + i * (bw2 + 8);
      ctx.fillStyle = 'rgba(67,233,123,0.2)'; ctx.strokeStyle = '#43e97b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x + bw2/2, 130, 20, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText(val, x + bw2/2, 135);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= inputs.length) {
      const unique = [...new Set(inputs)];
      document.getElementById('vizStatus').textContent =
        `{${inputs.join(',')}} → set has only ${unique.length} unique values: {${unique.join(', ')}}`;
      return;
    }
    const val = inputs[step];
    const isDup = seen.includes(val);
    seen.push(val);
    document.getElementById('vizStatus').textContent =
      isDup ? `Adding ${val} — already in the set, ignored!` : `Adding ${val} — new, added to the set`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 450);
}

// ══════════════════════════════════════════════
//  PYTHON — STRINGS
// ══════════════════════════════════════════════

function vizPyStrings(animate) {
  const variant = currentVizVariant || 'methods';
  if (variant === 'slicing')   return vizPyStringSlicing(animate);
  if (variant === 'immutable') return vizPyStringImmutable(animate);
  return vizPyStringMethods(animate);
}

function vizPyStringMethods(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const ops6 = [
    { call: 's.upper()',    result: '"HELLO WORLD"', color: '#1fb6e0' },
    { call: 's.split(" ")', result: '["Hello","World"]', color: '#43e97b' },
    { call: 's.replace("o","0")', result: '"Hell0 W0rld"', color: '#5ee7ff' },
    { call: 's.strip()',    result: '"Hello World"', color: '#f9ca24' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('s = "Hello World"  — String Methods', cx, 16);

    ops6.forEach((op, i) => {
      const hl = i < step;
      const y = 36 + i * 46;
      ctx.fillStyle   = hl ? op.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? op.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, cx - 190, y, 380, 38, 8);
      ctx.fillStyle = hl ? op.color : '#475569'; ctx.font = '12px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(op.call, cx - 178, y + 24);
      ctx.fillStyle = hl ? '#fff' : '#334155'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'right';
      ctx.fillText(hl ? `→ ${op.result}` : '', cx + 178, y + 24);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ops6.length) {
      document.getElementById('vizStatus').textContent = 'Every method returns a NEW string — the original is never changed!';
      return;
    }
    document.getElementById('vizStatus').textContent = `${ops6[step].call} → ${ops6[step].result}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizPyStringSlicing(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const str = 'PYTHON';
  const slices = [
    { expr: 's[1:4]',  range: [1, 4], result: 'YTH' },
    { expr: 's[:3]',   range: [0, 3], result: 'PYT' },
    { expr: 's[-3:]',  range: [3, 6], result: 'HON' },
    { expr: 's[::-1]', range: [0, 6], result: 'NOHTYP', reversed: true },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('s = "PYTHON"  — Slicing s[start:stop:step]', cx, 16);

    const bw = 50, gap = 6, sx = cx - (str.length * (bw + gap) - gap) / 2;
    const cur = step < slices.length ? slices[step] : null;
    str.split('').forEach((ch, i) => {
      const x = sx + i * (bw + gap);
      const inRange = cur && !cur.reversed && i >= cur.range[0] && i < cur.range[1];
      ctx.fillStyle   = inRange ? 'rgba(67,233,123,0.4)' : 'rgba(31,182,224,0.12)';
      ctx.strokeStyle = inRange ? '#43e97b' : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = inRange ? 2 : 1;
      roundRect(ctx, x, 34, bw, 44, 6);
      ctx.fillStyle = inRange ? '#fff' : '#8fe6ff'; ctx.font = 'bold 16px Inter'; ctx.textAlign = 'center';
      ctx.fillText(ch, x + bw / 2, 62);
      ctx.fillStyle = '#475569'; ctx.font = '9px Inter';
      ctx.fillText(i, x + bw / 2, 90);
    });

    if (cur) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 13px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(cur.expr + `  →  "${cur.result}"`, cx, 130);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= slices.length) {
      document.getElementById('vizStatus').textContent = 'Slicing never modifies the original — always returns a new string!';
      return;
    }
    document.getElementById('vizStatus').textContent = `${slices[step].expr} → "${slices[step].result}"`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed * 1.2);
  }
  draw(); setTimeout(next, 500);
}

function vizPyStringImmutable(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('String Immutability', cx, 14);

    const blocked = phase >= 1;
    ctx.fillStyle   = blocked ? 'rgba(239,68,68,0.18)' : 'rgba(255,255,255,0.03)';
    ctx.strokeStyle = blocked ? '#ef4444' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth   = blocked ? 2 : 1;
    roundRect(ctx, cx - 170, 32, 340, 40, 8);
    ctx.fillStyle = blocked ? '#fca5a5' : '#334155'; ctx.font = '12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText("s[0] = 'J'   # try to mutate", cx, 56);
    if (blocked) {
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 10px Inter';
      ctx.fillText("TypeError: 'str' object does not support item assignment", cx, 82);
    }

    const allowed = phase >= 2;
    ctx.fillStyle   = allowed ? 'rgba(67,233,123,0.18)' : 'rgba(255,255,255,0.03)';
    ctx.strokeStyle = allowed ? '#43e97b' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth   = allowed ? 2 : 1;
    roundRect(ctx, cx - 170, 110, 340, 40, 8);
    ctx.fillStyle = allowed ? '#86efac' : '#334155'; ctx.font = '12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText("s = 'J' + s[1:]   # build a NEW string", cx, 134);
    if (allowed) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 10px Inter';
      ctx.fillText('s now points to a brand-new string object', cx, 160);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs11 = [
    'Attempting to change a character directly…',
    'Blocked! Strings cannot be mutated in place.',
    'Instead, build a new string and reassign the variable.',
  ];
  function next() {
    if (phase >= 3) {
      document.getElementById('vizStatus').textContent =
        'Every "modification" actually creates a brand-new string object.';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent = msgs11[phase - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed * 1.2);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  JAVA — CONTROL FLOW & LOOPS
// ══════════════════════════════════════════════

function vizJavaControl(animate) {
  const variant = currentVizVariant || 'ifelse';
  if (variant === 'loops')          return vizJavaLoops(animate);
  if (variant === 'breakcontinue')  return vizJavaBreakContinue(animate);
  return vizJavaIfElseSwitch(animate);
}

function vizJavaIfElseSwitch(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const day = 3;
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText(`switch (day) { ... }   where day = ${day}`, cx, 14);

    const cases = [
      { v: 1, label: '"Monday"' }, { v: 2, label: '"Tuesday"' },
      { v: 3, label: '"Wednesday"' }, { v: 4, label: '"Thursday"' },
    ];
    cases.forEach((c, i) => {
      const x = cx - 200 + i * 110;
      const hl = phase >= 1 && c.v === day;
      ctx.fillStyle   = hl ? 'rgba(67,233,123,0.3)' : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = hl ? '#43e97b' : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 36, 95, 50, 8);
      ctx.fillStyle = hl ? '#43e97b' : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
      ctx.fillText(`case ${c.v}:`, x + 47, 56);
      ctx.fillStyle = hl ? '#fff' : '#334155'; ctx.font = '10px "Courier New"';
      ctx.fillText(c.label, x + 47, 72);
    });

    if (phase >= 2) {
      ctx.fillStyle = '#f9ca24'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText('Matched case 3 → prints "Wednesday" → break exits switch', cx, 120);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (phase >= 2) {
      document.getElementById('vizStatus').textContent =
        'switch jumps directly to the matching case — cleaner than a long if-else chain!';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent =
      phase === 1 ? `Evaluating day == ${day}…` : `Match found at case ${day}!`;
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

function vizJavaLoops(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const loops = [
    { label: 'for (int i=0;i<3;i++)', count: 3 },
    { label: 'while (i<3)',           count: 3 },
    { label: 'do { ... } while (i<3)', count: 3 },
  ];
  let loopIdx = 0, iter = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText(loops[loopIdx].label, cx, 16);

    const r = 20, spacing = 60, startX = cx - (loops[loopIdx].count * spacing) / 2 + spacing / 2;
    for (let i = 0; i < loops[loopIdx].count; i++) {
      const x = startX + i * spacing, hl = i < iter;
      ctx.fillStyle   = hl ? '#1fb6e0' : 'rgba(255,255,255,0.05)';
      ctx.strokeStyle = hl ? '#8fe6ff' : 'rgba(255,255,255,0.1)';
      ctx.lineWidth   = hl ? 2 : 1;
      ctx.beginPath(); ctx.arc(x, 80, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hl ? '#fff' : '#475569'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
      ctx.fillText(i, x, 85);
    }
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
    ctx.fillText(`Loop ${loopIdx + 1}/3: ${loops[loopIdx].label}`, cx, 140);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (loopIdx >= loops.length) {
      document.getElementById('vizStatus').textContent =
        'for/while/do-while all repeat code — do-while always runs at least once!';
      return;
    }
    if (iter < loops[loopIdx].count) {
      document.getElementById('vizStatus').textContent = `${loops[loopIdx].label.split(' ')[0]} iteration i=${iter}`;
      iter++; draw();
      vizAnimId = setTimeout(next, animSpeed);
    } else {
      loopIdx++; iter = 0;
      draw();
      vizAnimId = setTimeout(next, animSpeed * 1.3);
    }
  }
  draw(); setTimeout(next, 400);
}

function vizJavaBreakContinue(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2, total = 6, breakAt = 4, skipAt = 2;
  let i = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText(`for (i=0;i<${total};i++) { if(i==${skipAt}) continue; if(i==${breakAt}) break; }`, cx, 14);

    const r = 18, spacing = 56, startX = cx - (total * spacing) / 2 + spacing / 2;
    for (let k = 0; k < total; k++) {
      const x = startX + k * spacing;
      let fill = 'rgba(255,255,255,0.05)', stroke = 'rgba(255,255,255,0.1)', txt = '#475569';
      if (k < i) { fill = 'rgba(31,182,224,0.5)'; stroke = '#8fe6ff'; txt = '#fff'; }
      if (k === skipAt && k <= i) { fill = 'rgba(250,204,21,0.3)'; stroke = '#facc15'; }
      if (k === breakAt && k <= i) { fill = 'rgba(239,68,68,0.3)'; stroke = '#ef4444'; }
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, 80, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = txt; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText(k, x, 85);
      if (k === skipAt) { ctx.fillStyle = '#facc15'; ctx.font = '9px Inter'; ctx.fillText('skip', x, 105); }
      if (k === breakAt) { ctx.fillStyle = '#ef4444'; ctx.font = '9px Inter'; ctx.fillText('stop', x, 105); }
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (i === skipAt) {
      document.getElementById('vizStatus').textContent = `i=${i}: continue → skip rest of body, go to next iteration`;
      i++; draw();
      vizAnimId = setTimeout(next, animSpeed);
    } else if (i === breakAt) {
      document.getElementById('vizStatus').textContent = `i=${i}: break → exit the loop immediately!`;
      draw();
    } else if (i < total) {
      document.getElementById('vizStatus').textContent = `i=${i}: normal iteration`;
      i++; draw();
      vizAnimId = setTimeout(next, animSpeed);
    } else {
      document.getElementById('vizStatus').textContent =
        'continue skips ONE iteration; break exits the WHOLE loop!';
    }
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  JAVA — METHODS
// ══════════════════════════════════════════════

function vizJavaMethods(animate) {
  const variant = currentVizVariant || 'declare';
  if (variant === 'overload')     return vizJavaMethodOverload(animate);
  if (variant === 'staticmethod') return vizJavaStaticMethod(animate);
  return vizJavaMethodDeclare(animate);
}

function vizJavaMethodDeclare(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const parts = [
    { text: 'public', color: '#1fb6e0', label: 'access modifier' },
    { text: 'int',    color: '#43e97b', label: 'return type' },
    { text: 'add',    color: '#5ee7ff', label: 'method name' },
    { text: '(int a, int b)', color: '#f9ca24', label: 'parameters' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Anatomy of a Method Declaration', cx, 14);

    let x = cx - 220;
    ctx.font = 'bold 16px "Courier New"'; ctx.textAlign = 'left';
    parts.forEach((p, i) => {
      const hl = i < step;
      ctx.fillStyle = hl ? p.color : '#334155';
      ctx.fillText(p.text, x, 60);
      if (hl) {
        ctx.font = '10px Inter';
        ctx.fillText(p.label, x, 80);
        ctx.font = 'bold 16px "Courier New"';
      }
      x += ctx.measureText(p.text + '  ').width + 14;
    });
    ctx.fillStyle = '#475569'; ctx.fillText('{ return a + b; }', x, 60);

    if (step >= parts.length) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText('add(3, 4) → returns 7', cx, 140);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs12 = ['Access modifier — who can call this?', 'Return type — what comes back?', 'Method name — how we call it', 'Parameters — what it needs'];
  function next() {
    if (step >= parts.length) {
      document.getElementById('vizStatus').textContent = 'modifier + returnType + name(params) { body } — that\'s a method!';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs12[step];
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizJavaMethodOverload(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const calls2 = [
    { sig: 'add(int, int)',           call: 'add(2, 3)',     result: '5' },
    { sig: 'add(int, int, int)',      call: 'add(2, 3, 4)',  result: '9' },
    { sig: 'add(double, double)',     call: 'add(2.5, 1.5)', result: '4.0' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Method Overloading — same name, different parameter lists', cx, 14);
    calls2.forEach((c, i) => {
      const hl = i < step, y = 32 + i * 50;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.22)' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, cx - 190, y, 380, 40, 8);
      ctx.fillStyle = hl ? '#1fb6e0' : '#475569'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(c.sig, cx - 178, y + 24);
      ctx.fillStyle = hl ? '#fff' : '#334155'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'right';
      ctx.fillText(hl ? `${c.call} → ${c.result}` : '', cx + 178, y + 24);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= calls2.length) {
      document.getElementById('vizStatus').textContent = 'Compiler picks the right overload based on argument types/count!';
      return;
    }
    document.getElementById('vizStatus').textContent = `${calls2[step].call} matches ${calls2[step].sig}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizJavaStaticMethod(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('static methods — belong to the CLASS, not an instance', cx, 14);

    ctx.fillStyle   = phase >= 1 ? 'rgba(31,182,224,0.2)' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = phase >= 1 ? '#1fb6e0' : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = phase >= 1 ? 2 : 1;
    roundRect(ctx, cx - 160, 30, 320, 56, 8);
    ctx.fillStyle = phase >= 1 ? '#1fb6e0' : '#475569'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('static int square(int x) { return x*x; }', cx, 64);

    if (phase >= 2) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px "Courier New"';
      ctx.fillText('MathUtils.square(5)  →  25', cx, 110);
      ctx.fillStyle = '#94a3b8'; ctx.font = '10px Inter';
      ctx.fillText('Called on the CLASS name — no object needed!', cx, 130);
    }
    if (phase >= 3) {
      ctx.fillStyle = '#ef4444'; ctx.font = '10px Inter';
      ctx.fillText('new MathUtils().square(5) would also work, but it\'s unnecessary', cx, 155);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs13 = [
    'static method defined inside the class',
    'Call it directly via ClassName.methodName() — no instance!',
    'You COULD call it on an instance too, but that\'s not the point of static',
  ];
  function next() {
    if (phase >= 3) {
      document.getElementById('vizStatus').textContent = 'static = shared utility logic that doesn\'t need object state!';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent = msgs13[phase - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ══════════════════════════════════════════════
//  JAVA — ARRAYS
// ══════════════════════════════════════════════

function vizJavaArrays(animate) {
  const variant = currentVizVariant || '1d';
  if (variant === '2d') return vizJavaArrays2D(animate);
  return vizJavaArrays1D(animate);
}

function vizJavaArrays1D(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const arr = [10, 20, 30, 40, 50];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('int[] arr = new int[5];   — fixed size once created', cx, 14);
    const bw = 60, gap = 8, sx = cx - (arr.length * (bw + gap) - gap) / 2;
    arr.forEach((val, i) => {
      const x = sx + i * (bw + gap), hl = i === step;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.5)' : 'rgba(31,182,224,0.15)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.3)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, x, 36, bw, 50, 6);
      ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = 'bold 15px Inter'; ctx.textAlign = 'center';
      ctx.fillText(val, x + bw / 2, 67);
      ctx.fillStyle = '#475569'; ctx.font = '10px Inter';
      ctx.fillText(`arr[${i}]`, x + bw / 2, 100);
    });
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
    ctx.fillText('arr.length = 5  (a field, not a method — no parentheses!)', cx, 135);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= arr.length - 1) {
      draw();
      document.getElementById('vizStatus').textContent = `Traversed all ${arr.length} elements — arr.length tells you the size.`;
      return;
    }
    document.getElementById('vizStatus').textContent = `arr[${step}] = ${arr[step]}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

function vizJavaArrays2D(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const grid = [[1,2,3],[4,5,6],[7,8,9]];
  let r = 0, c = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('int[][] grid = new int[3][3];  — array of arrays', cx, 14);
    const cell = 50, startX = cx - (3 * cell) / 2, startY = 32;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const x = startX + j * cell, y = startY + i * cell;
        const hl = i === r && j === c;
        ctx.fillStyle   = hl ? 'rgba(31,182,224,0.5)' : 'rgba(31,182,224,0.15)';
        ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(31,182,224,0.3)';
        ctx.lineWidth   = hl ? 2 : 1;
        roundRect(ctx, x, y, cell - 4, cell - 4, 4);
        ctx.fillStyle = hl ? '#fff' : '#8fe6ff'; ctx.font = 'bold 14px Inter'; ctx.textAlign = 'center';
        ctx.fillText(grid[i][j], x + (cell-4)/2, y + (cell-4)/2 + 5);
      }
    }
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
    ctx.fillText(`grid[${r}][${c}] = ${grid[r][c]}`, cx, 200);
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (r >= 3) {
      document.getElementById('vizStatus').textContent = 'Nested loops (row, then column) traverse every cell of a 2D array!';
      return;
    }
    document.getElementById('vizStatus').textContent = `Visiting grid[${r}][${c}] = ${grid[r][c]}`;
    draw();
    c++;
    if (c >= 3) { c = 0; r++; }
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 400);
}

// ══════════════════════════════════════════════
//  OOP — CONSTRUCTORS
// ══════════════════════════════════════════════

function vizOopConstructors(animate) {
  const variant = currentVizVariant || 'default';
  if (variant === 'parameterized') return vizConstructorParam(animate);
  if (variant === 'overload')      return vizConstructorOverload(animate);
  if (variant === 'chaining')      return vizConstructorChaining(animate);
  return vizConstructorDefault(animate);
}

function vizConstructorDefault(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Default Constructor — no parameters, sets default values', cx, 14);

    ctx.fillStyle   = phase >= 1 ? 'rgba(31,182,224,0.2)' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = phase >= 1 ? '#1fb6e0' : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = phase >= 1 ? 2 : 1;
    roundRect(ctx, cx - 150, 32, 300, 50, 8);
    ctx.fillStyle = phase >= 1 ? '#1fb6e0' : '#475569'; ctx.font = 'bold 12px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('public Dog() { name = "Unnamed"; }', cx, 62);

    if (phase >= 2) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px "Courier New"';
      ctx.fillText('Dog d = new Dog();', cx, 120);
      ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
      ctx.fillText('d.name = "Unnamed"  (default, since no args were given)', cx, 142);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs14 = ['A constructor with NO parameters', 'new Dog() calls it automatically — sets a default name'];
  function next() {
    if (phase >= 2) {
      document.getElementById('vizStatus').textContent = 'Default constructors initialize fields without needing any input!';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent = msgs14[phase - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizConstructorParam(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Parameterized Constructor — caller supplies initial values', cx, 14);

    ctx.fillStyle   = phase >= 1 ? 'rgba(31,182,224,0.2)' : 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = phase >= 1 ? '#1fb6e0' : 'rgba(255,255,255,0.1)';
    ctx.lineWidth   = phase >= 1 ? 2 : 1;
    roundRect(ctx, cx - 180, 32, 360, 50, 8);
    ctx.fillStyle = phase >= 1 ? '#1fb6e0' : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'center';
    ctx.fillText('public Dog(String n) { name = n; }', cx, 62);

    if (phase >= 2) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 12px "Courier New"';
      ctx.fillText('Dog d = new Dog("Rex");', cx, 120);
      ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter';
      ctx.fillText('d.name = "Rex"  — value passed in at creation time', cx, 142);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs15 = ['Constructor takes a parameter "n"', 'new Dog("Rex") passes "Rex" straight into the constructor'];
  function next() {
    if (phase >= 2) {
      document.getElementById('vizStatus').textContent = 'Parameterized constructors let you set initial state right away!';
      return;
    }
    phase++;
    document.getElementById('vizStatus').textContent = msgs15[phase - 1];
    draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizConstructorOverload(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const ctors = [
    { sig: 'Dog()',                call: 'new Dog()',           result: 'name="Unnamed", age=0' },
    { sig: 'Dog(String n)',        call: 'new Dog("Rex")',      result: 'name="Rex", age=0' },
    { sig: 'Dog(String n, int a)', call: 'new Dog("Rex", 3)',   result: 'name="Rex", age=3' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Constructor Overloading — multiple ways to build an object', cx, 14);
    ctors.forEach((c, i) => {
      const hl = i < step, y = 32 + i * 52;
      ctx.fillStyle   = hl ? 'rgba(31,182,224,0.2)' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? '#1fb6e0' : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, cx - 200, y, 400, 42, 8);
      ctx.fillStyle = hl ? '#1fb6e0' : '#475569'; ctx.font = '11px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(c.sig, cx - 188, y + 18);
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px "Courier New"';
      ctx.fillText(hl ? `${c.call} → ${c.result}` : '', cx - 188, y + 34);
    });
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  function next() {
    if (step >= ctors.length) {
      document.getElementById('vizStatus').textContent = 'Same class, multiple constructors — Java picks the one matching your arguments!';
      return;
    }
    document.getElementById('vizStatus').textContent = `${ctors[step].call} matches ${ctors[step].sig}`;
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

function vizConstructorChaining(animate) {
  const { ctx, w } = setupCanvas();
  const cx = w / 2;
  const steps3 = [
    { label: 'Dog(String n)',          sub: '{ this(n, 0); }', color: '#1fb6e0' },
    { label: 'this(n, 0)', sub: 'calls →', color: '#f9ca24' },
    { label: 'Dog(String n, int a)',   sub: '{ name=n; age=a; }', color: '#43e97b' },
  ];
  let step = 0;

  function draw() {
    ctx.clearRect(0, 0, w, 230);
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Constructor Chaining with this(...)', cx, 14);
    steps3.forEach((s, i) => {
      const hl = i < step, y = 34 + i * 52;
      ctx.fillStyle   = hl ? s.color + '22' : 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = hl ? s.color : 'rgba(255,255,255,0.08)';
      ctx.lineWidth   = hl ? 2 : 1;
      roundRect(ctx, cx - 190, y, 380, 42, 8);
      ctx.fillStyle = hl ? s.color : '#475569'; ctx.font = 'bold 11px "Courier New"'; ctx.textAlign = 'left';
      ctx.fillText(s.label, cx - 178, y + 18);
      ctx.fillStyle = hl ? '#8fe6ff' : '#334155'; ctx.font = '10px "Courier New"';
      ctx.fillText(s.sub, cx - 178, y + 34);
    });
    if (step >= steps3.length) {
      ctx.fillStyle = '#43e97b'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
      ctx.fillText('new Dog("Rex") → chains to Dog("Rex", 0) → avoids duplicate init code!', cx, 200);
    }
    ctx.textAlign = 'left';
  }

  if (!animate) { draw(); return; }
  const msgs16 = [
    'One constructor delegates to another using this(...)',
    'this(n, 0) calls the two-argument constructor',
    'The two-argument constructor does the actual field assignment',
  ];
  function next() {
    if (step >= steps3.length) {
      document.getElementById('vizStatus').textContent =
        'Chaining avoids repeating initialization logic across constructors!';
      return;
    }
    document.getElementById('vizStatus').textContent = msgs16[step];
    step++; draw();
    vizAnimId = setTimeout(next, animSpeed);
  }
  draw(); setTimeout(next, 500);
}

// ── Canvas Utils ──
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath(); ctx.fill(); ctx.stroke();
}

function arrowHead(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y - 4); ctx.lineTo(x - 8, y + 4);
  ctx.closePath(); ctx.fill();
}

// ─── Hero Canvas ──────────────────────────────
function drawHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const data = [42, 71, 28, 90, 55, 63, 37, 80];
  const n = data.length, bw = 36, gap = 12;
  const sx = (W - n * (bw + gap) + gap) / 2;
  let active = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(31,182,224,0.06)'; ctx.fillRect(0, 0, W, H);
    const maxV = Math.max(...data);
    for (let i = 0; i < n; i++) {
      const x = sx + i * (bw + gap), h = (data[i] / maxV) * (H - 60), hl = i === active;
      ctx.fillStyle = hl ? 'rgba(31,182,224,0.8)' : 'rgba(31,182,224,0.25)';
      roundRect(ctx, x, H - h - 30, bw, h, 5);
      ctx.fillStyle = hl ? '#fff' : '#1fb6e0';
      ctx.font      = hl ? '700 11px Inter' : '500 10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(data[i], x + bw / 2, H - h - 36);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.font = '12px Inter'; ctx.textAlign = 'left';
    ctx.fillText('Bubble Sort — live preview', 14, 20);
  }
  let i = 0, j = 0;
  function heroStep() {
    if (i >= n - 1) { active = -1; draw(); return; }
    active = j;
    if (data[j] > data[j + 1]) [data[j], data[j + 1]] = [data[j + 1], data[j]];
    draw(); j++;
    if (j >= n - 1 - i) { j = 0; i++; }
    setTimeout(heroStep, 220);
  }
  draw(); setTimeout(heroStep, 800);
}

// ─── AI Explain ───────────────────────────────
async function fetchExplanation() {
  const el = document.getElementById('explainContent');
  el.innerHTML = 'Generating explanation...';
  el.classList.add('loading');
  const mod = MODULES.find(m => m.id === currentModule) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === currentModule);
  try {
    const res  = await fetch('/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: mod?.title || currentModule, level: currentLevel }),
    });
    const data = await res.json();
    explainHistory = [{ role: 'assistant', content: data.explanation || '' }];
    el.innerHTML = formatBotReply(data.explanation || 'No explanation returned.', true);
    xp += 5; updateXPDisplay();
    showToast('+5 XP for reading the explanation');
  } catch {
    el.innerHTML = 'Failed to fetch explanation. Is the server running?';
  }
  el.classList.remove('loading');
}

// ─── AI Chat ──────────────────────────────────
function resetChatGreeting() {
  chatHistory = [];
  const msgs = document.getElementById('chatMessages');
  const mod  = MODULES.find(m => m.id === currentModule) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === currentModule);
  msgs.innerHTML =
    `<div class="chat-msg bot">Hi! I'm your CS Buddy. Ask me anything about <strong>${mod?.title || 'this topic'}</strong>! </div>`;
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg   = input.value.trim();
  if (!msg) return;
  input.value = '';

  const msgs = document.getElementById('chatMessages');
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user animate-in';
  userDiv.textContent = msg;
  msgs.appendChild(userDiv);

  const botDiv = document.createElement('div');
  botDiv.className = 'chat-msg bot animate-in';
  botDiv.textContent = 'Thinking…';
  msgs.appendChild(botDiv);
  msgs.scrollTop = msgs.scrollHeight;

  const mod = MODULES.find(m => m.id === currentModule) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === currentModule);

  try {
    const res  = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: msg, topic: mod?.title || currentModule, level: currentLevel, history: chatHistory }),
    });
    const data = await res.json();
    const reply = data.response || 'Sorry, no response.';
    botDiv.innerHTML = formatBotReply(reply, false);
    chatHistory.push({ role: 'user',      content: msg });
    chatHistory.push({ role: 'assistant', content: reply });
    // Keep last 10 messages (5 turns)
    if (chatHistory.length > 10) chatHistory = chatHistory.slice(-10);
    xp += 2; updateXPDisplay();
  } catch {
    botDiv.textContent = 'Could not reach the tutor. Is the server running?';
  }
  msgs.scrollTop = msgs.scrollHeight;
}

// ─── PDF Download ─────────────────────────────
function downloadPDF() {
  const content = document.getElementById('explainContent');
  const text    = content.innerText;
  if (!text || text.includes('Click "Explain This"')) {
    showToast('Generate an explanation first!');
    return;
  }
  const mod  = MODULES.find(m => m.id === currentModule) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === currentModule);
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const pw   = window.open('', '_blank');
  pw.document.write(`<!DOCTYPE html><html><head><title>${mod?.title || 'Notes'}</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box;}
    body{
      font-family:'Georgia','Times New Roman',serif;
      background:#fff;
      color:#222;
      line-height:1.8;
      max-width:680px;
      margin:0 auto;
      padding:50px 36px 60px;
    }
    .title{
      font-size:24px;
      font-weight:700;
      margin-bottom:4px;
      color:#1a1a1a;
    }
    .subtitle{
      font-size:13px;
      color:#777;
      font-family:Arial,sans-serif;
      margin-bottom:18px;
    }
    .rule{height:1px;background:#ccc;margin-bottom:24px;}
    .content{font-size:15px;color:#1e1e1e;}
    .content h3,.content h4{
      font-family:Arial,sans-serif;
      font-size:15px;
      font-weight:700;
      color:#1a1a1a;
      margin:22px 0 8px;
    }
    .content strong{font-weight:700;color:#000;}
    .content ul{padding-left:22px;margin:8px 0;}
    .content li{margin-bottom:6px;}
    .content pre{
      background:#f6f6f6;
      border-left:3px solid #999;
      border-radius:3px;
      padding:12px 16px;
      font-family:'Courier New',monospace;
      font-size:13px;
      color:#333;
      margin:12px 0;
      overflow-x:auto;
      white-space:pre-wrap;
    }
    .content p{margin:8px 0;}
    .followup-box,.followup-input,.followup-btn{display:none;} /* never include the interactive answer box in the printed notes */
    .page-footer{
      margin-top:50px;
      padding-top:14px;
      border-top:1px solid #ddd;
      font-family:Arial,sans-serif;
      font-size:11px;
      color:#999;
      text-align:center;
    }
    @media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}}
  </style></head><body>
  <div class="title">${mod?.title || currentModule}</div>
  <div class="subtitle">${currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)} level · ${date}</div>
  <div class="rule"></div>
  <div class="content">${content.innerHTML}</div>
  <div class="page-footer">Personal study notes</div>
  </body></html>`);
  pw.document.close();
  setTimeout(() => { pw.print(); pw.close(); }, 500);
  showToast('Opening PDF preview…');
  xp += 3; updateXPDisplay();
}

// ─── Quiz ─────────────────────────────────────
async function openQuiz() {
  const mod = MODULES.find(m => m.id === currentModule) ||
    Object.values(ALL_MODULES).flat().find(m => m.id === currentModule);
  document.getElementById('quizPageTitle').textContent = mod?.title || 'Quiz';
  document.getElementById('liveScore').textContent = '0';
  quizQuestions = []; quizIndex = 0; quizScore = 0; quizAnswered = false;
  showPage('quizPage');
  renderQuizLoading();

  const key = 'asked_' + currentModule;
  let asked = [];
  try { asked = JSON.parse(localStorage.getItem(key)) || []; } catch {}

  try {
    const res = await fetch('/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: mod?.title || currentModule, level: currentLevel, previous: asked }),
    });
    const data = await res.json();
    quizQuestions = data.questions || [];
    if (!quizQuestions.length) { renderQuizError('No questions returned. Please try again.'); return; }
    try {
      const all = [...asked, ...quizQuestions.map(q => q.question)];
      localStorage.setItem(key, JSON.stringify(all.slice(-30)));
    } catch {}
    renderQuestion();
  } catch {
    renderQuizError('Failed to load quiz. Is the server running?');
  }
}

function closeQuiz() { showPage('appPage'); }

function renderQuizLoading() {
  document.getElementById('quizCard').innerHTML =
    `<div style="text-align:center;padding:50px 20px;color:#475569;">
       <div style="font-size:2.5rem;margin-bottom:14px;animation:pulse 1s infinite"></div>
       <p>Generating quiz questions with AI…</p>
     </div>`;
}

function renderQuizError(msg) {
  document.getElementById('quizCard').innerHTML =
    `<div style="text-align:center;padding:40px;color:#ef4444;">
       <div style="font-size:2rem;margin-bottom:12px;"></div>
       ${escHtml(msg)}<br/>
       <button class="result-btn" style="margin-top:16px" onclick="closeQuiz()">← Go Back</button>
     </div>`;
}

function renderQuestion() {
  if (quizIndex >= quizQuestions.length) { renderResult(); return; }
  quizAnswered = false;
  const q   = quizQuestions[quizIndex];
  const pct = Math.round((quizIndex / quizQuestions.length) * 100);
  document.getElementById('quizProgressPct').textContent  = `${quizIndex}/${quizQuestions.length}`;
  document.getElementById('quizProgressFill').style.width = pct + '%';
  document.getElementById('quizCard').innerHTML = `
    <div class="quiz-header">
      <span class="quiz-title">Question ${quizIndex + 1} of ${quizQuestions.length}</span>
      <span class="quiz-score">Score: ${quizScore}/${quizIndex}</span>
    </div>
    <div class="quiz-question">${escHtml(q.question)}</div>
    <div id="quizOptions">
      ${q.options.map((opt, i) =>
        `<button class="quiz-option animate-in" onclick="answerQuiz(${i})">${escHtml(opt)}</button>`
      ).join('')}
    </div>
    <div class="quiz-explanation" id="quizExplanation" style="display:none"></div>
    <div class="quiz-nav">
      <span class="quiz-progress-text">${quizIndex + 1} / ${quizQuestions.length}</span>
      <button class="quiz-nav-btn" id="nextBtn" style="display:none" onclick="nextQuestion()">
        ${quizIndex + 1 < quizQuestions.length ? 'Next →' : 'See Results '}
      </button>
    </div>`;
}

function answerQuiz(idx) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q             = quizQuestions[quizIndex];
  const correctLetter = q.answer.trim().toUpperCase();
  const selectedLetter = String.fromCharCode(65 + idx);
  const correct        = selectedLetter === correctLetter;

  if (correct) {
    quizScore++; xp += 10; streak++;
    showToast(`Correct! +10 XP Streak: ${streak}`);
  } else {
    streak = 0;
    showToast('Wrong answer — keep going!');
  }
  document.getElementById('liveScore').textContent   = quizScore;
  document.getElementById('streakCount').textContent = streak;
  updateXPDisplay();

  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    const letter = String.fromCharCode(65 + i);
    if (letter === correctLetter)    btn.classList.add('correct');
    else if (i === idx && !correct)  btn.classList.add('wrong');
  });

  const expl = document.getElementById('quizExplanation');
  expl.style.display = 'block';
  expl.textContent   = (correct ? 'Correct! ' : 'Incorrect. ') + (q.explanation || '');
  document.getElementById('nextBtn').style.display   = 'inline-block';
  document.getElementById('quizProgressPct').textContent  = `${quizIndex + 1}/${quizQuestions.length}`;
  document.getElementById('quizProgressFill').style.width =
    Math.round(((quizIndex + 1) / quizQuestions.length) * 100) + '%';
}

function nextQuestion() { quizIndex++; renderQuestion(); }

function renderResult() {
  const total = quizQuestions.length;
  const pct   = total > 0 ? Math.round((quizScore / total) * 100) : 0;
  let emoji = '', msg = 'Keep practising!';
  if (pct === 100)    { emoji = ''; msg = 'Perfect score! You nailed it!'; }
  else if (pct >= 80) { emoji = ''; msg = "Great work — you've got this topic down!"; }
  else if (pct >= 60) { emoji = ''; msg = 'Solid effort. A bit more practice!'; }
  else if (pct >= 40) { emoji = ''; msg = 'Review the visualization and AI explanation.'; }

  xp += Math.round(pct / 10) * 5; updateXPDisplay();
  completedModules.add(currentModule); updateProgress();

  const card = document.getElementById('quizCard');
  card.innerHTML = '';
  const screen   = document.createElement('div');
  screen.className = 'result-screen animate-in';
  screen.innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <div class="result-score">${quizScore} / ${total}</div>
    <div style="font-size:14px;color:#64748b;margin-bottom:8px;">${pct}% correct</div>
    <div class="result-msg">${msg}</div>
    <div style="background:rgba(31,182,224,0.1);border:1px solid rgba(31,182,224,0.25);border-radius:10px;padding:12px;margin:16px 0;font-size:14px;color:#8fe6ff;">
      Total XP: ${xp} &nbsp;|&nbsp; Streak: ${streak}
    </div>
    <div style="display:flex;justify-content:center;margin:20px 0;gap:30px;">
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
        <canvas id="resultPie" width="140" height="140"
          style="width:140px!important;height:140px!important;background:transparent!important;border:none!important;margin:0!important;"></canvas>
        <span style="font-size:12px;color:#475569;">Your Score</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
        <canvas id="resultXpPie" width="140" height="140"
          style="width:140px!important;height:140px!important;background:transparent!important;border:none!important;margin:0!important;"></canvas>
        <span style="font-size:12px;color:#475569;">XP Earned</span>
      </div>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;flex-wrap:wrap;">
      <button class="result-btn" onclick="openQuiz()">Retry Quiz</button>
      <button class="result-btn" style="background:var(--surface2);color:var(--text);border:1px solid var(--border);" onclick="closeQuiz()">← Back to Learn</button>
    </div>`;
  card.appendChild(screen);
  setTimeout(() => {
    drawPieChartFixed('resultPie',   quizScore,          total, '#43e97b', '#38f9d7', 70);
    drawPieChartFixed('resultXpPie', Math.min(xp, 200),  200,  '#1fb6e0', '#3a7dff', 70);
  }, 150);
  document.getElementById('quizProgressPct').textContent  = `${total}/${total}`;
  document.getElementById('quizProgressFill').style.width = '100%';
}

// ─── Pie Chart ────────────────────────────────
function drawPieChartFixed(canvasId, value, max, color1, color2, radius) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const size = canvas.width, cx = size / 2, cy = size / 2, r = radius || 50;
  const pct   = max > 0 ? Math.min(value / max, 1) : 0;
  const angle = pct * Math.PI * 2;
  const ctx   = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  // Background ring
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  // Filled arc
  if (pct > 0) {
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + angle);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, color1); grad.addColorStop(1, color2);
    ctx.fillStyle = grad; ctx.fill();
  }
  // Inner hole (donut effect)
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = '#0a0c10'; ctx.fill();
  // Percentage text
  ctx.fillStyle    = '#ffffff';
  ctx.font         = `bold ${size > 130 ? 16 : 13}px Inter`;
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(Math.round(pct * 100) + '%', cx, cy);
}

// ══════════════════════════════════════════════
//  DSA PROBLEMS
// ══════════════════════════════════════════════

let dsaCurrentFilter = 'all';

function renderDsaProblemList() {
  updateDsaOverallProgress();
  updateXPDisplay();
  const grid = document.getElementById('dsaProblemGrid');
  if (!grid) return;
  const list = DSA_PROBLEMS.filter(p => dsaCurrentFilter === 'all' || p.difficulty === dsaCurrentFilter);
  grid.innerHTML = list.map(p => {
    const solved = solvedProblems.has(p.id);
    const attempted = attemptedProblems.has(p.id);
    const diffClass = 'difficulty-' + p.difficulty.toLowerCase();
    const statusIcon = solved ? '' : (attempted ? '' : '');
    return `
      <div class="module-card problem-card ${solved ? 'solved completed' : ''}" onclick="openDsaProblem('${p.id}')">
        <span class="difficulty-badge ${diffClass}">${p.difficulty}</span>
        <div class="module-emoji"></div>
        <div class="module-title">${statusIcon ? `<span class="problem-status-icon">${statusIcon}</span>` : ''}${escHtml(p.title)}</div>
        <div class="module-tags">${p.tags.map(t => `<span class="module-tag">${escHtml(t)}</span>`).join('')}</div>
        <button class="module-btn">${solved ? 'Solved — Review' : (attempted ? 'Continue →' : 'Solve →')}</button>
      </div>
    `;
  }).join('');
}

function filterDsaProblems(difficulty, btn) {
  dsaCurrentFilter = difficulty;
  document.querySelectorAll('#dsaFilterRow .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDsaProblemList();
}

function updateDsaOverallProgress() {
  const total = DSA_PROBLEMS.length;
  const pct = total > 0 ? Math.round((solvedProblems.size / total) * 100) : 0;
  const fill = document.getElementById('dsaOverallFill');
  const sub  = document.getElementById('dsaOverallSub');
  if (fill) fill.style.width = pct + '%';
  if (sub)  sub.textContent = `${solvedProblems.size} of ${total} problems solved`;
}

function openDsaProblem(problemId) {
  const problem = DSA_PROBLEMS.find(p => p.id === problemId);
  if (!problem) return;
  currentProblem = problem;
  lastRating = null;

  document.getElementById('dsaProblemTitle').textContent = problem.title;
  document.getElementById('dsaProblemTags').textContent = problem.tags.join(' · ');
  const diffBadge = document.getElementById('dsaDifficultyBadge');
  diffBadge.textContent = problem.difficulty;
  diffBadge.className = 'level-btn difficulty-' + problem.difficulty.toLowerCase();

  // Render statement (basic markdown: just bold + line breaks, no need for full formatBotReply)
  document.getElementById('dsaStatement').innerHTML = problem.statement
    .split('\n\n').map(p => `<p class="reply-p">${escHtml(p)}</p>`).join('');

  const examplesEl = document.getElementById('dsaExamples');
  examplesEl.innerHTML = problem.examples.map((ex, i) => `
    <div class="dsa-example">
      <div class="ex-label">Example ${i + 1}</div>
      <div><strong>Input:</strong> <code>${escHtml(ex.input)}</code></div>
      <div><strong>Output:</strong> <code>${escHtml(ex.output)}</code></div>
      ${ex.note ? `<div class="ex-note">${escHtml(ex.note)}</div>` : ''}
    </div>
  `).join('');

  const constraintsEl = document.getElementById('dsaConstraints');
  constraintsEl.innerHTML = `
    <div class="dsa-constraints">
      <h4>Constraints</h4>
      <ul>${problem.constraints.map(c => `<li>${escHtml(c)}</li>`).join('')}</ul>
    </div>`;

  // Reset language toggle to Python by default each time a problem opens
  currentProblemLang = 'python';
  document.querySelectorAll('#dsaLangToggle .lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === 'python'));

  document.getElementById('dsaCodeInput').value = problem.starter.python;
  document.getElementById('dsaRatingResult').style.display = 'none';
  document.getElementById('dsaSolutionReveal').style.display = 'none';
  document.getElementById('dsaShowSolutionBtn').textContent = 'Show Solution';

  updateXPDisplay();
  showPage('dsaSolvePage');
}

function closeDsaProblem() {
  showPage('dsaListPage');
  renderDsaProblemList();
}

function switchDsaLang(lang) {
  if (!currentProblem) return;
  currentProblemLang = lang;
  document.querySelectorAll('#dsaLangToggle .lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang));
  document.getElementById('dsaCodeInput').value = currentProblem.starter[lang];
  document.getElementById('dsaRatingResult').style.display = 'none';
  document.getElementById('dsaSolutionReveal').style.display = 'none';
  document.getElementById('dsaShowSolutionBtn').textContent = 'Show Solution';
}

function resetDsaCode() {
  if (!currentProblem) return;
  document.getElementById('dsaCodeInput').value = currentProblem.starter[currentProblemLang];
  document.getElementById('dsaRatingResult').style.display = 'none';
  showToast('↺ Code reset to starter template');
}

function toggleDsaSolution() {
  if (!currentProblem) return;
  const el  = document.getElementById('dsaSolutionReveal');
  const btn = document.getElementById('dsaShowSolutionBtn');
  const isHidden = el.style.display === 'none';
  if (isHidden) {
    el.innerHTML = `
      <h4>Reference Solution (${currentProblemLang === 'python' ? 'Python' : 'Java'})</h4>
      <pre>${escHtml(currentProblem.solution[currentProblemLang])}</pre>`;
    el.style.display = 'block';
    btn.textContent = 'Hide Solution';
  } else {
    el.style.display = 'none';
    btn.textContent = 'Show Solution';
  }
}

async function submitDsaSolution() {
  if (!currentProblem) return;
  const code = document.getElementById('dsaCodeInput').value.trim();
  if (!code) { showToast('Write some code first!'); return; }

  const resultEl = document.getElementById('dsaRatingResult');
  const btn = document.getElementById('dsaSubmitBtn');
  btn.disabled = true;
  resultEl.style.display = 'block';
  resultEl.className = 'dsa-rating-result';
  resultEl.innerHTML = `<div style="text-align:center;padding:10px;color:#94a3b8;">AI is reviewing your solution…</div>`;

  attemptedProblems.add(currentProblem.id);

  try {
    const res = await fetch('/dsa/rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        problem_title: currentProblem.title,
        problem_statement: currentProblem.statement,
        reference_solution: currentProblem.solution[currentProblemLang],
        user_code: code,
        language: currentProblemLang,
      }),
    });
    const data = await res.json();
    lastRating = data;

    resultEl.className = 'dsa-rating-result ' + (data.correct ? 'correct' : 'incorrect');
    resultEl.innerHTML = `
      <div class="dsa-rating-header">
        <span class="dsa-rating-verdict">${data.correct ? '' : ''} ${escHtml(data.verdict || '')}</span>
        <span class="dsa-rating-score">${data.score ?? 0}/100</span>
      </div>
      <div class="dsa-rating-complexity">Complexity: ${escHtml(data.complexity || 'Unknown')}</div>
      <div class="dsa-rating-feedback">${escHtml(data.feedback || '')}</div>
    `;

    if (data.correct) {
      const firstTimeSolved = !solvedProblems.has(currentProblem.id);
      solvedProblems.add(currentProblem.id);
      if (firstTimeSolved) {
        xp += 25;
        updateXPDisplay();
        updateXPDisplay();
        showToast('Correct! +25 XP');
      } else {
        showToast('Correct again!');
      }
    } else {
      showToast('Keep iterating — check the feedback below.');
    }
  } catch {
    resultEl.className = 'dsa-rating-result incorrect';
    resultEl.innerHTML = `<div style="color:#ef4444;">Could not reach the AI grader. Is the server running?</div>`;
  }
  btn.disabled = false;
}


// ─── Tips ─────────────────────────────────────
function showTip() {
  const tips = TIPS[currentModule] || [];
  const el   = document.getElementById('tipText');
  if (!el) return;
  if (!tips.length) { el.textContent = 'Click Explain This to learn about this topic!'; return; }
  tipIndex    = Math.floor(Math.random() * tips.length);
  el.textContent = tips[tipIndex];
}

function nextTip() {
  const tips = TIPS[currentModule] || [];
  if (!tips.length) return;
  tipIndex = (tipIndex + 1) % tips.length;
  document.getElementById('tipText').textContent = tips[tipIndex];
  showToast('New tip loaded!');
}

// ─── Utility ──────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

// Resize handler — redraw viz when window size changes
window.addEventListener('resize', () => {
  if (document.getElementById('appPage')?.classList.contains('active')) drawStaticViz();
});
// Maximize / minimize the AI tutor chat
function toggleChatExpand() {
  const card = document.getElementById('chatCard');
  const on = card.classList.toggle('expanded');
  document.body.style.overflow = on ? 'hidden' : '';
  document.getElementById('chatExpandBtn').textContent = on ? 'Minimize' : 'Maximize';
  const msgs = document.getElementById('chatMessages');
  msgs.scrollTop = msgs.scrollHeight;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('chatCard')?.classList.contains('expanded')) {
    toggleChatExpand();
  }
});