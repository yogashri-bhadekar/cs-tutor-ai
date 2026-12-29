// Chapter pages. To add a chapter, add another entry to CHAPTERS.
const CHAPTERS = {
  py_variables: {
    title: 'Variables and Data Types',
    learn: [
      ['What is a variable?', 'A variable is a name that refers to a value. You create one with =, for example age = 20. Python works out the type for you.'],
      ['Naming rules', 'Names can use letters, digits and underscores, but cannot start with a digit. They are case-sensitive, so age and Age are different. Keywords such as for and class cannot be used.'],
      ['Basic data types', 'int is a whole number (20), float is a decimal (5.4), str is text ("Asha") and bool is True or False.'],
      ['Changing types', 'Use int(), float() and str() to convert values. input() always returns a string, so convert it before doing maths.'],
    ],
    examples: [
      ['Creating variables', `name = "Asha"
age = 20
height = 5.4
is_student = True
print(name, age, height, is_student)`],
      ['Checking types', `x = 10
print(type(x))    # <class 'int'>
x = "ten"
print(type(x))    # <class 'str'>`],
      ['Converting types', `marks = "85"
total = int(marks) + 5
print("Total: " + str(total))    # Total: 90`],
    ],
    practice: {
      task: 'Create variables name, age, height and is_student with a string, integer, float and boolean. Print each value along with its type.',
      starter: '# write your code here\n',
      solution: `name = "Asha"
age = 20
height = 5.4
is_student = True
for value in (name, age, height, is_student):
    print(value, type(value))`,
    },
    challenge: {
      task: 'A shop has price = "250" (a string) and quantity = 3. Add 18% GST to the bill and print: Total: 885.0',
      starter: 'price = "250"\nquantity = 3\n\n',
      solution: `price = "250"
quantity = 3
amount = int(price) * quantity
total = amount + amount * 18 / 100
print("Total:", total)`,
    },
  },
    py_loops: {
    title: 'Loops and Conditions',
    learn: [
      ['Making decisions with if', 'if runs a block only when its condition is True. Add elif for more conditions and else for everything else. Python uses indentation, not braces, to mark a block.'],
      ['The for loop', 'for repeats a block once for each item in a sequence. range(5) gives 0 to 4, and range(1, 6) gives 1 to 5.'],
      ['The while loop', 'while repeats as long as its condition stays True. Something inside the loop must change the condition, or it will never stop.'],
      ['break and continue', 'break leaves the loop immediately. continue skips the rest of the current round and moves on to the next one.'],
    ],
    examples: [
      ['if, elif, else', `marks = 72
if marks >= 90:
    print("Grade A")
elif marks >= 60:
    print("Grade B")
else:
    print("Grade C")`],
      ['for loop with range', `for i in range(1, 6):
    print(i, "squared is", i * i)`],
      ['while loop with break', `count = 0
while True:
    count += 1
    if count == 3:
        continue
    if count > 5:
        break
    print(count)    # 1 2 4 5`],
    ],
    practice: {
      task: 'Use a for loop to print the numbers from 1 to 10. Next to each number, print whether it is even or odd.',
      starter: '# write your code here\n',
      solution: `for n in range(1, 11):
    if n % 2 == 0:
        print(n, "even")
    else:
        print(n, "odd")`,
    },
    challenge: {
      task: 'FizzBuzz: for numbers 1 to 15, print Fizz if divisible by 3, Buzz if divisible by 5, FizzBuzz if divisible by both, otherwise the number.',
      starter: '# write your code here\n',
      solution: `for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`,
    },
  },
    py_functions: {
    title: 'Functions',
    learn: [
      ['What is a function?', 'A function is a named block of code you can run whenever you need it. You write it once with def and call it as many times as you like, which avoids repeating code.'],
      ['Parameters and return', 'Parameters are the inputs a function receives. return sends a result back to the caller. A function without return gives back None.'],
      ['Default and keyword arguments', 'A parameter can have a default value, such as def greet(name, greeting="Hello"). You can also pass arguments by name, which makes calls easier to read.'],
      ['Scope', 'A variable created inside a function is local and disappears when the function ends. Variables created outside are global and can be read, but not changed, inside a function without the global keyword.'],
    ],
    examples: [
      ['Defining and calling', `def greet(name):
    return "Hello, " + name

print(greet("Asha"))    # Hello, Asha`],
      ['Default and keyword arguments', `def power(base, exponent=2):
    return base ** exponent

print(power(5))                 # 25
print(power(2, 3))              # 8
print(power(exponent=4, base=2))  # 16`],
      ['Local scope', `def counter():
    count = 10      # local variable
    return count

print(counter())    # 10
# print(count)      # NameError: count only exists inside the function`],
    ],
    practice: {
      task: 'Write a function rectangle_area(length, width) that returns the area. Call it with 5 and 3 and print the result.',
      starter: '# write your code here\n',
      solution: `def rectangle_area(length, width):
    return length * width

print(rectangle_area(5, 3))`,
    },
    challenge: {
      task: 'Write a function count_vowels(text) that returns how many vowels (a, e, i, o, u, in any case) the text contains. Print count_vowels("Programming"), which should give 3.',
      starter: '# write your code here\n',
      solution: `def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch in "aeiou":
            count += 1
    return count

print(count_vowels("Programming"))`,
    },
  },

  py_lists: {
    title: 'Lists and Tuples',
    learn: [
      ['What is a list?', 'A list stores an ordered collection of items inside square brackets, such as [10, 20, 30]. Items are numbered from 0, and a list can be changed after it is created.'],
      ['Common list methods', 'append() adds an item at the end, insert() adds at a position, remove() deletes a value, pop() removes and returns an item, and sort() orders the list. len() gives the number of items.'],
      ['Slicing', 'list[1:4] gives the items at positions 1, 2 and 3. list[:3] gives the first three, and list[::-1] gives the list reversed. Slicing always returns a new list.'],
      ['Tuples', 'A tuple looks like a list but uses round brackets and cannot be changed once created. Use it for fixed data, such as coordinates or days of the week.'],
    ],
    examples: [
      ['Creating and changing a list', `fruits = ["apple", "banana", "cherry"]
fruits.append("mango")
fruits[0] = "grape"
print(fruits)         # ['grape', 'banana', 'cherry', 'mango']
print(len(fruits))    # 4`],
      ['Slicing', `nums = [10, 20, 30, 40, 50]
print(nums[1:4])    # [20, 30, 40]
print(nums[:2])     # [10, 20]
print(nums[::-1])   # [50, 40, 30, 20, 10]`],
      ['Tuples cannot change', `point = (4, 7)
x, y = point
print(x, y)         # 4 7
# point[0] = 9      # TypeError: tuples do not support item assignment`],
    ],
    practice: {
      task: 'Given marks = [45, 78, 92, 60, 33], print the highest mark, the lowest mark and the average.',
      starter: 'marks = [45, 78, 92, 60, 33]\n\n',
      solution: `marks = [45, 78, 92, 60, 33]
print("Highest:", max(marks))
print("Lowest:", min(marks))
print("Average:", sum(marks) / len(marks))`,
    },
    challenge: {
      task: 'Given nums = [3, 8, 1, 9, 4, 7], build a new list with the squares of only the even numbers, sorted from largest to smallest. Print [64, 16].',
      starter: 'nums = [3, 8, 1, 9, 4, 7]\n\n',
      solution: `nums = [3, 8, 1, 9, 4, 7]
result = sorted([n * n for n in nums if n % 2 == 0], reverse=True)
print(result)`,
    },
  },
    py_dictsets: {
    title: 'Dictionaries and Sets',
    learn: [
      ['What is a dictionary?', 'A dictionary stores data as key-value pairs inside curly brackets, such as {"name": "Asha", "age": 20}. You look up a value by its key instead of by a position, and lookups are very fast.'],
      ['Common dictionary methods', 'get() reads a value without crashing if the key is missing. keys(), values() and items() give you the contents for looping. update() adds or changes several pairs, and pop() removes a key.'],
      ['What is a set?', 'A set is an unordered collection of unique items. Adding a duplicate does nothing, so converting a list to a set is the quickest way to remove duplicates.'],
      ['Set operations', 'a | b is the union (everything), a & b is the intersection (only what both share) and a - b is the difference (in a but not in b).'],
    ],
    examples: [
      ['Creating and reading a dictionary', `student = {"name": "Asha", "age": 20}
student["course"] = "BCS"
print(student["name"])              # Asha
print(student.get("city", "N/A"))   # N/A (key is missing)
print(student)`],
      ['Looping through a dictionary', `marks = {"maths": 85, "physics": 72, "python": 91}
for subject, score in marks.items():
    print(subject, "->", score)`],
      ['Sets', `a = {1, 2, 3, 3, 2}
b = {3, 4, 5}
print(a)        # {1, 2, 3}
print(a | b)    # {1, 2, 3, 4, 5}
print(a & b)    # {3}
print(a - b)    # {1, 2}`],
    ],
    practice: {
      task: 'Create a dictionary student with name, age and course. Add a city key, then print every key and value on its own line.',
      starter: '# write your code here\n',
      solution: `student = {"name": "Asha", "age": 20, "course": "BCS"}
student["city"] = "Mumbai"
for key, value in student.items():
    print(key, ":", value)`,
    },
    challenge: {
      task: 'Count how many times each word appears in text = "the cat and the dog and the bird". Store the counts in a dictionary and print it. Expected: {"the": 3, "cat": 1, "and": 2, "dog": 1, "bird": 1}',
      starter: 'text = "the cat and the dog and the bird"\n\n',
      solution: `text = "the cat and the dog and the bird"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)`,
    },
  },

  py_strings: {
    title: 'Strings',
    learn: [
      ['What is a string?', 'A string is text inside single or double quotes. Each character has a position starting from 0, so "Python"[0] is "P" and "Python"[-1] is "n".'],
      ['Strings cannot be changed', 'Strings are immutable. Methods such as upper() or replace() never change the original, they return a new string, so you must store the result in a variable.'],
      ['Useful methods', 'strip() removes extra spaces, lower() and upper() change case, split() breaks text into a list, join() builds text from a list, replace() swaps text and find() gives the position of a word.'],
      ['f-strings', 'Put f before the quotes and write variables inside curly brackets, such as f"Hello {name}". It is the cleanest way to build messages from values.'],
    ],
    examples: [
      ['Indexing and slicing', `word = "Python"
print(word[0])      # P
print(word[-1])     # n
print(word[1:4])    # yth
print(word[::-1])   # nohtyP`],
      ['String methods', `text = "  Hello World  "
print(text.strip())             # Hello World
print(text.strip().upper())     # HELLO WORLD
print(text.replace("World", "Python"))
print("a,b,c".split(","))       # ['a', 'b', 'c']
print("-".join(["x", "y", "z"]))  # x-y-z`],
      ['f-strings', `name = "Asha"
marks = 87.5
print(f"{name} scored {marks}%")
print(f"Next year: {20 + 1}")`],
    ],
    practice: {
      task: 'Given name = "  asha patil  ", remove the extra spaces, convert it to title case and print the result and its length. Expected: Asha Patil 10',
      starter: 'name = "  asha patil  "\n\n',
      solution: `name = "  asha patil  "
clean = name.strip().title()
print(clean, len(clean))`,
    },
    challenge: {
      task: 'Write a function is_palindrome(text) that returns True if the text reads the same backwards, ignoring spaces and upper or lower case. Print is_palindrome("Never odd or even"), which should give True.',
      starter: '# write your code here\n',
      solution: `def is_palindrome(text):
    cleaned = text.replace(" ", "").lower()
    return cleaned == cleaned[::-1]

print(is_palindrome("Never odd or even"))`,
    },
  },

  py_oop: {
    title: 'OOP in Python',
    learn: [
      ['Classes and objects', 'A class is a blueprint and an object is something built from it. If Dog is the class, then your pet Rex is an object of that class. You can create as many objects as you like from one class.'],
      ['__init__ and self', '__init__ runs automatically when an object is created and sets up its starting values. self means "this object", and every method in a class must take it as its first parameter.'],
      ['Methods', 'A method is a function defined inside a class. It can read and change the object data using self, for example self.name.'],
      ['Inheritance', 'A child class can reuse everything from a parent class and add or change what it needs. Write class Dog(Animal) and use super() to call the parent version of a method.'],
    ],
    examples: [
      ['A simple class', `class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        return self.name + " says Woof!"

rex = Dog("Rex")
print(rex.bark())    # Rex says Woof!`],
      ['Many objects, separate data', `class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

a = Student("Asha", 85)
b = Student("Ravi", 72)
print(a.name, a.marks)
print(b.name, b.marks)`],
      ['Inheritance', `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Cat(Animal):
    def speak(self):
        return self.name + " says Meow!"

print(Cat("Kitty").speak())    # Kitty says Meow!`],
    ],
    practice: {
      task: 'Create a class Rectangle with width and height set in __init__ and a method area() that returns width * height. Make Rectangle(4, 5) and print its area.',
      starter: '# write your code here\n',
      solution: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

print(Rectangle(4, 5).area())`,
    },
    challenge: {
      task: 'Create a class BankAccount that starts with a balance, with methods deposit(amount) and withdraw(amount). If a withdrawal is more than the balance, print "Insufficient balance" and leave the balance unchanged. Start with 1000, deposit 500, try to withdraw 2000, withdraw 300, then print the balance (1200).',
      starter: '# write your code here\n',
      solution: `class BankAccount:
    def __init__(self, balance):
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient balance")
        else:
            self.balance -= amount

account = BankAccount(1000)
account.deposit(500)
account.withdraw(2000)
account.withdraw(300)
print(account.balance)`,
    },
  },

  py_fileio: {
    title: 'File Handling',
    learn: [
      ['Opening a file', 'open("name.txt", mode) gives you access to a file. The mode decides what you can do: "r" reads, "w" writes (and erases old content) and "a" appends to the end.'],
      ['The with statement', 'Write with open(...) as f: and Python closes the file for you, even if an error happens. Always prefer it to opening and closing manually.'],
      ['Reading', 'f.read() returns the whole file as one string, f.readline() returns one line and f.readlines() returns a list of lines. You can also loop over f directly, which handles big files well.'],
      ['Handling errors', 'Opening a file that does not exist raises FileNotFoundError. Wrap the code in try and except so your program can show a friendly message instead of crashing.'],
    ],
    examples: [
      ['Writing a file', `with open("notes.txt", "w") as f:
    f.write("First line\\n")
    f.write("Second line\\n")`],
      ['Reading a file', `with open("notes.txt", "r") as f:
    for line in f:
        print(line.strip())`],
      ['Appending and handling a missing file', `with open("notes.txt", "a") as f:
    f.write("Third line\\n")

try:
    with open("missing.txt", "r") as f:
        print(f.read())
except FileNotFoundError:
    print("File not found")`],
    ],
    practice: {
      task: 'Write three lines of text to a file called notes.txt, then read the file back and print each line with its line number, like "1: First line".',
      starter: '# write your code here\n',
      solution: `with open("notes.txt", "w") as f:
    f.write("First line\\n")
    f.write("Second line\\n")
    f.write("Third line\\n")

with open("notes.txt", "r") as f:
    for number, line in enumerate(f, start=1):
        print(f"{number}: {line.strip()}")`,
    },
    challenge: {
      task: 'Write a function count_words(filename) that returns the number of words in a file. If the file does not exist, print "File not found" and return 0. Test it with notes.txt and with a file name that does not exist.',
      starter: '# write your code here\n',
      solution: `def count_words(filename):
    try:
        with open(filename, "r") as f:
            return len(f.read().split())
    except FileNotFoundError:
        print("File not found")
        return 0

print(count_words("notes.txt"))
print(count_words("nothing.txt"))`,
    },
  },
    java_basics: {
    title: 'Java Basics',
    lang: 'java',
    learn: [
      ['Your first program', 'Every Java program lives inside a class, and execution starts at the main method. System.out.println prints a line of text. Every statement ends with a semicolon.'],
      ['Variables and types', 'Java is strongly typed, so you must declare the type of every variable. Use int for whole numbers, double for decimals, char for one character, boolean for true or false and String for text. A variable cannot change its type later.'],
      ['Operators', 'Arithmetic uses + - * / and %. Dividing two ints drops the fraction, so 7 / 2 is 3. Comparison uses == != < > and logic uses && (and), || (or) and ! (not).'],
      ['Type casting', 'A smaller type converts to a larger one automatically, such as int to double. Going the other way needs a cast, for example (int) 3.9 gives 3. Java is compiled and runs on the JVM, so one program works on any operating system.'],
    ],
    examples: [
      ['Hello program', `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java");
    }
}`],
      ['Declaring variables', `public class Main {
    public static void main(String[] args) {
        String name = "Asha";
        int age = 20;
        double height = 5.4;
        boolean isStudent = true;
        System.out.println(name + " is " + age + " years old");
        System.out.println("Height: " + height + ", student: " + isStudent);
    }
}`],
      ['Operators and casting', `public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2);       // 3 (integer division)
        System.out.println(7 / 2.0);     // 3.5
        System.out.println(7 % 2);       // 1
        double price = 99.99;
        int rounded = (int) price;       // 99
        System.out.println(rounded);
    }
}`],
    ],
    practice: {
      task: 'Write a complete program (class Main with a main method) that declares a String name, an int age and a double marks, then prints them on one line like: Asha, 20, 87.5',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        String name = "Asha";
        int age = 20;
        double marks = 87.5;
        System.out.println(name + ", " + age + ", " + marks);
    }
}`,
    },
    challenge: {
      task: 'Write a complete program that stores a temperature in Celsius (double celsius = 37.0), converts it to Fahrenheit with F = C * 9 / 5 + 32, and prints 98.6',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        double celsius = 37.0;
        double fahrenheit = celsius * 9 / 5 + 32;
        System.out.println(fahrenheit);
    }
}`,
    },
  },

  java_control: {
    title: 'Control Flow and Loops',
    lang: 'java',
    learn: [
      ['if, else if, else', 'Conditions go inside round brackets and the blocks inside curly brackets. A condition must be a boolean. Unlike some languages, you cannot use 0 or 1 as true or false.'],
      ['switch', 'switch compares one value against several cases. Each case needs a break, otherwise execution falls through into the next case. default runs when nothing else matches.'],
      ['Loops', 'Use for when you know how many times to repeat, while when you do not, and do-while when the body must run at least once. A for loop has three parts: start, condition and step.'],
      ['break and continue', 'break leaves the loop immediately. continue skips the rest of the current round and moves on to the next one.'],
    ],
    examples: [
      ['if, else if, else', `public class Main {
    public static void main(String[] args) {
        int marks = 72;
        if (marks >= 90) {
            System.out.println("Grade A");
        } else if (marks >= 60) {
            System.out.println("Grade B");
        } else {
            System.out.println("Grade C");
        }
    }
}`],
      ['switch', `public class Main {
    public static void main(String[] args) {
        int day = 3;
        switch (day) {
            case 1:
                System.out.println("Monday");
                break;
            case 2:
                System.out.println("Tuesday");
                break;
            case 3:
                System.out.println("Wednesday");
                break;
            default:
                System.out.println("Another day");
        }
    }
}`],
      ['for, while and do-while', `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i == 3) {
                continue;
            }
            System.out.println("for: " + i);
        }
        int count = 0;
        while (count < 3) {
            System.out.println("while: " + count);
            count++;
        }
        int n = 10;
        do {
            System.out.println("do-while runs once: " + n);
        } while (n < 5);
    }
}`],
    ],
    practice: {
      task: 'Write a complete program that loops from 1 to 10 and prints each number followed by "even" or "odd", for example: 1 odd',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        for (int n = 1; n <= 10; n++) {
            if (n % 2 == 0) {
                System.out.println(n + " even");
            } else {
                System.out.println(n + " odd");
            }
        }
    }
}`,
    },
    challenge: {
      task: 'FizzBuzz: write a complete program that, for numbers 1 to 15, prints Fizz if divisible by 3, Buzz if divisible by 5, FizzBuzz if divisible by both, otherwise the number.',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        for (int n = 1; n <= 15; n++) {
            if (n % 15 == 0) {
                System.out.println("FizzBuzz");
            } else if (n % 3 == 0) {
                System.out.println("Fizz");
            } else if (n % 5 == 0) {
                System.out.println("Buzz");
            } else {
                System.out.println(n);
            }
        }
    }
}`,
    },
  },

  java_methods: {
    title: 'Methods',
    lang: 'java',
    learn: [
      ['What is a method?', 'A method is a named block of code inside a class. It has a return type, a name and parameters, such as static int add(int a, int b). void means the method returns nothing.'],
      ['Parameters and return', 'Arguments are matched to parameters by position and type. return sends a value back and it must match the declared return type.'],
      ['Overloading', 'You can write several methods with the same name as long as their parameter lists differ in number or type. Java picks the right one from the arguments you pass.'],
      ['static methods', 'A static method belongs to the class, so main can call it directly without creating an object. Methods without static need an object first.'],
    ],
    examples: [
      ['Writing and calling methods', `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    static void greet(String name) {
        System.out.println("Hello, " + name);
    }

    public static void main(String[] args) {
        System.out.println(add(3, 4));   // 7
        greet("Asha");
    }
}`],
      ['Overloading', `public class Main {
    static int add(int a, int b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }
    static double add(double a, double b) { return a + b; }

    public static void main(String[] args) {
        System.out.println(add(2, 3));       // 5
        System.out.println(add(2, 3, 4));    // 9
        System.out.println(add(2.5, 1.5));   // 4.0
    }
}`],
      ['A method that calls itself', `public class Main {
    static int factorial(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));   // 120
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with a static method rectangleArea(int length, int width) that returns the area. In main, call it with 5 and 3 and print the result (15).',
      starter: '// write your code here\n',
      solution: `public class Main {
    static int rectangleArea(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        System.out.println(rectangleArea(5, 3));
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a static method isPrime(int n) that returns a boolean. In main, print every prime number from 1 to 20, each on its own line (2, 3, 5, 7, 11, 13, 17, 19).',
      starter: '// write your code here\n',
      solution: `public class Main {
    static boolean isPrime(int n) {
        if (n < 2) {
            return false;
        }
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        for (int n = 1; n <= 20; n++) {
            if (isPrime(n)) {
                System.out.println(n);
            }
        }
    }
}`,
    },
  },

  java_arrays: {
    title: 'Arrays',
    lang: 'java',
    learn: [
      ['What is an array?', 'An array stores several values of the same type in one variable. Its size is fixed when it is created, and the items are numbered from 0.'],
      ['Creating arrays', 'int[] marks = {70, 85, 90}; creates an array with values. int[] marks = new int[5]; creates one with five zeros. marks.length gives the size. It is a field, so it has no brackets.'],
      ['Looping through an array', 'Use a for loop with an index, or the enhanced for loop: for (int m : marks). Going past the last index throws an ArrayIndexOutOfBoundsException.'],
      ['2D arrays', 'A 2D array is an array of arrays, accessed as grid[row][column]. Use one loop inside another to visit every cell.'],
    ],
    examples: [
      ['Creating and reading', `public class Main {
    public static void main(String[] args) {
        int[] marks = {70, 85, 90, 60};
        System.out.println(marks[0]);        // 70
        marks[1] = 95;
        System.out.println(marks.length);    // 4
        for (int m : marks) {
            System.out.println(m);
        }
    }
}`],
      ['Sum and largest value', `public class Main {
    public static void main(String[] args) {
        int[] nums = {4, 9, 2, 7};
        int sum = 0;
        int max = nums[0];
        for (int n : nums) {
            sum += n;
            if (n > max) {
                max = n;
            }
        }
        System.out.println("Sum: " + sum + ", Max: " + max);
    }
}`],
      ['A 2D array', `public class Main {
    public static void main(String[] args) {
        int[][] grid = {{1, 2, 3}, {4, 5, 6}};
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                System.out.print(grid[r][c] + " ");
            }
            System.out.println();
        }
    }
}`],
    ],
    practice: {
      task: 'Write a complete program that uses int[] marks = {45, 78, 92, 60, 33} and prints the highest mark, the lowest mark and the average.',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        int[] marks = {45, 78, 92, 60, 33};
        int max = marks[0];
        int min = marks[0];
        int sum = 0;
        for (int m : marks) {
            if (m > max) max = m;
            if (m < min) min = m;
            sum += m;
        }
        System.out.println("Highest: " + max);
        System.out.println("Lowest: " + min);
        System.out.println("Average: " + (double) sum / marks.length);
    }
}`,
    },
    challenge: {
      task: 'Write a complete program that reverses the array {1, 2, 3, 4, 5} in place using two indexes (no second array), then prints the elements separated by spaces: 5 4 3 2 1',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5};
        int left = 0;
        int right = nums.length - 1;
        while (left < right) {
            int temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }
        for (int n : nums) {
            System.out.print(n + " ");
        }
    }
}`,
    },
  },
    java_oop: {
    title: 'Classes and Objects',
    lang: 'java',
    learn: [
      ['Class and object', 'A class is a blueprint and an object is one thing built from it with new. Every object gets its own copy of the fields.'],
      ['Fields and methods', 'Fields hold the data (name, age) and methods hold the behaviour (speak, study). Inside a method, this means the current object.'],
      ['Constructors', 'A constructor has the same name as the class and no return type. It runs when you write new and sets the starting values.'],
      ['Access modifiers', 'private hides a field from other classes, public allows access. The usual pattern is private fields with public getter and setter methods.'],
    ],
    examples: [
      ['A simple class', `class Dog {
    String name;

    Dog(String name) {
        this.name = name;
    }

    void bark() {
        System.out.println(name + " says Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog rex = new Dog("Rex");
        rex.bark();
    }
}`],
      ['Private field with getter and setter', `class Student {
    private int marks;

    int getMarks() { return marks; }

    void setMarks(int marks) {
        if (marks >= 0 && marks <= 100) {
            this.marks = marks;
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setMarks(85);
        s.setMarks(150);   // rejected
        System.out.println(s.getMarks());   // 85
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with a class Rectangle that has width and height set by a constructor and a method area(). In main, create Rectangle(4, 5) and print its area (20).',
      starter: '// write your code here\n',
      solution: `class Rectangle {
    int width;
    int height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    int area() {
        return width * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(4, 5);
        System.out.println(r.area());
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a class BankAccount with a private balance, deposit(int) and withdraw(int). A withdrawal larger than the balance must print "Insufficient balance" and change nothing. Start at 1000, deposit 500, try to withdraw 2000, withdraw 300, then print the balance (1200).',
      starter: '// write your code here\n',
      solution: `class BankAccount {
    private int balance;

    BankAccount(int balance) {
        this.balance = balance;
    }

    void deposit(int amount) {
        balance += amount;
    }

    void withdraw(int amount) {
        if (amount > balance) {
            System.out.println("Insufficient balance");
        } else {
            balance -= amount;
        }
    }

    int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount(1000);
        a.deposit(500);
        a.withdraw(2000);
        a.withdraw(300);
        System.out.println(a.getBalance());
    }
}`,
    },
  },

  java_inherit: {
    title: 'Inheritance',
    lang: 'java',
    learn: [
      ['extends', 'A child class reuses the fields and methods of its parent by writing class Dog extends Animal. Java allows only one parent class.'],
      ['super', 'super(...) calls the parent constructor and must be the first line of the child constructor. super.method() calls the parent version of a method.'],
      ['Overriding', 'A child can replace a parent method by writing one with the same name and parameters. Add @Override so the compiler checks you got it right.'],
      ['Polymorphism', 'A parent-type variable can hold a child object, such as Animal a = new Dog(). Calling a.speak() runs the Dog version, chosen at runtime.'],
    ],
    examples: [
      ['extends and super', `class Animal {
    String name;

    Animal(String name) {
        this.name = name;
    }

    void eat() {
        System.out.println(name + " is eating");
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);
    }

    void bark() {
        System.out.println(name + " says Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Rex");
        d.eat();    // inherited
        d.bark();
    }
}`],
      ['Overriding and polymorphism', `class Animal {
    void speak() { System.out.println("..."); }
}

class Dog extends Animal {
    @Override
    void speak() { System.out.println("Woof!"); }
}

class Cat extends Animal {
    @Override
    void speak() { System.out.println("Meow!"); }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = {new Dog(), new Cat(), new Animal()};
        for (Animal a : pets) {
            a.speak();
        }
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with a class Shape that has a method describe() printing "A shape", and a class Circle extending it that overrides describe() to print "A circle". In main, call describe() on a Circle object.',
      starter: '// write your code here\n',
      solution: `class Shape {
    void describe() {
        System.out.println("A shape");
    }
}

class Circle extends Shape {
    @Override
    void describe() {
        System.out.println("A circle");
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Circle();
        s.describe();
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a parent class Employee (name, salary, method getPay() returning salary) and a child class Manager that adds a bonus and overrides getPay() to return salary plus bonus. Create Manager("Asha", 50000, 10000) and print its getPay() (60000).',
      starter: '// write your code here\n',
      solution: `class Employee {
    String name;
    int salary;

    Employee(String name, int salary) {
        this.name = name;
        this.salary = salary;
    }

    int getPay() {
        return salary;
    }
}

class Manager extends Employee {
    int bonus;

    Manager(String name, int salary, int bonus) {
        super(name, salary);
        this.bonus = bonus;
    }

    @Override
    int getPay() {
        return salary + bonus;
    }
}

public class Main {
    public static void main(String[] args) {
        Employee m = new Manager("Asha", 50000, 10000);
        System.out.println(m.getPay());
    }
}`,
    },
  },

  java_except: {
    title: 'Exception Handling',
    lang: 'java',
    learn: [
      ['What is an exception?', 'An exception is an error that happens while the program runs, such as dividing by zero or reading past the end of an array. Unhandled, it stops the program.'],
      ['try and catch', 'Put risky code in a try block and the recovery code in catch. If an exception happens, Java jumps straight to the matching catch.'],
      ['finally', 'The finally block always runs, whether an exception happened or not. It is used for cleanup such as closing files.'],
      ['throw and throws', 'throw raises an exception yourself, for example throw new IllegalArgumentException("Bad age"). throws in a method signature warns callers that it may throw a checked exception.'],
    ],
    examples: [
      ['try, catch, finally', `public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        } finally {
            System.out.println("Done");
        }
    }
}`],
      ['Several catch blocks', `public class Main {
    public static void main(String[] args) {
        int[] nums = {1, 2, 3};
        try {
            System.out.println(nums[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Index is out of range");
        } catch (Exception e) {
            System.out.println("Something else went wrong");
        }
    }
}`],
      ['Throwing your own exception', `public class Main {
    static void setAge(int age) {
        if (age < 0) {
            throw new IllegalArgumentException("Age cannot be negative");
        }
        System.out.println("Age set to " + age);
    }

    public static void main(String[] args) {
        try {
            setAge(20);
            setAge(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`],
    ],
    practice: {
      task: 'Write a complete program that tries to parse the text "abc" with Integer.parseInt. Catch the NumberFormatException and print "Invalid number".',
      starter: '// write your code here\n',
      solution: `public class Main {
    public static void main(String[] args) {
        try {
            int n = Integer.parseInt("abc");
            System.out.println(n);
        } catch (NumberFormatException e) {
            System.out.println("Invalid number");
        }
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a static method divide(int a, int b) that throws an ArithmeticException with the message "Division by zero" when b is 0, otherwise returns a / b. In main, call divide(10, 2) and divide(5, 0) inside try/catch, printing the result 5 and then "Error: Division by zero". Add a finally block that prints "Finished".',
      starter: '// write your code here\n',
      solution: `public class Main {
    static int divide(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Division by zero");
        }
        return a / b;
    }

    public static void main(String[] args) {
        try {
            System.out.println(divide(10, 2));
            System.out.println(divide(5, 0));
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Finished");
        }
    }
}`,
    },
  },

  java_collect: {
    title: 'Collections',
    lang: 'java',
    learn: [
      ['Why collections?', 'Arrays have a fixed size. Collections in java.util grow and shrink as needed and come with ready-made methods. You must import them, for example import java.util.*;'],
      ['ArrayList', 'An ordered, resizable list: add() appends, get(i) reads, set(i, x) changes, remove() deletes, size() counts. Write the item type in angle brackets, such as ArrayList<String>.'],
      ['HashMap', 'A HashMap stores key-value pairs. put() adds, get() reads by key, containsKey() checks and getOrDefault() avoids null for missing keys. Keys are unique.'],
      ['HashSet', 'A HashSet keeps only unique items, so adding a duplicate does nothing. It is the quickest way to remove duplicates or check if something is present.'],
    ],
    examples: [
      ['ArrayList', `import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> fruits = new ArrayList<>();
        fruits.add("apple");
        fruits.add("banana");
        fruits.add("cherry");
        fruits.remove("banana");
        System.out.println(fruits.get(0));   // apple
        System.out.println(fruits.size());   // 2
        for (String f : fruits) {
            System.out.println(f);
        }
    }
}`],
      ['HashMap', `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> marks = new HashMap<>();
        marks.put("maths", 85);
        marks.put("physics", 72);
        System.out.println(marks.get("maths"));              // 85
        System.out.println(marks.getOrDefault("art", 0));    // 0
        for (String subject : marks.keySet()) {
            System.out.println(subject + " -> " + marks.get(subject));
        }
    }
}`],
      ['HashSet', `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashSet<Integer> set = new HashSet<>();
        set.add(3);
        set.add(1);
        set.add(3);   // ignored
        System.out.println(set.size());        // 2
        System.out.println(set.contains(1));   // true
    }
}`],
    ],
    practice: {
      task: 'Write a complete program that creates an ArrayList<Integer> with 4, 9, 2 and 7, then prints the sum of all the numbers (22).',
      starter: '// write your code here\n',
      solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(4);
        nums.add(9);
        nums.add(2);
        nums.add(7);
        int sum = 0;
        for (int n : nums) {
            sum += n;
        }
        System.out.println(sum);
    }
}`,
    },
    challenge: {
      task: 'Write a complete program that counts how many times each word appears in the text "the cat and the dog and the bird" using a HashMap<String, Integer>, then prints the count for "the" (3) and for "and" (2).',
      starter: '// write your code here\n',
      solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String text = "the cat and the dog and the bird";
        HashMap<String, Integer> counts = new HashMap<>();
        for (String word : text.split(" ")) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        System.out.println(counts.get("the"));
        System.out.println(counts.get("and"));
    }
}`,
    },
  },
    oop_constructors: {
    title: 'Constructors',
    lang: 'java',
    learn: [
      ['What is a constructor?', 'A constructor is a special method that runs automatically when an object is created with new. It has the same name as the class and no return type, and it sets the starting values of the fields.'],
      ['Default and parameterized', 'If you write no constructor, Java gives you an empty default one. A parameterized constructor takes values, such as Dog(String name), so every object starts with the data you pass in. Once you write any constructor, the free default one disappears.'],
      ['Overloading and chaining', 'A class can have several constructors with different parameters. One constructor can call another with this(...), which avoids repeating the same setup code.'],
    ],
    examples: [
      ['Default and parameterized', `class Dog {
    String name;
    int age;

    Dog() {
        name = "Unnamed";
        age = 0;
    }

    Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

public class Main {
    public static void main(String[] args) {
        Dog a = new Dog();
        Dog b = new Dog("Rex", 3);
        System.out.println(a.name + " " + a.age);
        System.out.println(b.name + " " + b.age);
    }
}`],
      ['Chaining with this(...)', `class Dog {
    String name;
    int age;

    Dog(String name) {
        this(name, 1);   // calls the other constructor
    }

    Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Rex");
        System.out.println(d.name + " " + d.age);   // Rex 1
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with a class Book that has a title and a price set by a constructor. In main, create Book("Java Basics", 250) and print: Java Basics 250',
      starter: '// write your code here\n',
      solution: `class Book {
    String title;
    int price;

    Book(String title, int price) {
        this.title = title;
        this.price = price;
    }
}

public class Main {
    public static void main(String[] args) {
        Book b = new Book("Java Basics", 250);
        System.out.println(b.title + " " + b.price);
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a class Student that has two constructors: Student(String name, int marks) and Student(String name), which must call the first one with this(...) and marks 0. Create Student("Asha") and Student("Ravi", 88) and print their name and marks: Asha 0 then Ravi 88',
      starter: '// write your code here\n',
      solution: `class Student {
    String name;
    int marks;

    Student(String name) {
        this(name, 0);
    }

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Asha");
        Student b = new Student("Ravi", 88);
        System.out.println(a.name + " " + a.marks);
        System.out.println(b.name + " " + b.marks);
    }
}`,
    },
  },

  oop_poly: {
    title: 'Polymorphism',
    lang: 'java',
    learn: [
      ['One name, many forms', 'Polymorphism means one method name can behave differently depending on the arguments or the object. Java has two kinds: compile-time (overloading) and runtime (overriding).'],
      ['Overloading', 'The same method name with different parameter lists in one class. The compiler picks the version that matches the arguments you pass.'],
      ['Overriding and dynamic dispatch', 'A child class replaces a parent method. When a parent-type variable holds a child object, Java runs the child version at runtime, so one loop can handle many different shapes or animals.'],
    ],
    examples: [
      ['Overloading', `class Calculator {
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
    double add(double a, double b) { return a + b; }
}

public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(2, 3));       // 5
        System.out.println(c.add(2, 3, 4));    // 9
        System.out.println(c.add(2.5, 1.5));   // 4.0
    }
}`],
      ['Overriding', `class Shape {
    double area() { return 0; }
}

class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    @Override
    double area() { return Math.PI * r * r; }
}

class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    @Override
    double area() { return w * h; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {new Circle(1), new Rectangle(4, 5)};
        for (Shape s : shapes) {
            System.out.println(s.area());
        }
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with a class Calculator that has two overloaded methods: add(int a, int b) and add(int a, int b, int c). In main, print add(2, 3) and add(2, 3, 4): 5 then 9',
      starter: '// write your code here\n',
      solution: `class Calculator {
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
}

public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(2, 3));
        System.out.println(c.add(2, 3, 4));
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a parent class Shape whose area() returns 0.0, a class Rectangle(width, height) and a class Square(side), both overriding area(). Put Rectangle(4, 5) and Square(3) in a Shape[] array and print each area in a loop: 20.0 then 9.0',
      starter: '// write your code here\n',
      solution: `class Shape {
    double area() { return 0.0; }
}

class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    @Override
    double area() { return w * h; }
}

class Square extends Shape {
    double side;
    Square(double side) { this.side = side; }
    @Override
    double area() { return side * side; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {new Rectangle(4, 5), new Square(3)};
        for (Shape s : shapes) {
            System.out.println(s.area());
        }
    }
}`,
    },
  },

  oop_encap: {
    title: 'Encapsulation',
    lang: 'java',
    learn: [
      ['Hiding the data', 'Encapsulation means keeping a class fields private and letting other code reach them only through public methods. The class stays in control of its own data.'],
      ['Getters and setters', 'A getter returns a field and a setter changes it. Because the change goes through a method, the setter can check the value first and reject bad data, such as a negative age.'],
      ['Why it matters', 'You can change how data is stored later without breaking the code that uses the class, and objects can never end up in an invalid state.'],
    ],
    examples: [
      ['Validation in a setter', `class Account {
    private int balance;

    int getBalance() { return balance; }

    void setBalance(int balance) {
        if (balance >= 0) {
            this.balance = balance;
        } else {
            System.out.println("Balance cannot be negative");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.setBalance(500);
        a.setBalance(-100);   // rejected
        System.out.println(a.getBalance());   // 500
    }
}`],
      ['A read-only field', `class Student {
    private final int id;
    private String name;

    Student(int id, String name) {
        this.id = id;
        this.name = name;
    }

    int getId() { return id; }          // no setter: id never changes
    String getName() { return name; }
    void setName(String name) { this.name = name; }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student(7, "Asha");
        s.setName("Asha P");
        System.out.println(s.getId() + " " + s.getName());   // 7 Asha P
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with a class Person that has a private int age, a getter getAge() and a setter setAge(int) that ignores negative values. In main, set the age to 20, then try -5, and print the age: 20',
      starter: '// write your code here\n',
      solution: `class Person {
    private int age;

    int getAge() { return age; }

    void setAge(int age) {
        if (age >= 0) {
            this.age = age;
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person();
        p.setAge(20);
        p.setAge(-5);
        System.out.println(p.getAge());
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with a class Product that has a private int price, a constructor, a getter, and a method applyDiscount(int percent) that only accepts a percent from 1 to 50 and otherwise prints "Invalid discount". Start at 1000, apply 20, then apply 90, and print the price: Invalid discount then 800',
      starter: '// write your code here\n',
      solution: `class Product {
    private int price;

    Product(int price) {
        this.price = price;
    }

    int getPrice() { return price; }

    void applyDiscount(int percent) {
        if (percent >= 1 && percent <= 50) {
            price = price - price * percent / 100;
        } else {
            System.out.println("Invalid discount");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Product p = new Product(1000);
        p.applyDiscount(20);
        p.applyDiscount(90);
        System.out.println(p.getPrice());
    }
}`,
    },
  },

  oop_abstract: {
    title: 'Abstraction',
    lang: 'java',
    learn: [
      ['Abstract classes', 'An abstract class cannot be instantiated. It can hold normal methods and fields and also abstract methods, which have no body and must be implemented by every child class.'],
      ['Interfaces', 'An interface is a pure contract: it lists the methods a class promises to provide. A class uses implements, and can implement several interfaces, which gets around the single-parent rule.'],
      ['Which to use', 'Use an abstract class when the children share code and state, such as a Vehicle. Use an interface when unrelated classes should share a capability, such as Flyable for both Bird and Airplane.'],
    ],
    examples: [
      ['Abstract class', `abstract class Vehicle {
    abstract void start();

    void refuel() {
        System.out.println("Refuelling");
    }
}

class Car extends Vehicle {
    @Override
    void start() {
        System.out.println("Car starts with a key");
    }
}

public class Main {
    public static void main(String[] args) {
        Vehicle v = new Car();   // new Vehicle() would be an error
        v.start();
        v.refuel();
    }
}`],
      ['Interface', `interface Flyable {
    void fly();
}

class Bird implements Flyable {
    public void fly() { System.out.println("Bird flaps its wings"); }
}

class Airplane implements Flyable {
    public void fly() { System.out.println("Airplane uses its engines"); }
}

public class Main {
    public static void main(String[] args) {
        Flyable[] things = {new Bird(), new Airplane()};
        for (Flyable f : things) {
            f.fly();
        }
    }
}`],
    ],
    practice: {
      task: 'Write a complete program with an abstract class Animal that has an abstract method sound(), and a class Dog that extends it and prints "Woof". In main, use Animal a = new Dog() and call a.sound().',
      starter: '// write your code here\n',
      solution: `abstract class Animal {
    abstract void sound();
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`,
    },
    challenge: {
      task: 'Write a complete program with an interface Payment that has a method pay(int amount), and two classes CardPayment and UpiPayment that implement it. They print "Paid 500 by card" and "Paid 500 by UPI" for an amount of 500. Put both in a Payment[] array and call pay(500) on each.',
      starter: '// write your code here\n',
      solution: `interface Payment {
    void pay(int amount);
}

class CardPayment implements Payment {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by card");
    }
}

class UpiPayment implements Payment {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

public class Main {
    public static void main(String[] args) {
        Payment[] methods = {new CardPayment(), new UpiPayment()};
        for (Payment p : methods) {
            p.pay(500);
        }
    }
}`,
    },
  },
    arrays: {
    title: 'Arrays',
    learn: [
      ['What is an array?', 'An array stores items in consecutive memory slots, so any item can be reached directly by its index. Python lists work like dynamic arrays.'],
      ['Common operations', 'Reading or changing an item by index is O(1). Searching for a value is O(n) because you may check every item. Inserting or deleting in the middle is O(n) because later items must shift.'],
      ['Traversal and 2D arrays', 'Visit every item with a for loop, which takes O(n). A 2D array is a list of lists, accessed as grid[row][col], and needs a loop inside a loop.'],
    ],
    examples: [
      ['Access and update', `nums = [10, 20, 30, 40]
print(nums[2])      # 30, O(1)
nums[1] = 25
print(nums)         # [10, 25, 30, 40]`],
      ['Linear search', `def linear_search(items, target):
    for i, value in enumerate(items):
        if value == target:
            return i
    return -1

print(linear_search([4, 8, 15, 16], 15))   # 2`],
      ['2D array', `grid = [[1, 2, 3], [4, 5, 6]]
for row in grid:
    for value in row:
        print(value, end=" ")
    print()`],
    ],
    practice: {
      task: 'Given nums = [3, 7, 1, 9, 4], print the largest value and its index without using max(). Expected: 9 3',
      starter: 'nums = [3, 7, 1, 9, 4]\n\n',
      solution: `nums = [3, 7, 1, 9, 4]
best = 0
for i in range(1, len(nums)):
    if nums[i] > nums[best]:
        best = i
print(nums[best], best)`,
    },
    challenge: {
      task: 'Write a function second_largest(nums) that returns the second largest distinct value without sorting. Print second_largest([5, 1, 9, 7, 9]), which should give 7.',
      starter: '# write your code here\n',
      solution: `def second_largest(nums):
    first = second = None
    for n in nums:
        if first is None or n > first:
            second = first
            first = n
        elif n != first and (second is None or n > second):
            second = n
    return second

print(second_largest([5, 1, 9, 7, 9]))`,
    },
  },

  linkedlist: {
    title: 'Linked Lists',
    learn: [
      ['Nodes and pointers', 'A linked list is a chain of nodes. Each node stores a value and a reference to the next node, and the last node points to None. Nodes are not stored side by side like an array.'],
      ['Operations', 'Adding at the head is O(1). Reaching the nth item means walking from the head, which is O(n). Inserting or deleting after a known node only needs a pointer change, with no shifting.'],
      ['Traversal', 'Start at the head and keep moving with node = node.next until you reach None. Never lose the head, or you lose the whole list.'],
    ],
    examples: [
      ['Build and traverse', `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

head = Node(1)
head.next = Node(2)
head.next.next = Node(3)

node = head
while node:
    print(node.value)
    node = node.next`],
      ['Insert at the head', `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

head = Node(2)
new = Node(1)
new.next = head     # point the new node at the old head
head = new          # the new node is now the head

node = head
while node:
    print(node.value)   # 1 then 2
    node = node.next`],
    ],
    practice: {
      task: 'Using a Node class with value and next, build the list 10 -> 20 -> 30 and print every value on its own line.',
      starter: '# write your code here\n',
      solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

head = Node(10)
head.next = Node(20)
head.next.next = Node(30)

node = head
while node:
    print(node.value)
    node = node.next`,
    },
    challenge: {
      task: 'Write a function length(head) that returns the number of nodes. Build 5 -> 6 -> 7 -> 8 and print length(head), which should give 4.',
      starter: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n',
      solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

def length(head):
    count = 0
    node = head
    while node:
        count += 1
        node = node.next
    return count

head = Node(5)
head.next = Node(6)
head.next.next = Node(7)
head.next.next.next = Node(8)
print(length(head))`,
    },
  },

  stacks: {
    title: 'Stacks and Queues',
    learn: [
      ['Stack (LIFO)', 'A stack is Last In, First Out, like a pile of plates. push adds on top and pop removes the top. In Python a list works: append() to push and pop() to pop, both O(1).'],
      ['Queue (FIFO)', 'A queue is First In, First Out, like a line at a counter. Items join at the back and leave from the front. Use collections.deque, because removing from the front of a list is O(n).'],
      ['Where they are used', 'Stacks power undo, the browser back button and function calls. Queues power print jobs, task scheduling and breadth-first search.'],
    ],
    examples: [
      ['Stack', `stack = []
stack.append("A")
stack.append("B")
stack.append("C")
print(stack.pop())   # C
print(stack[-1])     # B (peek at the top)`],
      ['Queue', `from collections import deque

queue = deque()
queue.append("A")
queue.append("B")
queue.append("C")
print(queue.popleft())   # A
print(queue[0])          # B (front)`],
    ],
    practice: {
      task: 'Use a list as a stack: push 1, 2 and 3, then pop and print every item. Expected: 3, 2, 1 (one per line).',
      starter: '# write your code here\n',
      solution: `stack = []
stack.append(1)
stack.append(2)
stack.append(3)
while stack:
    print(stack.pop())`,
    },
    challenge: {
      task: 'Write a function is_balanced(text) that uses a stack to check that (), [] and {} are balanced. Print is_balanced("{[()]}") and is_balanced("{[(])}"): True then False.',
      starter: '# write your code here\n',
      solution: `def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(is_balanced("{[()]}"))
print(is_balanced("{[(])}"))`,
    },
  },

  binarysearch: {
    title: 'Binary Search',
    learn: [
      ['The idea', 'Binary search finds a value in a sorted list by checking the middle item and throwing away half the list each step. If the target is smaller, go left; if larger, go right.'],
      ['Speed', 'Each step halves the search space, so it takes O(log n) steps. A sorted list of one million items needs at most about 20 checks, compared with up to one million for linear search.'],
      ['Requirements', 'The list must be sorted first. Keep two pointers, low and high, and stop when low passes high, which means the value is not there.'],
    ],
    examples: [
      ['Binary search', `def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23], 16))   # 4
print(binary_search([2, 5, 8, 12, 16, 23], 7))    # -1`],
      ['Counting the steps', `nums = [1, 3, 5, 7, 9, 11, 13]
target = 11
low, high, steps = 0, len(nums) - 1, 0
while low <= high:
    steps += 1
    mid = (low + high) // 2
    if nums[mid] == target:
        break
    elif nums[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print("Found in", steps, "steps")   # 2 steps, not 6`],
    ],
    practice: {
      task: 'Write binary_search(nums, target) that returns the index or -1. Print binary_search([1, 4, 7, 9, 12], 9), which should give 3.',
      starter: '# write your code here\n',
      solution: `def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(binary_search([1, 4, 7, 9, 12], 9))`,
    },
    challenge: {
      task: 'Write insert_position(nums, target) for a sorted list: it returns the index of target, or the index where it would be inserted to keep the list sorted, using binary search. Print it for [1, 3, 5, 6] with targets 5, 2 and 7: 2, 1, 4 (one per line).',
      starter: '# write your code here\n',
      solution: `def insert_position(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return low

for t in (5, 2, 7):
    print(insert_position([1, 3, 5, 6], t))`,
    },
  },

  sorting: {
    title: 'Sorting Algorithms',
    learn: [
      ['Bubble sort', 'Compare neighbouring items and swap them if they are in the wrong order. Repeat until a full pass needs no swaps. It is simple but slow, O(n²).'],
      ['Selection and insertion', 'Selection sort repeatedly picks the smallest remaining item and puts it in place. Insertion sort grows a sorted section by inserting each new item where it belongs. Both are O(n²) but fine for small lists.'],
      ['Merge sort', 'Split the list in half, sort each half and merge the two sorted halves. It is O(n log n), much faster for large lists. Python sorted() uses an even better algorithm called Timsort.'],
    ],
    examples: [
      ['Bubble sort', `def bubble_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
    return nums

print(bubble_sort([5, 2, 9, 1, 7]))   # [1, 2, 5, 7, 9]`],
      ['Merge sort', `def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    return result + left[i:] + right[j:]

print(merge_sort([5, 2, 9, 1, 7]))   # [1, 2, 5, 7, 9]`],
    ],
    practice: {
      task: 'Write selection_sort(nums) that sorts a list by repeatedly moving the smallest remaining item forward. Print selection_sort([64, 25, 12, 22, 11]), which should give [11, 12, 22, 25, 64].',
      starter: '# write your code here\n',
      solution: `def selection_sort(nums):
    for i in range(len(nums)):
        smallest = i
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
    return nums

print(selection_sort([64, 25, 12, 22, 11]))`,
    },
    challenge: {
      task: 'Write insertion_sort(nums) that sorts a list by inserting each item into the sorted part on its left. Print insertion_sort([9, 5, 1, 4, 3]), which should give [1, 3, 4, 5, 9].',
      starter: '# write your code here\n',
      solution: `def insertion_sort(nums):
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums

print(insertion_sort([9, 5, 1, 4, 3]))`,
    },
  },

  recursion: {
    title: 'Recursion',
    learn: [
      ['What is recursion?', 'A recursive function calls itself on a smaller version of the problem. Every recursive function needs a base case that stops the calls, and a recursive case that moves toward it.'],
      ['The call stack', 'Each call waits on the call stack until the call it made returns. Without a base case the stack keeps growing until Python raises a RecursionError.'],
      ['Recursion or loops?', 'Anything recursive can be written with a loop. Recursion suits trees and divide-and-conquer, but repeated work can make it slow: naive Fibonacci takes O(2^n) time, which memoization fixes.'],
    ],
    examples: [
      ['Factorial', `def factorial(n):
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)

print(factorial(5))   # 120`],
      ['Fibonacci with memoization', `def fib(n, memo={}):
    if n <= 1:
        return n
    if n not in memo:       # memo remembers answers already computed
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(30))   # 832040`],
    ],
    practice: {
      task: 'Write a recursive function sum_to(n) that returns 1 + 2 + ... + n. Print sum_to(5), which should give 15.',
      starter: '# write your code here\n',
      solution: `def sum_to(n):
    if n <= 0:
        return 0
    return n + sum_to(n - 1)

print(sum_to(5))`,
    },
    challenge: {
      task: 'Write a recursive function reverse_string(text) that returns the text reversed, without using [::-1] or loops. Print reverse_string("python"), which should give nohtyp.',
      starter: '# write your code here\n',
      solution: `def reverse_string(text):
    if len(text) <= 1:
        return text
    return reverse_string(text[1:]) + text[0]

print(reverse_string("python"))`,
    },
  },
    trees: {
    title: 'Binary Trees',
    learn: [
      ['Nodes and levels', 'A tree is a set of nodes joined by edges, starting from one root. In a binary tree every node has at most two children, called left and right. A node with no children is a leaf.'],
      ['Binary search tree', 'A BST keeps smaller values in the left subtree and larger values in the right. Searching or inserting follows a single path down, so it takes O(log n) on a balanced tree but O(n) if the tree is lopsided.'],
      ['Traversals', 'Inorder (left, node, right) visits a BST in sorted order. Preorder visits the node first and postorder visits it last. Level-order goes row by row using a queue.'],
    ],
    examples: [
      ['Insert and inorder traversal', `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root

def inorder(root):
    if root:
        inorder(root.left)
        print(root.value, end=" ")
        inorder(root.right)

root = None
for v in [50, 30, 70, 20, 40]:
    root = insert(root, v)
inorder(root)   # 20 30 40 50 70`],
      ['Searching a BST', `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

root = Node(50)
root.left = Node(30)
root.right = Node(70)

def search(root, target):
    while root:
        if target == root.value:
            return True
        root = root.left if target < root.value else root.right
    return False

print(search(root, 70))   # True
print(search(root, 40))   # False`],
    ],
    practice: {
      task: 'Using the Node class, build a tree with root 1, left child 2 and right child 3. Write height(root) that returns the number of levels and print height(root): 2',
      starter: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\n',
      solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))

root = Node(1)
root.left = Node(2)
root.right = Node(3)
print(height(root))`,
    },
    challenge: {
      task: 'Write count_leaves(root) that returns the number of leaf nodes. Build the tree 4 (left 2 with children 1 and 3, right 6) and print count_leaves(root): 3',
      starter: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\n',
      solution: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def count_leaves(root):
    if root is None:
        return 0
    if root.left is None and root.right is None:
        return 1
    return count_leaves(root.left) + count_leaves(root.right)

root = Node(4)
root.left = Node(2)
root.right = Node(6)
root.left.left = Node(1)
root.left.right = Node(3)
print(count_leaves(root))`,
    },
  },

  graphs: {
    title: 'Graphs',
    learn: [
      ['Vertices and edges', 'A graph is a set of vertices (nodes) joined by edges. Edges can be directed or undirected, and can carry weights. Maps, social networks and the internet are all graphs.'],
      ['Adjacency list', 'The usual way to store a graph is a dictionary that maps each vertex to the list of its neighbours. It uses space proportional to the number of edges.'],
      ['BFS and DFS', 'Breadth-first search uses a queue and visits vertices level by level, so it finds the path with the fewest edges. Depth-first search uses recursion or a stack and goes as deep as possible before backtracking. Both take O(V + E).'],
    ],
    examples: [
      ['Breadth-first search', `from collections import deque

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}

def bfs(start):
    seen = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        print(node, end=" ")
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)

bfs("A")   # A B C D`],
      ['Depth-first search', `graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}

def dfs(node, seen):
    seen.add(node)
    print(node, end=" ")
    for nxt in graph[node]:
        if nxt not in seen:
            dfs(nxt, seen)

dfs("A", set())   # A B D C`],
    ],
    practice: {
      task: 'Given graph = {1: [2, 3], 2: [4], 3: [4], 4: []}, print the total number of edges: 4',
      starter: 'graph = {1: [2, 3], 2: [4], 3: [4], 4: []}\n\n',
      solution: `graph = {1: [2, 3], 2: [4], 3: [4], 4: []}
print(sum(len(neighbours) for neighbours in graph.values()))`,
    },
    challenge: {
      task: 'Write has_path(graph, start, end) that returns True if end can be reached from start. With graph = {"A": ["B"], "B": ["C"], "C": [], "D": ["A"]} print has_path(graph, "A", "C") and has_path(graph, "A", "D"): True then False',
      starter: '# write your code here\n',
      solution: `from collections import deque

def has_path(graph, start, end):
    seen = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        if node == end:
            return True
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return False

graph = {"A": ["B"], "B": ["C"], "C": [], "D": ["A"]}
print(has_path(graph, "A", "C"))
print(has_path(graph, "A", "D"))`,
    },
  },

  hashing: {
    title: 'Hash Tables',
    learn: [
      ['Hash function', 'A hash function turns a key into a number that picks a slot (bucket) in an array. Looking up, adding or deleting a key then takes O(1) on average, with no searching.'],
      ['Collisions', 'Two different keys can land in the same bucket. Chaining keeps a small list in each bucket, while open addressing looks for the next free slot. A good hash function keeps those lists short.'],
      ['In Python', 'dict and set are hash tables. Keys must be hashable, which means immutable: strings, numbers and tuples work, lists do not. Use a dictionary for counting, grouping and fast lookups.'],
    ],
    examples: [
      ['Two-sum with a dictionary', `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))   # [0, 1]`],
      ['A tiny hash table with chaining', `size = 5
buckets = [[] for _ in range(size)]

def put(key, value):
    buckets[hash(key) % size].append((key, value))

def get(key):
    for k, v in buckets[hash(key) % size]:
        if k == key:
            return v
    return None

put("a", 1)
put("b", 2)
print(get("b"))   # 2`],
    ],
    practice: {
      task: 'Use a dictionary to count the letters in "banana" and print it: {\'b\': 1, \'a\': 3, \'n\': 2}',
      starter: '# write your code here\n',
      solution: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)`,
    },
    challenge: {
      task: 'Write first_duplicate(nums) that returns the first value seen twice, using a set, or -1 if there is none. Print first_duplicate([3, 1, 4, 1, 5, 3]) and first_duplicate([1, 2, 3]): 1 then -1',
      starter: '# write your code here\n',
      solution: `def first_duplicate(nums):
    seen = set()
    for n in nums:
        if n in seen:
            return n
        seen.add(n)
    return -1

print(first_duplicate([3, 1, 4, 1, 5, 3]))
print(first_duplicate([1, 2, 3]))`,
    },
  },

  ds_strings: {
    title: 'Strings',
    learn: [
      ['Strings as arrays', 'A string is a sequence of characters you can index and slice like an array. In Python it is immutable, so every change creates a new string.'],
      ['Common patterns', 'Two pointers (one at each end) solve palindromes. A dictionary or Counter counts characters for anagram problems. Joining a list of pieces at the end is faster than adding strings in a loop.'],
      ['Complexity', 'Indexing is O(1). Slicing, concatenating, comparing, searching and reversing are O(n) because each character is touched.'],
    ],
    examples: [
      ['Palindrome with two pointers', `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("level"))   # True
print(is_palindrome("hello"))   # False`],
      ['Anagram check', `from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)

print(is_anagram("listen", "silent"))   # True
print(is_anagram("abc", "abd"))         # False`],
    ],
    practice: {
      task: 'Write reverse_words(text) that reverses the order of the words. Print reverse_words("data structures are fun"): fun are structures data',
      starter: '# write your code here\n',
      solution: `def reverse_words(text):
    return " ".join(text.split()[::-1])

print(reverse_words("data structures are fun"))`,
    },
    challenge: {
      task: 'Write first_unique(s) that returns the index of the first character that appears only once, or -1. Print first_unique("leetcode") and first_unique("aabb"): 0 then -1',
      starter: '# write your code here\n',
      solution: `from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1

print(first_unique("leetcode"))
print(first_unique("aabb"))`,
    },
  },

  heaps: {
    title: 'Heaps',
    learn: [
      ['What is a heap?', 'A heap is a tree where every parent is smaller than its children (min-heap) or larger (max-heap). The smallest or largest item is always at the top, so you can read it in O(1).'],
      ['Operations', 'Adding an item and removing the top item both take O(log n), because the item moves up or down at most the height of the tree. Building a heap from n items takes O(n).'],
      ['heapq in Python', 'The heapq module gives you a min-heap on a plain list. heappush adds, heappop removes the smallest and heapify turns a list into a heap. For a max-heap, push the negative of each value.'],
    ],
    examples: [
      ['heapq basics', `import heapq

heap = []
for n in [5, 1, 8, 3]:
    heapq.heappush(heap, n)
print(heap[0])               # 1 (the smallest)
print(heapq.heappop(heap))   # 1
print(heapq.heappop(heap))   # 3`],
      ['Largest and smallest', `import heapq

nums = [4, 9, 2, 7, 5]
print(heapq.nlargest(2, nums))    # [9, 7]
print(heapq.nsmallest(2, nums))   # [2, 4]`],
    ],
    practice: {
      task: 'Use heapq to push 9, 4, 7 and 1 into a heap, then pop everything and print each value on its own line: 1, 4, 7, 9',
      starter: '# write your code here\n',
      solution: `import heapq

heap = []
for n in [9, 4, 7, 1]:
    heapq.heappush(heap, n)
while heap:
    print(heapq.heappop(heap))`,
    },
    challenge: {
      task: 'Write kth_largest(nums, k) that returns the kth largest value using a min-heap of size k. Print kth_largest([3, 2, 1, 5, 6, 4], 2): 5',
      starter: '# write your code here\n',
      solution: `import heapq

def kth_largest(nums, k):
    heap = []
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))`,
    },
  },
};

CHAPTERS.oop_classes = CHAPTERS.java_oop;
CHAPTERS.oop_inherit = CHAPTERS.java_inherit;

const CHAPTER_TABS = { learn: 'Learn', examples: 'Code Examples', test: 'Test Yourself', practice: 'Practice', challenge: 'Challenge' };
const chapterDrafts = {};
let chapterId = null;
let quizFromChapter = false;

const chapterPage = document.createElement('section');
chapterPage.id = 'chapterPage';
chapterPage.className = 'page';
document.body.appendChild(chapterPage);

// Topics with a chapter open here; all others work as before
const baseOpenApp = openApp;
openApp = function (id) {
  if (CHAPTERS[id]) openChapter(id);
  else baseOpenApp(id);
};
// Sidebar clicks open the chapter too (the Visualize button still opens the tutor page)
// "Back to chapter" button on the tutor page (only shown for topics that have a chapter)
const chapterBackBtn = document.createElement('button');
chapterBackBtn.className = 'level-btn';
chapterBackBtn.textContent = 'Back to chapter';
chapterBackBtn.style.display = 'none';
chapterBackBtn.onclick = () => { cancelViz(); openChapter(currentModule); };
document.querySelector('#appPage .topbar-right').prepend(chapterBackBtn);

// Sidebar clicks open the chapter too (the Visualize button still opens the tutor page)
const baseSwitchModule = switchModule;
switchModule = function (id, skipPageSwitch) {
  if (CHAPTERS[id] && !skipPageSwitch) {
    cancelViz();
    openChapter(id);
    return;
  }
  baseSwitchModule(id, skipPageSwitch);
  chapterBackBtn.style.display = CHAPTERS[id] ? '' : 'none';
};
const baseCloseQuiz = closeQuiz;
closeQuiz = function () {
  if (quizFromChapter) { quizFromChapter = false; showPage('chapterPage'); }
  else baseCloseQuiz();
};

function openChapter(id) {
  chapterId = id;
  showPage('chapterPage');
  showChapterTab('learn');
}

function showChapterTab(tab) {
  const ch = CHAPTERS[chapterId];
  if (tab === 'learn' || tab === 'examples') markChapterDone(tab);
  stopViz();
  cancelViz();
  parkTutorNodes();

  const hasViz = !!(ch.viz || VIZ_FNS[chapterId]);
  const parts = Object.entries(CHAPTER_TABS).map(([key, label]) =>
    `<button class="viz-variant-btn ${key === tab ? 'active' : ''} ${chapterDone[chapterId]?.[key] ? 'done' : ''}" data-tab="${key}" onclick="showChapterTab('${key}')">${label}</button>`);
  if (hasViz) {
    parts.splice(1, 0, `<button class="viz-variant-btn ${tab === 'visualize' ? 'active' : ''}" onclick="showChapterTab('visualize')">Visualize</button>`);
  }
  parts.push(`<button class="viz-variant-btn ${tab === 'tutor' ? 'active' : ''}" onclick="showChapterTab('tutor')">Ask AI Tutor</button>`);

  const isText = ch.lang === 'text';
  let body = '';
  if (tab === 'learn') {
    body = ch.learn.map(([h, p]) => `<h4 class="reply-heading">${escHtml(h)}</h4><p class="reply-p">${escHtml(p)}</p>`).join('')
      + `<div class="controls" style="margin-top:16px">
           ${hasViz ? `<button class="btn-primary" onclick="showChapterTab('visualize')">Visualize</button>` : ''}
           <button class="${hasViz ? 'btn-secondary' : 'btn-primary'}" onclick="showChapterTab('tutor')">Ask the AI tutor</button>
         </div>`;
  } else if (tab === 'examples') {
    body = ch.examples.map(([h, code]) => `<h4 class="reply-heading">${escHtml(h)}</h4><pre class="code-block">${escHtml(code)}</pre>`).join('');
  } else if (tab === 'test') {
    body = `<p class="reply-p">Five AI questions on this chapter.</p><button class="btn-primary" onclick="startChapterQuiz()">Start quiz</button>`;
  } else if (tab === 'visualize') {
    body = ch.viz ? renderViz(ch.viz) : '<div id="tutorHost"></div>';
  } else if (tab === 'tutor') {
    body = '<div id="tutorHost"></div>';
  } else {
    const ex = exercises[chapterId + tab] || ch[tab];
    body = `<div class="ex-head"><b>${tab === 'practice' ? 'Practice' : 'Challenge'}</b>
        <button class="btn-secondary" id="chapterNew" onclick="newExercise('${tab}')">New question</button></div>
      <p class="reply-p">${escHtml(ex.task)}</p>
      <textarea id="chapterCode" class="dsa-code-input ${isText ? 'answer-box' : ''}" spellcheck="false" ${isText ? 'placeholder="Write your answer and your working here"' : ''} oninput="chapterDrafts['${chapterId}${tab}'] = this.value">${escHtml(chapterDrafts[chapterId + tab] ?? ex.starter)}</textarea>
            <div class="controls">
        <button class="btn-primary" id="chapterCheck" onclick="checkChapterCode('${tab}')">${isText ? 'Check my answer' : 'Check my code'}</button>
        <button class="btn-secondary" onclick="tutorHelp('${tab}', 'hint')">Hint</button>
      </div>
      <div id="chapterResult" class="dsa-rating-result" style="display:none"></div>
      <div id="tutorBox"></div>`;
  }

  const keys = Object.keys(CHAPTER_TABS);
  const next = (tab === 'visualize' || tab === 'tutor') ? null : keys[keys.indexOf(tab) + 1];
  if (next) {
    body += `<div style="text-align:right;margin-top:18px"><button class="btn-secondary" onclick="showChapterTab('${next}'); window.scrollTo(0, 0)">Next: ${CHAPTER_TABS[next]} →</button></div>`;
  }

  const plain = tab === 'tutor' || (tab === 'visualize' && !ch.viz);
  chapterPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="goHome()">← Topics</button>
      <div class="topbar-title"><h2>${escHtml(ch.title)}</h2></div>
      <button class="level-btn" onclick="cycleLevel(); showChapterTab('${tab}')">${LEVEL_LABELS[currentLevel]}</button>
    </nav>
    <div class="quiz-container ${(tab === 'visualize' || tab === 'tutor') ? 'wide' : ''}">
      <div class="viz-variant-row">${parts.join('')}</div>
      <div class="${plain ? '' : 'card'}">${body}</div>
    </div>`;

  if (tab === 'visualize') { if (ch.viz) vizGo(0); else mountViz(chapterId); }
  if (tab === 'tutor') mountTutor(chapterId);
}

async function checkChapterCode(kind) {
  const ch = CHAPTERS[chapterId];
  const ex = exercises[chapterId + kind] || ch[kind];
  const isText = ch.lang === 'text';
  const code = document.getElementById('chapterCode').value.trim();
  if (!code) { showToast(isText ? 'Write your answer first' : 'Write some code first'); return; }

  const box = document.getElementById('chapterResult');
  const btn = document.getElementById('chapterCheck');
  btn.disabled = true;
  box.style.display = 'block';
  box.className = 'dsa-rating-result';
  box.textContent = 'Checking...';

  try {
    const res = await fetch('/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: ch.title,
        task: ex.task,
        reference: ex.solution,
        answer: code,
        language: ch.lang || 'python',
      }),
    });
    const data = await res.json();
    if (data.correct) markChapterDone(kind);
    box.className = 'dsa-rating-result ' + (data.correct ? 'correct' : 'incorrect');
    box.innerHTML = `<div class="dsa-rating-header"><span class="dsa-rating-verdict">${escHtml(data.verdict || '')}</span>
      <span class="dsa-rating-score">${escHtml(data.score ?? 0)}/100</span></div>
      <div class="dsa-rating-feedback">${escHtml(data.feedback || '')}</div>`;
        box.innerHTML += data.correct
      ? `<button class="btn-primary" style="margin-top:12px" onclick="newExercise('${kind}')">Next question</button>`
      : `<div class="help-row"><button class="btn-secondary" onclick="tutorHelp('${kind}', 'mistake')">Explain my mistake</button><button class="btn-secondary" onclick="tutorHelp('${kind}', 'socratic')">Guide me with a question</button></div>`;
    box.innerHTML += `<a class="report-link" onclick="reportAnswer('${kind}')">Report this answer</a>`;
  } catch {
    box.textContent = 'Could not reach the checker. Try again.';
  }
  btn.disabled = false;
}
// ── Saved progress (kept in this browser) ──
const STORE_KEY = 'cs_tutor_progress';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch {}
const chapterDone = saved.done || {};
const quizStats = saved.quiz || {};
const activeDays = saved.days || [];
const daily = saved.daily || {};
xp = saved.xp || 0;
(saved.completed || []).forEach(id => completedModules.add(id));

function saveProgress() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      xp, done: chapterDone, completed: [...completedModules], quiz: quizStats, days: activeDays, daily,
    }));
  } catch {}
}

function chapterPercent(id) {
  const tabs = Object.keys(CHAPTER_TABS);
  return Math.round(tabs.filter(t => chapterDone[id]?.[t]).length / tabs.length * 100);
}

function markChapterDone(tab) {
  chapterDone[chapterId] = chapterDone[chapterId] || {};
  if (chapterDone[chapterId][tab]) return;
  chapterDone[chapterId][tab] = true;
  xp += 10;
  updateXPDisplay();   // also saves
  document.querySelectorAll('#chapterPage .viz-variant-btn').forEach(b => {
    if (b.dataset.tab === tab) b.classList.add('done');
  });
  if (chapterPercent(chapterId) === 100) {
    completedModules.add(chapterId);
    updateProgress();
    showToast('Chapter complete');
  }
}

// Save whenever XP or module progress changes
const baseUpdateXP = updateXPDisplay;
updateXPDisplay = function () { baseUpdateXP(); saveProgress(); };

const baseUpdateProgress = updateProgress;
updateProgress = function () { baseUpdateProgress(); saveProgress(); };

// Finishing a quiz started from a chapter ticks "Test Yourself"
const baseRenderResult = renderResult;
renderResult = function () {
  baseRenderResult();
  const total = quizQuestions.length;
  if (total) {
    const pct = Math.round(quizScore / total * 100);
    const s = quizStats[currentModule] || { attempts: 0, best: 0, last: 0 };
    s.attempts++; s.last = pct; s.best = Math.max(s.best, pct);
    quizStats[currentModule] = s;
        addDaily();
  }
  if (quizFromChapter) markChapterDone('test');
};

// Topic cards show the chapter percentage
const baseRenderModuleCards = renderModuleCards;
renderModuleCards = function () {
  baseRenderModuleCards();
  document.querySelectorAll('#modulesGrid .module-card').forEach(card => {
    const id = (card.getAttribute('onclick') || '').match(/'(.+)'/)?.[1];
    if (!id || !CHAPTERS[id]) return;
    const pct = chapterPercent(id);
    card.querySelector('.progress-fill').style.width = pct + '%';
    card.querySelector('.progress-label span:last-child').textContent = pct + '%';
    card.querySelector('.module-btn').textContent = pct === 100 ? 'Review' : pct > 0 ? 'Continue' : 'Start Learning →';
    card.classList.toggle('completed', pct === 100);
  });
};
// ── Keep the scroll position of the topics list ──
let topicsScroll = 0;

function restoreTopicsScroll() {
  const go = () => window.scrollTo({ top: topicsScroll, behavior: 'instant' });
  go();
  requestAnimationFrame(go);
}

const openAppRemembering = openApp;
openApp = function (id) {
  if (document.getElementById('homePage').classList.contains('active')) topicsScroll = window.scrollY;
  openAppRemembering(id);
};

const baseGoHome = goHome;
goHome = function () {
  baseGoHome();
  restoreTopicsScroll();
};

const baseSelectCategory = selectCategory;
selectCategory = function (id) {
  topicsScroll = 0;
  baseSelectCategory(id);
};

// ── Learning streak ──
function dayKey(d) { return d.toLocaleDateString('en-CA'); }

function markActiveToday() {
  const today = dayKey(new Date());
  if (!activeDays.includes(today)) { activeDays.push(today); saveProgress(); }
}

function currentStreak() {
  let count = 0;
  const d = new Date();
  if (!activeDays.includes(dayKey(d))) d.setDate(d.getDate() - 1);
  while (activeDays.includes(dayKey(d))) { count++; d.setDate(d.getDate() - 1); }
  return count;
}

const baseMarkChapterDone = markChapterDone;
markChapterDone = function (tab) {
  const already = chapterDone[chapterId]?.[tab];
  baseMarkChapterDone(tab);
  if (!already) addDaily(); else markActiveToday();
};

function addDaily() {
  const today = dayKey(new Date());
  daily[today] = (daily[today] || 0) + 1;
  markActiveToday();
  saveProgress();
}

// ── Progress dashboard ──
const dashPage = document.createElement('section');
dashPage.id = 'dashboardPage';
dashPage.className = 'page';
document.body.appendChild(dashPage);

function topicTitle(id) {
  return CHAPTERS[id]?.title ||
    Object.values(ALL_MODULES).flat().find(m => m.id === id)?.title || id;
}

function dashOpen(id) {
  const cat = Object.entries(ALL_MODULES).find(([, list]) => list.some(m => m.id === id))?.[0];
  if (cat) selectCategory(cat);
  openChapter(id);
}

function openDashboard() {
  renderDashboard();
  showPage('dashboardPage');
}

let dashFilter = 'all';

const STATUS_INFO = {
  done:     { label: 'Completed',   color: '#43e97b' },
  progress: { label: 'In progress', color: '#1fb6e0' },
  new:      { label: 'Not started', color: '#475569' },
};

function chapterStatus(id) {
  const p = chapterPercent(id);
  return p === 100 ? 'done' : p > 0 ? 'progress' : 'new';
}

function setDashFilter(key) {
  dashFilter = dashFilter === key ? 'all' : key;
  renderDashboard();
}

function donutSVG(counts, centerText) {
  const R = 70, C = 2 * Math.PI * R;
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  let offset = 0;
  const arcs = Object.keys(STATUS_INFO).map(key => {
    const len = counts[key] / total * C;
    if (!len) return '';
    const arc = `<circle class="donut-arc ${dashFilter === key ? 'selected' : ''}" cx="100" cy="100" r="${R}" fill="none"
      stroke="${STATUS_INFO[key].color}" stroke-width="26" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}"
      transform="rotate(-90 100 100)" onclick="setDashFilter('${key}')"><title>${STATUS_INFO[key].label}: ${counts[key]}</title></circle>`;
    offset += len;
    return arc;
  }).join('');
  return `<svg viewBox="0 0 200 200" class="donut">
    <circle cx="100" cy="100" r="${R}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="26"/>
    ${arcs}
    <text x="100" y="100" text-anchor="middle" class="donut-big">${centerText}</text>
    <text x="100" y="120" text-anchor="middle" class="donut-small">overall</text>
  </svg>`;
}

function weekSVG() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({ key: dayKey(d), label: d.toLocaleDateString('en-US', { weekday: 'short' }), n: daily[dayKey(d)] || 0 });
  }
  const max = Math.max(...days.map(d => d.n), 4);
  const W = 420, H = 190, base = 150, bw = 38, gap = (W - 7 * bw) / 8;
  const bars = days.map((d, i) => {
    const h = d.n / max * 110, x = gap + i * (bw + gap);
    return `<g class="week-bar ${i === 6 ? 'today' : ''}">
      <rect x="${x}" y="${base - Math.max(h, 2)}" width="${bw}" height="${Math.max(h, 2)}" rx="6"><title>${d.key}: ${d.n} finished</title></rect>
      ${d.n ? `<text x="${x + bw / 2}" y="${base - h - 8}" text-anchor="middle" class="bar-val">${d.n}</text>` : ''}
      <text x="${x + bw / 2}" y="${base + 22}" text-anchor="middle" class="bar-label">${d.label}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="weekchart">${bars}</svg>`;
}

function renderDashboard() {
  const ids = Object.keys(CHAPTERS);
  const tabKeys = Object.keys(CHAPTER_TABS);
  const lessonsDone = ids.reduce((n, id) => n + tabKeys.filter(t => chapterDone[id]?.[t]).length, 0);
  const lessonsTotal = ids.length * tabKeys.length;
  const overall = lessonsTotal ? Math.round(lessonsDone / lessonsTotal * 100) : 0;
  const chaptersDone = ids.filter(id => chapterPercent(id) === 100).length;
  const codingDone = ids.reduce((n, id) => n + ['practice', 'challenge'].filter(t => chapterDone[id]?.[t]).length, 0);
  const quizEntries = Object.entries(quizStats);
  const avgQuiz = quizEntries.length
    ? Math.round(quizEntries.reduce((n, [, s]) => n + s.last, 0) / quizEntries.length) + '%' : '-';
  const weak = quizEntries.filter(([, s]) => s.last < 60);
  const streakDays = currentStreak();

  const counts = { done: 0, progress: 0, new: 0 };
  ids.forEach(id => counts[chapterStatus(id)]++);

  const stat = (value, label) => `<div class="dash-stat"><b>${value}</b><span>${label}</span></div>`;

  const legend = Object.entries(STATUS_INFO).map(([key, info]) =>
    `<button class="legend-item ${dashFilter === key ? 'selected' : ''}" onclick="setDashFilter('${key}')">
       <i style="background:${info.color}"></i>${info.label}<b>${counts[key]}</b></button>`).join('');

  const shown = ids.filter(id => dashFilter === 'all' || chapterStatus(id) === dashFilter);
  const chapterRows = shown.map(id => {
    const p = chapterPercent(id);
    return `<div class="dash-row">
      <span class="dash-name">${escHtml(CHAPTERS[id].title)}</span>
      <div class="progress-bar dash-bar"><div class="progress-fill" style="width:${p}%"></div></div>
      <span class="dash-pct">${p}%</span>
      <button class="btn-secondary dash-open" onclick="dashOpen('${id}')">${p === 100 ? 'Review' : p ? 'Continue' : 'Start'}</button>
    </div>`;
  }).join('') || '<p class="dash-empty">No chapters in this group.</p>';

  const filterNote = dashFilter === 'all' ? '' :
    `<span class="dash-filter">${STATUS_INFO[dashFilter].label}<button onclick="setDashFilter('${dashFilter}')">show all</button></span>`;

  const quizRows = quizEntries.map(([id, s]) => `<div class="dash-row">
      <span class="dash-name">${escHtml(topicTitle(id))}</span>
      <div class="progress-bar dash-bar"><div class="progress-fill" style="width:${s.last}%"></div></div>
      <span class="dash-pct">${s.last}%</span>
      <span class="dash-note">best ${s.best}% · ${s.attempts} ${s.attempts === 1 ? 'try' : 'tries'}</span>
    </div>`).join('');

  const weakRows = weak.map(([id, s]) => `<div class="dash-row">
      <span class="dash-name">${escHtml(topicTitle(id))}</span>
      <span class="dash-note">Last quiz score: ${s.last}%</span>
      ${CHAPTERS[id] ? `<button class="btn-secondary dash-open" onclick="dashOpen('${id}')">Revise</button>` : ''}
    </div>`).join('');

  dashPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="openExplore()">← Categories</button>
      <div class="topbar-title"><h2>My Progress</h2></div>
      <span class="xp-pill">${xp} XP</span>
    </nav>
    <div class="dash-wrap">
      <div class="dash-stats">
        ${stat(streakDays + (streakDays === 1 ? ' day' : ' days'), 'Learning streak')}
        ${stat(chaptersDone + ' / ' + ids.length, 'Chapters completed')}
        ${stat(lessonsDone + ' / ' + lessonsTotal, 'Lessons completed')}
        ${stat(codingDone + ' / ' + ids.length * 2, 'Coding exercises solved')}
        ${stat(avgQuiz, 'Average quiz score')}
      </div>

      <div class="dash-charts">
        <div class="card">
          <h3>Chapter status</h3>
          <div class="donut-wrap">
            ${donutSVG(counts, overall + '%')}
            <div class="legend">${legend}</div>
          </div>
        </div>
        <div class="card">
          <h3>Activity this week</h3>
          ${weekSVG()}
        </div>
      </div>

      <h3>Chapters ${filterNote}</h3>
      <div class="card">${chapterRows}</div>

      <h3>Quiz performance</h3>
      <div class="card">${quizRows || '<p class="dash-empty">Take a quiz and your scores will appear here.</p>'}</div>

      <h3>Weak topics</h3>
      <div class="card">${weakRows || '<p class="dash-empty">Nothing here yet. Topics where your latest quiz score is below 60% will show up for revision.</p>'}</div>
    </div>`;
}
// Entry buttons: categories page and topics page
function addDashboardButton(parent, before) {
  const btn = document.createElement('button');
  btn.className = 'back-to-landing';
btn.classList.add('top-link');
  btn.textContent = 'My Progress';
  btn.onclick = openDashboard;
  parent.insertBefore(btn, before || null);
}
const exploreNav = document.querySelector('#explorePage .lp-nav');
addDashboardButton(exploreNav, exploreNav.lastElementChild);
const topicsNav = document.querySelector('#homePage .nav-links');
addDashboardButton(topicsNav, topicsNav.firstElementChild);
// ── Fresh AI questions ──
const exercises = {};

async function newExercise(kind) {
  const ch = CHAPTERS[chapterId];
  const key = chapterId + kind;
  const histKey = 'asked_ex_' + key;
  let asked = [];
  try { asked = JSON.parse(localStorage.getItem(histKey)) || []; } catch {}
  const current = exercises[key] || ch[kind];
  if (!asked.includes(current.task)) asked.push(current.task);

  const btn = document.getElementById('chapterNew');
  btn.disabled = true;
  btn.textContent = 'Generating...';
  try {
    const res = await fetch('/exercise', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: ch.title, kind, language: ch.lang || 'python', level: currentLevel, previous: asked.slice(-10) }),
    });
    const data = await res.json();
    if (!data.task) throw new Error('empty');
    exercises[key] = data;
    delete chapterDrafts[key];
    try { localStorage.setItem(histKey, JSON.stringify([...asked, data.task].slice(-15))); } catch {}
    showChapterTab(kind);
  } catch {
    btn.disabled = false;
    btn.textContent = 'New question';
    showToast('Could not get a new question. Try again.');
  }
}
// ── Learning roadmap ──
const ROADMAP = [
  { id: 'python',     name: 'Python',          cats: ['python'],     blurb: 'Start here: the language everything else builds on.' },
  { id: 'java',       name: 'Java',            cats: ['java'],       blurb: 'A strongly typed language for large programs.' },
  { id: 'oop',        name: 'OOP Concepts',    cats: ['oop'],        blurb: 'Classes, inheritance, polymorphism and design.' },
  { id: 'dsa',        name: 'Data Structures', cats: ['dsa'],        blurb: 'How to store and organise data efficiently.' },
  { id: 'algorithms', name: 'Algorithms',      cats: ['algorithms'], blurb: 'Searching, sorting and problem-solving techniques.' },
  { id: 'core',       name: 'Core CS',         cats: ['os', 'dbms', 'networks'], blurb: 'Operating systems, databases and networks.' },
  { id: 'skills',     name: 'Practical Skills', cats: ['devskills'], blurb: 'Git, APIs, system design and debugging.' },
  { id: 'emerging',   name: 'Emerging Tech',   cats: ['emerging'],   blurb: 'Machine learning, AI, cloud and security.' },
];

function roadChapters(id) {
  const r = ROADMAP.find(x => x.id === id);
  return r.cats.flatMap(c => (ALL_MODULES[c] || []).map(m => m.id)).filter(cid => CHAPTERS[cid]);
}

const roadPage = document.createElement('section');
roadPage.id = 'roadmapPage';
roadPage.className = 'page';
document.body.appendChild(roadPage);

let roadSel = null;

function roadChapters(cat) {
  return (ALL_MODULES[cat] || []).map(m => m.id).filter(id => CHAPTERS[id]);
}

function roadPercent(cat) {
  const ids = roadChapters(cat);
  return ids.length ? Math.round(ids.reduce((n, id) => n + chapterPercent(id), 0) / ids.length) : 0;
}

function selectRoad(cat) { roadSel = cat; renderRoadmap(); }

function openRoadmap() {
  renderRoadmap();
  showPage('roadmapPage');
}

function ringSVG(p, color) {
  const R = 34, C = 2 * Math.PI * R, len = C * p / 100;
  const arc = p > 0 ? `<circle cx="40" cy="40" r="${R}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"
      stroke-dasharray="${len} ${C - len}" transform="rotate(-90 40 40)"/>` : '';
  return `<svg viewBox="0 0 80 80" class="road-ring">
    <circle cx="40" cy="40" r="${R}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="7"/>
    ${arc}
    <text x="40" y="45" text-anchor="middle" class="road-pct">${p}%</text>
  </svg>`;
}

function renderRoadmap() {
  const next = ROADMAP.find(r => roadPercent(r.id) < 100)?.id;
  if (!roadSel) roadSel = next || ROADMAP[0].id;

  const sel = ROADMAP.find(r => r.id === roadSel);
  const ids = roadChapters(sel.id);
  const p = roadPercent(sel.id);
  const done = ids.filter(id => chapterPercent(id) === 100).length;
  const resume = ids.find(id => chapterPercent(id) < 100);

    const rowFor = id => {
    const cp = chapterPercent(id);
    return `<div class="dash-row">
      <span class="dash-name">${escHtml(CHAPTERS[id].title)}</span>
      <div class="progress-bar dash-bar"><div class="progress-fill" style="width:${cp}%"></div></div>
      <span class="dash-pct">${cp}%</span>
      <button class="btn-secondary dash-open" onclick="dashOpen('${id}')">${cp === 100 ? 'Review' : cp ? 'Continue' : 'Start'}</button>
    </div>`;
  };
  const rows = sel.cats.length > 1
    ? sel.cats.map(c => {
        const list = (ALL_MODULES[c] || []).map(m => m.id).filter(cid => CHAPTERS[cid]);
        const head = `<h4 class="road-sub">${CATEGORY_DEFS[c] ? CATEGORY_DEFS[c].title : c}</h4>`;
        return head + (list.length ? list.map(rowFor).join('') : '<p class="dash-empty" style="padding:6px 0">Coming soon</p>');
      }).join('')
    : ids.map(rowFor).join('');

  roadPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="openExplore()">← Categories</button>
      <div class="topbar-title"><h2>Learning Roadmap</h2></div>
      <span class="xp-pill">${xp} XP</span>
    </nav>
    <div class="dash-wrap">
      <div class="road-map">${mapSVG(next)}</div>
      <div class="card road-panel">
        <div class="road-panel-head">
          <div><h3>${sel.name}</h3><p class="dash-empty">${sel.blurb}</p></div>
          ${resume ? `<button class="btn-primary" onclick="dashOpen('${resume}')">${p ? 'Continue learning' : 'Start learning'}</button>` : ''}
        </div>
        ${ids.length
          ? `<div class="road-summary">${done} of ${ids.length} chapters completed · ${p}% overall</div>
             <div class="progress-bar"><div class="progress-fill" style="width:${p}%"></div></div>${rows}`
          : '<p class="dash-empty">Chapters for this stage are coming soon.</p>'}
      </div>
    </div>`;
}

function mapSVG(next) {
  const n = ROADMAP.length, perRow = 4;
  const narrow = window.innerWidth <= 700;
  let W, H, pts;
  if (narrow) {
    W = 360; H = 70 + (n - 1) * 135 + 90;
    pts = ROADMAP.map((r, i) => ({ x: i % 2 ? 270 : 90, y: 70 + i * 135 }));
  } else {
    const rows = Math.ceil(n / perRow), step = 800 / (perRow - 1);
    W = 1000; H = 100 + (rows - 1) * 210 + 120;
    pts = ROADMAP.map((r, i) => {
      const row = Math.floor(i / perRow), col = i % perRow;
      return { x: 100 + (row % 2 ? perRow - 1 - col : col) * step, y: 100 + row * 210 };
    });
  }

  const segs = pts.slice(0, -1).map((a, i) => {
    const b = pts[i + 1], p = roadPercent(ROADMAP[i].id);
    let d;
    if (narrow) d = `M${a.x} ${a.y} C${a.x} ${a.y + 70} ${b.x} ${b.y - 70} ${b.x} ${b.y}`;
    else if (a.y === b.y) { const m = (a.x + b.x) / 2; d = `M${a.x} ${a.y} C${m} ${a.y - 50} ${m} ${b.y + 50} ${b.x} ${b.y}`; }
    else { const dir = a.x > 500 ? 120 : -120; d = `M${a.x} ${a.y} C${a.x + dir} ${a.y} ${b.x + dir} ${b.y} ${b.x} ${b.y}`; }
    return `<path d="${d}" class="rm-base" pathLength="100"/>` +
      (p ? `<path d="${d}" class="rm-lit" pathLength="100" stroke-dasharray="${p} 100"/>` : '');
  }).join('');

  const nodes = ROADMAP.map((r, i) => {
    const { x, y } = pts[i];
    const p = roadPercent(r.id);
    const status = p === 100 ? 'done' : p > 0 ? 'progress' : 'new';
    const color = STATUS_INFO[status].color;
    const label = status === 'done' ? 'Completed' : status === 'progress' ? 'In progress'
      : (r.id === next ? 'Up next' : 'Not started');
    const lx = narrow ? (i % 2 ? -54 : 54) : 0;
    const ly = narrow ? -4 : 68;
    const anchor = narrow ? (i % 2 ? 'end' : 'start') : 'middle';
    const inner = status === 'done'
      ? `<path d="M-10 1 L-3 8 L11 -8" class="rm-check"/>`
      : `<text y="7" text-anchor="middle" class="rm-num">${i + 1}</text>`;
    const here = r.id === next
      ? `<g class="rm-here"><rect x="-46" y="-14" width="92" height="24" rx="12"/><text y="3" text-anchor="middle">You are here</text></g>` : '';
    return `<g class="rm-node ${status} ${roadSel === r.id ? 'selected' : ''}" transform="translate(${x} ${y})" onclick="selectRoad('${r.id}')">
      <circle r="52" class="rm-hit"/>
      <circle r="40" class="rm-track"/>
      ${p ? `<circle r="40" class="rm-ring" pathLength="100" stroke="${color}" stroke-dasharray="${p} ${100 - p}" transform="rotate(-90)"/>` : ''}
      <circle r="30" class="rm-core"/>
      ${inner}
      ${here}
      <text x="${lx}" y="${ly}" text-anchor="${anchor}" class="rm-name">${r.name}</text>
      <text x="${lx}" y="${ly + 18}" text-anchor="${anchor}" class="rm-sub">${label} · ${p}%</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 ${W} ${H}" class="rm-svg">${segs}${nodes}</svg>`;
}

// Redraw when the screen changes between phone and wide layouts
let rmNarrow = window.innerWidth <= 700;
addEventListener('resize', () => {
  const n = window.innerWidth <= 700;
  if (n !== rmNarrow) {
    rmNarrow = n;
    if (roadPage.classList.contains('active')) renderRoadmap();
  }
});

function addRoadmapButton(parent, before) {
  const btn = document.createElement('button');
  btn.className = 'back-to-landing';
  btn.classList.add('top-link');
  btn.textContent = 'Roadmap';
  btn.onclick = openRoadmap;
  parent.insertBefore(btn, before || null);
}
addRoadmapButton(exploreNav, exploreNav.lastElementChild);
addRoadmapButton(topicsNav, topicsNav.firstElementChild);
// ── Phone bottom bar ──
const bottomNav = document.createElement('nav');
bottomNav.id = 'bottomNav';
bottomNav.innerHTML = `
  <button data-page="explorePage" onclick="openExplore()">Learn</button>
  <button data-page="roadmapPage" onclick="openRoadmap()">Roadmap</button>
  <button data-page="dashboardPage" onclick="openDashboard()">Progress</button>`;
document.body.appendChild(bottomNav);

// The top-bar copies of these buttons are hidden on phones (the bottom bar replaces them)
document.querySelectorAll('.back-to-landing').forEach(b => {
  if (b.textContent === 'My Progress' || b.textContent === 'Roadmap') b.classList.add('top-link');
});

const BOTTOM_PAGES = ['explorePage', 'homePage', 'roadmapPage', 'dashboardPage', 'dsaListPage'];
const baseShowPage = showPage;
showPage = function (id) {
  baseShowPage(id);
  const show = BOTTOM_PAGES.includes(id);
  bottomNav.classList.toggle('show', show);
  document.body.classList.toggle('has-bottom-nav', show);
  bottomNav.querySelectorAll('button').forEach(b => {
    const learn = b.dataset.page === 'explorePage' && (id === 'homePage' || id === 'dsaListPage');
    b.classList.toggle('active', b.dataset.page === id || learn);
  });
};function startChapterQuiz() {
  currentModule = chapterId;
  quizFromChapter = true;
  openQuiz();
}