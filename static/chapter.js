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
  const tabs = Object.entries(CHAPTER_TABS).map(([key, label]) =>
    `<button class="viz-variant-btn ${key === tab ? 'active' : ''} ${chapterDone[chapterId]?.[key] ? 'done' : ''}" data-tab="${key}" onclick="showChapterTab('${key}')">${label}</button>`).join('');

  let body = '';
  if (tab === 'learn') {
    body = ch.learn.map(([h, p]) => `<h4 class="reply-heading">${escHtml(h)}</h4><p class="reply-p">${escHtml(p)}</p>`).join('')
      + `<div class="controls" style="margin-top:16px"><button class="btn-primary" onclick="baseOpenApp('${chapterId}')">Visualize and ask the AI tutor</button></div>`;
  } else if (tab === 'examples') {
    body = ch.examples.map(([h, code]) => `<h4 class="reply-heading">${escHtml(h)}</h4><pre class="code-block">${escHtml(code)}</pre>`).join('');
  } else if (tab === 'test') {
    body = `<p class="reply-p">Five AI questions on this chapter.</p><button class="btn-primary" onclick="startChapterQuiz()">Start quiz</button>`;
  } else {
    const ex = exercises[chapterId + tab] || ch[tab];
    body = `<p class="reply-p">${escHtml(ex.task)}</p>
      <textarea id="chapterCode" class="dsa-code-input" spellcheck="false" oninput="chapterDrafts['${chapterId}${tab}'] = this.value">${escHtml(chapterDrafts[chapterId + tab] ?? ex.starter)}</textarea>
      <div class="controls">
        <button class="btn-primary" id="chapterCheck" onclick="checkChapterCode('${tab}')">Check my code</button>
        <button class="btn-secondary" id="chapterNew" onclick="newExercise('${tab}')">New question</button>
      </div>
      <div id="chapterResult" class="dsa-rating-result" style="display:none"></div>`;
  }
  const keys = Object.keys(CHAPTER_TABS);
  const next = keys[keys.indexOf(tab) + 1];
  if (next) {
    body += `<div style="text-align:right;margin-top:18px"><button class="btn-secondary" onclick="showChapterTab('${next}'); window.scrollTo(0, 0)">Next: ${CHAPTER_TABS[next]} →</button></div>`;
  }
  
  chapterPage.innerHTML = `
    <nav class="topbar">
      <button class="back-btn" onclick="goHome()">← Topics</button>
      <div class="topbar-title"><h2>${escHtml(ch.title)}</h2></div>
            <button class="level-btn" onclick="cycleLevel(); showChapterTab('${tab}')">${LEVEL_LABELS[currentLevel]}</button>
    </nav>
    <div class="quiz-container">
      <div class="viz-variant-row">${tabs}</div>
      <div class="card">${body}</div>
    </div>`;
}

function startChapterQuiz() {
  currentModule = chapterId;
  quizFromChapter = true;
  openQuiz();
}

async function checkChapterCode(kind) {
  const ch = CHAPTERS[chapterId];
  const ex = exercises[chapterId + kind] || ch[kind];
  const code = document.getElementById('chapterCode').value.trim();
  if (!code) { showToast('Write some code first'); return; }

  const box = document.getElementById('chapterResult');
  const btn = document.getElementById('chapterCheck');
  btn.disabled = true;
  box.style.display = 'block';
  box.textContent = 'Checking your code...';

  try {
    const res = await fetch('/dsa/rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        problem_title: ch.title,
        problem_statement: ex.task,
        reference_solution: ex.solution,
        user_code: code,
        language: ch.lang || 'python',
      }),
    });
    const data = await res.json();
        if (data.correct) markChapterDone(kind);
    box.className = 'dsa-rating-result ' + (data.correct ? 'correct' : 'incorrect');
    box.innerHTML = `<div class="dsa-rating-header"><span class="dsa-rating-verdict">${escHtml(data.verdict)}</span>
      <span class="dsa-rating-score">${escHtml(data.score)}/100</span></div>
      <div class="dsa-rating-feedback">${escHtml(data.feedback)}</div>`;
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