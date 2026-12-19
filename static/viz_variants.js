// Extra visualization options for chapters that can be shown more than one way
(function () {
  const first = (id, label) => ({ label, ...CHAPTERS[id].viz });

  // CPU scheduling: FCFS, SJF, Round Robin
  const procs = ['P1', 'P2', 'P3'];
  const fcfs = {
    label: 'FCFS', type: 'gantt', total: 10, processes: procs,
    title: 'First Come First Served. P1 needs 5 units, P2 needs 3 and P3 needs 2. All arrive at time 0.',
    frames: [
      { blocks: [], note: 'FCFS runs processes in the order they arrive: P1, P2, P3.' },
      { blocks: [{ p: 'P1', start: 0, end: 5 }], note: 'P1 runs first for 5 units. P2 and P3 have to wait.' },
      { blocks: [{ p: 'P1', start: 0, end: 5 }, { p: 'P2', start: 5, end: 8 }], note: 'P2 runs from 5 to 8. It waited 5 units.' },
      { blocks: [{ p: 'P1', start: 0, end: 5 }, { p: 'P2', start: 5, end: 8 }, { p: 'P3', start: 8, end: 10 }], note: 'P3 runs from 8 to 10. It waited 8 units. Average waiting time = (0 + 5 + 8) / 3 = 4.33. The short jobs were stuck behind the long one: the convoy effect.' },
    ],
  };
  const sjf = {
    label: 'SJF', type: 'gantt', total: 10, processes: procs,
    title: 'Shortest Job First. The same three processes: P1 = 5, P2 = 3, P3 = 2.',
    frames: [
      { blocks: [], note: 'SJF always picks the shortest burst first: P3 (2), then P2 (3), then P1 (5).' },
      { blocks: [{ p: 'P3', start: 0, end: 2 }], note: 'P3 is the shortest, so it runs first and waits 0.' },
      { blocks: [{ p: 'P3', start: 0, end: 2 }, { p: 'P2', start: 2, end: 5 }], note: 'P2 runs next. It waited 2 units.' },
      { blocks: [{ p: 'P3', start: 0, end: 2 }, { p: 'P2', start: 2, end: 5 }, { p: 'P1', start: 5, end: 10 }], note: 'P1, the longest, runs last. It waited 5 units. Average waiting time = (0 + 2 + 5) / 3 = 2.33, lower than FCFS (4.33). SJF always gives the lowest average wait.' },
    ],
  };
  CHAPTERS.os_scheduling.viz = [fcfs, sjf, first('os_scheduling', 'Round Robin')];

  // Two pointers: pair sum, reverse, remove duplicates
  CHAPTERS.twopointers.viz = [
    first('twopointers', 'Pair sum'),
    {
      label: 'Reverse in place', type: 'array', title: 'Reverse a list using one pointer at each end.',
      cells: [1, 2, 3, 4, 5],
      code: ['left, right = 0, len(nums) - 1', 'while left < right:', '    nums[left], nums[right] = nums[right], nums[left]', '    left += 1', '    right -= 1'],
      frames: [
        { ptr: { L: 0, R: 4 }, line: 0, note: 'Start with one pointer at each end.' },
        { cells: [5, 2, 3, 4, 1], ptr: { L: 0, R: 4 }, hl: { 0: 'green', 4: 'green' }, line: 2, note: 'Swap the two ends: 1 and 5 trade places.' },
        { cells: [5, 2, 3, 4, 1], ptr: { L: 1, R: 3 }, dim: [0, 4], line: 3, note: 'Move both pointers one step inward.' },
        { cells: [5, 4, 3, 2, 1], ptr: { L: 1, R: 3 }, dim: [0, 4], hl: { 1: 'green', 3: 'green' }, line: 2, note: 'Swap 2 and 4.' },
        { cells: [5, 4, 3, 2, 1], ptr: { L: 2, R: 2 }, dim: [0, 1, 3, 4], line: 1, note: 'The pointers meet in the middle, so the loop stops. The list is reversed in one pass with no extra list.' },
      ],
    },
    {
      label: 'Remove duplicates', type: 'array', title: 'Remove duplicates from a sorted list. slow marks the end of the unique part, fast scans ahead.',
      cells: [1, 1, 2, 2, 2, 3],
      code: ['slow = 0', 'for fast in range(1, len(nums)):', '    if nums[fast] != nums[slow]:', '        slow += 1', '        nums[slow] = nums[fast]'],
      frames: [
        { ptr: { slow: 0, fast: 1 }, line: 0, note: 'slow = 0 marks the end of the unique part. fast scans ahead from index 1.' },
        { ptr: { slow: 0, fast: 1 }, line: 2, note: 'nums[1] = 1 equals nums[0] = 1, a duplicate. Do nothing and move fast on.' },
        { ptr: { slow: 0, fast: 2 }, line: 2, note: 'nums[2] = 2 is different from nums[0] = 1, so it is a new value.' },
        { cells: [1, 2, 2, 2, 2, 3], ptr: { slow: 1, fast: 2 }, hl: { 1: 'green' }, line: 4, note: 'Move slow to 1 and copy 2 there. The unique part is now [1, 2].' },
        { cells: [1, 2, 2, 2, 2, 3], ptr: { slow: 1, fast: 4 }, line: 2, note: 'fast walks over the duplicate 2s at indexes 3 and 4. Nothing to copy.' },
        { cells: [1, 2, 2, 2, 2, 3], ptr: { slow: 1, fast: 5 }, line: 2, note: 'nums[5] = 3 is different from nums[1] = 2, so it is a new value.' },
        { cells: [1, 2, 3, 2, 2, 3], ptr: { slow: 2, fast: 5 }, hl: { 2: 'green' }, dim: [3, 4, 5], range: [0, 2], line: 4, note: 'Move slow to 2 and copy 3 there. The unique part is [1, 2, 3], found in one pass.' },
      ],
    },
  ];

  // Sliding window: fixed size and variable size
  CHAPTERS.slidingwindow.viz = [
    first('slidingwindow', 'Fixed window'),
    {
      label: 'Variable window', type: 'array', title: 'Longest substring without repeating characters in "abcabcbb".',
      cells: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'],
      code: ['seen = set()', 'left = best = 0', 'for right, ch in enumerate(s):', '    while ch in seen:', '        seen.remove(s[left])', '        left += 1', '    seen.add(ch)', '    best = max(best, right - left + 1)'],
      frames: [
        { range: [0, 0], ptr: { L: 0, R: 0 }, line: 1, note: 'The window starts with just "a". best = 1.' },
        { range: [0, 1], ptr: { L: 0, R: 1 }, line: 7, note: 'Add "b". The window "ab" has no repeats, so best = 2.' },
        { range: [0, 2], ptr: { L: 0, R: 2 }, line: 7, note: 'Add "c". The window "abc" is all different, so best = 3.' },
        { range: [0, 3], ptr: { L: 0, R: 3 }, hl: { 3: 'red' }, line: 3, note: 'The next "a" is already in the window, so the window must shrink from the left.' },
        { range: [1, 3], ptr: { L: 1, R: 3 }, dim: [0], line: 5, note: 'Drop the first "a" and move left to 1. The window "bca" has no repeats. best stays 3.' },
        { range: [1, 4], ptr: { L: 1, R: 4 }, dim: [0], hl: { 4: 'red' }, line: 3, note: 'The next "b" repeats the "b" in the window, so shrink again.' },
        { range: [2, 4], ptr: { L: 2, R: 4 }, dim: [0, 1], line: 5, note: 'Drop the first "b". The window "cab" has no repeats.' },
        { range: [0, 2], hl: { 0: 'green', 1: 'green', 2: 'green' }, line: 7, note: 'Continue the same way to the end. The longest unique substring has 3 characters ("abc"). Each character enters and leaves the window at most once, so it takes O(n).' },
      ],
    },
  ];

  // Dynamic programming: coin change and climbing stairs
  CHAPTERS.dynprog.viz = [
    first('dynprog', 'Minimum coins'),
    {
      label: 'Climbing stairs', type: 'array', title: 'Ways to climb 6 stairs taking 1 or 2 steps at a time. dp[i] = dp[i-1] + dp[i-2].',
      cells: [1, 1, '?', '?', '?', '?', '?'],
      code: ['dp = [0] * (n + 1)', 'dp[0], dp[1] = 1, 1', 'for i in range(2, n + 1):', '    dp[i] = dp[i - 1] + dp[i - 2]'],
      frames: [
        { hl: { 0: 'blue', 1: 'blue' }, line: 1, note: 'dp[i] is the number of ways to reach step i. There is 1 way to be at step 0 and 1 way to reach step 1.' },
        { cells: [1, 1, 2, '?', '?', '?', '?'], hl: { 2: 'green', 0: 'blue', 1: 'blue' }, line: 3, note: 'dp[2] = dp[1] + dp[0] = 1 + 1 = 2. You reach step 2 from step 1 or from step 0.' },
        { cells: [1, 1, 2, 3, '?', '?', '?'], hl: { 3: 'green', 1: 'blue', 2: 'blue' }, line: 3, note: 'dp[3] = dp[2] + dp[1] = 2 + 1 = 3.' },
        { cells: [1, 1, 2, 3, 5, '?', '?'], hl: { 4: 'green', 2: 'blue', 3: 'blue' }, line: 3, note: 'dp[4] = dp[3] + dp[2] = 3 + 2 = 5.' },
        { cells: [1, 1, 2, 3, 5, 8, '?'], hl: { 5: 'green', 3: 'blue', 4: 'blue' }, line: 3, note: 'dp[5] = dp[4] + dp[3] = 5 + 3 = 8.' },
        { cells: [1, 1, 2, 3, 5, 8, 13], hl: { 6: 'green', 4: 'blue', 5: 'blue' }, line: 3, note: 'dp[6] = dp[5] + dp[4] = 8 + 5 = 13 ways. Each entry was computed once and reused, so it takes O(n) instead of the exponential time of plain recursion.' },
      ],
    },
  ];

  // Greedy: coins, activity selection, and where greedy fails
  CHAPTERS.greedy.viz = [
    first('greedy', 'Coin change'),
    {
      label: 'Activity selection', type: 'array', title: 'Pick the most activities that do not overlap. They are sorted by finish time.',
      cells: ['1-3', '2-4', '3-5', '0-6', '5-7', '8-9'],
      code: ['intervals.sort(key=lambda x: x[1])', 'count, last_end = 0, 0', 'for start, end in intervals:', '    if start >= last_end:', '        count += 1', '        last_end = end'],
      frames: [
        { line: 0, note: 'Sort the activities by finish time. The rule: always pick the one that finishes first and does not overlap what you already chose.' },
        { ptr: { i: 0 }, hl: { 0: 'green' }, line: 4, note: 'Take 1-3. It starts after time 0. last_end = 3, count = 1.' },
        { ptr: { i: 1 }, hl: { 0: 'green', 1: 'red' }, line: 3, note: 'Skip 2-4. It starts at 2, before the chosen activity ends at 3, so they overlap.' },
        { ptr: { i: 2 }, hl: { 0: 'green', 2: 'green' }, line: 4, note: 'Take 3-5. It starts at 3, exactly when the last one ended. last_end = 5, count = 2.' },
        { ptr: { i: 3 }, hl: { 0: 'green', 2: 'green', 3: 'red' }, line: 3, note: 'Skip 0-6. It starts at 0 and overlaps the ones already chosen.' },
        { ptr: { i: 4 }, hl: { 0: 'green', 2: 'green', 4: 'green' }, line: 4, note: 'Take 5-7. It starts when the last one ended. last_end = 7, count = 3.' },
        { ptr: { i: 5 }, hl: { 0: 'green', 2: 'green', 4: 'green', 5: 'green' }, line: 4, note: 'Take 8-9. count = 4, the most possible. Sorting costs O(n log n) and the scan is O(n).' },
      ],
    },
    {
      label: 'Where greedy fails', type: 'array', title: 'Make 6 with coins 1, 3 and 4. Greedy takes the largest coin that fits.',
      cells: [1, 3, 4],
      frames: [
        { hl: { 2: 'blue' }, note: 'Greedy takes the largest coin that fits: 4. Remaining: 2.' },
        { hl: { 2: 'green', 0: 'blue' }, note: 'The largest coin that fits 2 is 1. Take it. Remaining: 1.' },
        { hl: { 2: 'green', 0: 'green' }, note: 'Take another 1. Remaining: 0. Greedy used 3 coins: 4 + 1 + 1.' },
        { hl: { 1: 'green' }, note: 'But 3 + 3 makes 6 with only 2 coins. Greedy committed to 4 and could not go back, so it missed the best answer. When greedy can fail, use dynamic programming.' },
      ],
    },
  ];

  // Union-Find: union and path compression
  CHAPTERS.unionfind.viz = [
    first('unionfind', 'Union'),
    {
      label: 'Path compression', type: 'array', title: 'A long chain of parents. The array shows the parent of each item.',
      cells: [1, 2, 3, 4, 4],
      code: CHAPTERS.unionfind.viz.code,
      frames: [
        { note: 'A chain 0 → 1 → 2 → 3 → 4, where 4 is the root. Without compression, find(0) takes 4 steps every time.' },
        { hl: { 0: 'blue', 1: 'blue', 2: 'blue', 3: 'blue', 4: 'green' }, line: 1, note: 'find(0) climbs 0 → 1 → 2 → 3 → 4 and reaches the root 4.' },
        { cells: [4, 4, 4, 4, 4], hl: { 0: 'green', 1: 'green', 2: 'green', 3: 'green', 4: 'green' }, line: 2, note: 'On the way back, every item on the path is pointed straight at the root. The chain is now flat.' },
        { cells: [4, 4, 4, 4, 4], ptr: { x: 0 }, line: 3, note: 'The next find(0) takes a single step. This is path compression, and it is why Union-Find is nearly O(1).' },
      ],
    },
  ];
})();