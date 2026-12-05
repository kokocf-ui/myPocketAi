// England · GCSE Computer Science — modelled on AQA 8525 (the most widely taken specification).
// Paper 1 "Computational thinking and programming skills" (2 hours, 90 marks): fundamentals of algorithms and
// programming, in the student's chosen language — here Python 3 (AQA also allows C# and VB.NET).
// Paper 2 "Computing concepts" (1 hour 45 minutes, 90 marks): data representation, computer systems, networks,
// cyber security, relational databases and SQL, ethical, legal and environmental impacts.
// All programs and database tables are ORIGINAL practice material; every program output has been checked by running it.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,N,O}=bankKit('gb-gcse-cs-');
const one=(part,o={})=>({part,points:1,time:60,difficulty:1,...o});
const q=(part,time,o={})=>({part,time,difficulty:2,...o});
const two=(a,b)=>[[a,1],[b,1]];
const three=(a,b,c)=>[[a,1],[b,1],[c,1]];
const four=(a,b)=>[[a,2],[b,2]];
const six=(a,b,c)=>[[a,2],[b,2],[c,2]];
const eight=(a,b,c,d)=>[[a,2],[b,2],[c,2],[d,2]];
const T2=p=>q(p,150),T3=p=>q(p,240),T4=p=>q(p,360),T6=p=>q(p,600,{difficulty:3}),T8=p=>q(p,900,{difficulty:3});

const code=(title,text)=>({kind:'training',code:true,title,text});
const passages={
 totals:code('Program A · Total and largest (Python, original practice code)',`numbers = [7, 3, 9, 2, 8]
total = 0
largest = numbers[0]
for n in numbers:
    total = total + n
    if n > largest:
        largest = n
print(total)
print(largest)`),
 halving:code('Program A · Halving loop (Python, original practice code)',`count = 0
x = 50
while x > 1:
    x = x // 2
    count = count + 1
print(count)`),
 strings:code('Program A · Reverse and count (Python, original practice code)',`word = "BANANA"
result = ""
for i in range(len(word) - 1, -1, -1):
    result = result + word[i]
vowels = 0
for ch in word:
    if ch in "AEIOU":
        vowels = vowels + 1
print(result)
print(vowels)`),
 search:code('Program B · Searching a list (Python, original practice code)',`def find(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1

names = ["Ali", "Bea", "Cai", "Dev", "Eve"]
print(find(names, "Dev"))
print(find(names, "Zoe"))`),
 bubble:code('Program B · Sorting a list (Python, original practice code)',`data = [5, 1, 4, 2, 8]
swapped = True
passes = 0
while swapped:
    swapped = False
    for i in range(len(data) - 1):
        if data[i] > data[i + 1]:
            data[i], data[i + 1] = data[i + 1], data[i]
            swapped = True
    passes = passes + 1
print(data)
print(passes)`),
 validate:code('Program B · Validating input (Python, original practice code)',`age = int(input("Enter age: "))
while age < 11 or age > 18:
    print("Invalid")
    age = int(input("Enter age: "))
print("Accepted")`),
 school:code('Database · School clubs (original practice data)',`Table: Student
StudentID | FirstName | Surname | YearGroup
S01       | Amara     | Khan    | 10
S02       | Ben       | Lewis   | 11
S03       | Chloe     | Patel   | 10
S04       | Daniel    | Okafor  | 9
S05       | Ella      | Wright  | 11

Table: Club
ClubID | ClubName | Day
C1     | Chess    | Monday
C2     | Robotics | Wednesday
C3     | Drama    | Friday

Table: Membership
StudentID | ClubID
S01       | C2
S02       | C1
S03       | C2
S03       | C3
S05       | C2`),
 shop:code('Database · Online shop (original practice data)',`Table: Product
ProductID | Name       | Category    | Price | Stock
P1        | USB cable  | Accessories | 4.99  | 120
P2        | Headphones | Audio       | 24.50 | 35
P3        | Keyboard   | Peripherals | 18.00 | 0
P4        | Speaker    | Audio       | 39.99 | 12
P5        | Mouse      | Peripherals | 9.50  | 64`)
};

// ════ Paper 1 — algorithms and programming ════
const al="algorithms",pg="programming";
S("a1",al,"What is decomposition?",["breaking a problem down into smaller sub-problems","removing unnecessary detail from a problem","writing a program in a high-level language","testing a program with boundary data"],0,"Decomposition makes a big problem manageable; each sub-problem can be solved separately.",one("A1"));
S("a2",al,"What is abstraction?",["removing unnecessary detail to focus on the important parts of a problem","breaking a problem into sub-problems","repeating a set of instructions","converting source code into machine code"],0,"A map of the London Underground is a classic abstraction: it keeps only what travellers need.",one("A1"));
S("a3",al,"Which condition must be true before a binary search can be used?",["the list must be sorted","the list must contain numbers only","the list must have an even number of items","the list must contain no more than 100 items"],0,"Binary search discards half the list after comparing with the middle item, which only works if the list is in order.",one("A1"));
S("a4",al,"Which algorithm is generally the most efficient way to search a large sorted list?",["binary search","linear search","bubble sort","merge sort"],0,"Binary search halves the remaining items with each comparison; sorts do not search.",one("A1"));
S("a5",al,"Which sorting algorithm repeatedly splits a list in half and then merges the sorted halves?",["merge sort","bubble sort","binary search","linear search"],0,"Merge sort is a divide-and-conquer algorithm.",one("A1"));
S("a6",al,"In a flowchart, which symbol represents a decision?",["a diamond","a rectangle","a parallelogram","a rounded rectangle"],0,"Rectangles are processes, parallelograms are input/output and rounded rectangles are start/stop.",one("A1"));
S("a7",al,"What does a trace table help a programmer to do?",["follow the values of variables as an algorithm runs, to find logic errors","convert source code into machine code","store data permanently","draw a flowchart automatically"],0,"Trace tables record each variable after every step.",one("A1"));
S("a8",al,"After the first complete pass of a bubble sort into ascending order, which item is guaranteed to be in its correct place?",["the largest item, at the end of the list","the smallest item, at the start of the list","the middle item","no item is guaranteed to be in place"],0,"The largest value is swapped along until it reaches the end.",one("A1"));
S("p1",pg,"Which data type should be used to store the value 3.75?",["real (float)","integer","Boolean","character"],0,"Numbers with a fractional part are stored as real (float) values.",one("A1"));
S("p2",pg,"Which data type is the most suitable for storing whether a light is on or off?",["Boolean","string","real","character"],0,"A Boolean has exactly two values, True and False.",one("A1"));
N("p3",pg,"What is the value of 17 MOD 5? (In Python: 17 % 5)",2,"MOD gives the remainder: 17 = 3 × 5 + 2.",one("A1"));
N("p4",pg,"What is the value of 17 DIV 5? (In Python: 17 // 5)",3,"DIV gives the whole-number part of the division: 17 ÷ 5 = 3 remainder 2.",one("A1"));
N("p5",pg,"What does the Python statement print(len(\"Computer\")) display?",8,"len returns the number of characters: C-o-m-p-u-t-e-r = 8.",one("A1"));
S("p6",pg,"What does the Python statement print(\"Hello\"[1:4]) display?",["ell","Hel","ello","Hell"],0,"Indexing starts at 0; the slice [1:4] takes positions 1, 2 and 3.",one("A1",{difficulty:2}));
S("p7",pg,"Which of these is an example of iteration?",["a while loop","an if statement","an assignment statement","a print statement"],0,"Iteration means repetition; if statements are selection.",one("A1"));
S("p8",pg,"What is a local variable?",["a variable that can only be used inside the subroutine where it is declared","a variable that can be used anywhere in the program","a variable whose value never changes","a variable stored on a local network"],0,"Local variables avoid accidental changes elsewhere in the program.",one("A1"));
S("p9",pg,"Which Boolean expression is True when x = 7?",["x > 5 and x < 10","x > 10 or x < 5","not (x == 7)","x < 7"],0,"7 > 5 is True and 7 < 10 is True, so the AND is True.",one("A1"));
N("p10",pg,"What is the value of 2 ** 5 in Python?",32,"** is exponentiation: 2 × 2 × 2 × 2 × 2 = 32.",one("A1"));
S("p11",pg,"Which type of error stops a program from being translated because it breaks the rules of the language?",["a syntax error","a logic error","a rounding error","an overflow error"],0,"Syntax errors, such as a missing bracket, are found by the translator; logic errors give wrong results.",one("A1"));
S("p12",pg,"A program accepts whole numbers from 1 to 100. Which of these is boundary test data?",["100","50","150","\"fifty\""],0,"Boundary data lies at the edge of the valid range; 50 is normal and 150 and \"fifty\" are erroneous.",one("A1"));
N("p13",pg,"After scores = [4, 9, 2, 7], what does print(scores[2]) display?",2,"Index 0 is 4, index 1 is 9, index 2 is 2.",one("A1"));
S("p14",pg,"What does random.randint(1, 6) return in Python?",["a random whole number from 1 to 6 inclusive","a random real number between 1 and 6","always either 1 or 6","a random whole number from 1 to 5"],0,"randint includes both end values, so it can simulate a dice roll.",one("A1"));
S("p15",pg,"Why are subroutines used in programs?",["code can be reused, and programs are easier to test and maintain","programs always run faster","they remove the need for variables","they make programs use more memory"],0,"Subroutines also let a team work on different parts of a program.",one("A1"));
S("p16",pg,"What is a constant?",["a named value that cannot change while the program runs","a variable declared inside a loop","a value entered by the user","a value stored in a file"],0,"e.g. VAT_RATE = 0.2; changing it in one place updates the whole program.",one("A1"));
S("p17",pg,"Which of these is a two-dimensional data structure?",["a table of results stored as a list of lists","a single string","a Boolean variable","an integer variable"],0,"A 2D array/list is accessed with two indexes, e.g. board[row][col].",one("A1"));
N("p18",pg,"What is the value of (8 + 4) * 3 - 6 / 2 in Python?",33,"Brackets first: 12 × 3 = 36; then 6 ÷ 2 = 3; 36 − 3 = 33 (Python shows 33.0).",one("A1",{difficulty:2}));
S("p19",pg,"What is the purpose of authentication in a program?",["to check that a user is who they claim to be, e.g. with a username and password","to check that data is in the correct range","to translate the code into machine code","to sort data into order"],0,"Authentication is part of writing robust, secure programs.",one("A1"));
// Short answers
O("s21",pg,"Explain the difference between a variable and a constant.",two("A variable's value can change while the program runs","A constant's value is fixed once set, e.g. VAT_RATE = 0.2, which makes the code easier to read and update"),"Contrast both, with an example if possible.",T2("S2"));
O("s22",pg,"A program should report a pass for marks of 50 or more, but it uses the condition if mark > 50:. Explain the error and how to correct it.",two("It is a logic error: a mark of exactly 50 is treated as a fail","Correct the condition to if mark >= 50:"),"Boundary values often reveal logic errors.",T2("S2"));
O("s23",pg,"Describe the difference between definite and indefinite iteration.",two("Definite (count-controlled) iteration repeats a set number of times, e.g. a for loop","Indefinite (condition-controlled) iteration repeats until a condition changes, e.g. a while loop"),"Give the loop type for each.",T2("S2"));
O("s24",pg,"Give two reasons why programmers use meaningful identifiers and comments.",two("They make the code easier to read and understand, by others or later","They make the code easier to debug and maintain"),"Think about maintenance.",T2("S2"));
O("s25",al,"Explain what an algorithm is and how it differs from a program.",two("An algorithm is a sequence of steps that solves a problem","A program is an algorithm written in a programming language so that a computer can execute it"),"Algorithms can be written in pseudocode or as flowcharts.",T2("S2"));
O("s26",pg,"Explain the purpose of a parameter in a subroutine.",two("It passes a value into the subroutine when it is called","It lets the same subroutine work with different data, e.g. def area(width, height):"),"Parameters make subroutines reusable.",T2("S2"));
O("s27",al,"Describe how a linear search finds an item in a list.",two("It checks each item in turn, starting from the first","It stops when the item is found, or reports that it is not there after reaching the end of the list"),"Linear search also works on unsorted lists.",T2("S2"));
O("s28",al,"Give two differences between merge sort and bubble sort.",two("Merge sort is usually much faster for large lists","Merge sort needs extra memory for the sub-lists; bubble sort sorts in place and is simpler to code"),"Compare speed and memory.",T2("S2"));
O("s29",pg,"Explain why programs use input validation.",two("It checks that input is sensible before it is processed, e.g. a range or length check","It prevents crashes and incorrect results (garbage in, garbage out)"),"Validation cannot check that data is correct, only that it is reasonable.",T2("S2"));
O("s31",al,"Describe the steps a binary search takes to find 23 in the sorted list [3, 8, 12, 17, 23, 31, 40].",three("Compares 23 with the middle item, 17","23 is greater, so it discards the lower half and searches [23, 31, 40]","Compares 23 with the new middle item, 31; 23 is smaller, so it checks 23 — found"),"Each comparison halves the part of the list still being searched.",T3("S3"));
O("s32",pg,"Explain three ways of making a program robust.",three("Input validation, e.g. range, length, type or presence checks","Authentication, e.g. usernames and passwords, to restrict access","Planning for errors, e.g. exception handling, and testing with normal, boundary and erroneous data"),"Robust programs keep working with unexpected input.",T3("S3"));
O("s33",al,"Explain how merge sort would sort the list [6, 2, 9, 4].",three("Splits the list into [6, 2] and [9, 4], then into single items [6] [2] [9] [4]","Merges pairs in order: [2, 6] and [4, 9]","Merges these into [2, 4, 6, 9]"),"Split until single items, then merge in order.",T3("S3"));
// Writing code
O("w41",pg,"Write a Python program that asks the user to enter a password and displays \"Strong\" if it has at least 8 characters, otherwise \"Weak\".",[["Uses input() to get the password",1],["Uses len() to find its length",1],["Correct condition, >= 8, with if/else",1],["Displays the correct message in each case",1]],"Example: pw = input(\"Password: \") / if len(pw) >= 8: print(\"Strong\") / else: print(\"Weak\").",T4("W4"));
O("w42",pg,"Write a Python program that uses a for loop to print the 7 times table from 1 × 7 to 12 × 7.",[["Uses a for loop",1],["Correct range, e.g. range(1, 13)",1],["Multiplies the loop variable by 7",1],["Prints each result",1]],"Example: for i in range(1, 13): print(i, \"x 7 =\", i * 7).",T4("W4"));
O("w43",pg,"Write a Python subroutine called is_even that takes an integer and returns True if it is even and False otherwise.",[["Defines the subroutine with one parameter: def is_even(n):",1],["Uses n % 2 == 0 to test for even numbers",1],["Uses return (not print) to give the result",1],["Returns True and False correctly",1]],"Example: def is_even(n): return n % 2 == 0.",T4("W4"));
O("w44",pg,"Write Python code that asks for 5 numbers, stores them in a list and prints the smallest.",[["Creates an empty list and uses a loop that runs 5 times",1],["Converts each input to a number and appends it to the list",1],["Finds the smallest, e.g. min(list) or a loop with a comparison",1],["Prints the smallest value",1]],"Either min() or your own comparison loop earns the mark.",T4("W4"));
O("w45",pg,"Write a Python program that simulates rolling two dice and displays their total.",[["Imports the random module",1],["Uses random.randint(1, 6) for the first die",1],["Generates a second, separate value for the second die",1],["Adds the two values and displays the total",1]],"Two separate rolls give totals from 2 to 12.",T4("W4"));
O("w61",pg,"Write a Python program for a guessing game: the computer picks a random whole number from 1 to 100; the user keeps guessing until correct; after each wrong guess the program displays \"Too high\" or \"Too low\"; at the end it displays the number of guesses.",six("Generates a random number from 1 to 100 and reads each guess as an integer","Uses a loop that continues until the guess is correct, with correct Too high / Too low messages","Counts the guesses correctly and displays the count at the end"),"A while loop is the natural choice, because the number of guesses is not known in advance.",T6("W6"));
O("w62",pg,"A file called scores.txt holds one whole number on each line. Write a Python program that reads the file and displays the number of scores, the total and the mean.",six("Opens the file for reading and closes it (or uses with open(...))","Loops through the lines, converting each to an integer and keeping a count and a total","Calculates the mean as total ÷ count and displays all three values"),"Remember to convert each line with int(), because files contain text.",T6("W6"));
O("w63",pg,"Write a Python program that checks a username and password against the stored values \"admin\" and \"Secret123\". The user has three attempts; display \"Access granted\" or \"Locked out\".",six("Stores the correct username and password and reads both inputs","Uses a loop limited to three attempts that stops early when both are correct","Displays \"Access granted\" on success and \"Locked out\" after three failures"),"Check both values in a single condition with and.",T6("W6"));
O("w81",pg,"A teacher stores marks in a list: marks = [56, 72, 38, 91, 64, 45]. Write a Python program that: (a) displays the mean mark to 1 decimal place; (b) counts how many marks are 50 or more; (c) displays the highest mark and its position in the list; (d) displays a grade for each mark — \"Distinction\" for 80 or more, \"Pass\" for 50 to 79, \"Fail\" otherwise.",eight("(a) Mean calculated as sum ÷ count and rounded to 1 d.p. (61.0)","(b) Correct count of marks >= 50 (4)","(c) Highest mark (91) and its position (index 3, or 4th) found and displayed","(d) Loop with if/elif/else giving the correct grade for every mark"),"Plan each part separately; reuse one loop where you can.",T8("W8"));
O("w82",pg,"Write a Python program for a cinema ticket system. Child tickets (under 16) cost £6, senior tickets (65 and over) cost £7 and adult tickets cost £10. The user enters the age of each person until they enter 0; the program then displays the number of tickets and the total cost. Ages below 0 or above 120 must be rejected.",eight("Loop that reads ages until 0 is entered","Validation that rejects ages below 0 or above 120 without counting them","Correct prices using if/elif/else with the right boundaries (under 16, 65 and over)","Running totals for tickets and cost, displayed at the end"),"Check the boundaries 16 and 65 carefully.",T8("W8"));
O("w83",pg,"Write a Python program that stores a noughts-and-crosses board as a 3 × 3 two-dimensional list (all squares \"-\" at the start), lets two players take turns to enter a row and column, rejects squares that are already taken, and displays the board after each move. You do not need to check for a winner.",eight("Creates the 3 × 3 2D list correctly","Alternates between players X and O","Reads row and column and rejects squares that are already taken (or out of range)","Updates the board and displays it row by row after each move"),"Access a square with board[row][col].",T8("W8"));
// Trace and analyse (code passages)
const TR=(id,ch,pass,part,a,b,c)=>{N(id+"a",ch,a[0],a[1],a[2],q(part,120,{passage:pass,points:2,difficulty:1}));O(id+"b",ch,b[0],b[1],b[2],q(part,240,{passage:pass}));O(id+"c",ch,c[0],c[1],c[2],q(part,360,{passage:pass,difficulty:3}))};
TR("ta1",pg,"totals","TA",["Study Program A. What is the FIRST value the program prints?",29,"total adds every number: 7 + 3 + 9 + 2 + 8 = 29."],["Study Program A. State the purpose of the variable largest and explain how the program finds its final value.",three("largest stores the biggest number found so far","It starts as the first item, numbers[0] (7)","Each number is compared with largest and replaces it if it is bigger, so it ends as 9"),"This is the standard ‘find the maximum’ pattern."],["Study Program A. Describe how the program could be changed to also print the mean of the numbers to 1 decimal place. Write the extra Python code.",four("Divides total by the number of items, e.g. total / len(numbers)","Rounds to 1 decimal place with round(…, 1) and prints it after the loop (5.8)"),"The mean is 29 ÷ 5 = 5.8."]);
TR("ta2",pg,"halving","TA",["Study Program A. What does the program print?",5,"x takes the values 25, 12, 6, 3, 1, so the loop runs 5 times."],["Study Program A. Complete a trace of the program: give the values of x and count after each pass of the loop, and explain why the loop stops.",three("x takes the values 25, 12, 6, 3, 1","count takes the values 1, 2, 3, 4, 5","The loop stops when x is 1, because the condition x > 1 is then False"),"Work through the loop one pass at a time."],["Study Program A. Explain the difference between // and / in Python, and what the program would print if x = x // 2 were replaced by x = x / 2.",four("// is integer (floor) division; / is real division and gives a float","x would be 25, 12.5, 6.25, 3.125, 1.5625, 0.78125, so the loop runs 6 times and prints 6"),"With real division x passes 1 without ever equalling it."]);
TR("ta3",pg,"strings","TA",["Study Program A. What is the SECOND value the program prints?",3,"BANANA contains three vowels: A, A, A."],["Study Program A. What is the first line printed? Explain how the first loop produces it.",three("It prints ANANAB","range(len(word) - 1, -1, -1) counts down the indexes from 5 to 0","Each character is added to the end of result, so the word is built in reverse"),"Trace the index i and the string result."],["Study Program A. Explain how the vowel-counting code could be rewritten as a subroutine, and write the Python code.",four("Defines a subroutine with a parameter, e.g. def count_vowels(text):, containing the loop","Returns the count with return and calls it, e.g. print(count_vowels(word))"),"A function with a parameter can be reused for any word."]);
TR("tb1",al,"search","TB",["Study Program B. What is the FIRST value the program prints?",3,"\"Dev\" is at index 3 (Ali 0, Bea 1, Cai 2, Dev 3)."],["Study Program B. Name the search algorithm used, explain how it works, and explain why the second print statement displays -1.",three("It is a linear search","It checks each item in turn from index 0, returning the index as soon as the item matches","\"Zoe\" is not in the list, so the loop ends and the function returns -1"),"-1 is used because it can never be a valid index."],["Study Program B. The list is sorted. Explain why a binary search would be more efficient for a large sorted list, and state the maximum number of items a binary search would need to check in a list of 1,000 items.",four("Binary search compares with the middle item and discards half of the list each time","At most 10 items need checking for 1,000 items (2¹⁰ = 1,024), compared with up to 1,000 for a linear search"),"Each comparison halves the remaining list.",]);
TR("tb2",al,"bubble","TB",["Study Program B. What is the SECOND value the program prints?",3,"Pass 1 gives [1, 4, 2, 5, 8], pass 2 gives [1, 2, 4, 5, 8], pass 3 makes no swaps and ends the loop."],["Study Program B. Give the contents of data after the first pass of the while loop, and explain what the variable swapped is used for.",three("[1, 4, 2, 5, 8]","swapped records whether any swap happened during a pass","When a whole pass makes no swaps the list is sorted, so the loop stops"),"Follow the comparisons one pair at a time."],["Study Program B. Compare bubble sort with merge sort for sorting a list of one million items.",four("Merge sort is much faster for large lists; bubble sort compares and swaps adjacent items over many passes","Bubble sort is simpler and needs no extra memory; merge sort needs extra memory for the sub-lists"),"Efficiency matters most for large data sets."]);
TR("tb3",pg,"validate","TB",["Study Program B. The user enters 9, then 25, then 16. How many times is \"Invalid\" displayed?",2,"9 and 25 are outside 11–18; 16 is accepted."],["Study Program B. Give one example each of normal, boundary and erroneous test data for this program, and say what should happen.",three("Normal, e.g. 14 — accepted","Boundary, e.g. 11 or 18 — accepted (10 or 19 rejected)","Erroneous, e.g. \"twelve\" — should be rejected, but this program crashes"),"Test all three types of data."],["Study Program B. Identify the type of validation used and explain one weakness of the program, with a way to fix it.",four("It is a range check (age must be from 11 to 18)","int() crashes if the user types text; fix it with exception handling (try/except) or by checking isdigit() before converting"),"Robust programs handle unexpected input without crashing."]);

// ════ Paper 2 — computing concepts ════
const da="data",sy="systems",nw="networks",cy="security",db="databases",im="impacts";
N("d1",da,"Convert the binary number 10110101 to denary.",181,"128 + 32 + 16 + 4 + 1 = 181.",one("B1"));
S("d2",da,"What is the denary number 77 as an 8-bit binary number?",["01001101","01001011","01010101","01001110"],0,"77 = 64 + 8 + 4 + 1.",one("B1"));
S("d3",da,"What is the binary number 1110 0110 in hexadecimal?",["E6","D6","E5","F6"],0,"1110 = 14 = E and 0110 = 6.",one("B1"));
N("d4",da,"Convert the hexadecimal number 3F to denary.",63,"3 × 16 + 15 = 63.",one("B1"));
N("d5",da,"How many different values can be represented with 6 bits?",64,"2⁶ = 64 values (0 to 63).",one("B1"));
S("d6",da,"What is the result of the binary addition 0110 1101 + 0011 0110?",["1010 0011","1001 0011","1010 0111","1110 0011"],0,"109 + 54 = 163 = 1010 0011.",one("B1",{difficulty:2}));
S("d7",da,"What is the effect of a logical shift left by 2 places on an unsigned binary number, if no bits are lost?",["it multiplies the number by 4","it multiplies the number by 2","it divides the number by 4","it adds 2 to the number"],0,"Each place shifted left doubles the value: 2 × 2 = 4.",one("B1"));
N("d8",da,"An image is 800 pixels wide and 600 pixels high, with a colour depth of 8 bits. Calculate its file size in kilobytes (1 kB = 1,000 bytes).",480,"800 × 600 × 8 bits = 3,840,000 bits = 480,000 bytes = 480 kB.",one("B1",{numberFormat:'en',difficulty:2}));
N("d9",da,"A mono sound is sampled at 44,100 Hz with a sample resolution of 16 bits for 10 seconds. Calculate its file size in bytes.",882000,"44,100 × 16 × 10 = 7,056,000 bits ÷ 8 = 882,000 bytes.",one("B1",{numberFormat:'en',difficulty:2}));
S("d10",da,"How many bits does standard ASCII use to represent each character?",["7","8","16","32"],0,"7-bit ASCII represents 128 characters.",one("B1"));
S("d11",da,"Why does Unicode use more bits per character than ASCII?",["to represent the characters of many more languages, and symbols","to make text files smaller","to speed up the processor","to store colour information"],0,"Unicode includes ASCII's characters as its first 128 codes.",one("B1"));
S("d12",da,"Which compression method stores repeated data as a count and a value, e.g. AAAABB → 4A 2B?",["run-length encoding (RLE)","Huffman coding","lossy compression","hexadecimal encoding"],0,"RLE is lossless and works best on data with long runs.",one("B1"));
N("d13",da,"How many bits are in 3 kilobytes? (1 kB = 1,000 bytes)",24000,"3 × 1,000 bytes × 8 bits = 24,000 bits.",one("B1",{numberFormat:'en'}));
N("d14",da,"In a Huffman tree the character E has the code 10, and E appears 12 times in a text. How many bits are needed to store all the Es?",24,"Each E uses 2 bits: 12 × 2 = 24.",one("B1"));
S("y1",sy,"Which logic gate outputs 1 only when both inputs are 1?",["AND","OR","NOT","XOR"],0,"AND: 1 AND 1 = 1; every other combination gives 0.",one("B1"));
S("y2",sy,"Which logic gate outputs 1 when exactly one of its two inputs is 1?",["XOR","AND","OR","NOT"],0,"XOR (exclusive OR) is 0 when both inputs are the same.",one("B1"));
S("y3",sy,"What is the output of Q = NOT (A OR B) when A = 0 and B = 0?",["Q = 1","Q = 0","Q = A","Q = B"],0,"0 OR 0 = 0, and NOT 0 = 1.",one("B1"));
S("y4",sy,"Which component of the CPU carries out arithmetic and logical operations?",["the arithmetic logic unit (ALU)","the control unit","the cache","the clock"],0,"The control unit decodes instructions and coordinates the other parts.",one("B1"));
S("y5",sy,"Which type of memory is volatile?",["RAM","ROM","flash storage","a hard disk drive"],0,"RAM loses its contents when the power is turned off.",one("B1"));
S("y6",sy,"Which type of secondary storage has no moving parts and uses flash memory?",["a solid-state drive (SSD)","a hard disk drive (HDD)","a Blu-ray disc","magnetic tape"],0,"SSDs are fast, robust and silent.",one("B1"));
S("y7",sy,"Which translator converts a whole high-level program into machine code before it is run?",["a compiler","an interpreter","an assembler","a text editor"],0,"An interpreter translates and runs one statement at a time; an assembler translates assembly language.",one("B1"));
S("y8",sy,"Which of these is a function of an operating system?",["managing memory and processes","editing photographs","creating spreadsheets","designing web pages"],0,"The OS also manages files, peripherals, users and security.",one("B1"));
S("y9",sy,"Which change would usually improve CPU performance?",["more processor cores","a lower clock speed","less cache memory","fewer instructions processed per second"],0,"More cores, a higher clock speed and more cache usually improve performance.",one("B1"));
S("y10",sy,"What is an embedded system?",["a computer built into a larger device to do one dedicated job, e.g. in a washing machine","a computer used by many people at once","a server in a data centre","software installed from the internet"],0,"Embedded systems are usually small, cheap and reliable.",one("B1"));
S("y11",sy,"Which of these is utility software?",["a backup program","a word processor","a video game","a spreadsheet"],0,"Utilities help maintain the computer: backup, encryption, defragmentation, compression.",one("B1"));
S("y12",sy,"Why is cache memory used?",["it holds frequently used data and instructions close to the CPU for faster access","it stores files permanently when the computer is off","it connects the computer to a network","it holds the start-up program"],0,"Cache is faster but much smaller than RAM.",one("B1"));
S("n1",nw,"What does LAN stand for?",["local area network","large access network","linked application node","line address number"],0,"A LAN covers a small area, such as a school or home.",one("B1"));
S("n2",nw,"Which network topology connects every device to a central switch?",["star","bus","mesh","ring"],0,"In a bus topology all devices share one backbone cable.",one("B1"));
S("n3",nw,"Which protocol is used to send email from a client to a mail server?",["SMTP","IMAP","HTTP","FTP"],0,"SMTP sends email; IMAP retrieves it from the server.",one("B1"));
S("n4",nw,"Which protocol is used to transfer web pages securely?",["HTTPS","HTTP","FTP","SMTP"],0,"HTTPS encrypts data between the browser and the server.",one("B1"));
S("n5",nw,"In the TCP/IP model, which layer does HTTP belong to?",["the application layer","the transport layer","the internet layer","the link layer"],0,"TCP and UDP work at the transport layer, IP at the internet layer.",one("B1"));
S("n6",nw,"Which of these is an advantage of a wired network over a wireless one?",["a faster and more reliable connection","users can move around freely","no cables are needed","it is cheaper to install in old buildings"],0,"Wireless networks are more flexible but can be slower and less secure.",one("B1"));
S("n7",nw,"Which type of network covers a large geographical area, such as the internet?",["WAN","LAN","PAN","WLAN"],0,"A wide area network connects LANs over long distances.",one("B1"));
S("c1",cy,"What is phishing?",["emails or messages that trick people into revealing personal information","flooding a server with traffic","trying every possible password","secretly recording keystrokes"],0,"Phishing is a form of social engineering.",one("B1"));
S("c2",cy,"Which attack tries every possible password combination?",["a brute-force attack","phishing","shouldering","pharming"],0,"Long passwords and limits on login attempts defend against brute force.",one("B1"));
S("c3",cy,"What does a firewall do?",["monitors and filters network traffic according to a set of rules","removes viruses from infected files","encrypts the hard drive","backs up data to the cloud"],0,"A firewall blocks unauthorised access to or from a network.",one("B1"));
S("c4",cy,"What is blagging?",["inventing a scenario to persuade someone to give information or perform an action","looking over someone's shoulder to see their PIN","sending fake emails to thousands of people","redirecting users to a fake website"],0,"The other options describe shouldering, phishing and pharming.",one("B1"));
S("c5",cy,"Which is a way of preventing SQL injection?",["validating input and using parameterised queries","using a faster processor","installing more RAM","using a star topology"],0,"SQL injection enters database commands into input boxes.",one("B1"));
S("c6",cy,"What is penetration testing?",["authorised attempts to attack a system in order to find its weaknesses","installing anti-malware software","training staff to spot phishing","encrypting data before it is sent"],0,"Testers simulate real attacks so weaknesses can be fixed.",one("B1"));
S("b1",db,"What is a primary key?",["a field that uniquely identifies each record in a table","a field that refers to the primary key of another table","a password that unlocks a database","the field used to sort a table"],0,"The second option describes a foreign key.",one("B1"));
S("b2",db,"What is data redundancy?",["the same data being stored more than once","data that has been deleted","data that has been encrypted","data that is entered incorrectly"],0,"Relational databases reduce redundancy by splitting data into linked tables.",one("B1"));
S("b3",db,"Which SQL keyword selects which rows are returned by a query?",["WHERE","SELECT","FROM","ORDER BY"],0,"SELECT chooses the fields, FROM the tables, WHERE the rows and ORDER BY the order.",one("B1"));
S("b4",db,"Which SQL statement adds a new record to a table?",["INSERT INTO","UPDATE","SELECT","DELETE"],0,"UPDATE changes existing records; DELETE removes them.",one("B1"));
S("i1",im,"Which UK law makes it illegal to gain unauthorised access to computer material?",["the Computer Misuse Act 1990","the Data Protection Act 2018","the Copyright, Designs and Patents Act 1988","the Freedom of Information Act 2000"],0,"It also covers creating malware and access with intent to commit further crimes.",one("B1"));
S("i2",im,"Which law sets out how organisations in the UK must store and process personal data?",["the Data Protection Act 2018 (with the UK GDPR)","the Computer Misuse Act 1990","the Copyright, Designs and Patents Act 1988","the Communications Act 2003"],0,"Data must be used fairly, kept secure and not kept longer than needed.",one("B1"));
S("i3",im,"What is e-waste?",["discarded electronic devices such as old phones and computers","spam email","deleted files on a hard drive","unused cloud storage"],0,"E-waste contains toxic materials and valuable metals; much is shipped abroad.",one("B1"));
S("i4",im,"Which of these is an environmental impact of digital technology?",["the energy used by data centres","cyberbullying","loss of privacy","hacking"],0,"The others are ethical or legal issues.",one("B1"));
// 2-mark
O("k1",da,"Explain why hexadecimal is often used instead of binary by computer scientists.",two("It is shorter and easier for people to read and write — one hex digit represents 4 bits","Fewer mistakes are made when reading or copying values, e.g. colour codes; the computer still works in binary"),"Hex is for humans, not computers.",T2("C2"));
O("k2",da,"Explain the difference between lossy and lossless compression.",two("Lossy compression permanently removes some data, giving much smaller files","Lossless compression lets the original be rebuilt exactly, e.g. RLE or Huffman coding"),"Compare what happens to the original data.",T2("C2"));
O("k3",da,"Explain how increasing the sample rate affects a sound file.",two("The quality improves, as the recording is closer to the original sound","The file size increases, as more samples are stored each second"),"Quality versus size.",T2("C2"));
O("k4",sy,"Give two differences between a compiler and an interpreter.",two("A compiler translates the whole program at once into an executable file; an interpreter translates and runs one line at a time","Compiled programs run faster and hide the source code; an interpreter stops at the first error, which helps debugging"),"Each difference should compare both translators.",T2("C2"));
O("k5",sy,"Explain the difference between RAM and ROM.",two("RAM is volatile and holds the programs and data currently in use","ROM is non-volatile and read-only, and holds the start-up instructions"),"Compare volatility and purpose.",T2("C2"));
O("k6",sy,"State two advantages of a high-level language over a low-level language.",two("It is easier to read, write and debug, using English-like statements","It is portable between processors / one statement does the work of many machine-code instructions"),"Low-level languages give direct control of hardware.",T2("C2"));
O("k7",sy,"Explain why a solid-state drive might be chosen instead of a hard disk drive for a laptop.",two("Faster access to data, because there are no moving parts","More robust if dropped, lighter and uses less power, so the battery lasts longer"),"Link each feature to laptop use.",T2("C2"));
O("k8",nw,"Give two advantages of a star topology.",two("If one cable fails, only that device is affected","It is easy to add devices, and performance is good because the switch sends data only to its destination"),"Compare with a bus topology.",T2("C2"));
O("k9",nw,"Explain what a protocol is and why protocols are needed.",two("A protocol is a set of rules for communication between devices","They let devices from different manufacturers communicate, e.g. TCP/IP"),"Give an example.",T2("C2"));
O("k10",cy,"Explain two ways an organisation can protect itself against phishing.",two("Train staff to recognise suspicious emails, links and senders","Use email filters, and two-factor authentication so stolen passwords alone are not enough"),"People are the weakest link.",T2("C2"));
O("k11",cy,"Describe how biometric measures help to protect a computer system.",two("They use unique physical characteristics, e.g. a fingerprint, face or iris","These are hard to copy or share, unlike passwords, so only authorised users gain access"),"Biometrics identify the person, not something they know.",T2("C2"));
O("k12",db,"Explain why a relational database links tables with foreign keys instead of storing all the data in one table.",two("It reduces data redundancy — each item is stored only once","It reduces inconsistency, because a change only has to be made in one place"),"Think about repeated data.",T2("C2"));
O("k13",im,"Give two ways in which mobile technology raises privacy concerns.",two("Location tracking through GPS","Apps collecting personal data, cameras and microphones, data sold to advertisers"),"Give two distinct concerns.",T2("C2"));
O("k14",im,"Explain one positive and one negative environmental impact of digital technology.",two("Positive, e.g. smart heating saves energy; video calls reduce travel","Negative, e.g. mining rare metals, energy used by data centres, e-waste"),"Give one of each, with an example.",T2("C2"));
// 3-mark
O("t1",da,"Explain how a bitmap image is represented in binary.",three("The image is made of pixels arranged in a grid","Each pixel is stored as a binary code for its colour","The colour depth sets the number of bits per pixel and so the number of possible colours; metadata stores the width and height"),"Use the key terms pixel, colour depth and resolution.",T3("C3"));
O("t2",da,"Compress the data AAAAAABBBCCCCCCCC using run-length encoding, and explain why RLE works well for this data.",[["6A 3B 8C (in any clear format, e.g. 6 A 3 B 8 C)",2],["The data has long runs of repeated characters, so far fewer values need to be stored (6 instead of 17)",1]],"Count each run carefully: six As, three Bs, eight Cs.",T3("C3"));
O("t3",sy,"Describe the fetch–execute cycle.",three("Fetch: the next instruction is copied from main memory to the CPU","Decode: the control unit works out what the instruction means","Execute: the instruction is carried out, e.g. by the ALU, and the cycle repeats"),"The cycle runs billions of times a second.",T3("C3"));
O("t4",sy,"For the expression P = (A AND B) OR NOT C, give the output P for: (i) A = 1, B = 0, C = 0; (ii) A = 0, B = 0, C = 1; (iii) A = 1, B = 1, C = 1.",three("(i) P = 1","(ii) P = 0","(iii) P = 1"),"Work out A AND B and NOT C first, then OR them.",T3("C3"));
O("t5",nw,"Describe the four layers of the TCP/IP model.",three("Application layer: protocols used by programs, e.g. HTTP, SMTP","Transport layer: TCP splits data into packets and checks for errors / internet layer: IP addresses and routes packets","Link layer: the network hardware that physically sends the data"),"Name each layer and its job.",T3("C3"));
O("t6",cy,"Explain three methods of protecting a network from cyber attacks.",three("A firewall filters traffic and blocks unauthorised access","Anti-malware software detects and removes malicious programs; software updates fix security holes","Strong passwords, two-factor authentication and encryption protect accounts and data"),"Each method should say how it protects the network.",T3("C3"));
// 4-mark
O("u1",da,"Calculate the file size of a 30-second mono recording sampled at 8,000 Hz with an 8-bit sample resolution. Give your answer in kilobytes (1 kB = 1,000 bytes) and show your working.",four("Correct method: 8,000 × 8 × 30 = 1,920,000 bits","Converts to bytes: ÷ 8 = 240,000 bytes = 240 kB"),"File size = sample rate × resolution × time.",T4("C4"));
O("u2",sy,"Explain how three factors affect the performance of a CPU.",four("Clock speed: a higher clock speed carries out more fetch–execute cycles per second","Cores and cache: more cores process instructions in parallel; more cache means frequently used data is fetched faster"),"Cover clock speed, number of cores and cache size.",T4("C4"));
O("u3",nw,"A school is choosing between a wired and a wireless network for its classrooms. Explain one advantage and one disadvantage of each.",four("Wired: faster, more reliable and secure; but cables are costly to install and restrict movement","Wireless: flexible, works with tablets and laptops anywhere; but slower, affected by interference and needs encryption"),"Compare both types.",T4("C4"));
O("u4",cy,"Explain how an SQL injection attack works and how it can be prevented.",four("The attacker types SQL code into an input box, e.g. a login form, so the database runs it and reveals or changes data","Prevent it with input validation and parameterised queries, and by limiting database permissions"),"Explain both the attack and the defence.",T4("C4"));
O("u5",sy,"Explain the difference between system software and application software, giving an example of each.",four("System software manages the computer itself, e.g. the operating system or utility programs","Application software lets users carry out tasks, e.g. a word processor, web browser or game"),"Definition + example for each.",T4("C4"));
// 6-mark
O("v1",sy,"A school needs to back up 10 TB of data every week. Compare hard disk drives, solid-state drives and optical discs for this purpose.",six("HDD: high capacity at low cost per gigabyte, but moving parts make it less robust","SSD: fast and robust, but more expensive per gigabyte","Optical discs: cheap and portable, but very low capacity, so impractical for 10 TB; a justified recommendation"),"Compare capacity, speed, cost, durability and portability.",T6("C6"));
O("v2",nw,"A small business with 15 staff is setting up its first network. Discuss whether it should use a wired or wireless network, and explain the hardware it will need.",six("Discusses the advantages and disadvantages of wired and wireless for this business","Explains the hardware: switch, router, network interface cards, wireless access point, cables","Reaches a justified recommendation, e.g. wired for desktops plus Wi-Fi for laptops"),"Apply your knowledge to the scenario.",T6("C6"));
O("v3",cy,"Discuss the threats posed by social engineering and how an organisation can reduce them.",six("Explains threats such as phishing, blagging, pharming and shouldering","Explains the possible impact: stolen data, money or access to systems","Explains measures: staff training, policies, two-factor authentication, email filtering, privacy screens"),"Social engineering targets people rather than technology.",T6("C6"));
// 8-mark
O("x1",im,"Discuss the ethical, legal and environmental issues raised by self-driving cars.",eight("Ethical: who is responsible in an accident; how the car's software makes life-or-death decisions; job losses for drivers","Legal: liability and insurance, data protection for location data, testing laws","Environmental: possible fuel savings and fewer cars versus energy use and e-waste","A balanced, well-supported conclusion"),"Discuss all three areas, then conclude.",T8("C8"));
O("x2",im,"Discuss the impact on individuals and society of companies, such as social media firms, collecting large amounts of personal data.",eight("Benefits: free services, personalised content, useful recommendations","Privacy and ethical concerns: profiling, targeted advertising, data sold or leaked","Legal issues: the Data Protection Act 2018 / UK GDPR, consent, the right to see and delete data","A balanced, well-supported conclusion"),"Discuss several perspectives, then conclude.",T8("C8"));
// SQL (database passages)
const SQ=(id,pass,prompt,b,expl,time)=>O(id,db,prompt,b,expl,q("SQ",time,{passage:pass}));
SQ("sq1","school","Study the School clubs database. Identify the primary key of the Student table and a foreign key in the Membership table.",two("StudentID is the primary key of the Student table","StudentID (or ClubID) in Membership is a foreign key, linking to the Student (or Club) table"),"Membership links students and clubs, so a student can join many clubs.",150);
SQ("sq2","school","Study the School clubs database. Write an SQL query to display the first name and surname of every student in Year 10, in alphabetical order of surname.",three("SELECT FirstName, Surname FROM Student","WHERE YearGroup = 10","ORDER BY Surname (ASC)"),"Result: Amara Khan, then Chloe Patel.",240);
SQ("sq3","school","Study the School clubs database. Write an SQL query to display the first names of the students who are members of the Robotics club.",three("SELECT Student.FirstName FROM Student, Membership, Club (or with JOINs)","Links the tables: Student.StudentID = Membership.StudentID AND Membership.ClubID = Club.ClubID","Restricts the club: Club.ClubName = 'Robotics' (or Membership.ClubID = 'C2')"),"Result: Amara, Chloe and Ella.",300);
SQ("sq4","shop","Study the Online shop database. How many records would this query return, and which products are they? SELECT Name FROM Product WHERE Price > 10 AND Stock > 0",two("2 records","Headphones and Speaker — the Keyboard costs more than 10 but has no stock"),"Both conditions must be true with AND.",150);
SQ("sq5","shop","Study the Online shop database. Write an SQL statement to change the price of the Mouse to 8.99.",three("UPDATE Product","SET Price = 8.99","WHERE ProductID = 'P5' (or Name = 'Mouse')"),"Without WHERE, every product's price would change.",240);
SQ("sq6","shop","Study the Online shop database. Write an SQL statement to add this product: P6, Webcam, Peripherals, price 29.99, stock 20.",three("INSERT INTO Product","VALUES ('P6', 'Webcam', 'Peripherals', 29.99, 20) in the correct field order","Text values in quotation marks; numbers without them"),"You may also list the field names after the table name.",300);

const chapters=[
 {id:'algorithms',title:'Paper 1 · Fundamentals of algorithms',lesson:lesson('Computational thinking — decomposition and abstraction — and the standard searching and sorting algorithms. You must be able to follow, explain and compare algorithms written as flowcharts, pseudocode or code.',['Decomposition breaks a problem into sub-problems; abstraction removes unnecessary detail.','Linear search checks each item; binary search needs a sorted list and halves it with each comparison.','Bubble sort swaps adjacent items over repeated passes; merge sort splits then merges — faster but uses more memory.','Trace tables follow variables step by step to find logic errors.'],['Binary search on n items: at most about log₂ n + 1 checks'],'For 1,000 items a binary search needs at most 10 checks, because 2¹⁰ = 1,024.')},
 {id:'programming',title:'Paper 1 · Programming (Python)',lesson:lesson('Writing, tracing and correcting programs: data types, sequence, selection, iteration, data structures, subroutines, string handling, files, random numbers and robust programs.',['Data types: integer, real, Boolean, character, string; MOD (%) and DIV (//).','Selection (if/elif/else) and iteration (for = definite, while = indefinite).','Lists and 2D lists; subroutines with parameters and return values; local variables.','Robust programs: validation, authentication, testing with normal, boundary and erroneous data.'],['17 % 5 = 2 · 17 // 5 = 3 · 2 ** 5 = 32'],'Answer code questions in Python, C# or VB.NET — whichever language you studied. Clear logic matters more than perfect syntax.')},
 {id:'data',title:'Paper 2 · Data representation',lesson:lesson('Numbers, text, images and sound are all stored in binary. You convert between number bases, calculate file sizes and explain compression.',['Binary, denary and hexadecimal conversions; binary addition; shifts.','Units: bit, nibble, byte, kB (1,000 bytes), MB, GB, TB.','Characters: 7-bit ASCII and Unicode; images: pixels, colour depth, resolution.','Sound: sample rate and resolution; compression: RLE and Huffman coding.'],['Image size (bits) = width × height × colour depth','Sound size (bits) = sample rate × resolution × seconds'],'Divide bits by 8 for bytes, then by 1,000 for kilobytes.')},
 {id:'systems',title:'Paper 2 · Computer systems',lesson:lesson('Hardware and software, Boolean logic, programming languages and translators, and how the CPU, memory and storage work together.',['Logic gates AND, OR, NOT, XOR; truth tables and Boolean expressions.','System software (OS, utilities) and application software.','High- and low-level languages; compilers, interpreters, assemblers.','CPU: ALU, control unit, clock, cache; the fetch–execute cycle; RAM/ROM; HDD, SSD and optical storage; embedded systems.'],[],'Performance depends on clock speed, number of cores and cache size.')},
 {id:'networks',title:'Paper 2 · Computer networks',lesson:lesson('How devices communicate: network types and topologies, wired and wireless connections, protocols and the TCP/IP model.',['PAN, LAN, WAN; star and bus topologies.','Wired versus wireless: speed, reliability, security, cost, mobility.','Protocols: Ethernet, Wi-Fi, TCP, UDP, IP, HTTP, HTTPS, SMTP, IMAP.','TCP/IP layers: application, transport, internet, link.'],[],'Always apply your answer to the scenario in the question.')},
 {id:'security',title:'Paper 2 · Cyber security',lesson:lesson('Threats to computer systems and the ways of detecting and preventing them.',['Social engineering: blagging, phishing, pharming, shouldering.','Malware: viruses, trojans, spyware; brute-force attacks; SQL injection.','Weak passwords, unpatched software, misconfigured access.','Protection: penetration testing, biometrics, strong passwords, CAPTCHA, email confirmation, automatic updates, firewalls, anti-malware.'],[],'For each threat, be ready to explain how it works AND how to prevent it.')},
 {id:'databases',title:'Paper 2 · Relational databases and SQL',lesson:lesson('Relational databases store data in linked tables to reduce redundancy and inconsistency. You read and write SQL.',['Table, record, field, primary key, foreign key.','SELECT … FROM … WHERE … ORDER BY …','INSERT INTO … VALUES …; UPDATE … SET … WHERE …; DELETE FROM … WHERE …','Querying two tables by matching the foreign key to the primary key.'],['SELECT field(s) FROM table(s) WHERE condition ORDER BY field ASC/DESC'],'Text values go in quotation marks; numbers do not.')},
 {id:'impacts',title:'Paper 2 · Ethical, legal and environmental impacts',lesson:lesson('Digital technology affects individuals, society and the planet. Extended answers must consider several perspectives and reach a conclusion.',['Ethical: privacy, surveillance, bias, job changes, the digital divide.','Legal: Computer Misuse Act 1990, Data Protection Act 2018 / UK GDPR, Copyright, Designs and Patents Act 1988.','Environmental: energy use, rare-metal mining, e-waste, but also energy savings from smart technology.','Cyber security and mobile technology raise privacy issues.'],[],'Use a balanced argument with examples, then a clear conclusion.')},
 {id:'revision',title:'Practice papers',lesson:lesson('AQA GCSE Computer Science has two papers of 90 marks each: Paper 1 (2 hours) on algorithms and programming, and Paper 2 (1 hour 45 minutes) on computing concepts. Open answers are self-marked with checklists based on AQA mark schemes.',['Aim for about one mark per minute, leaving time for the long programming questions.','Show your working in calculations.','Read programs line by line and keep a trace table.'],[],'The grade shown is an orientative estimate — real boundaries change every year.')}
];

const scale=[[0,'U'],[8,1],[17,2],[25,3],[33,4],[41,5],[49,6],[57,7],[64,8],[71,9]];
export default {
 schema:'mypocket-exam-bank/v1',country:'GB-ENG',exam:'gcse',subject:'computing',language:'en',
 title:'GCSE Computer Science (AQA 8525 model)',status:'review-pending',
 source:'https://www.aqa.org.uk/subjects/computer-science-and-it/gcse/computer-science-8525',
 official:[{type:'page',label:'AQA 8525 specification',url:'https://www.aqa.org.uk/subjects/computer-science-and-it/gcse/computer-science-8525'},{type:'page',label:'AQA past papers and mark schemes',url:'https://www.aqa.org.uk/find-past-papers-and-mark-schemes'}],
 notice:'Original questions modelled on AQA GCSE Computer Science 8525. Programs are written in Python 3 (AQA also allows C# and VB.NET); all programs and database tables are original practice material, and every program output has been checked by running it. Grades are orientative estimates.',
 simulation:{formulaSheet:false,office:0,papers:[
  {id:'paper1',label:'Paper 1 · Computational thinking and programming · 90 marks',minutes:120,marks:90,total:90,gradeScale:scale,parts:[
   {id:'A1',label:'Multiple choice and short answers · 14 marks',take:14,points:1},
   {id:'TA',label:'Program A · trace and analyse · 9 marks',take:3,passage:true,passages:['totals','halving','strings'],passageItems:3},
   {id:'TB',label:'Program B · trace and analyse · 9 marks',take:3,passage:true,passages:['search','bubble','validate'],passageItems:3},
   {id:'S2',label:'2-mark questions · 12 marks',take:6},
   {id:'S3',label:'3-mark questions · 6 marks',take:2},
   {id:'W4',label:'Write code · 4-mark questions · 12 marks',take:3},
   {id:'W6',label:'Write code · 6-mark questions · 12 marks',take:2},
   {id:'W8',label:'Write code · 8-mark questions · 16 marks',take:2}]},
  {id:'paper2',label:'Paper 2 · Computing concepts · 90 marks',minutes:105,marks:90,total:90,gradeScale:scale,parts:[
   {id:'B1',label:'Multiple choice and calculations · 18 marks',take:18,points:1},
   {id:'C2',label:'2-mark questions · 20 marks',take:10},
   {id:'C3',label:'3-mark questions · 12 marks',take:4},
   {id:'C4',label:'4-mark questions · 12 marks',take:3},
   {id:'SQ',label:'Relational databases and SQL · 8 marks',take:3,passage:true,passages:['school','shop'],passageItems:3},
   {id:'C6',label:'6-mark questions · 12 marks',take:2},
   {id:'C8',label:'Extended answer · ethical, legal and environmental impacts · 8 marks',take:1}]}
 ]},
 passages,chapters,items
};
