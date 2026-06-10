# Language

## The **KerboScript** Language

- **General Features**
  - **Case Insensitivity**
  - **Expressions**
  - **Short-circuiting booleans**
  - **Late Typing**
  - **Lazy Globals (variable declarations optional)**
  - **User Functions**
  - **Structures**
  - **Triggers**
- **Language Syntax**
  - **General Rules**
  - **Suffixes**
  - **Numbers (scalars)**
  - **Braces (statement blocks)**
  - **Functions (built-in)**
  - **Suffixes as Functions (Methods)**
  - **Suffixes as Lexicon keys**
  - **User Functions**
  - **Built-In Special Variable Names**
  - **What does not exist (yet?)**
- **Flow Control**
  - **BREAK**
  - **IF / ELSE**
  - **CHOOSE (Ternary operator)**
  - **LOCK**
  - **UNLOCK**
  - **UNTIL loop**
  - **FOR loop**
  - **FROM loop**
  - **WAIT**
  - **Boolean Operators**
  - **DECLARE FUNCTION**
  - **RETURN**
  - **WHEN / THEN statements, and ON statements**
  - **PRESERVE**
- **Variables**
  - **DECLARE .. TO/IS**
  - **DECLARE PARAMETER**
  - **SET**
  - **UNSET**
  - **DEFINED**
  - **LOCK**
  - **TOGGLE**
  - **ON**
  - **OFF**
  - **Clobbering Built-in names:**
  - **Scoping terms**
  - **Scoping syntax**
- **User Functions**
  - **Help for the new user - What is a Function?**
  - **DECLARE FUNCTION**
  - **Using RUN ONCE or RUNONCEPATH**
  - **DECLARE PARAMETER**
  - **Calling a function**
  - **Optional Parameters (parameter defaults)**
  - **LOCAL .. TO**
  - **RETURN**
  - **Passing by value**
  - **Nesting functions inside functions**
  - **Recursion**
  - **Anonymous functions**
  - **User Function Gotchas**
- **Anonymous User Functions**
  - **Overview**
  - **Syntax**
  - **Passing in to other functions**
  - **Lexicon of functions**
- **Delegates (function references)**
  - **Overview**
  - **Why?**
  - **Anonymous functions**
  - **lib_enum in KSLib**
- **Advanced topics**
  - **Can’t call dead delegates**
  - **Pre-binding arguments with :bind**
  - **Closures**
- **Kinds of Delegate (no suffixes)**


## General Features of the **KerboScript** Language

- **Case Insensitivity**

- **Expressions**

  - **Numbers (Scalars)**

  - **Strings**

  - **Booleans**

  - **Structures**

  - **Structure Methods**

- **Short-circuiting booleans**

- **Late Typing**

- **Lazy Globals (variable declarations optional)**

- **User Functions**

- **Structures**

- **Triggers**

### **Case Insensitivity**

Everything in **KerboScript** is case-insensitive, including your own variable names and filenames. This extends to string comparison as well. (`"Hello"="HELLO"` will return true.)

### **Expressions**

KerboScript uses an expression evaluation system that allows you to perform math operations on variables. Some variables are defined by you. Others are defined by the system. There are four basic types:

#### **Numbers (Scalars)**

You can use mathematical operations on numbers, like this:

``` kerboscript
SET X TO 4 + 2.5.
PRINT X.             // Outputs 6.5
```

The system follows the usual mathematical order of operations.

Throughout the documentation, numbers like this are referred to as **Scalars** to distinguish them from the many places where the mod works with **Vector** values instead.

#### **Strings**

**Strings** are pieces of text that are generally meant to be printed to the screen. For example:

``` kerboscript
PRINT "Hello World!".
```

To concatenate strings, you can use the + operator. This works with mixtures of numbers and strings as well:

``` kerboscript
PRINT "4 plus 3 is: " + (4+3).
```

#### **Booleans**

**Booleans** are values that can either be `True` or `False` and can be used to store the result of conditional checks:

``` kerboscript
set myValue to (x >= 10 and x <= 99).
if myValue {
  print "x is a two digit number.".
}
```

#### **Structures**

Structures are variables that contain more than one piece of information. For example, a Vector has an X, a Y, and a Z component. Structures can be used with SET.. TO just like any other variable. To access the sub-elements of a structure, you use the colon operator (“:”). Here are some examples:

``` kerboscript
PRINT "The Mun's periapsis altitude is: " + MUN:PERIAPSIS.
PRINT "The ship's surface velocity is: " + SHIP:VELOCITY:SURFACE.
```

Many structures also let you set a specific component of them, for example:

``` kerboscript
SET VEC TO V(10,10,10).  // A vector with x,y,z components
                         // all set to 10.
SET VEC:X to VEC:X * 4.  // multiply just the X part of VEC by 4.
PRINT VEC.               // Results in V(40,10,10).
```

#### **Structure Methods**

Structures also often contain methods. A method is a suffix of a structure that actually performs an activity when you mention it, and can sometimes take parameters. The following are examples of calling methods of a structure:

``` kerboscript
SET PLIST TO SHIP:PARTSDUBBED("my engines"). // calling a suffix
                                             // method with one
                                             // argument that
                                             // returns a list.
PLIST:REMOVE(0). // calling a suffix method with one argument that
                 // doesn't return anything.
PRINT PLIST:SUBLIST(0,4). // calling a suffix method with 2
                          // arguments that returns a list.
```

For more information, see the **Structures Section**. A full list of structure types can be found on the **Structures** page. For a more detailed breakdown of the language, see the **Language Syntax Constructs** page.

### **Short-circuiting booleans**

Further reading: **https://en.wikipedia.org/wiki/Short-circuit_evaluation**

When performing any boolean operation involving the use of the AND or the OR operator, kerboscript will short-circuit the boolean check. What this means is that if it gets to a point in the expression where it already knows the result is a forgone conclusion, it doesn’t bother calculating the rest of the expression and just quits there.

Example:

``` kerboscript
set x to true.
if x or y+2 > 10 {
    print "yes".
} else {
    print "no".
}.
```

In this case, the fact that x is true means that when evaluating the boolean expression `x or y+2 > 10` it never even bothers trying to add y and 2 to find out if it’s greater than 10. It already knew as soon as it got to the `x or whatever` that given that x is true, the *whatever* doesn’t matter one bit. Once one side of an OR is true, the other side can either be true or false and it won’t change the fact that the whole expression will be true anyway.

A similar short circuiting happens with AND. Once the left side of the AND operator is false, then the entire AND expression is guaranteed to be false regardless of what’s on the right side, so kerboscript doesn’t bother calculating the righthand side once the lefthand side is false.

Read the link above for implications of why this matters in programming.

### **Late Typing**

Kerboscript is a language in which there is only one type of variable and it just generically holds any sort of object of any kind. If you attempt to assign, for example, a string into a variable that is currently holding an integer, this does not generate an error. It simply causes the variable to change its type and no longer be an integer, becoming a string now.

In other words, the type of a variable changes dynamically at runtime depending on what you assign into it.

### **Lazy Globals (variable declarations optional)**

Kerboscript is a language in which variables need not be declared ahead of time. If you simply set a variable to a value, that just “magically” makes the variable exist if it didn’t already. When you do this, the variable will necessarily be *global* in scope. kerboscript refers to these variables created implicitly this way as “lazy globals”. It’s a system designed to make kerboscript easy to use for people new to programming.

But if you are an experienced programmer you might not like this behavior, and there are good arguments for why you might want to disable it. If you wish to do so, a syntax exists to do so called **@LAZYGLOBAL OFF**.

### **User Functions**

Note

New in version 0.17: This feature did not exist in prior versions of kerboscript.

Kerboscript supports user functions which you can write yourself and call from your own scripts. *These are not* **structure methods** *(which as of this writing are a feature which only works for the built-in kOS types, and are not yet supported by the kerboscript language for user functions you write yourself).*

Example:

``` kerboscript
DECLARE FUNCTION DEGREES_TO_RADIANS {
  DECLARE PARAMETER DEG.

  RETURN CONSTANT():PI * DEG/180.
}.

SET ALPHA TO 45.
PRINT ALPHA + " degrees is " + DEGREES_TO_RADIANS(ALPHA) + " radians.".
```

For a more detailed description of how to declare your own user functions, see the **Language Syntax Constructs, User Functions** section.

### **Structures**

Structures, **introduced above**, are variable *types* that contain more than one piece of information. All structures contain sub-values or **methods** that can be accessed with a colon (`:`) operator. Multiple structures can be chained together with more than one colon (`:`) operator:

``` kerboscript
SET myCraft TO SHIP.
SET myMass TO myCraft:MASS.
SET myVel TO myCraft:VELOCITY:ORBIT.
```

These terms are referred to as “suffixes”. For example `Velocity` is a suffix of `Vessel`. It is possible to **set** some suffixes as well. The second line in the following example sets the `ETA` of a `NODE` 500 seconds into the future:

``` kerboscript
SET n TO Node( TIME:SECONDS + 60, 0, 10, 10).
SET n:ETA to 500.
```

The full list of available suffixes for each type **can be found here**.

### **Triggers**

One useful feature of kerboscript (but a potentialy confusing one for people new to the language, so we don’t recommend you use it at first) is the “trigger”. Triggers are small sections of your program that can interrupt your normal program flow when certain things happen, then run a small patch of code, and return to wherever you were in your program as if nothing happened. They let you set up hardware interrupts that will trigger based on your own conditions. Example:

``` kerboscript
// When the altitude eventually goes above 50,000 at some point later,
// interrupt whatever is going on to set off action group 1:
WHEN ship:altitude > 50000 then { ag1 on. }
```

This type of trigger is created using the **when** or **on** statement. It’s a complex enough topic that you should read the documentation for those keywords carefully to understand them before you use them.


## **KerboScript** Syntax Specification

This describes what is and is not a syntax error in the **KerboScript** programming language. It does not describe what function calls exist or which commands and built-in variables are present. Those are contained in other documents.

Contents

- **General Rules**

- **Suffixes**

- **Numbers (scalars)**

- **Braces (statement blocks)**

- **Functions (built-in)**

- **Suffixes as Functions (Methods)**

- **Suffixes as Lexicon keys**

- **User Functions**

- **Built-In Special Variable Names**

- **What does not exist (yet?)**

### **General Rules**

*Whitespace* consisting of consecutive spaces, tabs, and line breaks are all considered identical to each other. Because of this, indentation is up to you. You may indent however you like.

Note

Statements are ended with a **period** character (“.”).

The following are **reserved command keywords** and special operator symbols:

**Arithmetic Operators**: These are listed in order of precedence from first to last:

> - `(` ..to.. `)` -\> Grouping with brackets makes the expression evaluate first.
>
> - `e` -\> Scientific notation operator, for example: `1.23e-4` is `0.000123`.
>
> - `^` -\> Exponent operator, for example: `2^3` is `8`.
>
> - `*`, `/` -\> Multiplication and Division, having equal precedence. Note that division never truncates remainders, even when given two integer operands. (i.e. `1 / 4` will return `0.25`, not `0`).
>
> - `+`, `-` -\> Addition and Subtraction, having equal precedence.

**Logic Operators**: These are listed in order of precedence from first to last:

> - `(` ..to.. `)` -\> Grouping with brackets makes the expression evaluate first.
>
> - `not` -\> `not A` Logical inversion of A. Due to the high precedence, if A is some complex expression you may need to write this with brackets as `not(A)` in kerboscript to make it parse right.
>
> - `=`, \<\>\`\`, `>=`, `<=`, `>`, `<` -\> Comparitors. Note that equals and not-equals are different than in some common languages:
>
>   > - The equals comparitor is a single character `=` not a double-equal `==`.
>   >
>   > - The not-equal comparitor is `<>` not `!=`.
>
> - `and` -\> Logical AND of two Boolean expresssions.
>
> - `or` -\> Logical OR of two Boolean expresssions.

\*\* Logic constants\*\*: all logic operators return one of these, and you may assign them to variables:

> - `false` -\> (case insensitive, so can be writtedn as False, FALSE, etc)
>
> - `true` -\> (case insensitive, so can be written as True, TRUE, etc)
>
> - Although not a recommended programming style to use, numbers used in a logic context get interpreted as Boolean values followng the typical rule that zero is `false` and anything other than zero is `true`.

**Instructions and Keywords**:

    add all at break choose clearscreen compile copy declare defined
    delete do edit else file for from function global if in is list
    local lock log off on once parameter preserve print reboot remove
    rename return run runoncepath runpath set shutdown stage step
    switch then to toggle unlock unset until volume wait when

**Other Symbols**:

    * ``//`` -> Comment indicator - starts a comment that runs until
      the end of the line.
    * ``( )`` -> Used either to group expressions to change the order of
      operations (in the usual fashion), or to mark the parameters of
      a function being called, like ``min(a, b)``.
    * ``{  }`` -> Used to group a list of statements together into a
      single block of statements.  Used to define the beginning and
      ending of a function body, loop body, or conditional body.
    * ``[  ]`` -> Denotes a list index or lexicon index.
    * ``#`` -> An archaic way to index lists that is mostly supplanted by
      the ``[ ]`` square bracket operator, but exists for backward
      compatibility.
    * ``,`` -> Separates arguments when calling a function, or parameters
      when defining a function.
    * ``:`` -> The suffix operator.  Indicates a suffix of an object is
      coming next.  Similar to the dot operator in other languages for
      denoting a member of an object.
    * ``@`` -> Delegate operator.  Appended to a call-able identifier
      such as a function name to suppress the usual compiler behavior
      of trying to call the function as soon as the script mentions it.
      "@" tells it to instead return a delegate of the function that
      may be called later.

*Comments* consist of everything from a “//” symbol to the end of the line:

``` kerboscript
set x to 1. // this is a comment.
```

**Identifiers**: Identifiers consist of: a string of (letter, digit, or underscore). The first character must be a letter or an underscore. The rest may be letters, digits or underscores.

**Identifiers are case-insensitive**. The following are identical identifiers:

    my_variable
    My_Variable
    MY_VARIABLE

Note

New in version 1.1.0: Kerboscript accepts Unicode source code, encoded using the UTF-8 encoding method. Because of this, the definition of a “letter” character for an identifier includes letters from many languages’ alphabets, including accented Latin alphabet characters, Cyrllic characters, etc. Not all languages have been tested but in principle they should work as long as they have a Unicode standard accepted definition of what counts as a “letter”. We defer to the .NET libraries’ definition of what constitutes the “same” letter in uppercase and lowercase forms, and we hope this is right for most alphabets.

**case-insensitivity**  
The same case-insensitivity applies throughout the entire language, with all keywords and when comparing literal strings. The values inside the strings are also case-insensitive, for example, the following will print “equal”:

``` kerboscript
if "hello" = "HELLO" {
    print "equal".
} else {
    print "unequal".
}
```

Note

New in version 1.1.0: Again, depending on the alphabet being used, the concept of “uppercase” and “lowercase” might not make sense in some languages. kOS defers to .NET’s interpretation of what letters in Unicode are paired together as the “upper” and “lower” versions of the same letter. For obvious reasons, the kOS developers cannot test every language and verify if this is correct or not.

### **Suffixes**

Some variable types are structures that contain sub-portions. The separator between the main variable and the item inside it is a colon character (`:`). When this symbol is used, the part on the right-hand side of the colon is called the “suffix”:

``` kerboscript
list parts in mylist.
print mylist:length. // length is a suffix of mylist
```

Suffixes can be chained together, as in this example:

``` kerboscript
print ship:velocity:orbit:x.
```

In the above example you’d say “`velocity` is a suffix of `ship`”, and “`orbit` is a suffix of `ship:velocity`”, and “`x` is a suffix of `ship:velocity:orbit`”.

### **Numbers (scalars)**

Numbers in kerboscript are referred to as “scalars”, to distinguish them from the many cases where a values will be represnted as a vectors. You are allowed to use integers, decimal fractional numbers (numbers with a decimal point and a fractional part), and scientific notation numbers.

The following are valid scalar syntax:

``` kerboscript
12345678
12_345_678 (The underscores are ignored as just visual spacers)
12345.6789
12_345.6789
-12345678
1.123e12
1.234e-12
```

Kerobscript does not support imaginary numbers or irrational numbers or rational numbers that cannot be represented as a finite decimal (i.e. sqrt(-1) returns a Not-a-Number error. Pi will have to be an approximation. “One third”, ends up being something like 0.333333333).)

Under the hood, these numbers are stored as either 32-bit integers or as 64-bit double floats, depending on the need, but kerboscript attempts to hide this detail from the programmer as much as possible.

### **Braces (statement blocks)**

Anywhere you feel like, you may insert braces around a list of statements to get the language to treat them all as a single statement block.

For example: the IF statement expects one statement as its body, like so:

``` kerboscript
if x = 1
  print "it's 1".
```

But you can put multiple statements there as its body by surrounding them with braces, like so:

``` kerboscript
if x = 1 { print "it's 1".  print "yippieee.".  }
```

(Although this is usually preferred to be indented as follows):

``` kerboscript
if x = 1 {
  print "it's 1".
  print "yippieee.".
}
```

or:

``` kerboscript
if x = 1
{
  print "it's 1".
  print "yippieee.".
}
```

Kerboscript does not require proper indentation of the brace sections, but it is a good idea to make things clear.

You are allowed to just insert braces anywhere you feel like even when the language does not require it, as shown below:

``` kerboscript
declare x to 3.
print "x here is " + x.
{
  declare x to 5.
  print "x here is " + x.
  {
    declare x to 7.
    print "x here is " + x.
  }
}
```

The usual reason for doing this is to create a **local scope section** for yourself. In the above example, there are actually 3 *different* variables called ‘x’ - each with a different scope.

### **Functions (built-in)**

There exist a number of built-in functions you can call using their names. When you do so, you can do it like so:

``` kerboscript
functionName( *arguments with commas between them* ).
```

For example, the `ROUND` function takes 2 arguments:

``` kerboscript
print ROUND(1230.12312, 2).
```

The `SIN` function takes 1 argument:

``` kerboscript
print SIN(45).
```

When a function requires zero arguments, it is legal to call it using the parentheses or not using them. You can pick either way:

``` kerboscript
// These both work:
CLEARSCREEN.
CLEARSCREEN().
```

### **Suffixes as Functions (Methods)**

Some suffixes are actually functions you can call. When that is the case, these suffixes are called “method suffixes”. Here are some examples:

``` kerboscript
set x to ship:partsnamed("rtg").
print x:length().
x:remove(0).
x:clear().
```

### **Suffixes as Lexicon keys**

The special type called a **Lexicon** can be used with this suffix syntax as an alternate way to get the value for a key, as in the example below:

``` kerboscript
// Given this setup...
set MyLex to Lexicon().
MyLex:ADD( "key1", "value1").
// ...these two lines have the same effect:
print MyLex["key1"]. // key used in the usual way as an "index".
print MyLex:key1.    // key used in an alternate way as a "suffix".
```

There are some limits to using this syntax, as described in more detail **in the documentation for the Lexion type**.

### **User Functions**

Help for the new user - What is a Function?  
In programming terminology, there is a commonly used feature of many programming languages that works as follows:

- 1.  Create a chunk of program instructions that you don’t intend to execute YET.

- 2.  Later, when executing other parts of the program, do the following:

  > - 1.  Remember the current location in the program.
  >
  > - 2.  Jump to the previously created chunk of code from (1) above.
  >
  > - 3.  Run the instructions there.
  >
  > - 4.  Return to where you remembered from (2.A) and continue from there.

This feature goes by many different names, with slightly different precise meanings: *Subroutines*, *Procedures*, *Functions*, etc. For the purposes of kerboscript, we will refer to all uses of this feature with the term *Function*, whether it *technically* fits the mathematical definition of a “function” or not.

In kerboscript, you can make your own user functions using the DECLARE FUNCTION command, which is structured as follows:

> `declare function` *identifier* `{` *statements* `}` *optional dot (.)*

Functions are a long enough topic as to require a **separate documentation page, here.**

### **Built-In Special Variable Names**

Some variable names have special meaning and will not work as identifiers. Understanding this list is crucial to using kOS effectively, as these special variables are the usual way to query flight state information. **The full list of reserved variable names is on its own page**.

### **What does not exist (yet?)**

Concepts that many other languages have, that are missing from **KerboScript**, are listed below. Many of these are things that could be supported some day, but at the moment with the limited amount of developer time available they haven’t become essential enough to spend the time on supporting them.

**user-made structures or classes**  
Several of the built-in variables of **kOS** are essentially “classes” with methods and fields, however there’s currently no way for user code to create its own classes or structures. Supporting this would open up a *large* can of worms, as it would then make the **kOS** system more complex.


## Flow Control

- **BREAK**

- **IF / ELSE**

- **CHOOSE (Ternary operator)**

- **LOCK**

- **UNLOCK**

- **UNTIL loop**

- **FOR loop**

- **FROM loop**

- **WAIT**

- **Boolean Operators**

- **DECLARE FUNCTION**

- **RETURN**

- **WHEN / THEN statements, and ON statements**

- **PRESERVE**

### **BREAK**

Breaks out of a loop:

``` kerboscript
SET X TO 1.
UNTIL 0 {
    SET X TO X + 1.
    IF X > 10 { BREAK. } // Exits the loop when
                         // X is greater than 10
}
```

### **IF / ELSE**

Checks if the expression supplied returns true. If it does, `IF` executes the following command block. Can also have an optional `ELSE` to execute when the `IF` condition is not true. `ELSE` can have another `IF` after it, to make a chain of `IF`/`ELSE` conditions:

``` kerboscript
SET X TO 1.
IF X = 1 { PRINT "X equals one.". }     // Prints "X equals one."
IF X > 10 { PRINT "X is greater than ten.". }  // Does nothing

// IF-ELSE structure:
IF X > 10 { PRINT "X is large".  } ELSE { PRINT "X is small".  }

// An if-else ladder:
IF X = 0 {
    PRINT "zero".
} ELSE IF X < 0 {
    PRINT "negative".
} ELSE {
    PRINT "positive".
}
```

Note

The period (`.`) is optional after the end of a set of curly braces like so:

``` kerboscript
// both of these lines are fine
IF TRUE { PRINT "Hello". }
IF TRUE { PRINT "Hello". }.
```

In the case where you are using the `ELSE` keyword, you must *not* end the previous `IF` body with a period, as that terminates the `IF` command and causes the `ELSE` keyword to be without a matching `IF`:

``` kerboscript
// works:
IF X > 10 { PRINT "Large". }  ELSE { PRINT "Small". }.

// syntax error - ELSE without IF.
IF X > 10 { PRINT "Large". }. ELSE { PRINT "Small". }.
```

### **CHOOSE (Ternary operator)**

An expression that evalualtes to one of two choices depending on a conditional check:

> CHOOSE expression1 IF condition ELSE expression2

Note this is NOT a statement. This is an expression that can be embedded inside other statements, like so:

> SET X TO CHOOSE expression1 IF condition ELSE expression2. PRINT CHOOSE “High” IF altitude \> 20000 ELSE “Low”.

The reason to use the `CHOOSE` operator instead of an IF/ELSE statement is that IF/ELSE won’t return a value, while this does, and thus this can be embedded inside other expressions.

(This is similar to the `?` operator in languages like “C” and its derivatives, except it puts the “true” choice first, then the conditional check, then the “false” choice.)

### **LOCK**

Locks an identifier to an expression. Each time the identifier is used in an expression, its value will be re-calculated on the fly:

``` kerboscript
SET X TO 1.
LOCK Y TO X + 2.
PRINT Y.         // Outputs 3
SET X TO 4.
PRINT Y.         // Outputs 6
```

LOCK follows the same scoping rules as the SET command. If the variable name used already exists in local scope, then the lock command creates a lock function that only lasts as long as the current scope and then becomes unreachable after that. If the variable name used does not exist in local scope, then LOCK will create it as a global variable, unless `@LAZYGLOBAL` is set to off, in which case it will be an error.

Note that a LOCK expression is extremely similar to a user function. Every time you read the value of the “variable”, it executes the expression again.

Note

If a `LOCK` expression is used with a flight control such as `THROTTLE` or `STEERING`, then it will get repeatedly evaluated in **each physics tick**. When used with a flight control variable, a `LOCK` actually becomes a **trigger**.

### **UNLOCK**

Releases a lock on a variable. See `LOCK`:

``` kerboscript
UNLOCK X.    // Releases a lock on variable X
UNLOCK ALL.  // Releases ALL locks
```

### **UNTIL loop**

Performs a loop until a certain condition is met:

``` kerboscript
SET X to 1.
UNTIL X > 10 {      // Prints the numbers 1-10
    PRINT X.
    SET X to X + 1.
}
```

Note

If you are writing an `UNTIL` loop that looks much like the example above, consider the possibility of writing it as a **FROM** loop instead.

Note that if you are creating a loop in which you are watching a physical value that you expect to change each iteration, it’s vital that you insert a small WAIT at the bottom of the loop like so:

``` kerboscript
SET PREV_TIME to TIME:SECONDS.
SET PREV_VEL to SHIP:VELOCITY.
SET ACCEL to V(9999,9999,9999).
PRINT "Waiting for accellerations to stop.".
UNTIL ACCEL:MAG < 0.5 {
    SET ACCEL TO (SHIP:VELOCITY - PREV_VEL) / (TIME:SECONDS - PREV_TIME).
    SET PREV_TIME to TIME:SECONDS.
    SET PREV_VEL to SHIP:VELOCITY.

    WAIT 0.001.  // This line is Vitally Important.
}
```

The full explanation why is **in the CPU hardware description page**.

### **FOR loop**

Loops over a list collection, letting you access one element at a time. Syntax:

``` kerboscript
FOR variable1 IN variable2 { use variable1 here. }
```

Where:

- variable1 is a variable to hold each element one at a time.

- variable2 is a LIST variable to iterate over.

Example:

``` kerboscript
PRINT "Counting flamed out engines:".
SET numOUT to 0.
LIST ENGINES IN MyList.
FOR eng IN MyList {
    IF ENG:FLAMEOUT {
        set numOUT to numOUT + 1.
    }
}
PRINT "There are " + numOut + "Flamed out engines.".
```

Note

If you are an experienced programmer looking for something more like the for-loop from C, with its 3-part clauses of init, check, and increment in the header, see the **FROM** loop description. The kerboscript ‘for’ loop is more like a ‘foreach’ loop from other modern languages like C#.

### **FROM loop**

Identical to the **UNTIL** loop, except that it also contains an explicit initializer and incrementer section in the header.

#### Syntax:

> `FROM` { one or more statements } `UNTIL` Boolean_expression `STEP` { one or more statements } `DO` one statement or a block of statements inside braces ‘{}’

Quick Example:

``` kerboscript
print "Countdown initiated:".
FROM {local x is 10.} UNTIL x = 0 STEP {set x to x-1.} DO {
  print "T -" + x.
}
```

Note

If you are an experienced programmer, you can think of the `FROM` loop as just being Kerboscript’s version of the generic 3-part for-loop `for( int x=10; x > 0; --x ) {...}` that first appeared in C and is now so common to many programming languages, except that its Boolean check uses the reverse of that logic because it’s based on UNTIL loops instead of WHILE loops.

#### What the parts mean

- `FROM` { one or more statements }

  - Perform these statements at the beginning before starting the first pass through the loop. They may contain local declarations of new variables. If they do, then the variables will be local to the body of the loop and won’t be visible outside the loop. In this case the braces `{` and `}` are mandatory even when there is only one statement present. To create a a null FROM clause, give it an empty set of braces.

- `UNTIL` expression

  - Exactly like the **UNTIL** loop. The loop will run this expression at the start of each pass through the loop body, and if it’s true, it will abort and stop running the loop. It checks before the initial first pass of the loop as well, so it’s possible for the check to prevent the loop body from even executing once. Braces `{`..\`\`}\`\` are not used here because this is not technically a complete statement. It is just an expression that evaluates to a value.

- `STEP` { one or more statements }

  - Perform these statements at the bottom of each loop pass. The purpose is typically to increment or decrement the variable you declared in your `FROM` clause to get it ready for the next loop pass. In this case the braces `{` and `}` are mandatory even when there is only one statement present. To create a null FROM clause, give it an empty set of braces.

- `DO` one statement or a block of statements inside braxes `{`..\`\`}\`\`:

  - This is where the loop body gets put. Much like with the UNTIL and FOR loops, these braces are not mandatory when there is only exactly one statement in the body, but are a very good idea to have anyway.

#### Why some braces are mandatory

Some braces are mandatory (for the `FROM` and `STEP` clauses) even when there is only one statement inside them, because the period that ends a single statement would look like it’s terminating the entire FROM loop if it was open and bare. Wrapping it inside braces makes it more visually obvious that it’s not the end of the FROM loop.

#### Why `DO` is mandatory

Other loop types don’t require a keyword to begin the loop body. You can just start in with the opening left-brace `{`. The reason the additional `DO` keyword exists in the FROM loop is because otherwise you’d have two back-to-back brace sections (The end of the `STEP` clause would abut against the start of the loop body) without any punctuation between them, and that would look too much like it was starting a brand new thing from scratch.

#### Other formatting examples

``` kerboscript
// prints a count from 1 to 10:
FROM {local x is 1.} UNTIL x > 10 STEP {set x to x+1.} DO { print x.}

// Entire header in one line, body indented:
// --------------------------------------------
FROM {local x is 1.} UNTIL x > 10 STEP {set x to x+1.} DO {
  print x.
}

// Each header part on its own line, body indented:
// --------------------------------------------
FROM {local x is 1.}
UNTIL x > 10
STEP {set x to x+1.}
DO {
  print x.
}

// Fully exploded out: Each header part on its own line,
//  each clause indented separately:
// --------------------------------------------
FROM
{
  local x is 1.  // x will count upward from 1.
  local y is 10. // while y is counting downward from 10.
}
UNTIL
  x > 10 or y = 0
STEP
{
  set x to x+1.
  set y to y-1.
}
DO
{
  print "x is " + x + ", y is " + y.
}

// ETC.
```

Any such combination of indenting styles, or mix and match of them, is understood by the compiler. The compiler ignores the spacing and indenting. It is recommended that you pick just two of them and stick with them - one compact one to use for short headers, and one longer exploded one to use for more wordy headers when you have to split it up across lines.

#### The literal meaning of `FROM`

If you have a `FROM` loop, it ends up being exactly identical to an **UNTIL** loop written as follows:

If we assume that AAAA, BBBB, CCCC, and DDDD are placeholders referring to the actual script syntax, then in the generic case, the following is how all FROM loops work:

`FROM` loop:

``` kerboscript
FROM { AAAA } UNTIL BBBB STEP { CCCC } DO { DDDD }
```

Is exactly the same as doing this:

``` kerboscript
{ // start a brace to keep the scope of AAAA local to the loop.
    AAAA
    UNTIL BBBB {
        DDDD

        CCCC
    }
} // end a brace to throw away the local scope of AAAA
```

#### An example of why the FROM loop is useful

Given that the `FROM` loop is really just an alternate way to write a certain format of UNTIL loop, you might ask why bother having it. The reason is that in the long run it makes your script easier to edit and maintain. It makes things more self-contained and cut-and-pasteable:

Above, in the documentation for **UNTIL** loops, this example was given:

``` kerboscript
SET X to 1.
UNTIL X > 10 {      // Prints the numbers 1-10
    PRINT X.
    SET X to X + 1.
}
```

The same example, expressed as a `FROM` loop is this:

``` kerboscript
FROM {SET X to 1.} UNTIL X > 10 {SET X to X + 1.} DO {
    PRINT X.
}
```

Kerboscript `FROM` loop provides a way to place those sections in the loop header so they are declared up front and let people see the layout of how the loop iterates, leaving the body to just contain the statements to be done for that iteration.

If you are editing your script and need to cut a loop section and move it elsewhere, the FROM loop makes it more visually obvious how to cut that loop and move it. It makes the important parts of the loop be self contained in the header, so you don’t leave the initializer behind when moving the loop.

### **WAIT**

Halts execution for a specified amount of time, or until a specific set of criteria are met. Note that running a `WAIT UNTIL` statement can hang the machine forever if the criteria are never met. Examples:

``` kerboscript
WAIT 6.2.                     // Wait 6.2 seconds
WAIT UNTIL X > 40.            // Wait until X is greater than 40
WAIT UNTIL APOAPSIS > 150000. // You can see where this is going
```

Note that any `WAIT` statement, no matter what the actual expression is, will always result in a wait time that lasts at least **one physics tick**.

#### Difference between wait in mainline code and trigger code

When called from your mainline code, the **WAIT** command causes mainline code to be suspended, but does not stop **triggers** from interrupting this waiting period. Triggers will continue to fire off during the time that mainline code is stuck on a wait.

But when a `WAIT` is used in a trigger’s body (A “trigger” is any `WHEN`, or `ON` statement, or the expression in a steering control lock like `lock throttle to mythrottlefunction().`), it actually causes all execution except for other triggers that are of higher priority to get stuck until the wait is done. Because of this, while it is allowed, it is **usually a bad idea to use WAIT inside a trigger**.

### **Boolean Operators**

All conditional statements, like `IF`, can make use of boolean operators. The order of operations is as follows:

- `=` `<` `>` `<=` `>=` `<>`

- `AND`

- `OR`

- `NOT`

Boolean is a type that can be stored in a variable and used that way as well. The constants `True` and `False` (case insensitive) may be used as values for boolean variables. If a number is used as if it was a Boolean variable, it will be interpreted in the standard way (zero means false, anything else means true):

``` kerboscript
IF X = 1 AND Y > 4 { PRINT "Both conditions are true". }
IF X = 1 OR Y > 4 { PRINT "At least one condition is true". }
IF NOT (X = 1 or Y > 4) { PRINT "Neither condition is true". }
IF X <> 1 { PRINT "X is not 1". }
SET MYCHECK TO NOT (X = 1 or Y > 4).
IF MYCHECK { PRINT "mycheck is true." }
LOCK CONTINUOUSCHECK TO X < 0.
WHEN CONTINUOUSCHECK THEN { PRINT "X has just become negative.". }
IF True { PRINT "This statement happens unconditionally." }
IF False { PRINT "This statement never happens." }
IF 1 { PRINT "This statement happens unconditionally." }
IF 0 { PRINT "This statement never happens." }
IF count { PRINT "count isn't zero.". }
```

### **DECLARE FUNCTION**

Covered in more depth **elsewhere in the documentation**, the `DECLARE FUNCTION` statement creates a user-defined function that you can then call elsewhere in the code.

### **RETURN**

Covered in more depth **elsewhere in the documentation**, the `RETURN` statement causes a user function, or a trigger body, to end, and chooses what the calling part of the program will see if it reads the value of the function.

### **WHEN / THEN statements, and ON statements**

Note

Before going too far into this explanation, be aware that the `WHEN` and `ON` statements are rather advanced topics for a new programmer and if you’re just getting a feel for how programming works, and are using kOS as a first gentle introduction to writing programs, you might want to avoid using them until you’re more comfortable with the other features of kOS first.

*The WHEN and the ON statement are very similar to each other, and so they are documented together here.*

See also

**General Guidelines for kOS Scripts**  
Before you continue, be aware that there is also a page in the tutorials section describing the best practices to use with these statements, including **minimizing how long trigger bodies take**. and **minimizing how many trigger conditions are active**. It would be a good idea to read that documentation after reading this section.

`WHEN` and `ON` both begin checking in the background for a condition that will cause some code to execute some statements later on. They do NOT cause the code to necessarily get run right now. The check will occur at regular fast intervals in the background, and the code will trigger whenever kOS next notices that the check happens to be true.

kOS has a feature known as a **trigger**, and a `WHEN` or an `ON` statement are two of the ways to create one. Any time you make a section of program that is meant to repeatedly run a check in the background while the main program continues on, that is called a `trigger` in kOS terminology. You may see the term `trigger` mentioned in many places in this documentation.

Syntax examples:

<table id="id6" class="colwidths-given docutils align-default">
<caption>When and On side by side</caption>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>WHEN .. THEN syntax</p></th>
<th class="head"><p>ON syntax</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td>WHEN <em>boolean_expression</em> THEN {<br />
<em>statements go here</em><br />
}</td>
<td>ON <em>any_expression</em> {<br />
<em>statements go here</em><br />
}</td>
</tr>
<tr class="row-odd">
<td><p>WHEN <em>boolean_expression</em> THEN <em>single_statement</em>.</p></td>
<td><p>ON <em>any_expression</em> <em>single_statement</em>.</p></td>
</tr>
</tbody>
</table>

For historical reasons, the `THEN` keyword is needed for `WHEN` statements but not for `ON` statements.

Here is the difference between them:

- `WHEN` statement: When kOS checks it in the background, if it notices the condition is true, the trigger fires and it performs the statements. The condition to check for must be a boolean expression.

- `ON` statement: When kOS checks it in the backround, if it notices the expression *is now different from what it was the last time it checked*, the trigger fires and it performs the statements. The condition to check for can be any expression for which it is possible to test equality. It can be a boolean, a scalar, etc. All that matters is that kOS needs to be able to check if its new value is equal to its previous value or not.

Other than that, the two work the same way, and follow the same rules.

`WHEN` example:

``` kerboscript
// This example will eventually print the message
// once enough time has passed:

SET tenSecondsLater to TIME:SECONDS + 10.
WHEN TIME:SECONDS > tenSecondsLater THEN {
  PRINT "Ten seconds have passed.".
}

PRINT "now checking in the background to see if 10 seconds have passed yet.".

WAIT UNTIL FALSE. // Wait forever.  You have to end with Control-C
                  // The trigger will interrupt this waiting when it
                  // notices it should.
```

`ON` example. This style is frequently used with action groups in kOS. KSP’s action groups actually *toggle* from true to false or from false to true each time you press the key:

``` kerboscript
// This example will print a message whenever you toggle
// the lights, or press the '1' key.

ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  PRINT "No longer paying attention.".
}

WAIT UNTIL FALSE. // Wait forever.  You have to end with Control-C
                  // The trigger will interrupt this waiting when it
                  // notices it should.
```

For either `WHEN` or `ON` triggers, the check to see if it’s time to trigger, and the subsequent run of the statements if they do trigger, interrupts the normal flow of the program. The normal program flow will continue from where it left off, after the trigger finishes its work.

In a sense, a trigger is a bit like a user function you created and then asked the kOS system to please keep running it again and again in the background until it finally says that it fired off. In fact, it *is* implemented much like your own user functions.

If you run the above examples, you will see that they actually only happen once, and then stop happening again. In the ON AG1 example, it will only fire off once, no matter how many times you press the ‘1’ key. More will be covered about how to change that further down.

Warning

Do not make the body of a `WHEN`/`THEN` take a long time to execute. If you attempt to run code that lasts too long in the body of your `WHEN`/`THEN` statement, it will cause the main line code, and all other triggers (WHEN, ON, and cooked steering locks) to be stuck unable to continue until it finishes. You also probably should not make the system execute a `WAIT` command when inside the body of a WHEN/THEN statement.

kOS has a mechanism in place that allows triggers to interrupt mainline code that is stuck in a wait. It does not have a mechanism to go the other way around and have a trigger get interrupted. Triggers are meant to run quickly and finish so the system can get back to the mainline code.

#### Don’t let triggers bog down the code

If you are going to make extensive use of `WHEN`/`THEN` triggers, it’s important to understand more details of how they **work in the kOS CPU**.

Most importantly, be aware that since they get checked again and again in the background, having too many triggers that are “too expensive” can starve your main code of its use of the CPU, and thus slow down your program’s rate of running.

#### By default triggers only run once, but this can be changed

The original intention of the `WHEN` and `ON` triggers was that although they check the condition repeatedly, once the condition is found to be true, they execute the body just once and then stop checking the condition.

They were intended for things like only running a piece of code when you break a threshold altitude, or detect that you’ve landed, etc.

So the default way they behave is that once the body of the trigger happens the first time, the trigger will never be checked again, and is now effectively dead for the rest of the program.

Obviously, that’s probably not the behavior you always want. Sometimes you will want them to keep repeatedly happening, as a frequent background check. One obvious example comes from the `ON AG1` example above. You probably want a program that can keep re-checking to see if the action group button has been hit again and again, not just notice it once and then quit looking for it.

There are two ways to do this - the new (better) way with the `return` statement, and the older way, kept around for backward compatibility, of using the `preserve` keyword.

##### Preserving with `return`

Triggers are essentialy functions that don’t quite look like functions. They are frequently called, but they’re not called *by you*. They’re called by the Kerbal Operating System itself. So you can tell the Kerbal Operating System what your intentions were by simply deciding to return either a false or a true boolean value from the body of the trigger. This tells kOS if you wanted to keep the trigger around or let it get deleted.

- `return true.` to tell kOS to preserve the trigger and keep checking it again next time.

- `return false.` to tell kOS to disable the trigger after this check, and never use it again.

Therefore, if you want to have the `ON AG1` example always respond to the keypress from now on, then change this:

``` kerboscript
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  PRINT "No longer paying attention.".
}
```

To this instead:

``` kerboscript
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  RETURN true.
}
```

Or, for a more complex example, if you want it to only respond to the first 5 times you press the key and then stop after that, you can conditionally decide what return value to use, like so:

``` kerboscript
SET count TO 5.
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  SET count TO count - 1.
  PRINT "I will only pay attention " + count + " more times.".
  if count > 0
    RETURN true. // will keep the trigger alive.
  else
    RETURN false. // will let the trigger die.
}
```

There is an alternate, older syntax you can use to do the same thing, called the **preserve keyword**. You may see it used in a lot of older scripts, but the new way using the `return` keyword is cleaner.

If you never mention either a true or a false return value, the default is to behave as if you had returned false, and delete the trigger. This works because of the sort-of-secret fact that in kOS, all functions return zero if you don’t mention the return value explicitly.

#### They don’t last past the end of the program

A `WHEN`/`THEN` or `ON` trigger gets removed when the program that created it exits, even if it has not occurred yet.

### **PRESERVE**

`PRESERVE` is a command keyword that is only valid inside of `WHEN`/`THEN` and `ON` code blocks.

When a `WHEN`/`THEN` or `ON` condition is triggered, the default behavior is to execute the code block body exactly once and only once, and then the trigger condition is removed and the trigger will never occur again.

To alter this, a new ability was added in kOS 0.19.3 and above to have triggers simply **return a true or false value** to determine if they wish to be preserved.

But prior to kOS 0.19.3, the only way to do it in kerboscript was with the `PRESERVE` keyword, which will likely remain in kerboscript for quite some time because it has a lot of backward compatibility legacy.

If you execute the `PRESERVE` command anywhere within the body of a trigger, it tells kOS that you wish the trigger to remain present and not get deleted. Choosing not to execute it, and just letting the execution fall through to the bottom of the body, has the default behavior of causing the trigger to get deleted.

For example, this:

``` kerboscript
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  RETURN true.
}
```

could also be expressed this way:

``` kerboscript
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  PRESERVE.
}
```

And this:

``` kerboscript
SET count TO 5.
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  SET count TO count - 1.
  PRINT "I will only pay attention " + count + " more times.".
  if count > 0
    RETURN true. // will keep the trigger alive.
  else
    RETURN false. // will let the trigger die.
}
```

could also be expressed this way:

``` kerboscript
SET count TO 5.
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  SET count TO count - 1.
  PRINT "I will only pay attention " + count + " more times.".
  if count > 0
    PRESERVE.
}
```

Also note that unlike using `RETURN`, the `PRESERVE` statement doesn’t actually cause the trigger to abort and return at that point. It just sets a flag for what the intended return value will be, without actually returning yet. Therefore it doesn’t actually matter where within the block of code it happens, it has the same effect.

this:

``` kerboscript
ON AG1 {
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
  PRESERVE.
}
```

has the same effect as this:

``` kerboscript
ON AG1 {
  PRESERVE. // <-- Doesn't matter where you PRESERVE within the body.
  PRINT "You pressed '1', causing action group 1 to toggle.".
  PRINT "Action group 1 is now " + AG1.
}
```

(If you attempt to BOTH execute `PRESERVE.` *and* provide a `RETURN false.` statement that contradicts it, the `RETURN` statement will end up overriding the effect of the `PRESERVE`.)


## Variables & Statements

- **DECLARE .. TO/IS**

  - **What it does:**

  - **Allowed Syntax:**

  - **See Scoping:**

  - **Initializer required in DECLARE**

- **DECLARE PARAMETER**

  - **Optional Parameters (defaulted parameters)**

- **SET**

- **UNSET**

- **DEFINED**

  - **Difference between SET and DECLARE LOCAL and DECLARE GLOBAL**

  - **When to use GLOBAL**

- **LOCK**

  - **Calling a LOCK that was created in another file**

  - **Local lock**

- **TOGGLE**

- **ON**

- **OFF**

- **Clobbering Built-in names:**

  - **@CLOBBERBUILTINS directive**

  - **Changing @CLOBBERBUILTINS globally in CONFIG**

- **Scoping terms**

- **Scoping syntax**

  - **Presumed defaults**

  - **Explicit scoping keywords**

  - **Explicit Scoping required for @lazyglobal off**

  - **Scoping and Triggers:**

  - **@LAZYGLOBAL directive**

### **DECLARE .. TO/IS**

#### **What it does:**

Declares a variable, explicitly or implicitly defining what scope it has, and gives it an initial value.

#### **Allowed Syntax:**

##### All the following are legal “declare” statements:

The following alternate versions have identical meaning to each other:

> - `DECLARE` *identifier* `TO` *expression* *dot*
>
> - `DECLARE` *identifier* `IS` *expression* *dot*
>
> - `DECLARE` `LOCAL` *identifier* `TO` *expression* *dot*
>
> - `DECLARE` `LOCAL` *identifier* `IS` *expression* *dot*
>
> - `LOCAL` *identifier* `TO` *expression* *dot*
>
> - `LOCAL` *identifier* `IS` *expression* *dot*

The following alternate versions have identical meaning to each other:

> - `DECLARE` `GLOBAL` *identifier* `TO` *expression* *dot*
>
> - `DECLARE` `GLOBAL` *identifier* `IS` *expression* *dot*
>
> - `GLOBAL` *identifier* `TO` *expression* *dot*
>
> - `GLOBAL` *identifier* `IS` *expression* *dot*

Warning

New in version 0.17: \*\* BREAKING CHANGE: \*\* The meaning, and syntax, of this statement changed considerably in this update. Prior to this version, DECLARE always created global variables no matter where it appeared in the script. See ‘initializer required’ below.

Warning

New in version 1.5: \*\* BREAKING CHANGE: \*\* Previously the outermost level of a program file was the global scope. Now each file has its own scope and the outermost level is still nested “one scope inside” the global scope. You now only get global variables when you explicitly declare a variable as global, or when you rely on the lazyglobal system to make them for you.

##### Detailed Description of the syntax:

> - The statement must begin with either the word `DECLARE`, `LOCAL`, or `GLOBAL`. If it begins with the word `DECLARE` it may optionally also contain the word `LOCAL` or `GLOBAL` afterward. *Note that if neither* `GLOBAL` *nor* `LOCAL` *is used, the behavior of* `LOCAL` *will be assumed implicitly. Therefore* `DECLARE LOCAL` *and just* `DECLARE` *and just* `LOCAL` *mean the same thing.*
>
> - After that it must contain an identifier.
>
> - After that it must contain either the word `TO` or the word `IS`, which mean the same thing here.
>
> - After that it must contain some expression for the initial starting value of the variable.
>
> - After that it must contain a dot (“period”), like all commands in Kerboscript.
>
> ``` kerboscript
> // These all do the exact same thing - make a local variable:
> DECLARE X TO 1. // assumes local when unspecified.
> LOCAL X IS 1.
> DECLARE LOCAL X IS 1.
>
> // These do the exact same thing - make a global variable:
> GLOBAL X IS 1.
> DECLARE GLOBAL X IS 1.
> ```

If neither the scope word `GLOBAL` nor the scope word `LOCAL` appear, a declare statement assumes `LOCAL` by default.

Any variable declared with `DECLARE`, `DECLARE LOCAL`, or `LOCAL` will only exist inside the code block section it was created in. After that code block is finished, the variable will no longer exist.

It is also possible to declare multiple variables in a single `DECLARE` statement, separated by commas, as shown below:

``` kerboscript
// These all do the exact same thing - make local variables:
DECLARE A IS 5, B TO 1, C TO "O".
LOCAL A IS 5, B TO 1, C TO "O".
DECLARE LOCAL A IS 5, B TO 1, C TO "O".

// These do the exact same thing - make global variables:
GLOBAL A IS 5, B TO 1, C TO "O".
DECLARE GLOBAL A IS 5, B TO 1, C TO "O".
```

#### **See Scoping:**

> If you don’t know what the terms “global” or “local” mean, it’s important to read the **section below about scoping.**

Note

It is implied that the outermost scope of a program file is also a local scope, as if the entire program file had been wrapped inside an invisible set of curly braces. Note that GLOBAL variables are not only shared between functions of your script, but also can be seen by other programs you run from the current program, and visa versa. But local variables you make at the outermost scope of a file won’t be.

Alternatively, a variable can be implicitly declared by any `SET` or `LOCK` statement, however doing so causes the variable to always have global scope. **The only way to make a variable be local instead of global is to declare it explicitly with one of these DECLARE statements**.

Note

**Terminology: “declare statement”**: Note that the documentation will often refer to the phrase “declare statement” even when referring to a statement in which the optional keyword “declare” was left off. A statement such as `LOCAL X IS 1.` Will still be referred to as a “declare statement”, even though the word “declare” never explicitly appeared in it.

#### **Initializer required in DECLARE**

Note

New in version 0.17: The syntax without the initializer, looking like so:

> ``` kerboscript
> DECLARE x. // no initializer like "TO 1."
> ```
>
> is **no longer legal syntax**.

Kerboscript now requires the use of the initializer clause (the “TO” keyword) after the identifier name so as to make it impossible for there to exist any uninitialized variables in a script.

### **DECLARE PARAMETER**

If you put this statement in the main part of your script, it declares variables to be used as a parameter that can be passed in using the `RUN` command.

If you put this statement inside of a **Function body**, then it declares variables to be used as a parameter that can be passed in to that function when calling the function.

Just as with a **declare identifier statement**, in a `declare parameter` statement, the actual keyword `declare` need not be used. The word `parameter` may be used alone and that is legal syntax.

Program 1:

``` kerboscript
// This is the contents of program1:
DECLARE PARAMETER X.
PARAMETER Y. // omitting the word "DECLARE" - it still means the same thing.
PRINT "X times Y is " + X*Y.
```

Program 2:

``` kerboscript
// This is the contents of program2, which calls program1:
SET A TO 7.
RUN PROGRAM1( A, A+1 ).
```

The above example would give the output:

    X times Y is 56.

It is also possible to put more than one parameter into a single `DECLARE PARAMETER` statement, separated by commas, as shown below:

``` kerboscript
DECLARE PARAMETER X, Y, CheckFlag.

// Or you could leave "DECLARE" off like so:
PARAMETER X, Y, CheckFlag.
```

Either of the above is exactly equivalent to:

``` kerboscript
PARAMETER X.
PARAMETER Y.
PARAMETER CheckFlag.
```

Note: Unlike normal variables, Parameter variables are always local to the program. When program A calls program B and passes parameters to it, program B can alter their values without affecting the values of the variables in program A.

Caveat  
This is only true if the values are primitive singleton values like numbers or booleans. If the values are Structures like Vectors or Lists, then they do end up behaving as if they were passed by reference, in the usual way that should be familiar to people who have used languages like Java or C# before.

**Illegal to say** `DECLARE GLOBAL PARAMETER` : Because parameters are always local to the location they were declared at, the keyword `GLOBAL` is illegal to use in a `DECLARE PARAMETER` statement.

The `DECLARE PARAMETER` statements can appear anywhere in a program as long as they are in the file at a point earlier than the point at which the parameter is being used. The order the arguments need to be passed in by the caller is the order the `DECLARE PARAMETER` statements appear in the program being called.

#### **Optional Parameters (defaulted parameters)**

If you wish, you may make some of the parameters of a program or a user function optional by defaulting them to a starting value with the `IS` keyword, as follows:

``` kerboscript
// Imagine this is a file called MYPROG

DECLARE PARAMETER P1, P2, P3 is 0, P4 is "cheese".
print P1 + ", " + P2 + ", " + P3 + ", " + P4.


// Imagine this is a different file that runs it:

run MYPROG(1,2).         // prints "1, 2, 0, cheese".
run MYPROG(1,2,3).       // prints "1, 2, 3, cheese".
run MYPROG(1,2,3,"hi").  // prints "1, 2, 3, hi".
runpath(MYPROG,1,2,3,"hi").  // also prints "1, 2, 3, hi".
```

Whenever arguments are missing, the system always makes up the difference by using defaults for the lastmost parameters until the correct number have been padded. (So for example, if you call MYFUNC() above with 3 arguments, it’s the last argument, P4, that gets defaulted, but P3 does not. But if you call it with 2 arguments, both P4 and P3 get defaulted.)

It is illegal to put mandatory (not defaulted) parameters after defaulted ones.

This will not work:

``` kerboscript
DECLARE PARAMETER thisIsOptional is 0,
                  thisIsOptionalToo is 0.
                  thisIsMandatory.
```

Because the optional parameters didn’t come at the end.

##### Default parameters follow short-circuit logic

Remember that if you have an optional parameter with an initializer expression, the expression will not get executed if the calling function had an argument present in that position. The expression only gets executed if the system needed to pad a missing argument.

Note

**Pass By Value**

The following paragraph is important for people familiar with other programming languages. If you are new to programming and don’t understand what it is saying, that’s okay you can ignore it.

At the moment the only kind of parameter supported is a pass-by-value parameter, and pass-by reference parameters don’t exist. Be aware, however, that due to the way kOS is implemented on top of a reference-using object-oriented language (CSharp), if you pass an argument which is a complex aggregate structure (i.e. a Vector, or a List - anything that isn’t just a single scalar, boolean, or string), then the parameters will behave exactly like being passed by reference because all you’re passing is the handle to the object rather than the object itself. This should be familiar behavior to anyone who has written software in Java or C# before.

### **SET**

Sets the value of a variable. Implicitly creates a global variable if it doesn’t already exist, unless **the @lazyglobal off** directive has been given:

``` kerboscript
SET X TO 1.
SET X TO y*2 - 1.
```

This follows the **scoping rules explained below**. If the variable can be found in the current local scope, or any scope higher up, then it won’t be created and instead the existing one will be used.

It is also possible to set the values of multiple variables in a single `SET` statement by separating the assignments with commas, as shown below:

``` kerboscript
SET X TO 1, Y TO 5, S TO "abc".
```

### **UNSET**

Removes a user-defined variable, if one exists with the given name.

> UNSET X. UNSET myvariable.

If there are two variables with the same name, one that is “more local” and one that is “more global”, it will choose the “more local” one to be removed, according to the usual **scoping rules explained below**.

After this is executed, the variable becomes undefined.

`UNSET` cannot be used on a kOS built-in bound variable name, for example “TARGET”, “GEAR”, “THROTTLE”, “STEERING”, etc. It only works variables that your script created.

If `UNSET` does not find a variable to remove, or it fails to remove the variable because it is a built-in name as explained above, then it will NOT generate an error. It will simply quietly move on to the next statement, doing nothing.

### **DEFINED**

``` kerboscript
DEFINED identifier
```

Returns a boolean true or false according to whether or not an identifier is defined in such a way that you can use it from this part of the program. (i.e. is it declared and is it in scope and visible right now):

``` kerboscript
// This part prints 'doesn't exist":
if defined var1 {
  print "var1 exists".
} else {
  print "var1 doesn't exist."
}

local var1 is 0.

// But now it prints that it does exist:
if defined var1 {
  print "var1 exists".
} else {
  print "var1 doesn't exist."
}
```

The DEFINED operator pays attention to all the normal scoping rules described in the **scoping section below**. If an identifier does exist but is not usable from the current scope, it will return false.

Note that DEFINED does not work well on things that are not pure identifiers. for example:

``` kerboscript
print defined var1:suffix1.
```

is going to end up printing “False” because it’s looking for pure identifiers, not complex suffix chains, and there’s no identifier called “var1:suffix1”.

#### **Difference between SET and DECLARE LOCAL and DECLARE GLOBAL**

The following three examples look very similar and you might ask why you’d pick one instead of the other:

``` kerboscript
SET X TO 1.
DECLARE LOCAL X TO 1.
DECLARE GLOBAL X TO 1.
```

They are slightly different, as follows:

`SET X TO 1.` Performs the following activity:

> 1.  Attempt to find an already existing local X. If found, set it to 1.
>
> 2.  Try again for each scoping level outside the current one.
>
> 3.  If and only if it gets all the way out to global scope and it still hasn’t found an X, then create a new X with value 1, and do so at global scope. This behavior is called making a “lazy global”.

`DECLARE LOCAL X TO 1.` Performs the following activity:

> 1.  Immediately make a new X right here at the local-most scope. Set it to 1.

`DECLARE GLOBAL X TO 1.` Performs the following activity:

> 1.  Ignore whether or not there are any existing X’s in a local scope.
>
> 2.  Immediately go all the way to global scope and make a new X there. Set it to 1.

#### **When to use GLOBAL**

You should use a `DECLARE GLOBAL` statement only sparingly. It mostly exists so that a function can store values “in the caller” for the caller to get its hands on. It’s generally a “sloppy” design pattern to use, and it’s much better to keep everything local and only pass back things to the caller as return values.

### **LOCK**

Declares that the identifier will refer to an expression that is always re-evaluated on the fly every time it is used (See also **Flow Control documentation**):

``` kerboscript
SET Y TO 1.
LOCK X TO Y + 1.
PRINT X.    // prints "2"
SET Y TO 2.
PRINT X.    // prints "3"
```

Note that because of how LOCK expressions are in fact implemented as mini functions, they cannot have local scope. A LOCK *always* has global scope.

By default a `LOCK` expression is `GLOBAL` when made. This is necessary for backward compatibility with older scripts that use LOCK STEERING from inside triggers, loops, etc, and expect it to affect the global steering value.

#### **Calling a LOCK that was created in another file**

If you try to call a lock that is declared in another program file you run, it does not work. You can make it work by inserting empty parentheses after the lock name to help give the compiler the hint that you expected x to be a function call (which is what a lock really is):

Change this line:

``` kerboscript
print "x's locked value is " + x.
```

To this instead:

``` kerboscript
print "x's locked value is " + x().
```

and it should work.

#### **Local lock**

You can explicitly make a `LOCK` statement be LOCAL with the `LOCAL` keyword, like so:

`LOCAL LOCK` identifier `TO` expression.

But be aware that doing so with a cooked steering control such as THROTTLE or STEERING will not actually affect your ship. The automated cooked steering control is only reading the GLOBAL locks for these settings.

The purpose of making a LOCAL lock is if you only need to use the value temporarily for the duration of a function call, loop, or if-statement body, and then you don’t care about it anymore after that.

##### Why do I care about a local lock?

You care because in order to make a LOCK work even after the variables it’s using in its expression go out of scope (which is necessary for LOCK STEERING or LOCK THROTTLE to work if done from inside a user function call or trigger body), locks need to preserve a thing called a “closure”. ( **http://en.wikipedia.org/wiki/Closure\_(computer_programming**)

When they do this, it means none of the local variables used in the function body they were declared in truly “go away” from memory. They live on, taking up space until the lock disappears. Making the lock be local tells the computer that it can make the lock disappear when it goes out of scope, and thus it doesn’t need to hold that “closure” around forever.

The tl;dr version: It’s more efficient for memory. If you know for sure that your lock isn’t getting used after your current section of code is over, make it a local lock.

### **TOGGLE**

Toggles a variable between `TRUE` or `FALSE`. If the variable in question starts out as a number, it will be converted to a boolean and then toggled. This is useful for setting action groups, which are activated whenever their values are inverted:

``` kerboscript
TOGGLE AG1. // Fires action group 1.
TOGGLE SAS. // Toggles SAS on or off.
```

This follows the same rules as **SET**, in that if the variable in question doesn’t already exist, it will end up creating it as a global variable.

### **ON**

Sets a variable to `TRUE`. This is useful for the `RCS` and `SAS` bindings:

``` kerboscript
RCS ON.  // Turns on the RCS
```

This follows the same rules as **SET**, in that if the variable in question doesn’t already exist, it will end up creating it as a global variable.

### **OFF**

Sets a variable to `FALSE`. This is useful for the `RCS` and `SAS` bindings:

``` kerboscript
RCS OFF.  // Turns off the RCS
```

This follows the same rules as **SET**, in that if the variable in question doesn’t already exist, it will end up creating it as a global variable.

### **Clobbering Built-in names:**

kOS has several identifiers that are built-in and should never be used by programs for their own variable names and function names. Doing so has the potential to make the built-in things in kOS impossible to use after that. Even if the **scoping masking** would normally differentiate them (making a local variable that only *temporarily* masks a built-in name until the local variable goes out of scope), that can still cause problems in kOS, so it’s easier to just entirely disallow it.

It used to be the case that kOS never checked for this condition, but that caused a lot of confusion and requests for help from users who don’t know why a built-in thing doesn’t work anymore after they overwrote it with their own variable. kOS now enforces a rule where it will complain with an error message if you try to clobber a built-in name with one of your own names.

Warning

New in version 1.4.0.0: \*\* BREAKING CHANGE: \*\* kOS only started enforcing this rule in kOS 1.4.0.0 and up, so old scripts you find on the internet might generate errors because of this new enforcement. See **Config:CLOBBERBUILTINS** or **@CLOBBERBUILTINS** if you wish to disable this check and get the old behavior back.

For example, because kOS has the built-in function **V(x,y,z)**, which makes a vector, you shouldn’t make a user defined function or variable called V. Because kOS has the built-in variable **alt**, you should never make your own variable called `alt`, etc.

Here’s an example of the kind of error message you might get for this error:

``` kerboscript
set altitude to 10.
                ^
Not allowed to SET a name that will clobber or hide the variable called 'ALTITUDE'.
See kOS documentation for CLOBBERBUILTINS for more information.
```

If you get any of these errors, you should edit the script to change the name to something else.

If you can’t do that, and have to use scripts that contain these names that clobber built-ins, then you can re-enable clobbering built-ins using **the @CLOBBERBUILTINS directive** or the **Config:CLOBBERBUILTINS** configuration setting.

#### **@CLOBBERBUILTINS directive**

If you wish to turn off the enforcement that prevents clobbering over the top of built-in names, and allow a scripts to mask a built-in name with a variable of the same name, you can do so on a per-file basis by putting this line at the top of your program files:

``` kerboscript
@CLOBBERBUILTINS on.
```

This is a compiler directive that *MUST* occur at the top of the file, and the only other things that are allowed to preceed it are comments, blanks, and other compiler directives such as **@LAZYGLOBAL**.

This tells kOS to restore the same behavior it had prior to kOS 1.4.0.0. The intended use for this is to make kOS still work with older scripts that may have been written before this enforcement existed.

#### **Changing @CLOBBERBUILTINS globally in CONFIG**

If you don’t want to have to put a `@CLOBBERBUILTINS on.` directive at the top of every program file, you can globally change the behavior for all of kOS by using the config option **Config:CLOBBERBUILTINS**, which is adjustable on KSP’s “Difficulty Options” settings menu under kOS settings, or by directly changing it in a script command.

### **Scoping terms**

What is Scope?  
The term *Scope* simply refers to asking the question “where in the code can this variable be used, and how long does it last before it goes away?” The *scope* of a variable is the section of the program’s code that it “works” within. Any section of the program’s code from which the variable cannot be seen is said to be “out of that variable’s scope”.

Global scope  
The simplest scope is called “global”. Global scope simply means “this variable can be used from anywhere in the program”. If you never use the DECLARE statement, then your variables in Kerboscript will all be in *global scope*. For simple easy scripts used by beginners, this is often enough and you don’t have to read the rest of this topic until you start advancing to more intermediate scripts.

Local Scope  
Kerboscript uses block scoping to keep track of local variable scope. This means you can have variables that are not only local to a function, but are in fact actually local to JUST the current curly-brace block of statements, even if that block of statements is, say, the body of an IF check, or the body of an UNTIL loop. A program file also has its own local scope.

Why limit scope?  
You might be wondering why it’s useful to limit the scope of a variable. Wouldn’t it be easier just to make all variables global? The answer is twofold: (1) Once a program becomes large enough, trying to remember the name of every variable in the program, and having to keep coming up with new names for new variables, can be a large unmanageable chore, especially with programs written by more than one person collaborating together. (2) Even if you can keep track of all that in your head, there’s a certain programming technique known as recursion ( **http://en.wikipedia.org/wiki/Recursion#In_computer_science** ) in which you actually NEED to have local variable scope for the technique to even work at all.

If you need to have variables that only have local scope, either just to keep your code more manageable, or because you literally need local scope to allow for recursive function calls, then you use the `DECLARE LOCAL` statement (or just `LOCAL` for short) to create the variables.

### **Scoping syntax**

#### **Presumed defaults**

The DECLARE keyword and the LOCK keyword have some default presumed scoping behaviors:

`DECLARE` is assumed to always be LOCAL when used with a variable if the words `local` or `global` have been left off. When used with something that is not a variable, the presumed default (whether it’s local versus global) varies depending on what the declared thing is, as described next:

`FUNCTION` **not in curly braces**: Functions that are declared at the outermost file scope, (i.e. outside of any curly braces) and don’t mention `global` or `local` in their declaration behave as if they have the `global` keyword on them. They can be called from any other program after this program has been run.

`FUNCTION` **in curly braces**: Functions that are declared anywhere *inside* of some curly braces and don’t mention `global` or `local` in their declaration behave as if they have the `local` keyword on them. They can only be called from the local scope of those curly braces or deeper.

`PARAMETER` Cannot be anything but LOCAL to the location it’s mentioned. It is an error to attempt to declare a parameter with the GLOBAL keyword.

`LOCK` Is assumed to always be GLOBAL when not otherwise specified. this is necessary to preserve backward compatibility with how cooked controls such as LOCK STEERING and LOCK THROTTLE work.

#### **Explicit scoping keywords**

The `DECLARE`, `FUNCTION`, and `LOCK` commands can be given explicit `GLOBAL` or `LOCAL` keywords to define their intended scoping level (however in the case of functions, `GLOBAL` will be igorned, see above under ‘Presumed defaults’.):

``` kerboscript
//
// These are all synonymous with each other:
//
DECLARE X IS 1.
DECLARE X TO 1.
DECLARE LOCAL X IS 1.
DECLARE LOCAL X TO 1.
LOCAL X IS 1. // 'declare' is implied and optional when scoping words are used
LOCAL X TO 1. // 'declare' is implied and optional when scoping words are used
//
// These are all synonymous with each other:
//
DECLARE GLOBAL X TO 1.
GLOBAL X TO 1. // 'declare' is implied and optional when scoping words are used
GLOBAL X IS 1. // 'declare' is implied and optional when scoping words are used
```

Even when the word ‘DECLARE’ is left off, the statement can still be referred to as a “declare statement”. The word “declare” is implied by the use of LOCAL or GLOBAL and you are allowed to leave it off merely to reduce verbosity.

#### **Explicit Scoping required for @lazyglobal off**

Note that when operating under the **@LAZYGLOBAL OFF** directive the keywords LOCAL and GLOBAL are no longer optional for **declare identifier** statements, and are in fact required. You are not allowed to rely on these presumed defaults when you’ve turned off LAZYGLOBAL. (This only applies to trying to make a variable with **declare identifier to value**, and not to `declare parameter` or `declare function`.)

##### Program files also have an outer local scope

Note that even though program files don’t need an outermost set of curly braces, they still have a local scope. If you put a `DECLARE LOCAL` statement at the outermost scope of the program, outside of any braces, then that variable will only be usable from inside that program file and that program file’s functions.

Examples:

``` kerboscript
GLOBAL x IS 10. // X is now a global variable with value 10,
SET y TO 20. // Y is now a global variable (implicitly) with value 20.
LOCAL z IS 0.  // Z is now local to this file's outer scope. This is
               // not *quite* global because it means other program files
               // can't see it.

SET sum to -1. // sum is now an implicitly made global variable, containing -1.

// This function is declared at the file's outer scope.
// It can be seen and called by other programs after this program is done.
FUNCTION calcAverage {
  PARAMETER inputList.

  LOCAL sum IS 0. // sum is now local to this function's body.
  FOR val IN inputList {
    SET sum TO sum + val.
  }.
  print "Inside calcAverage, sum is " + sum.
  RETURN sum / inputList:LENGTH.
}.

SET testList TO LIST(5,10,15);
print "average is " + calcAverage(testList).
print "but out here where it's global, sum is still " + sum.
```

The above example will print:

    Inside calcAverage, sum is 30
    average is 10
    but out here where it's global, sum is still -1

Thus proving that the variable called SUM inside the function is NOT the same variable as the one called SUM out in the global main code.

##### Nesting

The scoping rules are nested as well. If you attempt to use a variable that doesn’t exist in the local scope, the next scope “outside” it will be used, and if it doesn’t exist there, the next scope “outside” that will be used and so on, all the way up to the global scope. Only if the variable isn’t found at the global scope either will it be implicitly created.

#### **Scoping and Triggers:**

Triggers such as:

> - WHEN \<boolean expression\> THEN { \<statements\> }.

and

> - ON \<any expression\> { \<statements\> }.

Can use local variables in their trigger expressions in thier headers or in the statements of their bodies. The local scope they were declared inside of stays present as part of their “closure”.

Example:

``` kerboscript
FUNCTION future_trigger {
  parameter delay.
  print "I will fire the trigger after " + delay + " seconds.".

  local trigger_time is time:seconds + delay.

  // Note that the variable trigger_time is local here,
  // yet this trigger still works after the function
  // has completed and returned:
  when time:seconds > trigger_time then {
    print "I am now firing the trigger off.".
  }
}
print "Before calling future_trigger(3).".
future_trigger(3).
print "After calling future_trigger(3), now waiting 5 seconds.".
print "You should see the trigger message during this wait.".
wait 5.
print "Done waiting.  Program over.".
```

Note

New in version 1.1.0: In the past, triggers such as WHEN and ON were not able to use local variables in their check condintions. They had to use only global variables in order to be trigger-able after the local scope goes away. Now these triggers preserve their “closure scope” so they can use any local variables.

#### **@LAZYGLOBAL directive**

Often the fact that you can get an implicit global variable declared without intending to can lead to a lot of code maintenance headaches down the road. If you make a typo in a variable name, you end up creating a new variable instead of generating an error. Or you may just forget to mark the variable as local when you intended to.

If you wish to instruct Kerboscript to alter its behavior and disable its normal implicit globals, and instead demand that all variables MUST be explicitly declared and may not use implied lazy scoping, the `@LAZYGLOBAL` compiler directive allows you to do that.

If you place the words:

``` kerboscript
@LAZYGLOBAL OFF.
```

At the start of your program, you will turn off the compiler’s lazy global feature and it will require you to explicitly mention all variables you use in a declaration somewhere (with the exception of the built-in variables such as THROTTLE, STEERING, SHIP, and so on.)

Note

The @LAZYGLOBAL directive does not affect LOCK statements. LOCKS are a special case that define new pseudo-functions when encountered and don’t quite work the same way as SET statements do. Thus even with @LAZYGLOBAL OFF, it’s still possible to make a LOCK statement with a typo in the identifier name and it will still create the new typo’ed lock that way.

##### @LAZYGLOBAL Can only exist at the top of your code.

The @LAZYGLOBAL compile directive is only allowed as the first non-comment thing in the program file. This is because it instructs the compiler to change its default behavior for the duration of the entire file’s compile.

##### @LAZYGLOBAL Makes `LOCAL` and `GLOBAL` mandatory

Normally the keywords `local` and `global` can be left off as optional in declare **identifier** statements. But when you turn LAZYGLOBAL off, the compiler starts requiring them to be explicitly stated for **declare identifier** statements, to force yourself to be clear and explicit about the difference.

For example, this program, which is valid:

``` kerboscript
function foo {print "foo ". }
declare x is 1.

print foo() + x.
```

Starts giving errors when you add @LAZYGLOBAL OFF to the top:

``` kerboscript
@LAZYGLOBAL OFF.
function foo {print "foo ". }
declare x is 1.

print foo() + x.
```

Which you fix by explicitly stating the local keyword, as follows:

``` kerboscript
@LAZYGLOBAL OFF.
function foo {print "foo ". }  // This does not need the 'local' keyword added
declare local x is 1.          // But this does because it is a declare *identifier* statement.
                               // you could have also just said:
                               //     local x is 1.
                               // without the 'declare' keyword.

print foo() + x.
```

If you get in the habit of just writing your **declare identifier** statements like `local x is 1.` or `global x is 1.`, which is probably nicer to read anyway, the issue won’t come up.

##### Longer Example of use

Example:

``` kerboscript
@LAZYGLOBAL off.
global num TO 1.
IF TRUE {
  LOCAL Y IS 2.
  SET num TO num + Y. // This is fine.  num exists already as a global and
                      // you're adding the local Y to it.
  SET nim TO 20. // This typo generates an error.  There is
                 // no such variable "nim" and @LAZYGLOBAL OFF
                 // says not to implicitly make it.
}.
```

Why `LAZYGLOBAL OFF`?  
The rationale behind `LAZYGLOBAL OFF.` is to primarily be used in cases where you’re writing a library of function calls you intend to use elsewhere, and want to be careful not to accidentally make them dependent on globals outside the function itself.

The `@LAZYGLOBAL OFF.` directive is meant to mimic Perl’s `use strict;` directive.

------------------------------------------------------------------------

History:  
Kerboscript began its life as a language in which you never have to declare a variable if you don’t want to. You can just create any variable implicitly by just using it in a SET statement.

There are a variety of programming languages that work like this, such as Perl, JavaScript, and Lua. However, they all share one thing in common - once you want to allow the possibility of having local variables, you have to figure out how this should work with the implicit variable declaration feature.

And all those languages went with the same solution, which Kerboscript now follows as well. Because implicit undeclared variables are intended to be a nice easy way for new users to ease into programming, they should always default to being global so that people who wish to keep programming that way don’t need to understand or deal with scope.


## **KerboScript** User Functions

- **Help for the new user - What is a Function?**

- **DECLARE FUNCTION**

  - **Default varies when local or global are omitted**

- **Using RUN ONCE or RUNONCEPATH**

- **DECLARE PARAMETER**

- **Calling a function**

- **Optional Parameters (parameter defaults)**

  - **Default parameters follow short-circuit logic**

  - **Functions and the terminal interpreter**

  - **Calling a function without parentheses (please don’t)**

  - **Omitting parentheses only works in the same file**

- **LOCAL .. TO**

  - **Initializers are now mandatory for the DECLARE statement**

  - **Difference between declare and set**

- **RETURN**

- **Passing by value**

  - **Important exception to passing by value - structures**

- **Nesting functions inside functions**

- **Recursion**

- **Anonymous functions**

- **User Function Gotchas**

  - **Calling program’s functions from the interpreter**

  - **Inconsistent returns**

  - **Accidentally using globals**

This page covers functions created by you, the user of kerboscript, rather than the built-in functions provided by kOS.

### **Help for the new user - What is a Function?**

> In programming terminology, there is a commonly used feature of many programming languages that works as follows:
>
> - 1.  Create a chunk of program instructions that you don’t intend to execute YET.
>
> - 2.  Later, when executing other parts of the program, do the following:
>
>   > - 1.  Remember the current location in the program.
>   >
>   > - 2.  Jump to the previously created chunk of code from (1) above.
>   >
>   > - 3.  Run the instructions there.
>   >
>   > - 4.  Return to where you remembered from (2.A) and continue from there.
>
> This feature goes by many different names, with slightly different precise meanings: *Subroutines*, *Procedures*, *Functions*, etc. For the purposes of kerboscript, we will refer to all uses of this feature with the term *Function*, whether it *technically* fits the mathematical definition of a “function” or not.

Warning

**Functions created in programs can only be called from programs, not from the interpreter terminal prompt**.

If you attempt to create a function in a program, and then call it from the interactive prompt in the interpreter instead of calling it from inside a program, it will definitely not work properly, but the exact error you get will depend on several “random” factors. This may be fixed later by a later release, but for now, don’t do it. For further explanation, see the section entitled **Functions and the interpreter terminal**.

### **DECLARE FUNCTION**

In kerboscript, you can make your own user functions using the DECLARE FUNCTION command, which has syntax as follows:

> \[`declare`\] \[``` local``|``global ```\] `function` *identifier* `{` *statements* `}` *optional dot (.)*

The statement is called a “declare function” statement even when the optional word “declare” was left off.

``` kerboscript
declare function hi { print "hello". }
declare local function hi { print "hello". }
declare global function hi { print "hello". }
local function hi { print "hello". }
global function hi { print "hello". }
function hi { print "hello". }
```

Example:

``` kerboscript
// Print the string you pass in, in one of the 4 corners
// of the terminal:
//   mode = 1 for upper-left, 2 for upper-right, 3
//          for lower-left, and 4 for lower-right:
//
function print_corner {
  parameter mode.
  parameter text.

  local row is 0.
  local col is 0.

  if mode = 2 or mode = 4 {
    set col to terminal:width - text:length.
  }.
  if mode = 3 or mode = 4 {
    set row to terminal:height - 1.
  }.

  print text at (col, row).
}.

// An example of calling it:

print_corner(4,"That's me in the corner").
```

#### **Default varies when local or global are omitted**

When the explicit `local` or `global` scope keyword is missing, the default that is chosen depends on where the function is declared. If the function was declared in the outermost file scope, it will be assumed to be global. If it was declared inside some braces, it will be assumed to be local to those braces:

``` kerboscript
// f1 behaves as if it was declared global
// because this is the outermost file scope:
function f1 {
   print "I am in f1".
}
if true {
  // f2 behaves as if it was declared local
  // because this is inside some braces ("{","}"):
  function f2 {
   print "I am in f2".
  }
  f2(). // can be called from here.
}
f2(). // This throws an error because f2 was local to the "if true" braces.
```

A declare function command can appear anywhere in a kerboscript program, and once its been “parsed” by the compiler, the function can be called from anywhere in the program that is able to see the function according to the scoping rules.

The best design pattern is probably to create your library of function calls as one or more separate .ks files that contain just function definitions and not much else in them. Then when you “run” the file containing the functions, what you’re really doing is just loading the function definitions into memory so they can be called by other programs. At the top of your main script you can then “run” the other scripts containing the library of functions to get them compiled into memory.

### **Using RUN ONCE or RUNONCEPATH**

If you want to load a library of functions that ALSO perform some initialization mainline code, but you only want the mainline code to execute once when the library is first loaded, rather than every time a subprogram runs your library, then use the ‘once’ keyword with the RUN command, or the RUNONCEPATH command, as follows:

``` kerboscript
// This will run mylib1 3 times, re-running the mainline code in it:`
run mylib1.
run mylib1.
runpath("mylib1"). // just the same thing as 'run mylib1', really.

// This will run mylib2 only one time, ignoring the additional
// instances:
run once mylib2.
run once mylib2. // mylib2 was already run, will not be run again.
runoncepath("mylib2"). // mylib2 was already run, will not be run again.
```

Example: Let’s say you want to have a library that keeps a counter and always returns the next number up every time it’s called. You want it initialized to start with, but not get re-initialized every time another sub-program includes the library in its code. So you have this:

**prog1, which calls counterlib:**

``` kerboscript
// prog1
run once counterlib.

// Get some unique IDs:
print "prog1:      next counter ID = " + counter_next().
print "prog1:      next counter ID = " + counter_next().
print "prog1:      next counter ID = " + counter_next().

run subprogram.
```

**subprogram, which ALSO calls counterlib:**

``` kerboscript
// subprogram
runoncepath("counterlib"). // same as 'run once counterlib.'

print "subprogram: next counter ID = " + counter_next().
print "subprogram: next counter ID = " + counter_next().
print "subprogram: next counter ID = " + counter_next().
```

**counterlib**

``` kerboscript
// init code:
global current_num is 0.

// counter_next()
function counter_next {
   set current_num to current_num + 1.
   return current_num.
}
```

The above example prints this:

    prog1:      next counter ID = 1
    prog1:      next counter ID = 2
    prog1:      next counter ID = 3
    subprogram: next counter ID = 4
    subprogram: next counter ID = 5
    subprogram: next counter ID = 6

whereas, had you used just `run counterlib.` instead of `run once counterlib.`, then it would have printed this:

    prog1:      next counter ID = 1
    prog1:      next counter ID = 2
    prog1:      next counter ID = 3
    subprogram: next counter ID = 1
    subprogram: next counter ID = 2
    subprogram: next counter ID = 3

because `subprogram` would have run the mainline code `global current_num is 0` again when it was run inside `subprogram`.

### **DECLARE PARAMETER**

If your function expects to have parameters passed into it, you can use the **DECLARE PARAMETER** command to do so. This is the same command as is used to declare parameters for running a whole script. By putting a DECLARE PARAMETER statement inside a function, you tell the kerboscript compiler that you want the parameter to be for that function, not for the whole script.

An example of using `declare parameter` can be seen in the example above, where it is used for the `mode` and `text` parameters.

(Again, even when the word ‘declare’ is missing, we still call them ‘declare parameter’ commands.)

### **Calling a function**

To call a function you created, you call it the same way you call a built-in function, by putting a pair of parentheses to the right of it, as shown here:

``` kerboscript
function example_function {
  print "hello, this is my example.".
}

example_function().
```

If the function takes parameters, then you put them in the parentheses just like when running a program. You can see an example of this above in the previous example where it said:

``` kerboscript
print_corner(4,"That's me in the corner").
```

### **Optional Parameters (parameter defaults)**

If you wish, you may make some of the parameters of a user function optional by defaulting them to a starting value with the `IS` keyword, as follows:

example 1:

``` kerboscript
FUNCTION MYFUNC {
  DECLARE PARAMETER P1, P2, P3 is 0, P4 is "cheese".
  print P1 + ", " + P2 + ", " + P3 + ", " + P4.
}
```

example 2:

``` kerboscript
FUNCTION MYFUNC {
  PARAMETER P1, P2, P3 is 0, P4 is "cheese".

  print P1 + ", " + P2 + ", " + P3 + ", " + P4.
}
```

example 3:

``` kerboscript
FUNCTION MYFUNC {
  PARAMETER P1.
  PARAMETER P2.
  PARAMETER P3 is 0.
  PARAMETER P4 is "cheese".

  print P1 + ", " + P2 + ", " + P3 + ", " + P4.
}
```

In the above examples, all of which are the same, if you call the function with parameter 3 or 4 missing, kOS will assign it the default value mentioned in the `PARAMETER` statement, like in the examples below:

``` kerboscript
MYFUNC(1,2).         // prints "1, 2, 0, cheese".
MYFUNC(1,2,3).       // prints "1, 2, 3, cheese".
MYFUNC(1,2,3,"hi").  // prints "1, 2, 3, hi".
```

Whenever arguments are missing, the system always makes up the difference by using defaults for the lastmost parameters until the correct number have been padded. (So for example, if you call MYFUNC() above with 3 arguments, it’s the last argument, P4, that gets defaulted, but P3 does not. But if you call it with 2 arguments, both P4 and P3 get defaulted.)

It is illegal to put mandatory (not defaulted) parameters after defaulted ones.

This will not work:

``` kerboscript
DECLARE PARAMETER thisIsOptional is 0,
                  thisIsOptionalToo is 0.
                  thisIsMandatory.
```

Because the optional parameters didn’t come at the end.

#### **Default parameters follow short-circuit logic**

Remember that if you have an optional parameter with an initializer expression, the expression will not get executed if the calling function had an argument present in that position. The expression only gets executed if the system needed to pad a missing argument.

#### **Functions and the terminal interpreter**

You **cannot** call functions from the interpreter interactive command line if they were declared inside of script programs. If you do, you will get seemingly “random” errors. The reasons for this are complex, but the short version is because the memory the script files’ pseudo-machine language instructions live in and the memory the interpreter’s pseudo-machine language instructions live in are two different things.

The effect you may see if you attempt this is merely an “Unknown Identifer” error, or worse yet, it may end up jumping into random parts of your code that have nothing to do with the actual function call you’re trying to make.

As a rule of thumb, make sure you only use functions from inside script programs. Don’t try to call them interactively from the interpreter prompt. You will get very strange and (seemingly) inexplicable errors.

In the future we may find a way to fix this problem, but for right now, just don’t do it.

#### **Calling a function without parentheses (please don’t)**

In some cases it is possible to call a function with the parentheses off, as shown below, but this is not recommended:

``` kerboscript
function example_function {
  print "hello, this is my example.".
}

example_function. // please don't do this, even if it works.
```

This is a holdover from the fact that functions and locks are really the same thing, and you need to be able to call a lock without the parentheses for old scripts written prior to kOS version 0.17.0 to continue working.

#### **Omitting parentheses only works in the same file**

One reason to avoid the above technique (of leaving the parentheses off) is that it really only works when you try to call a function that was declared in the same file. If you want to call a *library* function (a function you made for yourself in another file) then it does not work, for complex reason involving the compiler and late-time binding.

### **LOCAL .. TO**

(aka: **local variables**)

Syntax:

- `DECLARE` *identifier* `TO` *expression* *dot*

- `LOCAL` *identifier* `IS` *expression* *dot*

- `DECLARE LOCAL` *identifier* `IS` *expression* *dot*

The above are all the same, although the version that just says `LOCAL identifier IS expr.` is preferred.

Examples:

``` kerboscript
declare x to 5.
local y is 2*x - 1.
declare local halfSpeed to SHIP:VELOCITY:ORBIT:MAG / 2.
```

If your function needs to make a local variable, it can do so using the **DECLARE** command. Whenever the DECLARE command is seen inside a function, the compiler assumes the variable is meant to be local to that function’s block. This also works with recursion. If you recursively call a function again and again, there will be new copies stacked up of all the local variables made with DECLARE, but not of the variables implicitly made global without DECLARE.

An example of using `local` for a local variable can be seen in the example above, where it is used for the `row` and `col` variables.

A more in-depth explanation of kerboscript’s scoping rules and how they work is found **on another page**.

#### **Initializers are now mandatory for the DECLARE statement**

This is now **illegal** syntax:

``` kerboscript
declare x.  // no initial value for x given.
```

Warning

New in version 0.17: **Breaking Change:** The kerboscript from prior versions of kOS did allow you to make `declare` statements without any initializers in them (and in fact you couldn’t provide an initializer for them in prior versions even if you wanted to).

In order to avoid the issue of having uninitialized variables in kerboscript, any declare statement *requires* the use of the initializer clause.

> *This is especially important as kerboscript is a late typing language in which it is impossible for the compiler to choose some implied default initial value for the variable from some language spec. This is because until a value has been assigned into it, the compiler wouldn’t even know what type of default to use - a string, an integer, a floating point number, etc.*

#### **Difference between declare and set**

You may think that:

``` kerboscript
local x is 5.
```

is identical to just not using a declare local statement at all, and just performing `set x to 5.` alone, but it is not. With `declare local` (or just `declare` or just `local`), a NEW variable called `x` will be made at the current local scope, temporarily hiding any existing `x` variables that may otherwise have been reachable in a more global scope. With `set`, if there already is an `x` variable you can use in a different scope higher than this scope, it will be used, and only if it doesn’t exist will a new `x` be made (and that new `x` will be global, not local).

### **RETURN**

`return` *expression(optional)* *dot(mandatory)*

Examples:

``` kerboscript
return 3*x.

return.
```

If your function needs to exit early, and/or if it needs to pass a return value back to the user, you can use the RETURN statement to do so. RETURN accepts an optional argument - the value to pass back to the caller. Note that functions in kerboscript are very weakly typed with late binding. You cannot declare the expected return type for the function, and it’s up to you to ensure that all possible returned values are useful and meaningful.

Example:

``` kerboscript
// Note, in this example, the keyword 'declare' is
// spelled out explicitly.  You can choose to do so
// if you wish.  It's up to you what you aesthetically
// prefer.

// Calculate what component of a vessel's surface
// velocity is Northward:
declare function north_velocity {
  declare parameter which_vessel.

  return VDOT(which_vessel:velocity:surface, which_vessel:north:vector).
}.
```

### **Passing by value**

Parameters to user functions in kerboscript are all pass-by-value, with an important caveat. “Pass by value” means that the function is working on a copy of the variable you passed in, rather than the original variable. This matters when the function tries to change the value of the parameter, as in this example:

``` kerboscript
function embiggen {
  parameter x.

  set x to x + 10.

  print "x has been embiggened to " + x.
}.

set global_val to 30.
print global_val.
embiggen(global_val).
print global_val.
```

The above example will print:

    30
    x has been embiggened to 40
    30

Although the function added 10 to its OWN copy of the parameter, the caller’s copy of the parameter remained unchanged.

#### **Important exception to passing by value - structures**

If the value being sent to the function as its parameter is a complex structure consisting of sub-parts (i.e. if it has suffixes) rather than being a simple single scalar value like a number, then the copy in the function is *really* a copy of the reference pointing to the object, so changes you make in the object really WILL change it, as shown here:

``` kerboscript
function half_vector {
  parameter vec. //vector passed in.

  print "full vector is " + vec.

  set vec:x to vec:x/2.
  set vec:y to vec:y/2.
  set vec:z to vec:z/2.

  print "half vector is " + vec.
}.

set global_vec to V(10,20,30).
half_vector(global_vec).
print "afterward, global_vec is now " + global_vec.
```

This will give the following result:

    full vector is v(10,20,30)
    half vector is v(5,10,15)
    afterward, global_vec is now v(5,10,15)

Because a vector is a suffixed structure, it effectively acts as if it was passed in by reference instead of by value, and so when it was changed in the function, the caller’s original copy is what was being changed.

This may be hard to get used to for new programmers, however experienced programmers who use some modern object-oriented languages will find this behavior very familiar. Only primitives are passed by value. Structures are passed by their reference rather than trying to make a deep copy of the object for the function to use.

*This behavior is inherited from the fact that kerboscript is implemented on top of C#, which is one of several OOP languages that work like this.*

### **Nesting functions inside functions**

You are allowed to make a local function existing inside another function.

This means that the containing function is the only place the nested function can be called from.

Example:

``` kerboscript
function getMean {
  parameter aList.

  function getSum {
    parameter aList. // note, this is a local aList MASKING the other one.

    local sum is 0.
    for num in aList {
      set sum to sum + num.
    }.
    return sum.
  }.

  return getSum(aList) / aList:LENGTH.
}.

set L to LIST().
L:ADD(10).
L:ADD(9).
print "mean average is " + getMean(L).

// The following line will give an error because
// getSum is local inside of getMean, and isn't allowed
// to be called from here:
//
print "getSum is " + getSum(L).
```

### **Recursion**

Recursive algorithms ( **http://en.wikipedia.org/wiki/Recursion#In_computer_science** ) are possible with kerboscript functions, provided you remember to always exclusively use local variables made with a declare statement in the body of the function, and never use global variables for something that you intended to be different per recursive call.

### **Anonymous functions**

You can make **Anonymous functions** in kerboscript by simply leaving off the function keyword and the name of the function, and just using the curly braces (`{`, `}`) around some statements. When the compiler sees a standalone set of curly braces like this being used in the context of an *expression* (rather than as a standalone statement), then it will compile the contents of the braces as a function, meaning that the keywords `parameter` and `return` will work as expected inside them. Then it will leave a **KOSDelegate** of the function behind as the value of the expression, which can then be assigned to a variable, or passed as an argument, etc. The full details of what this means, and how to use it, is **explained elsewhere**.

### **User Function Gotchas**

#### **Calling program’s functions from the interpreter**

As **explained above**, kOS does not support the calling of a function from the interpreter console and if you attempt it you will get very strange and random errors that you might waste a lot of time trying to track down.

#### **Inconsistent returns**

Note that if you sometimes do and sometimes don’t return a value, from the same function, as in the example here:

``` kerboscript
// A badly designed function, with inconsistency
// in whether or not it returns a value:
//
DECLARE FUNCTION foo {
   DECLARE PARAMETER x.
   IF X < 0 {
     RETURN. // no return value.
   } ELSE {
     RETURN "hello". // a string return value
   }
}
```

Then the kerboscript compiler is not clever enough to detect this and warn you about it. However, the internal stack will not get corrupted by this error, as some experienced programmers might expect upon hearing this (because secretly all kerboscript user functions return a value of zero if they never gave an explicit return value, so there’s universally always something to pop off the stack even for the empty return statements.)

In general, it’s still a good idea to make sure that if you *sometimes* return a value from a user function, that you *always* do so in every path through your function.

#### **Accidentally using globals**

It is possible to accidentally create global variables when you didn’t meant to, just because you made a typo.

For example:

``` kerboscript
function mean {
  parameter the_list.
  local sum is 0.

  for item in the_list {
    set dum to sum + item. // typo - said 'dum' instead of 'sum'.
  }.

  return sum / the_list:length.
}.
```

The above example contains a typo that causes a global variable to be made where you didn’t mean to. You wanted to say “sum” but said “dum” and instead of that being an error, kerboscript happily said “okay, well since you’re setting a variable name that doesn’t exist yet, I’ll make it for you implicitly” (and it ends up being a global).

When you are writing libraries of code for yourself to call, this can really be annoying. And it’s a very common problem with “sloppy” declaration languages that allow you to use variable names without declaring them first. Most such languages have provided a way to catch the problem, and allow you to instruct the compiler, “Please don’t let me do that. Please force me to declare everything.”

The way that is done in kerboscript is by using a `@LAZYGLOBAL` compiler directive, **as described here**.

Had the function above been compiled under a `@LAZYGLOBAL off.` compiler directive, the typo would be noticed:

``` kerboscript
@lazyglobal off.

local function mean {
  local parameter the_list.
  local sum is 0.

  for item in the_list {
    set dum to sum + item. // error - 'dum' is an unknown identifier.
  }.

  return sum / the_list:length.
}.
```


## Anonymous Functions (A kind of Delegate)

Note

New in version 1.0.0: The anonymous function feature described on this page did not exist prior to kOS 1.0.0

Contents

- **Overview**

- **Syntax**

- **Passing in to other functions**

- **Lexicon of functions**

### **Overview**

There is a certain kind of **Delegate** in which you don’t need to actually name the function in question, and can just assign it right into a variable *as* a delegate to begin with, or pass it *as* a delegate to another function call.

This is referred to as an **Anonymous Function**.

### **Syntax**

In kerboscript, you can use this ability and it looks like this:

Given any **user function** like so:

``` kerboscript
function my_function_name {
  // ---.
  //    |
  //    |---  The body of the function goes here.
  //    |
  // ---'
}
```

You can make that function into a delegate that can be assigned into a variable, or passed as an argument to another function by simply leaving off the name and the ‘function’ keyword and just using the section in the curly braces by itself, like in this example:

``` kerboscript
set some_variable to {
  // ---.
  //    |
  //    |---  The body of the function goes here.
  //    |
  // ---'
}.   // <-- Note the period ('.') statement terminator is mandatory
     //     here because this is actually an ordinary SET statement.

// some_variable is now a KOSDelegate of this function.
// It can be called just like delegates can, like so:
some_variable().
// or like so:
some_variable:call().
```

### **Passing in to other functions**

Where this is often useful is in passing a small function into another function. Here’s an example. Let’s say you have a function that returns a list of all the **bodies** in your game that fit some criteria that are unspecified until it gets used, like so:

``` kerboscript
function select_bodies {

  // The parameter is expected to be a
  // delegate you can call on a body, that
  // returns true if the body should be
  // included, or false if it shouldn't:
  parameter should_include.

  local all_bodies is LIST().
  local some_bodies is LIST().

  list BODIES in all_bodies.
  for bod in all_bodies {
    if should_include(bod) {
      some_bodies:ADD(bod).
    }
  }
  return some_bodies.
}

// Example of how it could have been used with a traditional named function:
// -------------------------------------------------------------------------
//
// function is_smaller_than_mun {
//   parameter b. return (b:RADIUS < Mun:RADIUS).
// }
//
// local small_bodies is select_bodies( is_smaller_than_mun@ ).

// But we're going to do the same thing using an anonymous function instead:
// -------------------------------------------------------------------------

local small_bodies is select_bodies( { parameter b. return (b:RADIUS < Mun:RADIUS).} ).



print "List of all bodies smaller than Mun is:".
print small_bodies.
```

Anywhere a **Delegate** was expected to be used, you can use an anonymous function in its place instead.

### **Lexicon of functions**

One example of a useful way to use anonymous functions is to create for yourself a collection of delegates:

``` kerboscript
function make_vessel_utilities {
  parameter ves.

  // Create a lexicon of anonymous functions to use on vessel ves:
  //
  return LEXICON(
      "isSmall", {return ves:mass < 50.},
      "isBig", {return ves:mass > 150.},
      "circularEnough", {return ves:obt:eccentricity < 0.1.}
    ).
}

local that_ship_utils is make_vessel_utilities(Vessel("that ship")).

if that_ship_utils["isSmall"]() {
  print "that ship is small".
}

if that_ship_utils["circularEnough"]() {
  print "that ship is circularized".
}
```

Although kerboscript isn’t *entirely* “object oriented”, some kinds of object-oriented ways of thinking can be simulated with techniques like this. Once you have the ability to treat a function as being a piece of data, a lot of possibilities open up.


## Delegates (function references)

Contents

- **Overview**

  - **Syntax: @ symbol**

  - **Omitting :CALL**

  - **Why the ‘@’ sign?**

- **Why?**

- **Anonymous functions**

- **lib_enum in KSLib**

### **Overview**

There are times it would be useful to be able to store, not the result of calling a function, but rather a reference to the function itself without calling it yet. Then you can use this value to call the function later on. Or it would be useful to choose one of several functions you might want to call, store that choice in a variable, so that you can call it multiple times later.

(If you are an experienced programmer, you have probably heard of this feature or a similar feature under one of a number of names, depending on which language you learned it in: “Function pointers”, “Function references”, “Callbacks”, “Delegates”, “Deferred execution”, etc.)

Kerboscript provides this feature with a built-in type called a **KOSDelegate**, which remembers the details needed to be able to call a function later on.

The topic can be a bit confusing to people new to it, but this video by a prolific kOS YouTuber may help:

**CheersKevin’s explanation of delegates**

Note

It’s important to know before going into this explanation, that the feature described here does not work on structure suffixes as of this release of kOS. See the bottom of this page for more details.

#### **Syntax: @ symbol**

To obtain a *delegate* of a function in kOS, you place a single at-sign (`@`) to the right of the function name, where the parentheses and arguments would normally have gone, as shown below:

``` kerboscript
// example function:
function myfunc { parameter a,b. return a+b. }

// example delegate of that function.
// Note the at-sign ('@'):
set aaa to myfunc@.
```

When you do this, you are creating a variable of type **KOSDelegate**, which can be passed around and copied to other variables, sent as an argument to other functions, and so on.

Then you may call the function later on by using the `:call` suffix, and giving it the parameters that `myfunc` would normally have expected, which might look something like this:

``` kerboscript
print aaa:call(1, 2).
```

Here’s the full example:

``` kerboscript
function myfunc {
  parameter a,b.

  return a + b.
}

print myfunc(1, 2). // Prints the number 3, by calling myfunc now.
set aaa to myfunc@. // You don't see any effect just yet from this.
print aaa:call(1, 2).  // Now you see the number 3 printed,
                       // just like calling myfunc directly.
```

#### **Omitting :CALL**

You can call a KOSDelegate without the use of the `:call` suffix, instead just using parentheses directly abutted against the variable name like a normal function call:

``` kerboscript
function testfunc {print "test".}
set del to testfunc@.

// The following two are equivalent:

del:call().
del().
```

#### **Why the ‘@’ sign?**

In Kerboscript, often when you mention a function’s name and don’t provide any empty parentheses, if it’s a function that takes zero arguments, it ends up being called anyway. Thus `set x to myfunc.` ends up doing the same thing as `set x to myfunc().`. It ends up calling the function right now. This is why you must append the `@` (at-sign) symbol to the end of the function name to obtain a delegate of it. It tells the compiler to suppress the normal automatic calling of the function that would have occurred if you had left it bare.

### **Why?**

There are several reasons this feature can be useful. Some experienced programmers will already know them, but here is an example of a useful case as an illustration for people new to programming. Let’s say you wanted to start from a list of numbers, and you wanted to create a subset list of just those numbers which are negative. You might write code to do so like this:

``` kerboscript
// Just a hodgepodge list of numbers to use as an example:
local numlist is LIST(5, 6, 1, 49.1, 10, -2, 0, -12, 50, 0.3, 1.2, -1, 0).

local result is list().
for num in numlist {
  if num < 0 {
    result:add(num).
  }
}
// Now result is the subset list.
```

Okay, but then later let’s say you want to do the same thing, but now you want to get the subset which are integers (no fractional component after the decimal point). Then you might do this:

``` kerboscript
local result is list().
for num in numlist {
  if num = round(num,0) {
    result:add(num).
  }
}
// Now result is the subset list.
```

Okay, but then later let’s say you want to do the same thing, but now you want to get the subset which are even numbers:

``` kerboscript
local result is list().
for num in numlist {
  if mod(num,2) = 0 {
    result:add(num).
  }
}
// Now result is the subset list.
```

So you look at these three cases and think “well, gee, they’re all pretty much the same thing except for what I put in the ‘if’ check. I should probably combine them into one function.” You want to make one function that does essentially this:

``` kerboscript
function make_sublist {
  parameter
    input_list, // Full list to take a subset of.
    check.      // Condition to look for.

  local result is list().
  for num in input_list {
    if check...TO-DO, how do I do this?? {
      result:add(num).
    }
  }
  return result.
}
```

But how do you call it telling it what condition to look for? You’re essentially not trying to pass it a value, but you’re trying to pass it some code for it to run.

And that’s what you would use a delegate for. Here’s the full example that passes in a delegate where you tell it what kind of check you want it to do by giving it a function you want it to call for the boolean check:

``` kerboscript
function make_sublist {
  parameter
    input_list, // Full list to take a subset of.
    check_func. // pass in a delegate that expects 1 number parameter and returns 1 number.

  local result is list().
  for num in input_list {
    if check_func:call(num) {
      result:add(num).
    }
  }
  return result.
}

// Just a hodgepodge list of numbers to use as an example:
local numlist is LIST(5, 6, 1, 49.1, 10, -2, 0, -12, 50, 0.3, 1.2, -1, 0).

function is_neg { parameter n. return (n < 0). }
function is_round { parameter n. return (n = round(n,0)). }
function is_even { parameter n. return (mod(n,2) = 0). }

print "A list of all the negatives:".
print make_sublist(numlist, is_neg@). // note the '@' for a delegate of the function.

print "A list of all the round numbers:".
print make_sublist(numlist, is_round@). // note the '@' for a delegate of the function.

print "A list of all the even numbers:".
print make_sublist(numlist, is_even@). // note the '@' for a delegate of the function.
```

This technique can be chained together to form very powerful operations on collections and enumerations of data. You can start nesting several of these types of function calls inside each other to perform a result, such as “get the average mass of the subset of the subset of the parts on my vessel that are fuel tanks that have oxidizer in them”. There is a style of programming called **Functional programming** in which you are meant to try to think this way about all possible problems you are trying to solve. While Kerboscript is mostly an **imperative programming language**, some limited concepts of functional programming style are possible through the use of these delegates.

### **Anonymous functions**

Kerboscript also allows you to make a Delegate from an **Anonymous function** (see the link for the full description of the syntax and its use), as in this example below:

``` kerboscript
set add_func to { parameter a,b. return a+b. }.
// add_func is now a KOSDelegate of the anonymous function.
```

When using anonymous functions like this, you don’t use the ‘@’ character because an anonymous function already *is* a Delegate to begin with.

It is technically possible, using anonymous functions, to actually make an entire program library out of delegates rather than normal functions.

### **lib_enum in KSLib**

There is a library in the kslib that can be used to perform many data set enumeration operations like the one described in the above section. It was written to be released coinciding with the addition of this feature to Kerboscript. In addition to being useful as a library, it also can serve as a good list of example cases for how you can use this “delegate” feature in your own code. Please have a look at **the lib_enum library in KSLib** to see what it has to offer. It allows you to do things such as sorting a LIST() based on whatever comparison criteria you like, finding the minimum or maximum from a list, transforming all items in the list according to a mapping rule, finding the index of the first hit in a list that matches given criteria, and so on.

## Advanced topics

### Can’t call dead delegates

You might store a KOSDelegate in a global variable. Global varibles continue existing even after all the programs are done and you are back at the terminal interpreter.

This makes it possible to have a (global) variable that contains a KOSDelegate that refers to user program code that no longer exists.

But you can’t actually call that delegate. If you have such a situation, that delegate is referred to as “DEAD” and trying to call it will cause an error. You can test for this with the **KOSDelegate:ISDEAD** suffix.

### Pre-binding arguments with :bind

A **KOSDelegate** allows you to create another KOSDelegate that has some of its parameters bound to some pre-set values, so you then only need to supply the remaining, unbound values when you call it. This allows you to implement certain types of functional programming styles. This is done using the `:bind` suffix of KOSDelegate.

Let’s say you have a function you made that draws a vector arrow from one ship to another, in a color of your choice, that looks like so:

``` kerboscript
function draw_ship_to_ship {
  parameter
    ship1,
    ship2,
    drawColor.

  local vdraw is vecdraw().
  set vdraw:start to ship1:position.
  set vdraw:vec to ship2:position - ship1:position.
  set vdraw:color to drawColor.
  set vdraw:show to true.
  return vdraw.
}
```

You realize that you’ll be using this a lot with the same two ships over and over. You decide to create a variation of this function that already has the two ships hardcoded to begin with, only asking you for the final color parameter.

You can do that with KOSDelegates, using the `:bind` suffix of KOSDelegate, as follows:

``` kerboscript
local draw_delegate is draw_ship_to_ship@.
local draw_a_to_b is draw_delegate:bind(shipA, shipB).

// Then later on you can call it with the first two arguments omitted
// because you pre-loaded them with BIND:

set greenvec to draw_a_to_b(green). // note, only passing 1 arg, the color.
set tanvec to draw_a_to_b( rgb(0.7,0.6,0) ). // note, only passing 1 arg, the color.
set whitevec to draw_a_to_b(white). // note, only passing 1 arg, the color.
```

Note that you can combine the two lines above that looked like this:

``` kerboscript
local draw_delegate is draw_ship_to_ship@.
local draw_a_to_b is draw_delegate:bind(shipA, shipB).
```

into just this:

``` kerboscript
local draw_a_to_b is draw_ship_to_ship@:bind(shipA, shipB).
```

When you use the at-sign(`@`), you are returning an object of type **KOSDelegate** that can be used in-line right in the expression, as demonstrated above.

#### Currying

It is possible to shave off exactly one parameter at a time in a chain of these `:bind` calls. You could do this, for example:

``` kerboscript
// V() is the built-in function that makes a vector of x, y, and z
// components.  You could bind the values one at a time as follows:
local vecx is V@:bind(10). // vecx is now a KOSDelegate hardcoding x to 10 and taking just y and z args
local vecxy is vecx:bind(5).  // vecxy is a KOSDelegate hardcoding x to 10 and y to 5, taking just the z arg
local vecxyz is vecxy:bind(1).  // vecxyz is a KOSDelegate hardcoding x to 10, y to 5, and z to 1, taking no args.
local vec is vecxyz:call(). // makes a V(10, 5, 1).

// The above chain of bindings could have been chained together on one line like so:
local vec is V@:bind(10):bind(5):bind(1):call().
```

The technique of transforming a function that takes many arguments into a nested succession of functions that each only take one argument has a name. It’s called **Currying**. (It’s named after mathematician **Haskell Curry** and has nothing to do with delicious spicy food).

(If anyone reading this is an experienced functional programmer and is thinking, “But `:bind` as described here isn’t currying”, yes, we are aware that this is correct. The KOSDelegate suffix `:bind` is technically not a proper “curry” because it is actually a **partial function application**. and thus doesn’t *require* that you limit it to only one parameter at a time.)

### Closures

Kerboscript `KOSDelegates` of user functions do hold their “closure” information inside themselves. What on earth does that mean? If you haven’t heard this term before, it essentially means that the KOSDelegate “remembers” what the local variables were at the location where it was created. It is possible for the KOSDelegate you make of a function to access the local variables that only that function is allowed to see, even if you call that delegate from a “foreign” location where those variables wouldn’t normally be in **scope**.

## Kinds of Delegate (no suffixes)

Under the hood, kOS handles several different kinds of “functions” and methods that aren’t actually implemented the same way. A `KOSDelegate` attempts to hide the details of these differences from the user, but one difference in particular still stands out. As of kOS version 1.1.5.2, you cannot reliably make a delegate of a suffix just yet. (*This is intended as a future feature though. It’s been put off because it involves decisions that impact the future of the language and which, once made, can’t be changed easily.*)

- You **can** make a delegate of a **user function** implemented in Kerboscript code.

  > ``` kerboscript
  > function mysquarefunc { parameter a. return a*a. }
  > set x to mysquarefunc@.
  > set y to x:call(5). // y is now 25.
  > ```

- You **can** make a delegate of a built-in function provided by kOS itself, provided it isn’t a structure suffix.

  > ``` kerboscript
  > set r to round@.
  > set s to sqrt@.
  > print "square root of 7, to the nearest 2 places is: " + r:call(s:call(7), 2).
  > ```

- You **cannot** make a delegate of a suffix of a structure (*yet?*) in Kerboscript.

  > ``` kerboscript
  > //
  > // WON'T WORK, WILL GIVE ERROR:
  > //
  > set altpos to latlng(10,20):altitudeposition@. // altitudeposition is a suffix of geoposition.
  > print "altpos at altitude 1000 is " + altpos:call(1000).
  > ```

  However, if you like you can make your own user function that is a wrapper around a structure suffix call, and make a delegate of **that**.
