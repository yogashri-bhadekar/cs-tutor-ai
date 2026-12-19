addChapter('os', 'os_processes', {
  title: 'Processes and Threads',
  desc: 'Programs in execution, their states, and the threads inside them.',
  tags: ['PCB', 'States', 'Threads'],
  lang: 'text',
  learn: [
    ['Process vs program', 'A program is a file on disk. A process is a program in execution: it has its own memory (code, data, heap and stack), its own registers and a process ID. Each process runs in its own address space, so one process cannot normally damage another.'],
    ['Process states', 'A process moves through New, Ready, Running, Waiting (blocked on I/O) and Terminated. The scheduler moves it from Ready to Running, a timer interrupt can send it back to Ready, and an I/O request moves it to Waiting until the I/O completes. The OS keeps its details in a Process Control Block (PCB).'],
    ['Threads', 'A thread is a unit of execution inside a process. Threads of one process share its code, data and open files, but each has its own stack and registers. Creating a thread and switching between threads is cheaper than for processes, but a bug in one thread can bring down the whole process.'],
  ],
  examples: [
    ['Process versus thread', `                Process                      Thread
Memory          own address space            shares the process memory
Creation cost   heavy                        light
Context switch  slow (memory map changes)    fast
Communication   needs IPC (pipes, sockets)   share variables directly
Crash effect    only that process dies       can bring down the whole process`],
    ['State changes', `New -> Ready           the OS builds the PCB and queues the process
Ready -> Running       the scheduler gives it the CPU
Running -> Ready       its time slice ends (preemption)
Running -> Waiting     it asks for disk or keyboard input
Waiting -> Ready       the I/O finishes
Running -> Terminated  it finishes or is killed`],
  ],
  practice: {
    task: 'A running process asks to read a file from disk. List each state change until the read completes and the process is running again.',
    starter: '',
    solution: 'Running -> Waiting (it blocks on the disk read) -> Ready (the read finishes and it joins the ready queue) -> Running (the scheduler picks it again).',
  },
  challenge: {
    task: 'Give three differences between a process and a thread, and explain why a browser might use a separate process for each tab but threads inside a tab.',
    starter: '',
    solution: 'Differences: a process has its own address space while threads share the process memory; creating and switching processes is heavier than threads; processes need IPC to communicate while threads share variables; a crash kills only its own process but can bring down every thread of a process. A browser uses a process per tab so a crashing or malicious page cannot affect other tabs (isolation and security), and uses threads inside a tab (rendering, network, scripts) because they need to share memory cheaply.',
  },
  viz: {
    type: 'graph', directed: true, width: 640, height: 300, radius: 34,
    title: 'The life of a process. Run = Running, Wait = Waiting, End = Terminated.',
    nodes: { New: { x: 60, y: 70 }, Ready: { x: 215, y: 70 }, Running: { x: 410, y: 70 }, Terminated: { x: 575, y: 70 }, Waiting: { x: 312, y: 235 } },
    labels: { New: 'New', Ready: 'Ready', Running: 'Run', Waiting: 'Wait', Terminated: 'End' },
    edges: [['New', 'Ready'], ['Ready', 'Running'], ['Running', 'Ready'], ['Running', 'Waiting'], ['Waiting', 'Ready'], ['Running', 'Terminated']],
    frames: [
      { hl: { New: 'blue' }, note: 'A new process is being created.' },
      { hl: { New: 'green', Ready: 'blue' }, edges: { 'New-Ready': 'blue' }, note: 'Admitted: the OS builds the PCB and memory and puts the process in the Ready queue.' },
      { hl: { Ready: 'green', Running: 'blue' }, edges: { 'Ready-Running': 'blue' }, note: 'Dispatch: the scheduler gives the CPU to the process, Ready → Running.' },
      { hl: { Waiting: 'gold' }, edges: { 'Running-Waiting': 'gold' }, note: 'The process asks for a disk read: Running → Waiting. The CPU is free for another process.' },
      { hl: { Ready: 'blue' }, edges: { 'Waiting-Ready': 'green' }, note: 'The disk finishes: Waiting → Ready. The process must queue for the CPU again; it does not jump straight to Running.' },
      { hl: { Running: 'blue', Ready: 'gold' }, edges: { 'Ready-Running': 'blue' }, note: 'Dispatched again. If a timer interrupt ends its time slice, it goes back Running → Ready (preemption).' },
      { hl: { Terminated: 'green', Running: 'green' }, edges: { 'Running-Terminated': 'green' }, note: 'The process finishes: Running → Terminated. The OS frees its memory and PCB.' },
    ],
  },
});

addChapter('os', 'os_deadlock', {
  title: 'Deadlocks',
  desc: 'When processes wait on each other forever, and how to avoid it.',
  tags: ['Coffman conditions', "Banker's algorithm", 'Prevention'],
  lang: 'text',
  learn: [
    ['What is a deadlock?', 'A deadlock happens when a group of processes are all blocked, each waiting for a resource held by another in the group, so none can ever continue. Example: A holds the printer and waits for the scanner, while B holds the scanner and waits for the printer.'],
    ['Four necessary conditions', 'All four must hold together: mutual exclusion (a resource is used by one process at a time), hold and wait (a process holds one resource while waiting for another), no preemption (resources cannot be taken away by force) and circular wait (a cycle of processes each waiting for the next). Break any one and deadlock cannot happen.'],
    ['Handling deadlocks', "Prevention breaks one condition, for example by always requesting resources in a fixed order. Avoidance, using the Banker's algorithm, grants a request only if the system stays in a safe state. Detection finds a cycle in the resource-allocation graph and recovers by terminating a process or taking a resource back. Many systems simply ignore deadlocks because they are rare."],
  ],
  examples: [
    ['A deadlock in code', `import threading
a, b = threading.Lock(), threading.Lock()

def t1():
    with a:
        with b:      # waits for b while holding a
            pass

def t2():
    with b:
        with a:      # waits for a while holding b
            pass

# If each thread takes its first lock before the other takes its second,
# both wait forever.
# Fix: make both threads take the locks in the same order (a, then b).`],
    ["Banker's algorithm: is the state safe?", `Total 12 units, 9 allocated, so 3 are available.
        Allocated   Max   Need (Max - Allocated)
P0         5        10        5
P1         2         4        2
P2         2         9        7

Find an order in which every process can finish:
P1 needs 2 <= 3 available -> finishes, releases 2 -> available 5
P0 needs 5 <= 5           -> finishes, releases 5 -> available 10
P2 needs 7 <= 10          -> finishes
Safe sequence: P1, P0, P2. The state is safe.`],
  ],
  practice: {
    task: 'List the four necessary conditions for a deadlock.',
    starter: '',
    solution: 'Mutual exclusion, hold and wait, no preemption, and circular wait.',
  },
  challenge: {
    task: 'A system has 10 units of one resource. P1 holds 3 and may need up to 9, P2 holds 2 and may need up to 4, P3 holds 2 and may need up to 7. Is the state safe? Give a safe sequence if one exists.',
    starter: '',
    solution: 'Allocated = 3 + 2 + 2 = 7, so 3 units are available. Needs: P1 = 6, P2 = 2, P3 = 5. P2 needs 2 <= 3, so it finishes and releases 2 (available 5). P3 needs 5 <= 5, so it finishes and releases 2 (available 7). P1 needs 6 <= 7, so it finishes. The state is safe, and a safe sequence is P2, P3, P1.',
  },
  viz: [
    {
      label: 'A deadlock', type: 'graph', directed: true, width: 480, height: 300, radius: 28,
      title: 'Resource-allocation graph. Resource → process means allocated. Process → resource means requested.',
      nodes: { P1: { x: 130, y: 80 }, R2: { x: 350, y: 80 }, P2: { x: 350, y: 225 }, R1: { x: 130, y: 225 } },
      edges: [['R1', 'P1'], ['P1', 'R2'], ['R2', 'P2'], ['P2', 'R1']],
      frames: [
        { links: [], note: 'Two processes (P1, P2) and two resources (R1, R2), one copy of each.' },
        { links: [['R1', 'P1']], edges: { 'R1-P1': 'green' }, hl: { P1: 'blue', R1: 'blue' }, note: 'R1 is allocated to P1.' },
        { links: [['R1', 'P1'], ['R2', 'P2']], edges: { 'R1-P1': 'green', 'R2-P2': 'green' }, hl: { P2: 'blue', R2: 'blue' }, note: 'R2 is allocated to P2.' },
        { links: [['R1', 'P1'], ['R2', 'P2'], ['P1', 'R2']], edges: { 'R1-P1': 'green', 'R2-P2': 'green', 'P1-R2': 'red' }, hl: { P1: 'gold' }, note: 'P1 requests R2, which P2 holds, so P1 waits while still holding R1.' },
        { links: [['R1', 'P1'], ['R2', 'P2'], ['P1', 'R2'], ['P2', 'R1']], edges: { 'R1-P1': 'green', 'R2-P2': 'green', 'P1-R2': 'red', 'P2-R1': 'red' }, hl: { P1: 'gold', P2: 'gold' }, note: 'P2 requests R1, which P1 holds, so P2 waits while still holding R2.' },
        { edges: { 'R1-P1': 'red', 'R2-P2': 'red', 'P1-R2': 'red', 'P2-R1': 'red' }, hl: { P1: 'red', P2: 'red', R1: 'red', R2: 'red' }, note: 'The graph has a cycle: P1 → R2 → P2 → R1 → P1. With one copy of each resource, a cycle means deadlock. All four Coffman conditions hold.' },
      ],
    },
    {
      label: 'Prevention: lock ordering', type: 'graph', directed: true, width: 480, height: 300, radius: 28,
      title: 'Rule: every process requests R1 first, then R2. This breaks circular wait.',
      nodes: { P1: { x: 130, y: 80 }, R2: { x: 350, y: 80 }, P2: { x: 350, y: 225 }, R1: { x: 130, y: 225 } },
      edges: [],
      frames: [
        { note: 'Both processes follow the same order: R1, then R2. No process may ask for R1 while holding R2.' },
        { links: [['R1', 'P1']], edges: { 'R1-P1': 'green' }, hl: { P1: 'blue' }, note: 'P1 asks for R1 first and gets it.' },
        { links: [['R1', 'P1'], ['P2', 'R1']], edges: { 'R1-P1': 'green', 'P2-R1': 'gold' }, hl: { P2: 'gold' }, note: 'P2 also asks for R1 first. It is taken, so P2 waits. P2 holds nothing, so it blocks nobody.' },
        { links: [['R1', 'P1'], ['R2', 'P1'], ['P2', 'R1']], edges: { 'R1-P1': 'green', 'R2-P1': 'green', 'P2-R1': 'gold' }, hl: { P1: 'green' }, note: 'P1 takes R2 as well and finishes its work.' },
        { links: [['R1', 'P2'], ['R2', 'P2']], edges: { 'R1-P2': 'green', 'R2-P2': 'green' }, hl: { P2: 'green' }, note: 'P1 releases both. P2 now gets R1 and then R2. No cycle was ever possible, so there is no deadlock.' },
      ],
    },
  ],
});

addChapter('os', 'os_memory', {
  title: 'Memory Management',
  desc: 'Paging, address translation and page replacement.',
  tags: ['Paging', 'Page faults', 'FIFO / LRU'],
  lang: 'text',
  learn: [
    ['Why manage memory?', 'Many processes share limited RAM. The OS gives each process its own address space, protects processes from each other and decides what stays in RAM. Programs use logical (virtual) addresses, and the hardware translates them into physical addresses.'],
    ['Paging', 'Memory is split into fixed-size blocks: pages in the logical address space and frames in physical memory, both the same size. A page table maps each page number to a frame number. Logical address = page number and offset. Physical address = frame number × page size + offset. Paging avoids external fragmentation, but the last page of a process can waste space (internal fragmentation).'],
    ['Virtual memory and page replacement', 'With virtual memory only some pages of a process are in RAM. Touching a page that is not in memory causes a page fault: the OS loads it from disk, and if RAM is full it evicts another page. FIFO evicts the oldest page, LRU evicts the least recently used page and Optimal evicts the page needed furthest in the future (a benchmark only). Too many page faults cause thrashing.'],
  ],
  examples: [
    ['Address translation', `Page size = 1 KB (1024 bytes)
Logical address 3100

Page number = 3100 // 1024 = 3
Offset      = 3100 %  1024 = 28

Page table says: page 3 -> frame 7
Physical address = 7 * 1024 + 28 = 7196`],
    ['FIFO with 3 frames', `Ref  Frames   Result
7    7        fault
0    7 0      fault
1    7 0 1    fault
2    2 0 1    fault (7 was the oldest)
0    2 0 1    hit
3    2 3 1    fault (0 was the oldest)
0    2 3 0    fault (1 was the oldest)
4    4 3 0    fault (2 was the oldest)

7 faults out of 8 references`],
  ],
  practice: {
    task: 'The page size is 2 KB. Find the page number, the offset and the physical address for logical address 5000, if page 2 is stored in frame 9.',
    starter: '',
    solution: 'Page number = 5000 // 2048 = 2. Offset = 5000 - 2 * 2048 = 904. Physical address = 9 * 2048 + 904 = 18432 + 904 = 19336.',
  },
  challenge: {
    task: 'The reference string is 1 2 3 1 4 2 with 3 frames. Count the page faults for FIFO and for LRU.',
    starter: '',
    solution: 'FIFO: 1, 2, 3 fault; 1 hit; 4 faults and evicts 1 (oldest), giving 4 2 3; 2 is a hit. FIFO = 4 faults. LRU: 1, 2, 3 fault; 1 hit; 4 faults and evicts 2 (least recently used), giving 1 3 4; 2 faults and evicts 3. LRU = 5 faults. So LRU is not always better than FIFO.',
  },
  viz: [
    {
      label: 'FIFO', type: 'frames', size: 3, refs: [7, 0, 1, 2, 0, 3, 0, 4],
      title: 'FIFO page replacement with 3 frames: evict the page that has been in memory the longest.',
      frames: [
        { note: 'Memory has 3 frames, all empty. Pages are requested in order, left to right.' },
        { i: 0, frames: [7, '', ''], result: 'fault', changed: 0, faults: 1, note: 'Page 7 is not in memory: a page fault. Load it into a free frame.' },
        { i: 1, frames: [7, 0, ''], result: 'fault', changed: 1, faults: 2, note: 'Page 0: fault. Load it.' },
        { i: 2, frames: [7, 0, 1], result: 'fault', changed: 2, faults: 3, note: 'Page 1: fault. Memory is now full.' },
        { i: 3, frames: [2, 0, 1], result: 'fault', changed: 0, faults: 4, note: 'Page 2: fault and no free frame. 7 came in first, so FIFO evicts 7.' },
        { i: 4, frames: [2, 0, 1], result: 'hit', hit: 1, faults: 4, note: 'Page 0 is already in memory: a hit, no fault.' },
        { i: 5, frames: [2, 3, 1], result: 'fault', changed: 1, faults: 5, note: 'Page 3: fault. The oldest page is 0, so evict 0.' },
        { i: 6, frames: [2, 3, 0], result: 'fault', changed: 2, faults: 6, note: 'Page 0: fault again, since we just evicted it. The oldest page is 1, so evict 1.' },
        { i: 7, frames: [4, 3, 0], result: 'fault', changed: 0, faults: 7, note: 'Page 4: fault. The oldest page is 2, so evict 2. Total: 7 faults and 1 hit.' },
      ],
    },
    {
      label: 'LRU', type: 'frames', size: 3, refs: [7, 0, 1, 2, 0, 3, 0, 4],
      title: 'LRU page replacement with 3 frames: evict the page not used for the longest time.',
      frames: [
        { note: 'Same pages, same 3 frames. This time the page that was used longest ago is evicted.' },
        { i: 0, frames: [7, '', ''], result: 'fault', changed: 0, faults: 1, note: 'Page 7: fault. Load it.' },
        { i: 1, frames: [7, 0, ''], result: 'fault', changed: 1, faults: 2, note: 'Page 0: fault. Load it.' },
        { i: 2, frames: [7, 0, 1], result: 'fault', changed: 2, faults: 3, note: 'Page 1: fault. Memory is full.' },
        { i: 3, frames: [2, 0, 1], result: 'fault', changed: 0, faults: 4, note: 'Page 2: fault. Page 7 was used longest ago, so evict 7.' },
        { i: 4, frames: [2, 0, 1], result: 'hit', hit: 1, faults: 4, note: 'Page 0 is a hit. It now counts as the most recently used page.' },
        { i: 5, frames: [2, 0, 3], result: 'fault', changed: 2, faults: 5, note: 'Page 3: fault. Page 1 was used longest ago (step 3), so evict 1. FIFO would have evicted 0 here.' },
        { i: 6, frames: [2, 0, 3], result: 'hit', hit: 1, faults: 5, note: 'Page 0 is a hit again. LRU kept it because it is used often.' },
        { i: 7, frames: [4, 0, 3], result: 'fault', changed: 0, faults: 6, note: 'Page 4: fault. Page 2 was used longest ago, so evict 2. Total: 6 faults and 2 hits, better than FIFO (7 faults).' },
      ],
    },
  ],
});

addChapter('os', 'os_sync', {
  title: 'Process Synchronization',
  desc: 'Race conditions, locks, semaphores and producer-consumer.',
  tags: ['Race condition', 'Mutex', 'Semaphore'],
  learn: [
    ['Race conditions', 'When several processes or threads read and change shared data, the result can depend on the exact order they run in. This is a race condition. counter += 1 is really three steps (read, add, write), so two threads can read the same value and one update is lost.'],
    ['Critical sections and mutual exclusion', 'The code that touches shared data is the critical section. A correct solution gives mutual exclusion (only one thread inside at a time), progress (a free section is granted to someone who wants it) and bounded waiting (nobody waits forever). A mutex lock enforces this: acquire it before the section and release it after.'],
    ['Semaphores and classic problems', 'A semaphore is a counter with two atomic operations: wait (P) lowers it and blocks if it would go below zero, and signal (V) raises it and wakes a waiter. A counting semaphore limits access to a pool of N resources. Classic problems are producer-consumer (a bounded buffer), readers-writers and the dining philosophers.'],
  ],
  examples: [
    ['A race condition', `import threading

counter = 0

def add():
    global counter
    for _ in range(100000):
        counter += 1      # read, add, write: not atomic

threads = [threading.Thread(target=add) for _ in range(2)]
for t in threads: t.start()
for t in threads: t.join()
print(counter)   # may be less than 200000 (lost updates)`],
    ['Fixed with a lock', `import threading

counter = 0
lock = threading.Lock()

def add():
    global counter
    for _ in range(100000):
        with lock:        # only one thread inside at a time
            counter += 1

threads = [threading.Thread(target=add) for _ in range(2)]
for t in threads: t.start()
for t in threads: t.join()
print(counter)   # always 200000`],
    ['Producer-consumer with a bounded buffer', `import threading, queue

q = queue.Queue(maxsize=3)   # a bounded buffer

def producer():
    for i in range(1, 6):
        q.put(i)             # blocks when the buffer is full
    q.put(None)              # signal: no more items

def consumer():
    while True:
        item = q.get()       # blocks when the buffer is empty
        if item is None:
            break
        print("got", item)

p = threading.Thread(target=producer)
c = threading.Thread(target=consumer)
p.start(); c.start()
p.join(); c.join()`],
  ],
  practice: {
    task: 'Two threads each add 1 to a shared counter 100000 times. Use a threading.Lock so the final value is always correct, and print it: 200000',
    starter: 'import threading\n\ncounter = 0\n\n',
    solution: `import threading

counter = 0
lock = threading.Lock()

def add():
    global counter
    for _ in range(100000):
        with lock:
            counter += 1

threads = [threading.Thread(target=add) for _ in range(2)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(counter)`,
  },
  challenge: {
    task: 'Write a producer thread that puts the numbers 1 to 5 into a queue.Queue(maxsize=2), and a consumer thread that prints each number it takes out. The output should be the numbers 1 to 5, one per line.',
    starter: 'import threading, queue\n\n',
    solution: `import threading, queue

q = queue.Queue(maxsize=2)

def producer():
    for i in range(1, 6):
        q.put(i)
    q.put(None)

def consumer():
    while True:
        item = q.get()
        if item is None:
            break
        print(item)

p = threading.Thread(target=producer)
c = threading.Thread(target=consumer)
p.start()
c.start()
p.join()
c.join()`,
  },
  viz: [
    {
      label: 'Race condition', type: 'lanes', lanes: ['Thread 1', 'Thread 2'], cols: 4, shared: 'counter',
      title: 'Two threads both run counter += 1. The counter should end at 2.',
      frames: [
        { shared: '0', steps: [], note: 'counter starts at 0. Each thread must read it, add 1 and write it back. Those are three separate steps.' },
        { shared: '0', steps: [{ lane: 0, col: 0, text: 'read 0' }], note: 'Thread 1 reads counter and gets 0.' },
        { shared: '0', steps: [{ lane: 0, col: 0, text: 'read 0' }, { lane: 1, col: 1, text: 'read 0', color: 'gold' }], note: 'Before Thread 1 writes anything, Thread 2 also reads counter and gets 0.' },
        { shared: '1', steps: [{ lane: 0, col: 0, text: 'read 0' }, { lane: 1, col: 1, text: 'read 0', color: 'gold' }, { lane: 0, col: 2, text: 'write 1' }], note: 'Thread 1 adds 1 to its 0 and writes 1.' },
        { shared: '1 (should be 2)', steps: [{ lane: 0, col: 0, text: 'read 0' }, { lane: 1, col: 1, text: 'read 0', color: 'gold' }, { lane: 0, col: 2, text: 'write 1' }, { lane: 1, col: 3, text: 'write 1', color: 'red' }], note: 'Thread 2 adds 1 to the 0 it read earlier and writes 1, overwriting Thread 1. Two increments ran, but the counter is 1. This lost update is a race condition.' },
      ],
    },
    {
      label: 'Fixed with a lock', type: 'lanes', lanes: ['Thread 1', 'Thread 2'], cols: 8, shared: 'counter',
      title: 'The same two threads, but the increment is protected by a lock.',
      frames: [
        { shared: '0', steps: [], note: 'Now the read, add and write happen inside a critical section protected by a lock.' },
        { shared: '0', steps: [{ lane: 0, col: 0, text: 'lock', color: 'green' }], note: 'Thread 1 takes the lock and enters the critical section.' },
        { shared: '0', steps: [{ lane: 0, col: 0, text: 'lock', color: 'green' }, { lane: 0, col: 1, text: 'read 0' }, { lane: 1, col: 1, text: 'blocked', color: 'red' }], note: 'Thread 1 reads 0. Thread 2 tries to take the lock, but it is held, so Thread 2 blocks and waits.' },
        { shared: '1', steps: [{ lane: 0, col: 0, text: 'lock', color: 'green' }, { lane: 0, col: 1, text: 'read 0' }, { lane: 1, col: 1, text: 'blocked', color: 'red' }, { lane: 0, col: 2, text: 'write 1' }, { lane: 1, col: 2, text: 'blocked', color: 'red' }], note: 'Thread 1 writes 1. Thread 2 is still waiting.' },
        { shared: '1', steps: [{ lane: 0, col: 0, text: 'lock', color: 'green' }, { lane: 0, col: 1, text: 'read 0' }, { lane: 1, col: 1, text: 'blocked', color: 'red' }, { lane: 0, col: 2, text: 'write 1' }, { lane: 1, col: 2, text: 'blocked', color: 'red' }, { lane: 0, col: 3, text: 'unlock', color: 'green' }], note: 'Thread 1 releases the lock.' },
        { shared: '1', steps: [{ lane: 0, col: 0, text: 'lock', color: 'green' }, { lane: 0, col: 1, text: 'read 0' }, { lane: 1, col: 1, text: 'blocked', color: 'red' }, { lane: 0, col: 2, text: 'write 1' }, { lane: 1, col: 2, text: 'blocked', color: 'red' }, { lane: 0, col: 3, text: 'unlock', color: 'green' }, { lane: 1, col: 4, text: 'lock', color: 'green' }, { lane: 1, col: 5, text: 'read 1' }], note: 'Thread 2 now gets the lock and reads the up-to-date value, 1.' },
        { shared: '2 (correct)', steps: [{ lane: 0, col: 0, text: 'lock', color: 'green' }, { lane: 0, col: 1, text: 'read 0' }, { lane: 1, col: 1, text: 'blocked', color: 'red' }, { lane: 0, col: 2, text: 'write 1' }, { lane: 1, col: 2, text: 'blocked', color: 'red' }, { lane: 0, col: 3, text: 'unlock', color: 'green' }, { lane: 1, col: 4, text: 'lock', color: 'green' }, { lane: 1, col: 5, text: 'read 1' }, { lane: 1, col: 6, text: 'write 2' }, { lane: 1, col: 7, text: 'unlock', color: 'green' }], note: 'Thread 2 writes 2 and unlocks. The result is correct. Mutual exclusion made the three steps behave as one.' },
      ],
    },
  ],
});