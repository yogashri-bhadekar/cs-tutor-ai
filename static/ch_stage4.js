(function () {
  const STU = { cols: ['id', 'name', 'dept', 'marks'], rows: [[1, 'Asha', 'CS', 85], [2, 'Ravi', 'IT', 72], [3, 'Meera', 'CS', 91], [4, 'Kiran', 'IT', 64]] };
  const EMP = { cols: ['id', 'name', 'dept_id'], rows: [[1, 'Asha', 10], [2, 'Ravi', 20], [3, 'Meera', null]] };
  const DEPT = { cols: ['id', 'dept_name'], rows: [[10, 'Sales'], [20, 'IT'], [30, 'HR']] };
  const res = (cols, rows, on) => ({ title: 'Result', cols, rows, on: on || [] });
  const JC = ['name', 'dept_name'];
  const J = [['Asha', 'Sales'], ['Ravi', 'IT']];

  addChapter('dbms', 'db_sql', {
    title: 'SQL Basics',
    desc: 'Read, filter, sort and summarise data in tables.',
    tags: ['SELECT', 'WHERE', 'GROUP BY'],
    lang: 'sql',
    learn: [
      ['Tables and queries', 'A relational database stores data in tables made of rows and columns. SQL is the language for working with them. SELECT reads data, INSERT adds rows, UPDATE changes rows and DELETE removes rows.'],
      ['Filtering and sorting', 'WHERE keeps only the rows that match a condition. ORDER BY sorts the result (ASC is the default, DESC reverses it) and LIMIT keeps the first few rows. Build conditions with AND, OR, IN, BETWEEN and LIKE.'],
      ['Grouping', 'GROUP BY puts rows with the same value in one group, and aggregate functions (COUNT, SUM, AVG, MIN, MAX) summarise each group. WHERE filters rows before grouping; HAVING filters the groups afterwards.'],
    ],
    examples: [
      ['Basic queries', `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, marks INTEGER);
INSERT INTO students VALUES (1, 'Asha', 'CS', 85), (2, 'Ravi', 'IT', 72), (3, 'Meera', 'CS', 91);

SELECT name, marks FROM students WHERE dept = 'CS' ORDER BY marks DESC;
-- Meera 91, Asha 85

UPDATE students SET marks = 75 WHERE name = 'Ravi';
DELETE FROM students WHERE id = 2;`],
      ['GROUP BY and HAVING', `SELECT dept, COUNT(*) AS total, AVG(marks) AS average
FROM students
GROUP BY dept
HAVING COUNT(*) > 1;
-- CS | 2 | 88.0`],
    ],
    practice: {
      task: "Table students(id, name, dept, marks). Write a query that returns the names of CS students with marks above 80, highest marks first.",
      starter: '-- write your query here\n',
      solution: "SELECT name FROM students WHERE dept = 'CS' AND marks > 80 ORDER BY marks DESC;",
    },
    challenge: {
      task: 'Table employees(id, name, dept, salary). Write a query that returns each dept with its average salary, only for departments whose average salary is above 50000.',
      starter: '-- write your query here\n',
      solution: 'SELECT dept, AVG(salary) AS avg_salary FROM employees GROUP BY dept HAVING AVG(salary) > 50000;',
    },
    viz: [
      {
        label: 'WHERE and ORDER BY', type: 'tables', tables: { Students: STU },
        title: 'How a SELECT with a filter and a sort runs.',
        code: ['SELECT name, marks', 'FROM students', "WHERE dept = 'CS'", 'ORDER BY marks DESC;'],
        frames: [
          { line: 1, note: 'FROM students: the query starts by reading the students table (4 rows).' },
          { line: 2, hl: { Students: [0, 2] }, note: "WHERE dept = 'CS' keeps only the matching rows: Asha and Meera." },
          { line: 0, hl: { Students: [0, 2] }, result: res(['name', 'marks'], [['Asha', 85], ['Meera', 91]]), note: 'SELECT keeps only the name and marks columns.' },
          { line: 3, hl: { Students: [0, 2] }, result: res(['name', 'marks'], [['Meera', 91], ['Asha', 85]]), note: 'ORDER BY marks DESC sorts from the highest mark to the lowest. This is the final result.' },
        ],
      },
      {
        label: 'GROUP BY', type: 'tables', tables: { Students: STU },
        title: 'How GROUP BY turns many rows into one row per group.',
        code: ['SELECT dept, COUNT(*), AVG(marks)', 'FROM students', 'GROUP BY dept;'],
        frames: [
          { line: 1, note: 'The students table has 4 rows in 2 departments.' },
          { line: 2, hl: { Students: [0, 2] }, note: 'GROUP BY dept puts rows with the same dept in one group. The CS group: Asha and Meera.' },
          { line: 2, hl: { Students: [1, 3] }, note: 'The IT group: Ravi and Kiran.' },
          { line: 0, result: res(['dept', 'count', 'avg'], [['CS', 2, 88], ['IT', 2, 68]]), note: 'Each group becomes one row. CS: 2 students, average (85 + 91) / 2 = 88. IT: 2 students, average (72 + 64) / 2 = 68.' },
        ],
      },
    ],
  });

  addChapter('dbms', 'db_joins', {
    title: 'Joins and Queries',
    desc: 'Combine rows from several tables.',
    tags: ['INNER JOIN', 'LEFT JOIN', 'Subqueries'],
    lang: 'sql',
    learn: [
      ['Why join?', 'Related data lives in separate tables linked by keys. A JOIN combines rows from two tables on a matching condition, usually a foreign key equal to a primary key.'],
      ['Join types', 'INNER JOIN keeps only rows that match in both tables. LEFT JOIN keeps every row of the left table and fills NULL where the right table has no match. RIGHT JOIN is the mirror image and FULL JOIN keeps unmatched rows from both sides. CROSS JOIN pairs every row with every row.'],
      ['Subqueries and aliases', 'A subquery is a query inside another query, such as WHERE id IN (SELECT ...). Table aliases like employees e make joins shorter. Always give a join condition, or you get a huge cross product.'],
    ],
    examples: [
      ['INNER and LEFT JOIN', `SELECT e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;
-- Asha Sales, Ravi IT   (Meera has no department, so she is left out)

SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id;
-- Asha Sales, Ravi IT, Meera NULL`],
      ['Rows with no match', `-- Departments that have no employees
SELECT d.dept_name
FROM departments d
LEFT JOIN employees e ON e.dept_id = d.id
WHERE e.id IS NULL;
-- HR`],
    ],
    practice: {
      task: 'Tables employees(id, name, dept_id) and departments(id, dept_name). Write a query listing each employee name with their department name. Employees without a department must not appear.',
      starter: '-- write your query here\n',
      solution: 'SELECT e.name, d.dept_name FROM employees e INNER JOIN departments d ON e.dept_id = d.id;',
    },
    challenge: {
      task: 'Using employees(id, name, dept_id) and departments(id, dept_name), write a query that lists every department name with the number of employees in it, including departments with 0 employees.',
      starter: '-- write your query here\n',
      solution: 'SELECT d.dept_name, COUNT(e.id) AS employees FROM departments d LEFT JOIN employees e ON e.dept_id = d.id GROUP BY d.dept_name;',
    },
    viz: [
      {
        label: 'INNER JOIN', type: 'tables', tables: { Employees: EMP, Departments: DEPT },
        title: 'INNER JOIN keeps only the rows that match on both sides.',
        code: ['SELECT e.name, d.dept_name', 'FROM employees e', 'INNER JOIN departments d', '  ON e.dept_id = d.id;'],
        frames: [
          { line: 1, note: 'Two tables linked by a key: employees.dept_id points to departments.id.' },
          { line: 3, hl: { Employees: [0], Departments: [0] }, result: res(JC, [J[0]], [0]), note: 'Asha has dept_id 10, which matches the department with id 10 (Sales). The pair goes into the result.' },
          { line: 3, hl: { Employees: [1], Departments: [1] }, result: res(JC, J, [1]), note: 'Ravi has dept_id 20, which matches IT.' },
          { line: 3, hl: { Employees: [2] }, result: res(JC, J), note: 'Meera has dept_id NULL, so nothing matches. An INNER JOIN drops her.' },
          { line: 3, hl: { Departments: [2] }, result: res(JC, J), note: 'HR has no employees, so it is dropped too. INNER JOIN keeps only rows that match on both sides.' },
        ],
      },
      {
        label: 'LEFT JOIN', type: 'tables', tables: { Employees: EMP, Departments: DEPT },
        title: 'LEFT JOIN keeps every row of the left table, matched or not.',
        code: ['SELECT e.name, d.dept_name', 'FROM employees e', 'LEFT JOIN departments d', '  ON e.dept_id = d.id;'],
        frames: [
          { line: 1, note: 'employees is the left table, so all of its rows will appear in the result.' },
          { line: 3, hl: { Employees: [0], Departments: [0] }, result: res(JC, [J[0]], [0]), note: 'Asha matches Sales.' },
          { line: 3, hl: { Employees: [1], Departments: [1] }, result: res(JC, J, [1]), note: 'Ravi matches IT.' },
          { line: 3, hl: { Employees: [2] }, result: res(JC, [...J, ['Meera', null]], [2]), note: 'Meera has no match, but LEFT JOIN still keeps her and fills the right side with NULL.' },
          { line: 3, hl: { Departments: [2] }, result: res(JC, [...J, ['Meera', null]]), note: 'HR still does not appear, because only the left table is kept in full. A RIGHT JOIN would keep HR instead.' },
        ],
      },
    ],
  });

  addChapter('dbms', 'db_norm', {
    title: 'Normalization',
    desc: 'Split tables to remove repeated data and anomalies.',
    tags: ['1NF', '2NF', '3NF'],
    lang: 'text',
    learn: [
      ['The problem', 'Storing everything in one big table repeats data, which causes anomalies. Changing a customer address means editing many rows (update anomaly), deleting a customer last order loses the customer (delete anomaly) and you cannot add a customer who has no order yet (insert anomaly).'],
      ['Normal forms', '1NF: every cell holds a single value and there are no repeating groups. 2NF: in 1NF, and every non-key column depends on the whole primary key, not just part of it. 3NF: in 2NF, and no non-key column depends on another non-key column (no transitive dependency). BCNF is a stricter version of 3NF.'],
      ['The trade-off', 'Normalization removes redundancy and keeps data consistent, but spreads data over more tables, so queries need more joins. Reporting systems sometimes denormalize on purpose for speed.'],
    ],
    examples: [
      ['Removing a transitive dependency (3NF)', `Orders(order_id, customer_id, customer_name, customer_city, product, price)

customer_name and customer_city depend on customer_id, not on order_id.
Split into:
Customers(customer_id, customer_name, customer_city)
Orders(order_id, customer_id, product, price)`],
      ['Removing a partial dependency (2NF)', `Enrollment(student_id, course_id, student_name, grade)    primary key = (student_id, course_id)

student_name depends only on student_id, which is part of the key.
Fix: Students(student_id, student_name) and Enrollment(student_id, course_id, grade).`],
    ],
    practice: {
      task: 'Students(student_id, name, course_id, course_name, instructor) has the primary key student_id. Which normal form does it violate, and how do you fix it?',
      starter: '',
      solution: 'It violates 3NF: course_name and instructor depend on course_id, which is not the key (a transitive dependency). Fix: Students(student_id, name, course_id) and Courses(course_id, course_name, instructor).',
    },
    challenge: {
      task: 'OrderItems(order_id, product_id, product_name, quantity) has the primary key (order_id, product_id). Name the problem, the normal form violated and the fix.',
      starter: '',
      solution: 'product_name depends only on product_id, which is part of the composite key: a partial dependency, so 2NF is violated. Fix: Products(product_id, product_name) and OrderItems(order_id, product_id, quantity).',
    },
    viz: {
      type: 'tables',
      title: 'Splitting one repeated-data table into two related tables.',
      tables: { Orders: { cols: ['order_id', 'customer', 'city', 'product'], rows: [[1, 'Asha', 'Mumbai', 'Pen'], [2, 'Asha', 'Mumbai', 'Book'], [3, 'Ravi', 'Pune', 'Pen']] } },
      frames: [
        { hl: { Orders: [0, 1] }, note: 'One table repeats Asha and her city on every order. If she moves, several rows must be edited (update anomaly).' },
        { hl: { Orders: [0, 1] }, note: 'customer and city depend on the customer, not on the order. That repeated information is what we move out.' },
        {
          tables: {
            Customers: { cols: ['id', 'name', 'city'], rows: [[1, 'Asha', 'Mumbai'], [2, 'Ravi', 'Pune']] },
            Orders: { cols: ['order_id', 'customer_id', 'product'], rows: [[1, 1, 'Pen'], [2, 1, 'Book'], [3, 2, 'Pen']] },
          },
          hl: { Customers: [0] }, note: 'After the split, each customer is stored once. Orders refer to the customer by customer_id (a foreign key).',
        },
        {
          tables: {
            Customers: { cols: ['id', 'name', 'city'], rows: [[1, 'Asha', 'Mumbai'], [2, 'Ravi', 'Pune']] },
            Orders: { cols: ['order_id', 'customer_id', 'product'], rows: [[1, 1, 'Pen'], [2, 1, 'Book'], [3, 2, 'Pen']] },
          },
          hl: { Customers: [0], Orders: [0, 1] }, note: 'Now a change of city is one update in one row, and the data stays consistent. The cost is that a query now needs a join.',
        },
      ],
    },
  });

  addChapter('dbms', 'db_index', {
    title: 'Indexing',
    desc: 'Make lookups fast with a sorted structure.',
    tags: ['B-tree', 'Full scan', 'Trade-offs'],
    lang: 'text',
    learn: [
      ['The problem', 'Without help, the database must read every row to find one value (a full table scan), which takes O(n). An index is a separate sorted structure that lets it jump to the matching rows, like the index at the back of a book.'],
      ['B-tree indexes', 'Most databases build indexes as B-trees: balanced trees with many keys per node, so a lookup reads only a few nodes, O(log n), even for millions of rows. Because keys stay sorted, an index also speeds up range queries (BETWEEN) and ORDER BY.'],
      ['Costs', 'Indexes use extra disk space and slow down INSERT, UPDATE and DELETE, because every index must be updated too. Index the columns used often in WHERE, JOIN and ORDER BY, not every column. A primary key is indexed automatically.'],
    ],
    examples: [
      ['Creating an index', `CREATE INDEX idx_students_dept ON students (dept);
-- This can now use the index instead of scanning every row:
SELECT * FROM students WHERE dept = 'CS';

-- A composite index helps queries that filter on dept, or on dept and marks together
CREATE INDEX idx_dept_marks ON students (dept, marks);`],
      ['When an index does not help', `WHERE UPPER(name) = 'ASHA'   -- a function on the column: the index on name cannot be used
WHERE name LIKE '%sha'       -- the pattern starts with %: there is no sorted prefix to search
WHERE marks + 5 > 90         -- a calculation on the column

Rewrite so the column stands alone: WHERE marks > 85`],
    ],
    practice: {
      task: 'A table has 1,000,000 rows and no index. About how many rows does a lookup by id read, and about how many comparisons does binary search on a sorted index need?',
      starter: '',
      solution: 'A full scan reads up to 1,000,000 rows. Binary search on a sorted index needs about log2(1,000,000), which is roughly 20 comparisons.',
    },
    challenge: {
      task: "A query is SELECT * FROM orders WHERE customer_id = 7 AND status = 'open' ORDER BY created_at. Suggest an index for it and say what it costs.",
      starter: '',
      solution: 'A composite index on (customer_id, status, created_at) finds the matching rows and returns them already sorted. The cost is extra storage, and every insert, update or delete on orders must also update the index.',
    },
    viz: [
      {
        label: 'Full table scan', type: 'array', title: 'No index: look for id 25 by checking rows one by one.',
        cells: [3, 8, 12, 17, 21, 25, 30, 34],
        code: ['for row in table:', '    if row.id == 25:', '        return row'],
        frames: [
          { ptr: { row: 0 }, line: 1, note: 'Without an index the database checks rows one by one from the start. 3 is not 25.' },
          { ptr: { row: 1 }, dim: [0], line: 1, note: '8 is not 25.' },
          { ptr: { row: 2 }, dim: [0, 1], line: 1, note: '12 is not 25.' },
          { ptr: { row: 3 }, dim: [0, 1, 2], line: 1, note: '17 is not 25.' },
          { ptr: { row: 4 }, dim: [0, 1, 2, 3], line: 1, note: '21 is not 25.' },
          { ptr: { row: 5 }, dim: [0, 1, 2, 3, 4], hl: { 5: 'green' }, line: 2, note: 'Found after 6 checks. On a table of 1,000,000 rows this could take up to 1,000,000 checks.' },
        ],
      },
      {
        label: 'With an index', type: 'array', title: 'With a sorted index the database can use binary search for id 25.',
        cells: [3, 8, 12, 17, 21, 25, 30, 34],
        code: ['low, high = 0, len(index) - 1', 'while low <= high:', '    mid = (low + high) // 2', '    if index[mid] == key: return mid', '    elif index[mid] < key: low = mid + 1', '    else: high = mid - 1'],
        frames: [
          { range: [0, 7], ptr: { low: 0, high: 7 }, line: 0, note: 'The index keeps the ids sorted, so each step can throw away half of what is left.' },
          { range: [0, 7], ptr: { mid: 3 }, hl: { 3: 'gold' }, line: 4, note: 'The middle value is 17. 17 < 25, so the answer must be in the right half.' },
          { range: [4, 7], dim: [0, 1, 2, 3], ptr: { low: 4, high: 7 }, line: 4, note: 'The whole left half is ignored. Only 4 entries are left.' },
          { range: [4, 7], dim: [0, 1, 2, 3], ptr: { mid: 5 }, hl: { 5: 'green' }, line: 3, note: 'The middle value is 25. Found after only 2 checks instead of 6. A B-tree needs about log n steps even for millions of rows.' },
        ],
      },
    ],
  });

  addChapter('dbms', 'db_txn', {
    title: 'Transactions',
    desc: 'All-or-nothing changes and the ACID guarantees.',
    tags: ['ACID', 'COMMIT', 'ROLLBACK'],
    lang: 'text',
    learn: [
      ['What is a transaction?', 'A transaction is a group of operations that must succeed or fail as one unit. Moving money between accounts is two updates: debit one, credit the other. If only one happened, money would vanish. COMMIT makes all the changes permanent and ROLLBACK undoes them all.'],
      ['ACID', 'Atomicity: all the steps happen or none do. Consistency: the database moves from one valid state to another and keeps its rules. Isolation: concurrent transactions do not see each other unfinished work. Durability: once committed, the changes survive a crash.'],
      ['Isolation problems', 'Without isolation you get dirty reads (reading data another transaction has not committed), non-repeatable reads (a row changes between two reads in one transaction) and phantom reads (new rows appear between two reads). Higher isolation levels (Read Committed, Repeatable Read, Serializable) prevent more of these, at the cost of speed.'],
    ],
    examples: [
      ['A money transfer', `BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 'A';
UPDATE accounts SET balance = balance + 500 WHERE id = 'B';
COMMIT;      -- both changes become permanent together

-- If anything fails in between:
ROLLBACK;    -- both changes are undone`],
      ['A dirty read', `T1: UPDATE accounts SET balance = 0 WHERE id = 'A';    (not committed yet)
T2: SELECT balance FROM accounts WHERE id = 'A';       reads 0, a dirty read
T1: ROLLBACK;                                          the 0 never really existed

T2 acted on data that was undone. Read Committed or higher prevents dirty reads.`],
    ],
    practice: {
      task: 'Name the four ACID properties and explain Atomicity in one sentence.',
      starter: '',
      solution: 'Atomicity, Consistency, Isolation, Durability. Atomicity means all the operations of a transaction take effect, or none of them do.',
    },
    challenge: {
      task: 'A transfer debits account A by 500, then the server crashes before account B is credited. Which ACID property is at stake, what happens to the debit, and which property keeps committed transfers safe?',
      starter: '',
      solution: 'Atomicity is at stake. The transaction never committed, so on restart the database rolls the debit back and A keeps its money. Durability keeps committed transfers safe, because committed data survives crashes (it is written to the log).',
    },
    viz: [
      {
        label: 'Commit', type: 'lanes', lanes: ['Account A', 'Account B'], cols: 4, shared: 'State',
        title: 'Transfer 500 from A to B inside one transaction.',
        frames: [
          { shared: 'A 600, B 400 (total 1000)', steps: [], note: 'The transaction starts. The total money is 1000.' },
          { shared: 'A 100, B 400 (total 500)', steps: [{ lane: 0, col: 0, text: 'debit 500' }], note: 'Debit A. The total is briefly 500, but other transactions cannot see this half-done state (isolation).' },
          { shared: 'A 100, B 900 (total 1000)', steps: [{ lane: 0, col: 0, text: 'debit 500' }, { lane: 1, col: 1, text: 'credit 500' }], note: 'Credit B. The total is 1000 again.' },
          { shared: 'A 100, B 900 (saved)', steps: [{ lane: 0, col: 0, text: 'debit 500' }, { lane: 1, col: 1, text: 'credit 500' }, { lane: 0, col: 2, text: 'COMMIT', color: 'green' }], note: 'COMMIT makes both changes permanent together (atomicity and durability).' },
        ],
      },
      {
        label: 'Rollback', type: 'lanes', lanes: ['Account A', 'Account B'], cols: 4, shared: 'State',
        title: 'The same transfer, but the server fails halfway.',
        frames: [
          { shared: 'A 600, B 400 (total 1000)', steps: [], note: 'The transaction starts. The total money is 1000.' },
          { shared: 'A 100, B 400 (total 500)', steps: [{ lane: 0, col: 0, text: 'debit 500' }], note: 'Debit A.' },
          { shared: 'A 100, B 400 (500 lost)', steps: [{ lane: 0, col: 0, text: 'debit 500' }, { lane: 1, col: 1, text: 'crash', color: 'red' }], note: 'The server fails before B is credited. If this stayed, 500 would have disappeared.' },
          { shared: 'A 600, B 400 (total 1000)', steps: [{ lane: 0, col: 0, text: 'debit 500' }, { lane: 1, col: 1, text: 'crash', color: 'red' }, { lane: 0, col: 2, text: 'ROLLBACK', color: 'gold' }], note: 'The transaction never committed, so the database undoes the debit. Atomicity: all the steps or none.' },
        ],
      },
    ],
  });
})();