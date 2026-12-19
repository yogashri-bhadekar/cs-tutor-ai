addChapter('dsa', 'avl', {
  title: 'AVL Trees',
  desc: 'A binary search tree that rebalances itself with rotations.',
  tags: ['Balance factor', 'Rotations', 'O(log n)'],
  learn: [
    ['Why balance?', 'A plain binary search tree can become a long chain if you insert sorted data (10, 20, 30, 40...), and then every search takes O(n). An AVL tree prevents this by keeping the tree balanced after every insert and delete, so search, insert and delete always take O(log n).'],
    ['Balance factor', 'For each node, balance factor = height of the left subtree − height of the right subtree. An AVL tree requires every node to have a balance factor of −1, 0 or +1. After an insert, if a node reaches +2 or −2, a rotation fixes it.'],
    ['The four cases', 'Left-Left (+2, left child leans left): one right rotation. Right-Right (−2, right child leans right): one left rotation. Left-Right (+2, left child leans right): rotate the child left, then rotate right. Right-Left (−2, right child leans left): rotate the child right, then rotate left. A rotation never breaks the in-order (sorted) order.'],
  ],
  examples: [
    ['AVL insert with rotations', `class Node:
    def __init__(self, key):
        self.key = key
        self.left = self.right = None
        self.height = 1

def height(n):
    return n.height if n else 0

def balance(n):
    return height(n.left) - height(n.right)

def update(n):
    n.height = 1 + max(height(n.left), height(n.right))

def rotate_right(z):
    y = z.left
    z.left = y.right
    y.right = z
    update(z)
    update(y)
    return y

def rotate_left(z):
    y = z.right
    z.right = y.left
    y.left = z
    update(z)
    update(y)
    return y

def insert(node, key):
    if not node:
        return Node(key)
    if key < node.key:
        node.left = insert(node.left, key)
    else:
        node.right = insert(node.right, key)
    update(node)
    b = balance(node)
    if b > 1 and key < node.left.key:       # left-left
        return rotate_right(node)
    if b < -1 and key > node.right.key:     # right-right
        return rotate_left(node)
    if b > 1:                               # left-right
        node.left = rotate_left(node.left)
        return rotate_right(node)
    if b < -1:                              # right-left
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

root = None
for k in [10, 20, 30, 40, 50]:
    root = insert(root, k)
print(root.key)   # 20 (a plain BST would be a chain with 10 as root)`],
    ['Balance factor of a tree', `class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def height(n):
    return 0 if n is None else 1 + max(height(n.left), height(n.right))

root = Node(20, Node(10), Node(30, None, Node(40)))
print(height(root.left) - height(root.right))   # 1 - 2 = -1, still balanced`],
  ],
  practice: {
    task: 'Build a tree with root 30, left child 20, and 20 has a left child 10. Write height(node) and print the root balance factor (height of left minus height of right): 2',
    starter: 'class Node:\n    def __init__(self, key, left=None, right=None):\n        self.key, self.left, self.right = key, left, right\n\n',
    solution: `class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def height(n):
    return 0 if n is None else 1 + max(height(n.left), height(n.right))

root = Node(30, Node(20, Node(10)))
print(height(root.left) - height(root.right))`,
  },
  challenge: {
    task: 'Write is_avl(root) that returns True only if every node has a balance factor between -1 and 1. Print it for Node(2, Node(1), Node(3)) and for the chain Node(1, None, Node(2, None, Node(3))): True then False',
    starter: 'class Node:\n    def __init__(self, key, left=None, right=None):\n        self.key, self.left, self.right = key, left, right\n\n',
    solution: `class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def is_avl(root):
    def check(n):
        if n is None:
            return 0
        lh, rh = check(n.left), check(n.right)
        if lh == -1 or rh == -1 or abs(lh - rh) > 1:
            return -1
        return 1 + max(lh, rh)
    return check(root) != -1

print(is_avl(Node(2, Node(1), Node(3))))
print(is_avl(Node(1, None, Node(2, None, Node(3)))))`,
  },
  viz: [
    {
      label: 'Left-Left: right rotation', type: 'graph', width: 380, height: 280,
      title: 'Insert 30, 20, 10 in that order. bf is the balance factor of each node.',
      nodes: { 30: { x: 230, y: 45 }, 20: { x: 150, y: 135 }, 10: { x: 70, y: 225 } },
      edges: [['30', '20'], ['20', '10']],
      code: ['def rotate_right(z):', '    y = z.left', '    z.left = y.right', '    y.right = z', '    return y'],
      frames: [
        { hide: ['20', '10'], tag: { 30: 'bf 0' }, hl: { 30: 'blue' }, note: 'Insert 30. A single node is balanced. The balance factor (bf) is the height of the left subtree minus the height of the right.' },
        { hide: ['10'], tag: { 30: 'bf +1', 20: 'bf 0' }, hl: { 20: 'blue' }, note: 'Insert 20, which goes to the left of 30. Node 30 now has bf +1, which is still allowed.' },
        { tag: { 30: 'bf +2', 20: 'bf +1', 10: 'bf 0' }, hl: { 30: 'red', 10: 'blue' }, note: 'Insert 10. Node 30 now has bf +2: its left side is two levels taller than its right. This is the left-left case, so it needs a right rotation around 30.' },
        { tag: { 30: 'z', 20: 'y' }, hl: { 30: 'red', 20: 'blue' }, line: 1, note: 'z = 30 is the unbalanced node and y = z.left = 20. The rotation lifts y above z.' },
        { links: [['20', '10'], ['20', '30']], pos: { 20: { x: 230, y: 45 }, 10: { x: 150, y: 135 }, 30: { x: 310, y: 135 } }, tag: { 20: 'bf 0', 10: 'bf 0', 30: 'bf 0' }, hl: { 20: 'green', 10: 'green', 30: 'green' }, line: 3, note: 'After the rotation 20 is the root, 10 is its left child and 30 is its right child. Every bf is 0 again, and the sorted order 10, 20, 30 is unchanged.' },
      ],
    },
    {
      label: 'Right-Right: left rotation', type: 'graph', width: 380, height: 280,
      title: 'Insert 10, 20, 30 in that order. The tree leans to the right.',
      nodes: { 10: { x: 110, y: 45 }, 20: { x: 190, y: 135 }, 30: { x: 270, y: 225 } },
      edges: [['10', '20'], ['20', '30']],
      code: ['def rotate_left(z):', '    y = z.right', '    z.right = y.left', '    y.left = z', '    return y'],
      frames: [
        { hide: ['20', '30'], tag: { 10: 'bf 0' }, hl: { 10: 'blue' }, note: 'Insert 10. A single node is balanced.' },
        { hide: ['30'], tag: { 10: 'bf -1', 20: 'bf 0' }, hl: { 20: 'blue' }, note: 'Insert 20, to the right of 10. Node 10 has bf −1, which is still allowed.' },
        { tag: { 10: 'bf -2', 20: 'bf -1', 30: 'bf 0' }, hl: { 10: 'red', 30: 'blue' }, note: 'Insert 30. Node 10 now has bf −2: its right side is two levels taller. This is the right-right case, so it needs a left rotation around 10.' },
        { tag: { 10: 'z', 20: 'y' }, hl: { 10: 'red', 20: 'blue' }, line: 1, note: 'z = 10 is the unbalanced node and y = z.right = 20. The rotation lifts y above z.' },
        { links: [['20', '10'], ['20', '30']], pos: { 20: { x: 190, y: 45 }, 10: { x: 110, y: 135 }, 30: { x: 270, y: 135 } }, tag: { 20: 'bf 0', 10: 'bf 0', 30: 'bf 0' }, hl: { 20: 'green', 10: 'green', 30: 'green' }, line: 3, note: 'After the rotation 20 is the root with 10 on its left and 30 on its right. The tree is balanced again.' },
      ],
    },
    {
      label: 'Left-Right: double rotation', type: 'graph', width: 400, height: 280,
      title: 'Insert 30, 10, 20 in that order. One rotation is not enough here.',
      nodes: { 30: { x: 260, y: 45 }, 10: { x: 180, y: 135 }, 20: { x: 260, y: 225 } },
      edges: [['30', '10'], ['10', '20']],
      code: ['node.left = rotate_left(node.left)   # step 1', 'return rotate_right(node)              # step 2'],
      frames: [
        { hide: ['10', '20'], tag: { 30: 'bf 0' }, hl: { 30: 'blue' }, note: 'Insert 30.' },
        { hide: ['20'], tag: { 30: 'bf +1', 10: 'bf 0' }, hl: { 10: 'blue' }, note: 'Insert 10 to the left of 30. Still balanced.' },
        { tag: { 30: 'bf +2', 10: 'bf -1', 20: 'bf 0' }, hl: { 30: 'red', 10: 'gold', 20: 'blue' }, note: 'Insert 20, which lands to the right of 10. Node 30 has bf +2, but its left child 10 leans the other way (bf −1). This is the left-right case, and a single right rotation would just move the problem.' },
        { links: [['30', '20'], ['20', '10']], pos: { 30: { x: 260, y: 45 }, 20: { x: 180, y: 135 }, 10: { x: 100, y: 225 } }, tag: { 30: 'bf +2', 20: 'bf +1', 10: 'bf 0' }, hl: { 20: 'blue', 30: 'red' }, line: 0, note: 'Step 1: rotate left around 10. Now 20 is the left child of 30, and the tree has become the simple left-left case.' },
        { links: [['20', '10'], ['20', '30']], pos: { 20: { x: 220, y: 45 }, 10: { x: 140, y: 135 }, 30: { x: 300, y: 135 } }, tag: { 20: 'bf 0', 10: 'bf 0', 30: 'bf 0' }, hl: { 20: 'green', 10: 'green', 30: 'green' }, line: 1, note: 'Step 2: rotate right around 30. Now 20 is the root and the tree is balanced. A left-right case always needs these two rotations.' },
      ],
    },
  ],
});

addChapter('dsa', 'tries', {
  title: 'Tries',
  desc: 'A prefix tree for fast word lookup and autocomplete.',
  tags: ['Prefix tree', 'Autocomplete', 'O(length)'],
  learn: [
    ['What is a trie?', 'A trie (prefix tree) stores words one letter per node. Words that share a beginning share the same path: "cat", "car" and "can" all start with the nodes c and a. Each node has links to its next letters and a flag that marks where a word ends.'],
    ['Operations', 'Insert, search and prefix check all follow the letters of the word from the root, so they take O(L) time where L is the word length, no matter how many words are stored. search("ca") is False if "ca" was never inserted as a word, even though the path exists, because the end flag is not set.'],
    ['Where it is used', 'Autocomplete and search suggestions, spell checkers, phone contact search and IP routing. A hash table can look up a whole word, but only a trie can efficiently find every word that starts with a prefix.'],
  ],
  examples: [
    ['A Trie class', `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

t = Trie()
for w in ["cat", "car", "can"]:
    t.insert(w)
print(t.search("car"))        # True
print(t.search("ca"))         # False (a prefix, not a word)
print(t.starts_with("ca"))    # True`],
    ['Autocomplete', `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

root = TrieNode()
for word in ["cat", "car", "can", "dog"]:
    node = root
    for ch in word:
        node = node.children.setdefault(ch, TrieNode())
    node.is_end = True

def suggestions(prefix):
    node = root
    for ch in prefix:
        if ch not in node.children:
            return []
        node = node.children[ch]
    found = []
    def collect(n, path):
        if n.is_end:
            found.append(prefix + path)
        for ch in sorted(n.children):
            collect(n.children[ch], path + ch)
    collect(node, "")
    return found

print(suggestions("ca"))   # ['can', 'car', 'cat']`],
  ],
  practice: {
    task: 'Write a Trie with insert and search. Insert "cat" and "car", then print search("car") and search("ca"): True then False',
    starter: '# write your code here\n',
    solution: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return node.is_end

t = Trie()
t.insert("cat")
t.insert("car")
print(t.search("car"))
print(t.search("ca"))`,
  },
  challenge: {
    task: 'Write count_with_prefix(words, prefix) that builds a trie and returns how many words start with the prefix. Print count_with_prefix(["apple", "app", "apply", "ape", "bat"], "ap"): 4',
    starter: '# write your code here\n',
    solution: `def count_with_prefix(words, prefix):
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["#"] = True

    node = root
    for ch in prefix:
        if ch not in node:
            return 0
        node = node[ch]

    def count(n):
        total = 1 if "#" in n else 0
        for key, child in n.items():
            if key != "#":
                total += count(child)
        return total
    return count(node)

print(count_with_prefix(["apple", "app", "apply", "ape", "bat"], "ap"))`,
  },
  viz: {
    type: 'graph', width: 480, height: 310, radius: 22,
    title: 'Insert cat, car and can into a trie, then look up the prefix "ca". Words that share letters share nodes.',
    nodes: { r: { x: 240, y: 35 }, c: { x: 240, y: 110 }, ca: { x: 240, y: 185 }, cat: { x: 130, y: 265 }, car: { x: 240, y: 265 }, can: { x: 350, y: 265 } },
    labels: { r: 'root', c: 'c', ca: 'a', cat: 't', car: 'r', can: 'n' },
    edges: [['r', 'c'], ['c', 'ca'], ['ca', 'cat'], ['ca', 'car'], ['ca', 'can']],
    code: [
      'def insert(word):',
      '    node = root',
      '    for ch in word:',
      '        if ch not in node.children:',
      '            node.children[ch] = TrieNode()',
      '        node = node.children[ch]',
      '    node.is_end = True',
    ],
    frames: [
      { hide: ['c', 'ca', 'cat', 'car', 'can'], hl: { r: 'blue' }, line: 1, note: 'A trie starts with just an empty root. Each letter of a word becomes one step down the tree.' },
      { hide: ['car', 'can'], hl: { r: 'blue', c: 'green', ca: 'green', cat: 'green' }, edges: { 'r-c': 'green', 'c-ca': 'green', 'ca-cat': 'green' }, tag: { cat: 'word ends' }, line: 6, note: 'Insert "cat": create the nodes c → a → t, and mark t as the end of a word.' },
      { hide: ['can'], hl: { c: 'blue', ca: 'blue', car: 'green', cat: 'green' }, edges: { 'ca-car': 'green' }, tag: { cat: 'word ends', car: 'word ends' }, line: 5, note: 'Insert "car": the letters c and a already exist, so they are reused (blue). Only the new letter r is added. Shared beginnings are stored just once.' },
      { hl: { c: 'blue', ca: 'blue', can: 'green', car: 'green', cat: 'green' }, edges: { 'ca-can': 'green' }, tag: { cat: 'word ends', car: 'word ends', can: 'word ends' }, line: 5, note: 'Insert "can": again only the last letter n is new. Three words use just 6 nodes.' },
      { hl: { r: 'blue', c: 'blue', ca: 'gold' }, edges: { 'r-c': 'blue', 'c-ca': 'blue' }, tag: { ca: 'no word ends here' }, note: 'search("ca"): follow c → a. The path exists, but this node is not marked as the end of a word, so search returns False. starts_with("ca") returns True.' },
      { hl: { ca: 'blue', cat: 'green', car: 'green', can: 'green' }, edges: { 'ca-cat': 'green', 'ca-car': 'green', 'ca-can': 'green' }, tag: { cat: 'cat', car: 'car', can: 'can' }, note: 'Autocomplete for "ca": go to the node for the prefix, then collect every word below it: can, car, cat. This prefix search is what a hash table cannot do quickly.' },
    ],
  },
});