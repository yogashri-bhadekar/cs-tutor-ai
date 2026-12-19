addChapter('algorithms', 'slidingwindow', {
  title: 'Sliding Window',
  desc: 'Slide a range along the data, updating the answer instead of recomputing it.',
  tags: ['Subarrays', 'O(n)', 'Substrings'],
  learn: [
    ['The idea', 'A sliding window is a range of consecutive items that moves along an array. Instead of recomputing the answer for every range from scratch, you add the item that enters the window and remove the item that leaves, so each step costs O(1) and the whole scan is O(n).'],
    ['Fixed-size windows', 'When the window size k is given, such as the maximum sum of any 3 consecutive numbers, compute the first window once. Then slide: add the new item on the right and subtract the old item on the left.'],
    ['Variable-size windows', 'When the size depends on a condition, such as the longest substring without repeating characters, grow the window by moving the right end and shrink it from the left whenever the condition breaks.'],
  ],
  examples: [
    ['Maximum sum of k consecutive items', `def max_window_sum(nums, k):
    window = sum(nums[:k])
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]   # add the new item, drop the old one
        best = max(best, window)
    return best

print(max_window_sum([2, 1, 5, 1, 3, 2], 3))   # 9`],
    ['Longest substring without repeating characters', `def longest_unique(s):
    seen = set()
    left = best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"))   # 3`],
  ],
  practice: {
    task: 'Given nums = [4, 2, 1, 7, 8, 1, 2, 8, 1, 0] and k = 3, use a sliding window to print the largest sum of 3 consecutive items: 16',
    starter: 'nums = [4, 2, 1, 7, 8, 1, 2, 8, 1, 0]\nk = 3\n\n',
    solution: `nums = [4, 2, 1, 7, 8, 1, 2, 8, 1, 0]
k = 3
window = sum(nums[:k])
best = window
for right in range(k, len(nums)):
    window += nums[right] - nums[right - k]
    best = max(best, window)
print(best)`,
  },
  challenge: {
    task: 'Write smallest_subarray(nums, target) that returns the length of the shortest run of consecutive items whose sum is at least target, or 0 if there is none. Print smallest_subarray([2, 3, 1, 2, 4, 3], 7): 2',
    starter: '# write your code here\n',
    solution: `def smallest_subarray(nums, target):
    left = total = 0
    best = float("inf")
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best

print(smallest_subarray([2, 3, 1, 2, 4, 3], 7))`,
  },
  viz: {
    type: 'array',
    title: 'Maximum sum of any 3 consecutive items.',
    cells: [2, 1, 5, 1, 3, 2],
    code: [
      'def max_window_sum(nums, k):',
      '    window = sum(nums[:k])',
      '    best = window',
      '    for right in range(k, len(nums)):',
      '        window += nums[right] - nums[right - k]',
      '        best = max(best, window)',
      '    return best',
    ],
    frames: [
      { range: [0, 2], hl: { 0: 'blue', 1: 'blue', 2: 'blue' }, line: 1, note: 'The first window covers the first 3 items: 2 + 1 + 5 = 8. So best = 8.' },
      { range: [1, 3], dim: [0], hl: { 1: 'blue', 2: 'blue', 3: 'blue' }, line: 4, note: 'Slide right by one: add the new item 1 and remove the old item 2. The sum is 8 + 1 − 2 = 7. best stays 8.' },
      { range: [2, 4], dim: [0, 1], hl: { 2: 'green', 3: 'green', 4: 'green' }, line: 5, note: 'Slide again: add 3 and remove 1. The sum is 7 + 3 − 1 = 9, a new best.' },
      { range: [3, 5], dim: [0, 1, 2], hl: { 3: 'blue', 4: 'blue', 5: 'blue' }, line: 4, note: 'Slide again: add 2 and remove 5. The sum is 9 + 2 − 5 = 6. best stays 9.' },
      { range: [2, 4], dim: [0, 1, 5], hl: { 2: 'green', 3: 'green', 4: 'green' }, line: 6, note: 'Done. The best window is 5 + 1 + 3 = 9. Each slide cost O(1), so the whole scan is O(n).' },
    ],
  },
});

addChapter('algorithms', 'dynprog', {
  title: 'Dynamic Programming',
  desc: 'Solve each subproblem once and reuse the answer.',
  tags: ['Memoization', 'Tabulation', 'Recurrence'],
  learn: [
    ['Overlapping subproblems', 'Dynamic programming solves a problem by breaking it into smaller subproblems, solving each only once, and storing the answers so they are never recomputed. It works when subproblems overlap and the best answer is built from the best answers to smaller ones.'],
    ['Two styles', 'Top-down (memoization) is plain recursion that remembers its results in a dictionary. Bottom-up (tabulation) fills a table from the smallest case upward with a loop. Both turn exponential time into polynomial time.'],
    ['How to approach it', 'Say in words what dp[i] means, find the base cases, write the rule that builds dp[i] from smaller entries (the recurrence), then decide the order to fill the table.'],
  ],
  examples: [
    ['Fibonacci, bottom-up', `def fib(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

print(fib(10))   # 55`],
    ['Minimum coins, bottom-up', `def min_coins(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1

print(min_coins([1, 3, 4], 6))   # 2 (3 + 3)`],
    ['Memoization', `def climb(n, memo={}):
    if n <= 2:
        return n
    if n not in memo:
        memo[n] = climb(n - 1) + climb(n - 2)
    return memo[n]

print(climb(10))   # 89`],
  ],
  practice: {
    task: 'Write climb_stairs(n): the number of ways to climb n steps taking 1 or 2 steps at a time, using a bottom-up table. Print climb_stairs(6): 13',
    starter: '# write your code here\n',
    solution: `def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

print(climb_stairs(6))`,
  },
  challenge: {
    task: 'Houses on a street hold money, but you cannot rob two neighbouring houses. Write rob(houses) that returns the maximum total. Print rob([2, 7, 9, 3, 1]): 12',
    starter: '# write your code here\n',
    solution: `def rob(houses):
    take, skip = 0, 0
    for money in houses:
        take, skip = skip + money, max(take, skip)
    return max(take, skip)

print(rob([2, 7, 9, 3, 1]))`,
  },
  viz: {
    type: 'array',
    title: 'Fewest coins to make 6 with coins 1, 3 and 4. dp[a] is the answer for amount a.',
    cells: [0, '∞', '∞', '∞', '∞', '∞', '∞'],
    code: [
      'def min_coins(coins, amount):',
      '    dp = [0] + [INF] * amount',
      '    for a in range(1, amount + 1):',
      '        for c in coins:',
      '            if c <= a:',
      '                dp[a] = min(dp[a], dp[a - c] + 1)',
      '    return dp[amount]',
    ],
    frames: [
      { line: 1, hl: { 0: 'blue' }, note: 'dp[a] is the fewest coins needed to make amount a. dp[0] = 0 because zero coins make zero. Everything else starts at infinity.' },
      { cells: [0, 1, '∞', '∞', '∞', '∞', '∞'], hl: { 1: 'green', 0: 'blue' }, line: 5, note: 'Amount 1: only coin 1 fits, so dp[1] = dp[0] + 1 = 1.' },
      { cells: [0, 1, 2, '∞', '∞', '∞', '∞'], hl: { 2: 'green', 1: 'blue' }, line: 5, note: 'Amount 2: only coin 1 fits, so dp[2] = dp[1] + 1 = 2.' },
      { cells: [0, 1, 2, 1, '∞', '∞', '∞'], hl: { 3: 'green', 0: 'blue' }, line: 5, note: 'Amount 3: coin 3 gives dp[0] + 1 = 1, better than coin 1 (dp[2] + 1 = 3). So dp[3] = 1.' },
      { cells: [0, 1, 2, 1, 1, '∞', '∞'], hl: { 4: 'green', 0: 'blue' }, line: 5, note: 'Amount 4: coin 4 gives dp[0] + 1 = 1. So dp[4] = 1.' },
      { cells: [0, 1, 2, 1, 1, 2, '∞'], hl: { 5: 'green', 4: 'blue' }, line: 5, note: 'Amount 5: coin 1 gives dp[4] + 1 = 2 and coin 4 gives dp[1] + 1 = 2. So dp[5] = 2.' },
      { cells: [0, 1, 2, 1, 1, 2, 2], hl: { 6: 'green', 3: 'blue' }, line: 6, note: 'Amount 6: coin 3 gives dp[3] + 1 = 2. Greedy would take 4 + 1 + 1 = 3 coins, but dp finds 3 + 3 = 2 coins.' },
    ],
  },
});

addChapter('algorithms', 'greedy', {
  title: 'Greedy Algorithms',
  desc: 'Take the best choice at each step and never look back.',
  tags: ['Local choice', 'Activity selection', 'Coins'],
  learn: [
    ['The idea', 'A greedy algorithm builds a solution step by step, always taking the choice that looks best right now, and never goes back. It is fast and simple, but it is only correct when a locally best choice never prevents a globally best answer (the greedy-choice property).'],
    ['When it works', 'Classic cases are activity selection (always pick the activity that finishes first), fractional knapsack (take items with the best value per weight) and coin change with standard coins such as 25, 10, 5 and 1.'],
    ['When it fails', 'With coins 1, 3 and 4, making 6 greedily gives 4 + 1 + 1 (3 coins), but 3 + 3 uses only 2. When greedy can fail, prove it works for your problem or use dynamic programming instead.'],
  ],
  examples: [
    ['Greedy coin change', `def greedy_coins(coins, amount):
    result = []
    for coin in sorted(coins, reverse=True):
        while amount >= coin:
            amount -= coin
            result.append(coin)
    return result

print(greedy_coins([25, 10, 5, 1], 41))   # [25, 10, 5, 1]`],
    ['Activity selection', `def max_activities(intervals):
    intervals.sort(key=lambda x: x[1])   # earliest finish first
    count, last_end = 0, 0
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count

print(max_activities([(1, 3), (2, 4), (3, 5), (0, 6), (5, 7), (8, 9)]))   # 4`],
  ],
  practice: {
    task: 'Write min_coins_greedy(amount) using the coins 25, 10, 5 and 1, returning how many coins it uses. Print min_coins_greedy(68): 7',
    starter: '# write your code here\n',
    solution: `def min_coins_greedy(amount):
    count = 0
    for coin in (25, 10, 5, 1):
        count += amount // coin
        amount %= coin
    return count

print(min_coins_greedy(68))`,
  },
  challenge: {
    task: 'Write can_reach_end(nums), where nums[i] is the longest jump you can make from index i. Return True if you can reach the last index, by tracking the furthest index you can reach. Print can_reach_end([2, 3, 1, 1, 4]) and can_reach_end([3, 2, 1, 0, 4]): True then False',
    starter: '# write your code here\n',
    solution: `def can_reach_end(nums):
    furthest = 0
    for i, jump in enumerate(nums):
        if i > furthest:
            return False
        furthest = max(furthest, i + jump)
    return True

print(can_reach_end([2, 3, 1, 1, 4]))
print(can_reach_end([3, 2, 1, 0, 4]))`,
  },
  viz: {
    type: 'array',
    title: 'Make 41 with the fewest coins. Coins are tried from the largest to the smallest.',
    cells: [25, 10, 5, 1],
    code: [
      'def greedy_coins(coins, amount):',
      '    result = []',
      '    for coin in sorted(coins, reverse=True):',
      '        while amount >= coin:',
      '            amount -= coin',
      '            result.append(coin)',
      '    return result',
    ],
    frames: [
      { line: 1, note: 'We need 41. Sort the coins from largest to smallest and try each in turn.' },
      { ptr: { coin: 0 }, hl: { 0: 'blue' }, line: 4, note: 'Take 25. Remaining: 41 − 25 = 16.' },
      { ptr: { coin: 0 }, hl: { 0: 'blue' }, line: 3, note: 'Another 25 does not fit (16 is smaller), so move on to the next coin.' },
      { ptr: { coin: 1 }, hl: { 0: 'green', 1: 'blue' }, line: 4, note: 'Take 10. Remaining: 16 − 10 = 6. Another 10 does not fit.' },
      { ptr: { coin: 2 }, hl: { 0: 'green', 1: 'green', 2: 'blue' }, line: 4, note: 'Take 5. Remaining: 6 − 5 = 1.' },
      { ptr: { coin: 3 }, hl: { 0: 'green', 1: 'green', 2: 'green', 3: 'blue' }, line: 4, note: 'Take 1. Remaining: 0.' },
      { hl: { 0: 'green', 1: 'green', 2: 'green', 3: 'green' }, line: 6, note: 'Done: 25 + 10 + 5 + 1 = 41 uses 4 coins. This is optimal for these coins, but greedy fails for coins like 1, 3 and 4.' },
    ],
  },
});

addChapter('dsa', 'unionfind', {
  title: 'Union-Find',
  desc: 'Track which items belong to the same group, and merge groups quickly.',
  tags: ['Disjoint sets', 'Path compression', 'Components'],
  learn: [
    ['What it solves', 'Union-Find (disjoint set union) keeps track of items split into groups. find(x) tells you which group x belongs to, and union(a, b) merges two groups. It answers "are these connected?" in almost O(1) time.'],
    ['How it works', 'Every item points to a parent. The item at the top of a chain, which points to itself, is the group leader (the root). find follows parents up to the root, and union hangs one root under the other.'],
    ['Two speed-ups', 'Path compression makes every item on the way up point straight at the root. Union by size attaches the smaller tree under the larger one. Together they make each operation nearly constant time.'],
    ['Where it is used', 'Detecting cycles in a graph, counting connected components, grouping friends or islands, and Kruskal\'s minimum spanning tree algorithm.'],
  ],
  examples: [
    ['Find and union', `parent = list(range(6))

def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])   # path compression
    return parent[x]

def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb

union(0, 1)
union(1, 2)
union(3, 4)
print(find(0) == find(2))   # True
print(find(0) == find(3))   # False`],
    ['Counting components', `parent = list(range(5))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

components = 5
for a, b in [(0, 1), (1, 2), (3, 4)]:
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb
        components -= 1
print(components)   # 2`],
  ],
  practice: {
    task: 'Start with parent = list(range(5)) and write find and union functions. Union (0, 1) and (3, 4), then print whether 0 and 1 are connected and whether 1 and 3 are connected: True then False',
    starter: 'parent = list(range(5))\n\n',
    solution: `parent = list(range(5))

def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])
    return parent[x]

def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb

union(0, 1)
union(3, 4)
print(find(0) == find(1))
print(find(1) == find(3))`,
  },
  challenge: {
    task: 'Write count_components(n, edges) that returns the number of connected groups among n nodes numbered 0 to n-1, using Union-Find. Print count_components(6, [(0, 1), (1, 2), (3, 4)]): 3',
    starter: '# write your code here\n',
    solution: `def count_components(n, edges):
    parent = list(range(n))

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    count = n
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            count -= 1
    return count

print(count_components(6, [(0, 1), (1, 2), (3, 4)]))`,
  },
  viz: {
    type: 'array',
    title: 'The array shows the parent of each item (the number under a box is the item itself).',
    cells: [0, 1, 2, 3, 4, 5],
    code: [
      'def find(x):',
      '    if parent[x] != x:',
      '        parent[x] = find(parent[x])',
      '    return parent[x]',
      '',
      'def union(a, b):',
      '    ra, rb = find(a), find(b)',
      '    if ra != rb:',
      '        parent[ra] = rb',
    ],
    frames: [
      { note: 'At the start every item is its own parent (parent[i] = i), so there are 6 separate groups and every item is a root.' },
      { cells: [1, 1, 2, 3, 4, 5], hl: { 0: 'green', 1: 'blue' }, line: 8, note: 'union(0, 1): the root of 0 is 0 and the root of 1 is 1. Set parent[0] = 1. Now 0 and 1 are one group with root 1.' },
      { cells: [1, 2, 2, 3, 4, 5], hl: { 1: 'green', 2: 'blue' }, line: 8, note: 'union(1, 2): find(1) is 1 and find(2) is 2. Set parent[1] = 2. The chain 0 → 1 → 2 now has root 2.' },
      { cells: [1, 2, 2, 4, 4, 5], hl: { 3: 'green', 4: 'blue' }, line: 8, note: 'union(3, 4): set parent[3] = 4. There are now three groups: {0, 1, 2}, {3, 4} and {5}.' },
      { cells: [2, 2, 2, 4, 4, 5], hl: { 0: 'green', 2: 'blue' }, line: 2, note: 'find(0) climbs 0 → 1 → 2 and finds the root 2. Path compression then sets parent[0] = 2, so the next find(0) takes just one step.' },
      { cells: [2, 2, 2, 4, 4, 5], hl: { 2: 'blue', 4: 'gold' }, line: 3, note: 'find(0) = 2 but find(3) = 4. Different roots mean different groups, so 0 and 3 are not connected.' },
    ],
  },
});