addChapter('algorithms', 'dijkstra', {
  title: "Dijkstra's Algorithm",
  desc: 'Find the shortest path from one node to every other node.',
  tags: ['Shortest path', 'Weighted graph', 'Priority queue'],
  learn: [
    ['Shortest paths', "Dijkstra's algorithm finds the shortest path from one start node to every other node in a graph whose edge weights are not negative, such as road distances or network delays."],
    ['How it works', 'Keep the best known distance to every node: 0 for the start and infinity for the rest. Repeatedly take the unfinished node with the smallest distance and try to improve its neighbours through it (this is called relaxation). Once a node is taken, its distance is final.'],
    ['Speed and limits', 'A priority queue (heap) picks the next node quickly, giving O((V + E) log V). It does not work with negative edge weights; use Bellman-Ford for those.'],
  ],
  examples: [
    ["Dijkstra with a heap", `import heapq

def dijkstra(graph, start):
    dist = {node: float("inf") for node in graph}
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for nxt, w in graph[node]:
            if d + w < dist[nxt]:
                dist[nxt] = d + w
                heapq.heappush(heap, (dist[nxt], nxt))
    return dist

graph = {
    "A": [("B", 4), ("C", 2)],
    "B": [("A", 4), ("C", 1), ("D", 5)],
    "C": [("A", 2), ("B", 1), ("D", 8), ("E", 10)],
    "D": [("B", 5), ("C", 8), ("E", 2)],
    "E": [("C", 10), ("D", 2)],
}
print(dijkstra(graph, "A"))   # {'A': 0, 'B': 3, 'C': 2, 'D': 8, 'E': 10}`],
    ['Relaxation', `# Can we reach nxt faster by going through node?
if dist[node] + weight < dist[nxt]:
    dist[nxt] = dist[node] + weight
# This single check, repeated in the right order, is the heart of Dijkstra.`],
  ],
  practice: {
    task: 'For the directed graph = {"A": [("B", 1), ("C", 4)], "B": [("C", 2)], "C": []}, write dijkstra(graph, "A") and print the distances: {\'A\': 0, \'B\': 1, \'C\': 3}',
    starter: 'import heapq\n\ngraph = {"A": [("B", 1), ("C", 4)], "B": [("C", 2)], "C": []}\n\n',
    solution: `import heapq

graph = {"A": [("B", 1), ("C", 4)], "B": [("C", 2)], "C": []}

def dijkstra(graph, start):
    dist = {node: float("inf") for node in graph}
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for nxt, w in graph[node]:
            if d + w < dist[nxt]:
                dist[nxt] = d + w
                heapq.heappush(heap, (dist[nxt], nxt))
    return dist

print(dijkstra(graph, "A"))`,
  },
  challenge: {
    task: 'Write network_delay(times, n, k): times holds directed edges (u, v, w) between nodes 1 to n, and a signal starts at node k. Return the time until every node has the signal, or -1 if one is unreachable. Print network_delay([(2, 1, 1), (2, 3, 1), (3, 4, 1)], 4, 2): 2',
    starter: '# write your code here\n',
    solution: `import heapq

def network_delay(times, n, k):
    graph = {i: [] for i in range(1, n + 1)}
    for u, v, w in times:
        graph[u].append((v, w))
    dist = {i: float("inf") for i in graph}
    dist[k] = 0
    heap = [(0, k)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for nxt, w in graph[node]:
            if d + w < dist[nxt]:
                dist[nxt] = d + w
                heapq.heappush(heap, (dist[nxt], nxt))
    longest = max(dist.values())
    return -1 if longest == float("inf") else longest

print(network_delay([(2, 1, 1), (2, 3, 1), (3, 4, 1)], 4, 2))`,
  },
  viz: {
    type: 'graph',
    title: "Shortest distances from A. The number under each node is its best known distance so far.",
    width: 460, height: 290,
    nodes: { A: { x: 70, y: 145 }, B: { x: 220, y: 50 }, C: { x: 220, y: 235 }, D: { x: 390, y: 50 }, E: { x: 390, y: 235 } },
    edges: [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2]],
    code: [
      'import heapq',
      'def dijkstra(graph, start):',
      '    dist = {node: float("inf") for node in graph}',
      '    dist[start] = 0',
      '    heap = [(0, start)]',
      '    while heap:',
      '        d, node = heapq.heappop(heap)',
      '        if d > dist[node]:',
      '            continue',
      '        for nxt, w in graph[node]:',
      '            if d + w < dist[nxt]:',
      '                dist[nxt] = d + w',
      '                heapq.heappush(heap, (dist[nxt], nxt))',
      '    return dist',
    ],
    frames: [
      { tag: { A: '0', B: '∞', C: '∞', D: '∞', E: '∞' }, hl: { A: 'blue' }, line: 3, note: 'Start at A. Its distance is 0 and every other distance is unknown (∞). Dijkstra always takes the unfinished node with the smallest known distance.' },
      { tag: { A: '0', B: '4', C: '2', D: '∞', E: '∞' }, hl: { A: 'green' }, edges: { 'A-B': 'blue', 'A-C': 'blue' }, line: 11, note: 'From A, update its neighbours: B = 0 + 4 = 4 and C = 0 + 2 = 2. A is finished.' },
      { tag: { A: '0', B: '3', C: '2', D: '10', E: '12' }, hl: { A: 'green', C: 'green' }, edges: { 'C-B': 'blue', 'C-D': 'blue', 'C-E': 'blue' }, line: 11, note: 'The smallest unfinished distance is C (2). Through C: B improves from 4 to 3, D becomes 10 and E becomes 12. C is finished.' },
      { tag: { A: '0', B: '3', C: '2', D: '8', E: '12' }, hl: { A: 'green', C: 'green', B: 'green' }, edges: { 'B-D': 'blue' }, line: 11, note: 'Next is B (3). Through B, D improves from 10 to 8. B is finished.' },
      { tag: { A: '0', B: '3', C: '2', D: '8', E: '10' }, hl: { A: 'green', C: 'green', B: 'green', D: 'green' }, edges: { 'D-E': 'blue' }, line: 11, note: 'Next is D (8). Through D, E improves from 12 to 10. D is finished.' },
      { tag: { A: '0', B: '3', C: '2', D: '8', E: '10' }, hl: { A: 'green', B: 'green', C: 'green', D: 'green', E: 'green' }, edges: { 'A-C': 'green', 'C-B': 'green', 'B-D': 'green', 'D-E': 'green' }, line: 13, note: 'E is last (10). Shortest distances from A: C 2, B 3, D 8, E 10. The shortest path to E is A → C → B → D → E.' },
    ],
  },
});

addChapter('algorithms', 'toposort', {
  title: 'Topological Sort',
  desc: 'Order tasks so every task comes after the tasks it depends on.',
  tags: ['DAG', "Kahn's algorithm", 'Dependencies'],
  learn: [
    ['Ordering with dependencies', 'A topological sort lists the nodes of a directed graph so that every edge points forward: each node appears after all the nodes it depends on. Think of course prerequisites or build steps. It only exists if the graph has no cycle (a DAG).'],
    ["Kahn's algorithm", 'Count the in-degree of every node: how many edges point into it. Put the nodes with in-degree 0 in a queue. Repeatedly take a node, add it to the order, and lower the in-degree of its neighbours. A neighbour that reaches 0 joins the queue.'],
    ['Detecting cycles', 'If the finished order has fewer nodes than the graph, some nodes were always waiting on each other, so the graph has a cycle and no valid order exists. The time is O(V + E).'],
  ],
  examples: [
    ["Kahn's algorithm", `from collections import deque

def topo_sort(graph):
    indegree = {n: 0 for n in graph}
    for node in graph:
        for nxt in graph[node]:
            indegree[nxt] += 1
    queue = deque(n for n in graph if indegree[n] == 0)
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["E"], "E": []}
print(topo_sort(graph))   # ['A', 'B', 'C', 'D', 'E']`],
    ['Detecting a cycle', `from collections import deque

def has_cycle(graph):
    indegree = {n: 0 for n in graph}
    for node in graph:
        for nxt in graph[node]:
            indegree[nxt] += 1
    queue = deque(n for n in graph if indegree[n] == 0)
    done = 0
    while queue:
        node = queue.popleft()
        done += 1
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return done != len(graph)

print(has_cycle({"X": ["Y"], "Y": ["Z"], "Z": []}))      # False
print(has_cycle({"X": ["Y"], "Y": ["Z"], "Z": ["Y"]}))   # True`],
  ],
  practice: {
    task: 'Write topo_sort(graph) using in-degrees and a queue. For graph = {"A": ["C"], "B": ["C"], "C": []} print topo_sort(graph): [\'A\', \'B\', \'C\']',
    starter: 'graph = {"A": ["C"], "B": ["C"], "C": []}\n\n',
    solution: `from collections import deque

graph = {"A": ["C"], "B": ["C"], "C": []}

def topo_sort(graph):
    indegree = {n: 0 for n in graph}
    for node in graph:
        for nxt in graph[node]:
            indegree[nxt] += 1
    queue = deque(n for n in graph if indegree[n] == 0)
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order

print(topo_sort(graph))`,
  },
  challenge: {
    task: 'There are n courses numbered 0 to n-1. A pair (a, b) means course b must be taken before course a. Write can_finish(n, prerequisites) that returns True if all courses can be completed. Print can_finish(2, [(1, 0)]) and can_finish(2, [(1, 0), (0, 1)]): True then False',
    starter: '# write your code here\n',
    solution: `from collections import deque

def can_finish(n, prerequisites):
    graph = {i: [] for i in range(n)}
    indegree = [0] * n
    for a, b in prerequisites:
        graph[b].append(a)
        indegree[a] += 1
    queue = deque(i for i in range(n) if indegree[i] == 0)
    done = 0
    while queue:
        node = queue.popleft()
        done += 1
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return done == n

print(can_finish(2, [(1, 0)]))
print(can_finish(2, [(1, 0), (0, 1)]))`,
  },
  viz: {
    type: 'graph',
    title: "Kahn's algorithm. The number under each task is its in-degree: how many tasks must finish before it.",
    directed: true, width: 580, height: 290,
    nodes: { A: { x: 70, y: 145 }, B: { x: 210, y: 55 }, C: { x: 210, y: 235 }, D: { x: 370, y: 145 }, E: { x: 510, y: 145 } },
    edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['D', 'E']],
    code: [
      'def topo_sort(graph):',
      '    indegree = {n: 0 for n in graph}',
      '    for node in graph:',
      '        for nxt in graph[node]:',
      '            indegree[nxt] += 1',
      '    queue = deque(n for n in graph if indegree[n] == 0)',
      '    order = []',
      '    while queue:',
      '        node = queue.popleft()',
      '        order.append(node)',
      '        for nxt in graph[node]:',
      '            indegree[nxt] -= 1',
      '            if indegree[nxt] == 0:',
      '                queue.append(nxt)',
      '    return order',
    ],
    frames: [
      { tag: { A: '0', B: '1', C: '1', D: '2', E: '1' }, hl: { A: 'blue' }, line: 5, note: 'A has in-degree 0: nothing must come before it, so it is ready. The queue starts as [A].' },
      { tag: { A: '✓', B: '0', C: '0', D: '2', E: '1' }, hl: { A: 'green', B: 'blue', C: 'blue' }, edges: { 'A-B': 'blue', 'A-C': 'blue' }, line: 11, note: 'Take A: order = [A]. Removing A lowers the in-degree of B and C to 0, so both are ready. Queue: [B, C].' },
      { tag: { A: '✓', B: '✓', C: '0', D: '1', E: '1' }, hl: { A: 'green', B: 'green', C: 'blue' }, edges: { 'B-D': 'blue' }, line: 11, note: 'Take B: order = [A, B]. D drops from 2 to 1, so it still has to wait for C.' },
      { tag: { A: '✓', B: '✓', C: '✓', D: '0', E: '1' }, hl: { A: 'green', B: 'green', C: 'green', D: 'blue' }, edges: { 'C-D': 'blue' }, line: 12, note: 'Take C: order = [A, B, C]. D drops to 0, so D is ready.' },
      { tag: { A: '✓', B: '✓', C: '✓', D: '✓', E: '0' }, hl: { A: 'green', B: 'green', C: 'green', D: 'green', E: 'blue' }, edges: { 'D-E': 'blue' }, line: 13, note: 'Take D: order = [A, B, C, D]. E drops to 0 and is ready.' },
      { tag: { A: '✓', B: '✓', C: '✓', D: '✓', E: '✓' }, hl: { A: 'green', B: 'green', C: 'green', D: 'green', E: 'green' }, line: 14, note: 'Take E: order = [A, B, C, D, E]. Every task came after the tasks it depends on. If some nodes never became ready, the graph would contain a cycle.' },
    ],
  },
});

addChapter('algorithms', 'backtracking', {
  title: 'Backtracking',
  desc: 'Build a solution one choice at a time and undo choices that fail.',
  tags: ['Recursion', 'Subsets', 'Pruning'],
  learn: [
    ['Try, check, undo', 'Backtracking builds a solution one choice at a time. When a choice leads to a dead end, or the solution is complete, it undoes the last choice (backtracks) and tries the next option. It is a smart brute force that abandons bad paths early.'],
    ['The template', 'A recursive function that (1) records the answer when the partial solution is complete, (2) loops over the available choices, (3) makes a choice, (4) recurses, and (5) undoes the choice. The undo step lets the next option start from a clean state.'],
    ['Pruning', 'Check the constraints before recursing, so invalid branches are cut off early and never explored. Typical problems: subsets, permutations, N-Queens, Sudoku and word search.'],
  ],
  examples: [
    ['All subsets', `def subsets(nums):
    result, path = [], []

    def backtrack(start):
        result.append(path[:])          # every partial path is a valid subset
        for i in range(start, len(nums)):
            path.append(nums[i])        # choose
            backtrack(i + 1)            # explore
            path.pop()                  # undo

    backtrack(0)
    return result

print(subsets([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]`],
    ['All permutations', `def permutations(nums):
    result, path = [], []
    used = [False] * len(nums)

    def backtrack():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result

print(permutations([1, 2, 3]))
# [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]`],
  ],
  practice: {
    task: 'Write subsets(nums) using backtracking and print len(subsets([1, 2, 3, 4])): 16',
    starter: '# write your code here\n',
    solution: `def subsets(nums):
    result, path = [], []

    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result

print(len(subsets([1, 2, 3, 4])))`,
  },
  challenge: {
    task: 'Write combo_sum(nums, target) that returns every combination of the numbers (each may be used any number of times) that adds up to target. Print combo_sum([2, 3, 6, 7], 7): [[2, 2, 3], [7]]',
    starter: '# write your code here\n',
    solution: `def combo_sum(nums, target):
    result, path = [], []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:
                continue
            path.append(nums[i])
            backtrack(i, remaining - nums[i])
            path.pop()

    backtrack(0, target)
    return result

print(combo_sum([2, 3, 6, 7], 7))`,
  },
  viz: {
    type: 'array',
    title: 'Find every subset of [1, 2, 3]. Highlighted items are in the current path.',
    cells: [1, 2, 3],
    code: [
      'def subsets(nums):',
      '    result, path = [], []',
      '    def backtrack(start):',
      '        result.append(path[:])',
      '        for i in range(start, len(nums)):',
      '            path.append(nums[i])',
      '            backtrack(i + 1)',
      '            path.pop()',
      '    backtrack(0)',
      '    return result',
    ],
    frames: [
      { line: 3, note: 'The path is empty: []. The empty set is a valid subset, so record it.' },
      { hl: { 0: 'green' }, line: 5, note: 'Choose 1. Path: [1]. Record [1].' },
      { hl: { 0: 'green', 1: 'green' }, line: 5, note: 'Choose 2. Path: [1, 2]. Record [1, 2].' },
      { hl: { 0: 'green', 1: 'green', 2: 'green' }, line: 5, note: 'Choose 3. Path: [1, 2, 3]. Record it. No items are left, so this branch ends.' },
      { hl: { 0: 'green' }, dim: [1, 2], line: 7, note: 'Backtrack: undo 3, then undo 2. Back at [1], the next choice to try is 3.' },
      { hl: { 0: 'green', 2: 'green' }, line: 5, note: 'Choose 3 instead of 2. Path: [1, 3]. Record [1, 3].' },
      { hl: { 1: 'green' }, line: 5, note: 'Backtrack all the way to [], then choose 2. Path: [2]. Record [2].' },
      { hl: { 1: 'green', 2: 'green' }, line: 5, note: 'Choose 3. Path: [2, 3]. Record [2, 3].' },
      { hl: { 2: 'green' }, line: 5, note: 'Backtrack, then choose 3 on its own. Path: [3]. Record [3].' },
      { line: 9, note: 'Every branch has been explored. 8 subsets were found: [], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3].' },
    ],
  },
});