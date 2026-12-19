addChapter('algorithms', 'twopointers', {
  title: 'Two Pointers',
  desc: 'Use two indexes that move through the data to avoid nested loops.',
  tags: ['Sorted arrays', 'O(n)', 'Pairs'],
  learn: [
    ['The idea', 'Keep two indexes, usually one at each end, and move them toward each other based on a simple rule. Each step throws away part of the search, so one pass is enough and the time is O(n) instead of O(n²).'],
    ['When it works', 'It fits sorted arrays (a pair with a target sum), palindromes, reversing in place and merging two sorted lists. The key is a rule that tells you which pointer to move.'],
    ['Same-direction pointers', 'A slow and a fast pointer can both move forward. The fast one scans ahead while the slow one marks where the next kept item goes, for example when removing duplicates in place.'],
  ],
  examples: [
    ['Pair with a target sum (sorted array)', `def pair_sum(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        elif total < target:
            left += 1      # need a bigger sum
        else:
            right -= 1     # need a smaller sum
    return []

print(pair_sum([1, 3, 4, 6, 8, 11], 10))   # [2, 3]`],
    ['Reverse in place', `nums = [1, 2, 3, 4, 5]
left, right = 0, len(nums) - 1
while left < right:
    nums[left], nums[right] = nums[right], nums[left]
    left += 1
    right -= 1
print(nums)   # [5, 4, 3, 2, 1]`],
    ['Remove duplicates from a sorted list', `nums = [1, 1, 2, 2, 2, 3]
slow = 0
for fast in range(1, len(nums)):
    if nums[fast] != nums[slow]:
        slow += 1
        nums[slow] = nums[fast]
print(nums[:slow + 1])   # [1, 2, 3]`],
  ],
  practice: {
    task: 'Given the sorted list nums = [2, 4, 7, 11, 15] and target 18, use two pointers to find the pair that adds up to the target and print its indexes: [2, 3]',
    starter: 'nums = [2, 4, 7, 11, 15]\ntarget = 18\n\n',
    solution: `nums = [2, 4, 7, 11, 15]
target = 18
left, right = 0, len(nums) - 1
while left < right:
    total = nums[left] + nums[right]
    if total == target:
        print([left, right])
        break
    elif total < target:
        left += 1
    else:
        right -= 1`,
  },
  challenge: {
    task: 'Write is_palindrome(text) that ignores spaces, punctuation and case, using two pointers (no reversing). Print is_palindrome("A man, a plan, a canal: Panama") and is_palindrome("race a car"): True then False',
    starter: '# write your code here\n',
    solution: `def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        while left < right and not text[left].isalnum():
            left += 1
        while left < right and not text[right].isalnum():
            right -= 1
        if text[left].lower() != text[right].lower():
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("race a car"))`,
  },
  viz: {
    type: 'array',
    title: 'Find two numbers in a sorted list that add up to 10.',
    cells: [1, 3, 4, 6, 8, 11],
    code: [
      'def pair_sum(nums, target):',
      '    left, right = 0, len(nums) - 1',
      '    while left < right:',
      '        total = nums[left] + nums[right]',
      '        if total == target:',
      '            return [left, right]',
      '        elif total < target:',
      '            left += 1',
      '        else:',
      '            right -= 1',
      '    return []',
    ],
    frames: [
      { ptr: { L: 0, R: 5 }, line: 1, note: 'Put one pointer at each end of the sorted list. The target is 10.' },
      { ptr: { L: 0, R: 5 }, line: 9, note: '1 + 11 = 12 is bigger than 10, so move the right pointer left to make the sum smaller.' },
      { ptr: { L: 0, R: 4 }, dim: [5], line: 7, note: '1 + 8 = 9 is smaller than 10, so move the left pointer right to make the sum bigger.' },
      { ptr: { L: 1, R: 4 }, dim: [0, 5], line: 9, note: '3 + 8 = 11 is bigger than 10, so move the right pointer left.' },
      { ptr: { L: 1, R: 3 }, dim: [0, 4, 5], line: 7, note: '3 + 6 = 9 is smaller than 10, so move the left pointer right.' },
      { ptr: { L: 2, R: 3 }, dim: [0, 1, 4, 5], hl: { 2: 'green', 3: 'green' }, line: 5, note: '4 + 6 = 10. Found it at indexes 2 and 3 after only 5 checks, instead of up to 15 pairs.' },
    ],
  },
});

addChapter('os', 'os_scheduling', {
  title: 'CPU Scheduling',
  desc: 'How the operating system decides which process runs next.',
  tags: ['FCFS', 'SJF', 'Round Robin'],
  lang: 'text',
  learn: [
    ['Why scheduling?', 'Many processes want the CPU, but one core runs only one at a time. The scheduler picks which ready process runs next, aiming for good CPU use, short waiting and fair sharing.'],
    ['Key terms', 'Burst time is how long a process needs the CPU. Turnaround time = completion time − arrival time. Waiting time = turnaround time − burst time. A preemptive scheduler can take the CPU away from a running process; a non-preemptive one waits until it finishes.'],
    ['Common algorithms', 'FCFS runs processes in arrival order. It is simple, but one long job delays everyone behind it (the convoy effect). SJF runs the shortest job first and gives the lowest average waiting time. Round Robin gives each process a fixed time quantum in turn, which is fair and suits interactive systems.'],
  ],
  examples: [
    ['FCFS example', `P1 burst 5, P2 burst 3, P3 burst 2, all arrive at time 0

Order: P1, P2, P3
Gantt: | P1 (0-5) | P2 (5-8) | P3 (8-10) |

Waiting time = start time - arrival time
P1 = 0, P2 = 5, P3 = 8
Average waiting time = (0 + 5 + 8) / 3 = 4.33`],
    ['SJF example (same processes)', `Order by burst time: P3, P2, P1
Gantt: | P3 (0-2) | P2 (2-5) | P1 (5-10) |

P3 waits 0, P2 waits 2, P1 waits 5
Average waiting time = (0 + 2 + 5) / 3 = 2.33

Shorter than FCFS, which is why SJF gives the lowest average waiting time.`],
  ],
  practice: {
    task: 'Three processes arrive at time 0 with burst times P1 = 6, P2 = 2 and P3 = 4. Using FCFS, find the average waiting time.',
    starter: '',
    solution: `FCFS runs the processes in the order P1, P2, P3.
P1 waits 0, P2 waits 6, P3 waits 6 + 2 = 8.
Average waiting time = (0 + 6 + 8) / 3 = 4.67`,
  },
  challenge: {
    task: 'P1 = 5, P2 = 3 and P3 = 2 all arrive at time 0. With Round Robin and a time quantum of 2, give the order in which the processes finish and the average waiting time.',
    starter: '',
    solution: `Timeline: P1 0-2, P2 2-4, P3 4-6, P1 6-8, P2 8-9, P1 9-10.
Finish order: P3 (time 6), P2 (time 9), P1 (time 10).
Waiting time = turnaround - burst: P1 = 10 - 5 = 5, P2 = 9 - 3 = 6, P3 = 6 - 2 = 4.
Average waiting time = (5 + 6 + 4) / 3 = 5.`,
  },
  viz: {
    type: 'gantt',
    title: 'Round Robin with a time quantum of 2. P1 needs 4 units, P2 needs 3 and P3 needs 2.',
    total: 9,
    processes: ['P1', 'P2', 'P3'],
    frames: [
      { blocks: [], note: 'All three processes are ready at time 0. The queue is P1, P2, P3.' },
      { blocks: [{ p: 'P1', start: 0, end: 2 }], note: 'P1 runs for one quantum (2). It still needs 2 more, so it goes to the back. Queue: P2, P3, P1.' },
      { blocks: [{ p: 'P1', start: 0, end: 2 }, { p: 'P2', start: 2, end: 4 }], note: 'P2 runs for 2 and still needs 1 more. Queue: P3, P1, P2.' },
      { blocks: [{ p: 'P1', start: 0, end: 2 }, { p: 'P2', start: 2, end: 4 }, { p: 'P3', start: 4, end: 6 }], note: 'P3 needs only 2, so it finishes at time 6. Queue: P1, P2.' },
      { blocks: [{ p: 'P1', start: 0, end: 2 }, { p: 'P2', start: 2, end: 4 }, { p: 'P3', start: 4, end: 6 }, { p: 'P1', start: 6, end: 8 }], note: 'P1 runs its last 2 units and finishes at time 8. Queue: P2.' },
      { blocks: [{ p: 'P1', start: 0, end: 2 }, { p: 'P2', start: 2, end: 4 }, { p: 'P3', start: 4, end: 6 }, { p: 'P1', start: 6, end: 8 }, { p: 'P2', start: 8, end: 9 }], note: 'P2 runs its last unit and finishes at time 9. Everything is done.' },
    ],
  },
});