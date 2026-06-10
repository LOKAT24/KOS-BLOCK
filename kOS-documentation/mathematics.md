# Mathematics

## Mathematics and Basic Geometry

- **Basic Math Functions**
  - **Fundamental Constants**
  - **Mathematical Functions**
- **Scalar**
  - **Scalar Syntax**
  - **Operators**
  - **Scientific Notation**
  - **Limitations of Scalars**
- **Vectors**
  - **Creation**
  - **Structure**
  - **Operations and Methods**
- **Directions**
  - **Creation**
  - **Structure**
  - **Operations and Methods**
  - **The Difference Between Vectors and Directions**
- **Geographic Coordinates**
  - **Creation**
  - **Structure**
  - **Example Usage**
- **Reference Frames**
  - **Raw Orientation**
  - **Origin Position**
  - **Converting**


## Basic Math Functions

These functions are built-in for performing basic math operations in kOS.

### Fundamental Constants

There is a bound variable called CONSTANT which contains some basic fundamental constants about the universe that you may find handy in your math operations. Prior to kOS version 0.18, CONSTANT was implemented as a function call, so values were accessed as CONSTANT():PI and the like. This functionality has been retained for backward compatibility, but new code should instead call CONSTANT:PI.

| Identifier  | Description                                         |
|-------------|-----------------------------------------------------|
| `G`         | Newton’s Gravitational Constant.                    |
| `g0`        | gravity acceleration (m/s^2) at sea level on Earth. |
| `E`         | Base of the natural log (Euler’s number)            |
| `PI`        | \\\pi\\                                             |
| `c`         | Speed of light in a vacuum, in m/s.                 |
| `AtmToKPa`  | Conversion constant: Atmospheres to kiloPascals.    |
| `KPaToAtm`  | Conversion constant: kiloPascals to Atmospheres.    |
| `DegToRad`  | Conversion constant: Degrees to Radians.            |
| `RadToDeg`  | Conversion constant: Radians to Degrees.            |
| `Avogadro`  | Avogadro’s Constant                                 |
| `Boltzmann` | Boltzmann’s Constant                                |
| `IdealGas`  | The Ideal Gas Constant                              |

Constant:G  
Newton’s Gravitational Constant that the game’s planetary bodies are implying in their configuration data. (6.67384E-11 as of the last update to these documents).

Note, the stock KSP game never technically records a value for G in its data. kOS derives this value by calculating it based on the Sun’s Mass and its Gravitational Parameter. It is possible for a mod (or perhaps a future release of KSP, if mistakes were made) to define a universe in which Newton’s Gravitational Constant, G, isn’t actually constant at all within that game universe, and instead varies from one sphere of influence to the next. Such a universe would be breaking some laws of physics by a lot, but it is technically possible in the game’s data model. Due to this strange feature in the game’s data model, it is probably safer to always have your scripts use the body’s Mu in your formulas instead of explicitly doing mass\*G to derive it.

Do NOT confuse this with `Constant:g0` below.

Example:

``` kerboscript
PRINT "Gravitational parameter of Kerbin, calculated:".
PRINT constant:G * Kerbin:Mass.
PRINT "Gravitational parameter of Kerbin, hardcoded:".
PRINT Kerbin:Mu.
PRINT "The above two numbers had *better* agree.".
PRINT "If they do not, then your solar system is badly configured.".
```

<!-- -->

Constant:g0  
Standard value the game uses for acceleration due to gravity at sea level on Earth. (9.80655 m/s^2 as of the last update to these documents).

Do NOT confuse this with `Constant:G` above.

The place where this matters the most is in ISP calculations. The rocket equation using ISP contains an inherent conversion from mass to weight that basically means, “what would this mass of fuel have weighed at g0?”. Some kind of official standard value of g0 is needed to use ISP properly to predict how much fuel will be burned in a scenario.

In pretty much any other calculation you do in your kOS scripts, other than when using ISP in the Rocketry Equation, you should probably not use g0 and instead calculate your local gravity more precisely based on your actual radius to the body center. Not only because this is more accurate, but because the g0 you see here is NOT the g0 you would actually have on Kerbin’s sea level. It’s the g0 on Earth, which is what the game’s ISP numbers are using. Kerbin’s sea level g0 is ever so slightly different from Earth’s g0 (but not by much.)

``` kerboscript
PRINT "Gravitational parameter of Kerbin is:".
PRINT constant:G * Kerbin:Mass.
```

<!-- -->

Constant:E  
Natural Log base “e”:

``` kerboscript
PRINT "e^2 is:".
PRINT constant:e ^ 2.
```

<!-- -->

Constant:PI  
Ratio of circumference of a circle to its diameter, 3.14159265…

``` kerboscript
SET diameter to 10.
PRINT "circumference is:".
PRINT constant:pi * diameter.
```

<!-- -->

Constant:C  
Speed of light in a vacuum, in meters per second.

``` kerboscript
SET speed to SHIP:VELOCITY:ORBIT:MAG.
SET percentOfLight to (speed / constant:c) * 100.
PRINT "We're going " + percentOfLight + "% of lightspeed!".
```

Note

In Kerbal Space Program, all physics motion is purely Newtonian. You can go faster than the speed of light provided you have enough delta-V, and no time dilation effects will occur. The universe will behave entirely linearly even at speeds near *c*.

This constant is provided mainly for the benefit of people who are playing with the mod “RemoteTech” installed, who may want to perform calculations about signal delays to hypothetical probes. (Note that if the probe already has a connection, you can **ask Remotetech directly** what the signal delay is.

<!-- -->

Constant:AtmToKPa  
A conversion constant.

If you have a pressure measurement expressed in atmospheres of pressure, you can multiply it by this to get the equivalent in kiloPascals (kiloNewtons per square meter).

``` kerboscript
PRINT "1 atm is:".
PRINT 1 * constant:AtmToKPa + " kPa.".
```

<!-- -->

Constant:KPaToATM  
A conversion constant.

If you have a pressure measurement expressed in kiloPascals (kiloNewtons per square meter), you can multiply it by this to get the equivalent in atmospheres.

``` kerboscript
PRINT "100 kPa is:".
PRINT 100 * constant:KPaToATM + " atmospheres".
```

<!-- -->

Constant:DegToRad  
A conversion constant.

If you have an angle measured in degrees, you can multiply it by this to get the equivalent measure in radians. It is exactly the same thing as saying `constant:pi / 180`, except the result is pre-recorded as a constant number and thus no division is performed at runtime.

``` kerboscript
PRINT "A right angle is:".
PRINT 90 * constant:DegToRad + " radians".
```

<!-- -->

Constant:RadToDeg  
A conversion constant.

If you have an angle measured in radians, you can multiply it by this to get the equivalent measure in degrees. It is exactly the same thing as saying `180 / constant:pi`, except the result is pre-recorded as a constant number and thus no division is performed at runtime.

``` kerboscript
PRINT "A radian is:".
PRINT 1 * constant:RadToDeg + " degrees".
```

<!-- -->

Constant:Avogadro  
Avogadro’s Constant.

This value can be used in calculating atmospheric properties for drag purposes, which can be a rather advanced topic. **(Avogadro’s constant Wikipedia Page)**.

<!-- -->

Constant:Boltzmann  
Boltzmann Constant.

This value can be used in calculating atmospheric properties for drag purposes, which can be a rather advanced topic. **(Boltzmann constant Wikipedia Page)**.

<!-- -->

Constant:IdealGas  
Ideal Gas Constant.

This value can be used in calculating atmospheric properties for drag purposes, which can be a rather advanced topic. **(Ideal Gas Constant Wikipedia Page)**.

### Mathematical Functions

| Function         | Description                               |
|------------------|-------------------------------------------|
| **ABS(a)**       | absolute value                            |
| **CEILING(a)**   | round up                                  |
| **CEILING(a,b)** | round up to nearest place                 |
| **FLOOR(a)**     | round down                                |
| **FLOOR(a,b)**   | round down to nearest place               |
| **LN(a)**        | natural log                               |
| **LOG10(a)**     | log base 10                               |
| **MOD(a,b)**     | modulus                                   |
| **MIN(a,b)**     | return a or b, whichever is lesser.       |
| **MAX(a,b)**     | return a or b, whichever is greater.      |
| **RANDOM()**     | random fractional number between 0 and 1. |
| **RANDOMSEED()** | Start a new random sequence with a seed.  |
| **ROUND(a)**     | round to whole number                     |
| **ROUND(a,b)**   | round to nearest place                    |
| **SQRT(a)**      | square root                               |
| **CHAR(a)**      | character from unicode                    |
| **UNCHAR(a)**    | unicode from character                    |

ABS(a)  
Returns absolute value of input:

``` kerboscript
PRINT ABS(-1). // prints 1
```

<!-- -->

CEILING(a)  
Rounds up to the nearest whole number:

``` kerboscript
PRINT CEILING(1.887). // prints 2
```

<!-- -->

CEILING(a,b)  
Rounds up to the nearest place value:

``` kerboscript
PRINT CEILING(1.887,2). // prints 1.89
```

<!-- -->

FLOOR(a)  
Rounds down to the nearest whole number:

``` kerboscript
PRINT FLOOR(1.887). // prints 1
```

<!-- -->

FLOOR(a,b)  
Rounds down to the nearest place value:

``` kerboscript
PRINT CEILING(1.887,2). // prints 1.88
```

<!-- -->

LN(a)  
Gives the natural log of the provided number:

``` kerboscript
PRINT LN(2). // prints 0.6931471805599453
```

<!-- -->

LOG10(a)  
Gives the log base 10 of the provided number:

``` kerboscript
PRINT LOG10(2). // prints 0.30102999566398114
```

<!-- -->

MOD(a,b)  
Returns remainder from integer division. Keep in mind that it’s not a traditional mathematical Euclidean division where the result is always positive. The result has the same absolute value as mathematical modulo operation but the sign is the same as the sign of dividend:

``` kerboscript
PRINT MOD(21,6). // prints 3
PRINT MOD(-21,6). // prints -3
```

<!-- -->

MIN(a,b)  
Returns The lower of the two values:

``` kerboscript
PRINT MIN(0,100). // prints 0
```

<!-- -->

MAX(a,b)  
Returns The higher of the two values:

``` kerboscript
PRINT MAX(0,100). // prints 100
```

<!-- -->

RANDOM(key)  
Returns the next random floating point number from a random number sequence. The result is always in the range \[0..1\]

This uses what is called a **pseudo-random number generator**.

For basic usage you can leave the `key` parameter off and it works fine, like so:

Example, basic usage:

``` kerboscript
PRINT RANDOM(). //prints a random number
PRINT "Let's roll a 6-sided die 10 times:".
FOR n in range(0,10) {

  // To make RANDOM give you an integer in the range [0..n-1], you do this:
  // floor(n*RANDOM()).

  // So for example : a die giving values from 1 to 6 is like this:
  print (1 + floor(6*RANDOM())).
}
```

The parameter `key` is a string, and it’s used when you want to track separate psuedo-random number sequences by name and have them be deterministically repeatable. *Like other string keys in kOS, this key is case-insensitive.*

- If you leave the parameter `key` off, you get the next number from a default unnamed random number sequencer.

- If you supply the parameter `key`, you get the next number from a named random number sequencer. You can invent however many keys you like and each one is a new random number sequencer. Supplying a key probably only means something if you have previously used **RANDOMSEED(key, seed)**.

The following example is more complex and shows the repeatability of the “random” sequence using seeds. For most simple uses you probably don’t need to bother with this. If words like “random number seed” are confusing, you can probably skip this part and get by just fine with the basic usage shown above. (Explaining how pseudorandom number generators work is a bit beyond this page - check the wikipedia link above to learn more.)

Example, deterministic usage:

``` kerboscript
// create two different random number sequencers, both starting
// with seed 12345 so they should have the same exact values.
RANDOMSEED("sequence1",12345).
RANDOMSEED("sequence2",12345).

PRINT "5 coin flips from SEQUENCE 1:".
FOR n in range(0,5) {
  print choose "heads" if RANDOM("sequence1") < 0.5 else "tails".
}

PRINT "5 coin flips from SEQUENCE 2, which should be the same:".
FOR n in range(0,5) {
  print choose "heads" if RANDOM("sequence2") < 0.5 else "tails".
}

PRINT "5 more coin flips from SEQUENCE 1:".
FOR n in range(0,5) {
  print choose "heads" if RANDOM("sequence1") < 0.5 else "tails".
}

PRINT "5 more coin flips from SEQUENCE 2, which should be the same:".
FOR n in range(0,5) {
  print choose "heads" if RANDOM("sequence2") < 0.5 else "tails".
}
```

<!-- -->

RANDOMSEED(key, seed)  
No Return Value.

Initializes a new random number sequence from a seed, giving it a key name you can use to refer to it in future calls to **RANDOM(key)**

Using this you can make psuedo-random number sequences that can be re-run using the same seed to get the same result a second time.

Parameter `key` is a string - a name you can use to refer to this random series later. Calls to `RANDOMSEED` that use different keys actually cause different new random number sequences to be created that are tracked separately from each other. *Like other string keys in kOS, this key is case-insensitive.*

Parameter `seed` is an integer - an initial value to cause a deterministic series of random numbers to come out of the random function.

Whenever you call `RANDOMSEED(key, seed)`, it starts a new random number sequence using the integer seed you give it, and names that sequence with a string key you can use later to retrive values from that random number sequence.

Example:

``` kerboscript
RANDOMSEED("generator A",1000).
RANDOMSEED("generator B",1000).
PRINT "Generators A and B should emit identical ".
PRINT "sequences because they both started at seed 1000.".
PRINT "3 numbers from Generator A:".
PRINT floor(RANDOM("generator A")*100).
PRINT floor(RANDOM("generator A")*100).
PRINT floor(RANDOM("generator A")*100).
PRINT "3 numbers from Generator B - they should ".
PRINT "be the same as above:".
PRINT floor(RANDOM("generator B")*100).
PRINT floor(RANDOM("generator B")*100).
PRINT floor(RANDOM("generator B")*100).

PRINT "Resetting generator A but not Generator B:".
RANDOMSEED("generator A",1000).

PRINT "3 more numbers from Generator A which got reset".
PRINT "so they should match the first ones again:".
PRINT floor(RANDOM("generator A")*100).
PRINT floor(RANDOM("generator A")*100).
PRINT floor(RANDOM("generator A")*100).
PRINT "3 numbers from Generator B, which didn't get reset:".
PRINT floor(RANDOM("generator B")*100).
PRINT floor(RANDOM("generator B")*100).
PRINT floor(RANDOM("generator B")*100).
```

If you call `RANDOMSEED` using the same key as a key you already used before, it just forgets the previous random number sequence and starts a new one using the new seed. You can use this to reset the sequence.

<!-- -->

ROUND(a)  
Rounds to the nearest whole number:

``` kerboscript
PRINT ROUND(1.887). // prints 2
```

<!-- -->

ROUND(a,b)  
Rounds to the nearest place value:

``` kerboscript
PRINT ROUND(1.887,2). // prints 1.89
```

<!-- -->

SQRT(a)  
Returns square root:

``` kerboscript
PRINT SQRT(7.89). // prints 2.80891438103763
```

<!-- -->

CHAR(a)  
Parameters  
- **a** – (number)

Returns  
(string) single-character string containing the unicode character specified

``` kerboscript
PRINT CHAR(34) + "Apples" + CHAR(34). // prints "Apples"
```

<!-- -->

UNCHAR(a)  
Parameters  
- **a** – (string)

Returns  
(number) unicode number representing the character specified

``` kerboscript
PRINT UNCHAR("A"). // prints 65
```

#### Trigonometric Functions

| Function         |
|------------------|
| **SIN(a)**       |
| **COS(a)**       |
| **TAN(a)**       |
| **ARCSIN(x)**    |
| **ARCCOS(x)**    |
| **ARCTAN(x)**    |
| **ARCTAN2(y,x)** |

SIN(a)  
Parameters  
- **a** – (deg) angle

Returns  
sine of the angle

``` kerboscript
PRINT SIN(6). // prints 0.10452846326
```

<!-- -->

COS(a)  
Parameters  
- **a** – (deg) angle

Returns  
cosine of the angle

``` kerboscript
PRINT COS(6). // prints 0.99452189536
```

<!-- -->

TAN(a)  
Parameters  
- **a** – (deg) angle

Returns  
tangent of the angle

``` kerboscript
PRINT TAN(6). // prints 0.10510423526
```

<!-- -->

ARCSIN(x)  
Parameters  
- **x** – (**Scalar**)

Returns  
(deg) angle whose sine is x

``` kerboscript
PRINT ARCSIN(0.67). // prints 42.0670648
```

<!-- -->

ARCCOS(x)  
Parameters  
- **x** – (**Scalar**)

Returns  
(deg) angle whose cosine is x

``` kerboscript
PRINT ARCCOS(0.67). // prints 47.9329352
```

<!-- -->

ARCTAN(x)  
Parameters  
- **x** – (**Scalar**)

Returns  
(deg) angle whose tangent is x

``` kerboscript
PRINT ARCTAN(0.67). // prints 33.8220852
```

<!-- -->

ARCTAN2(y,x)  
Parameters  
- **y** – (**Scalar**)

- **x** – (**Scalar**)

Returns  
(deg) angle whose tangent is \\\frac{y}{x}\\

``` kerboscript
PRINT ARCTAN2(0.67, 0.89). // prints 36.9727625
```

The two parameters resolve ambiguities when taking the arctangent. See the **wikipedia page about atan2** for more details.


## Scalar

*structure* Scalar  
|  |
|----|
| (Scalar values have no suffixes other than the ones inherited from **Structure**.) |

**Members** {#id3 .docutils .align-default}

A Scalar value is the kind the system gives you whenever you are working with a number of some sort which, unlike with a **Vector**, does not have a pointing orientation in 3D space.

In other words, it’s just a number. A plain, no-frills, ordinary number.

Experienced programmers will be aware of the concept of there being different kinds of number depending on what you want to do with it. There’s “integer” versus “floating point” versus “fixed point”, and theres single-precision, double-precision and so on.

kOS tries to be friendly to the new person just playing around with simple programming without a lot of expertise, and to that end, the difference between these types is abstracted away as much as possible.

### Scalar Syntax

Scalar numbers are allowed to be represented in any number of ways, both in the source code and in strings passed in to the `String:TOSCALAR` method.

Underscores are allowed as visual spacers provided you don’t lead with an underscore. The purpose of the underscores is to group numbers apart, similar to how some cultures use a comma in numbers like ‘1,234,567’ (and others use a dot). There is no enforcement of rules for where you can and cannot put the underscores for grouping. kerboscript just strips them out and ignores them anyway:

``` kerboscript
// These are all the same number, shown different ways:
1234567
1_234_567
1_2__3456_7
```

One decimal point is allowed to show fractional parts, but you must lead with a digit, even it’s just to say “0.”:

``` kerboscript
1234
12.34
.1234
0.1234
0.123_4 // underscore ignored.
```

You may use scientific notation (with an ‘e’ and an optional sign, and a string of digits) to shift the decimal place:

``` kerboscript
123.4e4   // = 1234000
1.234e+4  // = 12340
1.234e-14  // = 0.00000000000001234
123_456.78e-4  // = 12.345678  (note, again, the ignored underscore)
```

### Operators

The following basic arithmetic operators are defined when both `a` and `b` are scalars:

|                 |                                 |
|-----------------|---------------------------------|
| `a ^ b`         | exponent: `a` to the power `b`  |
| `-a`            | negative of `a`                 |
| `a * b` `a / b` | muiltiply or divide two numbers |
| `a + b` `a - b` | add or subtract two numbers     |

The order of operations is in the order of the table listing above. For example, multiplication and division happen before subtraction and addition.

### Scientific Notation

You can specify a number using scientific notation using the letter `e`, as shown:

``` kerboscript
set x to 1.23e5.
print x.  // prints 123000
set x to 1.23e-5.
print x.  // prints 0.0000123
```

### Limitations of Scalars

The implementation of Scalars can currently only store values that fit the following criteria:

#### The value is a *real number*

Or “What the heck does ‘attempted to push NaN onto the stack’ mean?”.

kOS does not have a numeric type designed to deal with *imaginary numbers* or *complex numbers*. Therefore, for example, if you attempted to perform `sqrt(-4)`, you would get a “NaN error”, rather than the imaginary number `2i`. “NaN” stands for “Not a Number” and it means the system is incapable of storing the correct answer. Another example of where you will get a “NaN error” is if you attempt to perform `arcsin(1.01)`, since there is no such thing as the angle that gives a sine of 1.01.

#### The value must be a *rational number*

When you ask kOS to tell you `constant:pi`, you are technically not getting the *actual* correct value. Instead you are getting a rational number approximation that is accurate to about 15 decimal places. In kOS, scalar values cannot store irrational numbers.

#### The larger the magnitude, the less the precision

For example, while it *is* possible to store exactly the number `99.001`, it is not possible to store exactly the number `999999999999999.001`, even though both numbers are only precise up to the thousandths place.

If you attempt to `set x to 999999999999999.001.` and then `print x.`, you’ll find that the value you get back has been rounded off a bit.

In a nutshell, what really matters is how many significant digits there are, not how many places after the decimal point. You can’t have more than roughly 15 significant decimal digits. (It’s not exactly 15 because of differences between binary and decimal counting, but that gives you a rough estimate.)


## Vectors

Contents

- **Creation**

- **Structure**

- **Operations and Methods**

### **Creation**

V(x,y,z)  
Parameters  
- **x** – (scalar) \\x\\ coordinate

- **y** – (scalar) \\y\\ coordinate

- **z** – (scalar) \\z\\ coordinate

Returns  
**Vector**

This creates a new vector from 3 components in \\(x,y,z)\\:

``` kerboscript
SET vec TO V(x,y,z).
```

Here, a new **Vector** called `vec` is created . The object **Vector** represents a **three-dimensional euclidean vector** To deeply understand most vectors in kOS, you have to understand a bit about the **underlying coordinate system of KSP**. If you are having trouble making sense of the direction the axes point in, go read that page.

Note

Remember that the XYZ grid in Kerbal Space Program uses a **left-handed** coordinate system.

### **Structure**

*structure* Vector  
| Suffix           | Type          | Get | Set |
|------------------|---------------|-----|-----|
| **X**            | **Scalar**    | yes | yes |
| **Y**            | **Scalar**    | yes | yes |
| **Z**            | **Scalar**    | yes | yes |
| **MAG**          | **Scalar**    | yes | yes |
| **NORMALIZED**   | **Vector**    | yes | no  |
| **SQRMAGNITUDE** | **Scalar**    | yes | no  |
| **DIRECTION**    | **Direction** | yes | yes |
| **VEC**          | **Vector**    | yes | no  |

**Members** {#id3 .colwidths-given .docutils .align-default}

Note

This type is serializable.

Vector:X  
Type  
**Scalar**

Access  
Get/Set

The \\x\\ component of the vector.

<!-- -->

Vector:Y  
Type  
**Scalar**

Access  
Get/Set

The \\y\\ component of the vector.

<!-- -->

Vector:Z  
Type  
**Scalar**

Access  
Get/Set

The \\z\\ component of the vector.

<!-- -->

Vector:MAG  
Type  
**Scalar**

Access  
Get/Set

The magnitude of the vector, as a scalar number, by the Pythagorean Theorem.

<!-- -->

Vector:NORMALIZED  
Type  
**Vector**

Access  
Get only

This creates a unit vector pointing in the same direction as this vector. This is the same effect as multiplying the vector by the scalar `1 / vec:MAG`.

<!-- -->

Vector:SQRMAGNITUDE  
Type  
**Scalar**

Access  
Get only

The magnitude of the vector, squared. Use instead of `vec:MAG^2` if you need to square of the magnitude as this skips the step in the Pythagorean formula where you take the square root in the first place. Taking the square root and then squaring that would introduce floating point error needlessly.

<!-- -->

Vector:DIRECTION  
Type  
**Direction**

Access  
Get/Set

GET:  
The vector rendered into a **Direction** (see **note in the Directions documentation** about information loss when doing this).

SET:  
Tells the vector to keep its magnitude as it is but point in a new direction, adjusting its \\(x,y,z)\\ numbers accordingly.

<!-- -->

Vector:VEC  
Type  
**Vector**

Access  
Get only

This is a suffix that creates a *COPY* of this vector. Useful if you want to copy a vector and then change the copy. Normally if you `SET v2 TO v1`, then `v1` and `v2` are two names for the same vector and changing one would change the other.

### **Operations and Methods**

| Method / Operator | Return Type |
|----|----|
| **\* (asterisk)** | **Scalar** or **Vector** |
| **+ (plus)** | **Vector** |
| **- (minus)** | **Vector** |
| **- (unary)** | **Vector** |
| **VDOT**, **VECTORDOTPRODUCT**, **\* (asterisk)** | **Scalar** |
| **VCRS**, **VECTORCROSSPRODUCT** | **Vector** |
| **VANG**, **VECTORANGLE** | **Scalar** (deg) |
| **VXCL**, **VECTOREXCLUDE** | **Vector** |

\*  
**Scalar multiplication** or **dot product** of two `Vectors`. See also **VECTORDOTPRODUCT**:

``` kerboscript
SET a TO 2.
SET vec1 TO V(1,2,3).
SET vec2 TO V(2,3,4).
PRINT a * vec1.     // prints: V(2,4,6)
PRINT vec1 * vec2.  // prints: 20
```

Note that the *unary* minus operator is really a multiplication of the vector by a scalar of (-1):

``` kerboscript
PRINT -vec1.     // these two both print the
PRINT (-1)*vec1. // exact same thing.
```

<!-- -->

+, -  
**Adding** and **subtracting** a **Vector** with another **Vector**:

``` kerboscript
SET a TO 2.
SET vec1 TO V(1,2,3).
SET vec2 TO V(2,3,4).
PRINT vec1 + vec2.  // prints: V(3,5,7)
PRINT vec2 - vec1.  // prints: V(1,1,1)
```

Note that the *unary* minus operator is the same thing as multiplying the vector by a scalar of (-1), and is not technically an addition or subtraction operator:

``` kerboscript
// These two both print the same exact thing:
PRINT -vec1.
PRINT (-1)*vec1.
```

<!-- -->

VDOT(v1,v2)  
Same as **VECTORDOTPRODUCT(v1,v2)** and **v1 \* v2**.

<!-- -->

VECTORDOTPRODUCT(v1,v2)  
Parameters  
- **v1** – (**Vector**)

- **v2** – (**Vector**)

Returns  
The **vector dot-product**

Return type  
**Scalar**

This is the **dot product** of two vectors returning a scalar number. This is the same as **v1 \* v2**:

``` kerboscript
SET vec1 TO V(1,2,3).
SET vec2 TO V(2,3,4).

// These are different ways to perform the same operation.
// All of them will print the value: 20
// -------------------------------------------------------
PRINT VDOT(vec1, vec2).
PRINT VECTORDOTPRODUCT(vec1, vec2).
PRINT vec1 * vec2. // multiplication of two vectors with asterisk "*" performs a VDOT().
```

<!-- -->

VCRS(v1,v2)  
Same as **VECTORCROSSPRODUCT(v1,v2)**

<!-- -->

VECTORCROSSPRODUCT(v1,v2)  
Parameters  
- **v1** – (**Vector**)

- **v2** – (**Vector**)

Returns  
The **vector cross-product**

Return type  
**Vector**

The vector **cross product** of two vectors in the order `(v1,v2)` returning a new Vector:

``` kerboscript
SET vec1 TO V(1,2,3).
SET vec2 TO V(2,3,4).

// These will both print: V(-1,2,-1)
PRINT VCRS(vec1, vec2).
PRINT VECTORCROSSPRODUCT(vec1, vec2).
```

When visualizing the direction that a vector cross product will point, remember that KSP is using a **left-handed** coordinate system, and this means a cross-product of two vectors will point in the opposite direction of what it would had KSP been using a right-handed coordinate system.

<!-- -->

VANG(v1,v2)  
Same as **VECTORANGLE(v1,v2)**.

<!-- -->

VECTORANGLE(v1,v2)  
Parameters  
- **v1** – (**Vector**)

- **v2** – (**Vector**)

Returns  
Angle between two vectors

Return type  
**Scalar**

This returns the angle between v1 and v2. It is the same result as:

\\\arccos\left( \frac{ \vec{v_1}\cdot\vec{v_2} }{ \left\|\vec{v_1}\right\|\cdot\left\|\vec{v_2}\right\| } \right)\\

or in **KerboScript**:

``` kerboscript
arccos( (VDOT(v1,v2) / (v1:MAG * v2:MAG) ) )
```

<!-- -->

VXCL(v1,v2)  
Same as **VECTOREXCLUDE(v1,v2)**

<!-- -->

VECTOREXCLUDE(v1,v2)  
This is a vector, `v2` with all of `v1` excluded from it. In other words, the projection of `v2` onto the plane that is normal to `v1`.

Some examples of using the **Vector** object:

``` kerboscript
// initializes a vector with x=100, y=5, z=0
SET varname TO V(100,5,0).

varname:X.    // Returns 100.
V(100,5,0):Y. // Returns 5.
V(100,5,0):Z. // Returns 0.

// Returns the magnitude of the vector
varname:MAG.

// Changes x coordinate value to 111.
SET varname:X TO 111.

// Lengthen or shorten vector to make its magnitude 10.
SET varname:MAG to 10.

// get vector pointing opposite to surface velocity.
SET retroSurf to (-1)*velocity:surface.

// use cross product to find normal to the orbit plane.
SET norm to VCRS(velocity:orbit, ship:body:position).
```


## Directions

Contents

- **Creation**

- **Structure**

- **Operations and Methods**

- **The Difference Between Vectors and Directions**

**Direction** objects represent a rotation starting from an initial point in **KSP**’s coordinate system where the initial state was looking down the \\+z\\ axis, with the camera “up” being the \\+y\\ axis. This exists primarily to enable automated steering.

In your thinking, you can largely think of Directions as being Rotations and Rotations as being Directions. The two concepts can be used interchangeably. Used on its own to steer by, a rotation from the default XYZ axes of the universe into a new rotation does in fact provide an absolute direction, thus the name Direction for these objects even though in reality they are just Rotations. It’s important to know that Directions are just rotations because you can use them to modify other directions or vectors.

Note

When dealing with Directions (which are Rotations) in kOS, it is important to remember that KSP uses a **left-handed** coordinate system. This affects the convention of which rotation direction is positive when calculating angles.

### **Creation**

| Method | Description |
|----|----|
| **R(pitch,yaw,roll)** | Euler rotation |
| **Q(x,y,z,rot)** | Quaternion |
| **HEADING(dir,pitch,roll)** | Compass heading |
| **LOOKDIRUP(lookAt,lookUp)** | Looking along vector *lookAt*, rolled so that *lookUp* is upward. |
| **ANGLEAXIS(degrees,axisVector)** | A rotation that would rotate the universe around an axis |
| **ROTATEFROMTO(fromVec,toVec)** | A rotation that would go from vectors fromVec to toVec |
| **FACING** | From SHIP or TARGET |
| **UP** | From SHIP |
| **PROGRADE, etc.** | From SHIP, TARGET or BODY |

R(pitch,yaw,roll)  
A **Direction** can be created out of a Euler Rotation, indicated with the **R()** function, as shown below where the `pitch`, `yaw` and `roll` values are in degrees:

``` kerboscript
SET myDir TO R( a, b, c ).
```

<!-- -->

Q(x,y,z,rot)  
A **Direction** can also be created out of a *Quaternion* tuple, indicated with the **Q()** function, passing it the x, y, z, w values of the Quaternion. **The concept of a Quaternion** uses complex numbers and is beyond the scope of the kOS documentation, which is meant to be simple to understand. It is best to not use the Q() function unless Quaternions are something you already understand.

``` kerboscript
SET myDir TO Q( x, y, z, w ).
```

<!-- -->

HEADING(dir,pitch,roll)  
A **Direction** can be created out of a **HEADING()** function. The first parameter is the compass heading, and the second parameter is the pitch above the horizon:

``` kerboscript
SET myDir TO HEADING(degreesFromNorth, pitchAboveHorizon).
```

The third parameter, *roll*, is optional. Roll indicates rotation about the longitudinal axis.

<!-- -->

LOOKDIRUP(lookAt,lookUp)  
A **Direction** can be created with the LOOKDIRUP function by using two vectors. This is like converting a vector to a direction directly, except that it also provides roll information, which a single vector lacks. *lookAt* is a vector describing the Direction’s FORE orientation (its local Z axis), and *lookUp* is a vector describing the direction’s TOP orientation (its local Y axis). Note that *lookAt* and *lookUp* need not actually be perpendicualr to each other - they just need to be non-parallel in some way. When they are not perpendicular, then a vector resulting from projecting *lookUp* into the plane that is normal to *lookAt* will be used as the effective *lookUp* instead:

``` kerboscript
// Aim up the SOI's north axis (V(0,1,0)), rolling the roof to point to the sun.
LOCK STEERING TO LOOKDIRUP( V(0,1,0), SUN:POSITION ).
//
// A direction that aims normal to orbit, with the roof pointed down toward the planet:
LOCK normVec to VCRS(SHIP:BODY:POSITION,SHIP:VELOCITY:ORBIT).  // Cross-product these for a normal vector
LOCK STEERING TO LOOKDIRUP( normVec, SHIP:BODY:POSITION).
```

<!-- -->

ANGLEAXIS(degrees,axisVector)  
A **Direction** can be created with the ANGLEAXIS function. It represents a rotation of *degrees* around an axis of *axisVector*. To know which way a positive or negative number of degrees rotates, remember this is a left-handed coordinate system:

``` kerboscript
// Pick a new rotation that is pitched 30 degrees from the current one, taking into account
// the ship's current orientation to decide which direction is the 'pitch' rotation:
//
SET pitchUp30 to ANGLEAXIS(-30,SHIP:STARFACING).
SET newDir to pitchUp30*SHIP:FACING.
LOCK STEERING TO newDir.
```

Note

The fact that KSP is using a **left-handed** coordinate system is important to keep in mind when visualizing the meaning of an ANGLEAXIS function call. It affects which direction is positive when calculating angles.

ROTATEFROMTO(fromVec,toVec)  
A **Direction** can be created with the `ROTATEFROMTO` function. It is *one of the infinite number of* rotations that could rotate vector *fromVec* to become vector *toVec* (or at least pointing in the same direction as toVec, since fromVec and toVec need not be the same magnitude). Note the use of the phrase “**infinite number of**”. Because there’s no guarantee about the roll information, there are an infinite number of rotations that could qualify as getting you from one vector to another, because there’s an infinite number of roll angles that could result and all still fit the requirement:

``` kerboscript
SET myDir to ROTATEFROMTO( v1, v2 ).
```

<!-- -->

Suffix terms from other structures  
A **Direction** can be made from many suffix terms of other structures, as shown below:

``` kerboscript
SET myDir TO SHIP:FACING.
SET myDir TO TARGET:FACING.
SET myDir TO SHIP:UP.
```

Whenever a **Direction** is printed, it always comes out showing its Euler Rotation, regardless of how it was created:

``` kerboscript
// Initializes a direction to prograde
// plus a relative pitch of 90
SET X TO SHIP:PROGRADE + R(90,0,0).

// Steer the vessel in the direction
// suggested by direction X.
LOCK STEERING TO X.

// Create a rotation facing northeast,
// 10 degrees above horizon
SET Y TO HEADING(45, 10).

// Steer the vessel in the direction
// suggested by direction X.
LOCK STEERING TO Y.

// Set by a rotation in degrees
SET Direction TO R(0,90,0).
```

### **Structure**

*structure* Direction  
The suffixes of a **Direction** cannot be altered, so to get a new **Direction** you must construct a new one.

| Suffix | Type | Description |
|----|----|----|
| **PITCH** | **Scalar** (deg) | Rotation around \\x\\ axis |
| **YAW** | **Scalar** (deg) | Rotation around \\y\\ axis |
| **ROLL** | **Scalar** (deg) | Rotation around \\z\\ axis |
| **FOREVECTOR** | **Vector** | This Direction’s forward vector (z axis after rotation). |
| `VECTOR` | **Vector** | Alias synonym for **FOREVECTOR** |
| **TOPVECTOR** | **Vector** | This Direction’s top vector (y axis after rotation). |
| `UPVECTOR` | **Vector** | Alias synonym for **TOPVECTOR** |
| **STARVECTOR** | **Vector** | This Direction’s starboard vector (z axis after rotation). |
| `RIGHTVECTOR` | **Vector** | Alias synonym for **STARVECTOR** |
| **INVERSE** | **Direction** | The inverse of this direction. |
| `-` (unary minus) | **Direction** | Using the negation operator `-` on a Direction does the same thing as using the :INVERSE suffix on it. |

The **Direction** object exists primarily to enable automated steering. You can initialize a **Direction** using a **Vector** or a `Rotation`. **Direction** objects represent a rotation starting from an initial point in **KSP**’s coordinate system where the initial state was looking down the \\+z\\ axis, with the camera “up” being the \\+y\\ axis. So for example, a **Direction** pointing along the \\x\\ axis might be represented as `R(0,90,0)`, meaning the initial \\z\\-axis direction was rotated *90 degrees* around the \\y\\ axis.

If you are going to manipulate directions a lot, it’s important to note that the order in which the rotations occur is:

1.  First rotate around \\z\\ axis.

2.  Then rotate around \\x\\ axis.

3.  Then rotate around \\y\\ axis.

What this means is that if you try to `ROLL` and `YAW` in the same tuple, like so: `R(0,45,45)`, you’ll end up **rolling first and then yawing**, which might not be what you expected. There is little that can be done to change this as it’s the native way things are represented in the underlying **Unity engine**.

Also, if you are going to manipulate directions a lot, it’s important to note how **KSP**’s **native coordinate system works**.

<!-- -->

Direction:PITCH  
Type  
**Scalar** (deg)

Access  
Get only

Rotation around the \\x\\ axis.

<!-- -->

Direction:YAW  
Type  
**Scalar** (deg)

Access  
Get only

Rotation around the \\y\\ axis.

<!-- -->

Direction:ROLL  
Type  
**Scalar** (deg)

Access  
Get only

Rotation around the \\z\\ axis.

<!-- -->

Direction:FOREVECTOR  
Type  
**Vector**

Access  
Get only

**Vector** of length 1 that is in the same direction as the “look-at” of this Direction. Note that it is the same meaning as “what the Z axis of the universe would be rotated to if this rotation was applied to the basis axes of the universe”. When you LOCK STEERING to a direction, that direction’s FOREVECTOR is the vector the nose of the ship will orient to. SHIP:FACING:FOREVECTOR is the way the ship’s nose is aimed right now.

<!-- -->

Direction:TOPVECTOR  
Type  
**Vector**

Access  
Get only

**Vector** of length 1 that is in the same direction as the “look-up” of this Direction. Note that it is the same meaning as “what the Y axis of the universe would be rotated to if this rotation was applied to the basis axes of the universe”. When you LOCK STEERING to a direction, that direction’s TOPVECTOR is the vector the roof of the ship will orient to. SHIP:FACING:TOPVECTOR is the way the ship’s roof is aimed right now.

<!-- -->

Direction:STARVECTOR  
Type  
**Vector**

Access  
Get only

**Vector** of length 1 that is in the same direction as the “starboard side” of this Direction. Note that it is the same meaning as “what the X axis of the universe would be rotated to if this rotation was applied to the basis axes of the universe”. When you LOCK STEERING to a direction, that direction’s STARVECTOR is the vector the right wing of the ship will orient to. SHIP:FACING:STARVECTOR is the way the ship’s right wing is aimed right now.

<!-- -->

Direction:INVERSE  
Type  
**Direction**

Access  
Get only

Struct  
Gives a Direction with the opposite rotation around its axes.

### **Operations and Methods**

You can use math operations on **Direction** objects as well. The next example uses a rotation of “UP” which is a system variable describing a vector directly away from the celestial body you are under the influence of:

Supported Direction Operators:

Direction Multiplied by Direction:  
`Dir1 * Dir2` - This operator returns the result of rotating Dir2 by the rotation of Dir1. Note that the order of operations matters here. `Dir1*Dir2` is not the same as `Dir2*Dir1`. Example:

``` kerboscript
// A direction pointing along compass heading 330,
// by rotating NORTH by 30 degrees around UP axis:
SET newDir TO ANGLEAXIS(30,SHIP:UP) * NORTH.
```

Direction Multiplied by Vector:  
`Dir * Vec` - This operator returns the result of rotating the vector by Dir:

``` kerboscript
// What would the velocity of your ship be
// if it was angled 20 degrees to your left?
SET Vel to ANGLEAXIS(-20,SHIP:TOPVECTOR) * SHIP:VELOCITY:ORBIT.
// At this point Vel:MAG and SHIP:VELOCITY:MAG should be the same,
// but they don't point the same way
```

Direction Added to Direction:  
`Dir1 + Dir2` - This operator is less reliable because its exact behavior depends on the order of operations of the UnityEngine’s X Y and Z axis rotations, and it can result in gimbal lock.

It’s supposed to perform a Euler rotation of one direction by another, but it’s preferred to use `Dir*Dir` instead, as that doesn’t experience gimbal lock, and does not require that you know the exact transformation order of Unity.

For vector operations, you may use the `:VECTOR` suffix in combination with the regular vector methods:

``` kerboscript
SET dir TO SHIP:UP.
SET newdir TO VCRS(SHIP:PROGRADE:VECTOR, dir:VECTOR)
```

### **The Difference Between Vectors and Directions**

There are some consequences when converting from a **Direction** to a **Vector** and vice versa which should not be overlooked.

> A **Vector** and a **Direction** can be represented with the exact same amount of information: a tuple of 3 floating point numbers. So you might wonder why it is that a **Vector** can hold information about the magnitude of the line segment, while a **Direction** cannot, given that both have the same amount of information. The answer is that a **Direction** does contain one thing a **Vector** does not. A **Direction** knows which way is “up”, while a **Vector** does not. If you tell **kOS** to `LOCK STEERING` to a **Vector**, it will be able to point the nose of the vessel in the correct direction, but won’t know which way you want the roof of the craft rotated to. This works fine for axial symmetrical rockets but can be a problem for airplanes.

Therefore if you do this:

``` kerboscript
SET MyVec to V(100,200,300).
SET MyDir to MyVec:DIRECTION.
```

Then `MyDir` will be a **Direction**, but it will be a **Direction** where you have no control over which way is “up” for it.


## Geographic Coordinates

Contents

- **Creation**

- **Structure**

- **Example Usage**

The `GeoCoordinates` object (also `LATLNG`) represents a latitude and longitude pair, which is a location on the surface of a **Body**.

### **Creation**

LATLNG(lat,lng)  
Parameters  
- **lat** – (deg) Latitude

- **lng** – (deg) Longitude

Returns  
**GeoCoordinates**

This function creates a **GeoCoordinates** object with the given latitude and longitude, assuming the current SHIP’s Body is the body to make it for.

Once created it can’t be changed. The **GeoCoordinates:LAT** and **GeoCoordinates:LNG** suffixes are get-only (they cannot be set.) To switch to a new location, make a new call to **LATLNG()**.

If you wish to create a **GeoCoordinates** object for a latitude and longitude around a *different* body than the ship’s current sphere of influence body, see **Body:GEOPOSITIONLATLNG** for a means to do that.

It is also possible to obtain a **GeoCoordinates** from some suffixes of some other structures. For example:

``` kerboscript
SET spot to SHIP:GEOPOSITION.
```

### **Structure**

*structure* GeoCoordinates  
| Suffix | Type | Args | Description |
|----|----|----|----|
| **BODY** | **Body** (m) | none | The celestial body this geocoordinates is on. |
| **LAT** | **Scalar** (deg) | none | Latitude |
| **LNG** | **Scalar** (deg) | none | Longitude |
| **DISTANCE** | **Scalar** (m) | none | distance from **CPU Vessel** |
| **TERRAINHEIGHT** | **Scalar** (m) | none | above or below sea level |
| **HEADING** | **Scalar** (deg) | none | *absolute* heading from **CPU Vessel** |
| **BEARING** | **Scalar** (deg) | none | *relative* direction from **CPU Vessel** |
| **POSITION** | **Vector** (3D Ship-Raw coords) | none | Position of the surface point. |
| **ALTITUDEPOSITION** | **Vector** (3D Ship-Raw coords) | **Scalar** (altitude above sea level) | Position of a point above (or below) the surface point, by giving the altitude number. |
| **VELOCITY** | **OrbitableVelocity** | none | Velocity of the surface at this point (due to the rotation of the planet/moon). |
| **ALTITUDEVELOCITY** | **OrbitableVelocity** | **Scalar** (altitude above sea level) | Velocity of a point above (or below) the surface point, by giving the altitude number. |

Note

This type is serializable.

GeoCoordinates:BODY  
The **Celestial Body** this position is attached to.

<!-- -->

GeoCoordinates:LAT  
The latitude of this position on the surface.

<!-- -->

GeoCoordinates:LNG  
The longitude of this position on the surface.

<!-- -->

GeoCoordinates:DISTANCE  
Distance from the **CPU_Vessel** to this point on the surface.

<!-- -->

GeoCoordinates:TERRAINHEIGHT  
Distance of the terrain above “sea level” at this geographical position. Negative numbers are below “sea level.”

<!-- -->

GeoCoordinates:HEADING  
The *absolute* compass direction from the **CPU_Vessel** to this point on the surface.

<!-- -->

GeoCoordinates:BEARING  
The *relative* compass direction from the **CPU_Vessel** to this point on the surface. For example, if the vessel is heading at compass heading 45, and the geo-coordinates location is at heading 30, then **GeoCoordinates:BEARING** will return -15.

<!-- -->

GeoCoordinates:POSITION  
The ship-raw 3D position on the surface of the body, relative to the current ship’s Center of mass.

<!-- -->

GeoCoordinates:ALTITUDEPOSITION  
The ship-raw 3D position above or below the surface of the body, relative to the current ship’s Center of mass. You pass in an altitude number for the altitude above “sea” level of the desired location.

<!-- -->

GeoCoordinates:VELOCITY  
The (linear) velocity of this spot on the surface of the planet/moon, due to the rotation of the body causing that spot to move though space. (For example, on Kerbin at a sea level location, it would be 174.95 m/s eastward, and slightly more at higher terrain spots above sea level.) Note that this is returned as an **OrbitableVelocity**, meaning it isn’t a vector but a pair of vectors, one called `:orbit` and one called `:surface`. Note that the surface-relative velocity you get from the `:surface` suffix isn’t always zero like you might intuit because `:surface` gives you the velocity relative to the surface reference frame where `SHIP` is, which might not be the same latitude/longitude/altitude as where this Geocoordinates is.

<!-- -->

GeoCoordinates:ALTITUDEVELOCITY  
This is the same as **GeoCoordinates:VELOCITY**, except that it lets you specify some altitude other than the surface terrain height. You specify a (sea-level) altitude, and it will calculate based on a point at that altitude which may be above or below the actual surface at this latitude and longitude. It will calculate as if you had some point fixed to the ground, like an imaginary tower bolted to the surface, but not at the ground’s altitude. (The body’s rotation will impart a larger magnitude linear velocity on a locaton affixed to the body the farther that location is from the body’s center).

### **Example Usage**

``` kerboscript
SET spot TO LATLNG(10, 20).     // Initialize point at latitude 10,
                                // longitude 20

PRINT spot:LAT.                 // Print 10
PRINT spot:LNG.                 // Print 20

PRINT spot:DISTANCE.            // Print distance from vessel to x
PRINT spot:HEADING.             // Print the heading to the point
PRINT spot:BEARING.             // Print the heading to the point
                                // relative to vessel heading

SET spot TO SHIP:GEOPOSITION.   // Make spot into a location on the
                                // surface directly underneath the
                                // current ship

SET spot TO LATLNG(spot:LAT,spot:LNG+5). // Make spot into a new
                                         // location 5 degrees east
                                         // of the old one

// Point nose of ship at a spot 100,000 meters altitude above a
// particular known latitude of 50 east, 20.2 north:
LOCK STEERING TO LATLNG(50,20.2):ALTITUDEPOSITION(100000).

// A nice complex example:
// -------------------------
// Drawing an debug arrow in 3D space at the spot where the GeoCoordinate
// "spot" is:
// It starts at a position 100m above the ground altitude and is aimed down
// at the spot on the ground:
SET VD TO VECDRAWARGS(
              spot:ALTITUDEPOSITION(spot:TERRAINHEIGHT+100),
              spot:POSITION - spot:ALTITUDEPOSITION(TERRAINHEIGHT+100),
              red, "THIS IS THE SPOT", 1, true).

PRINT "THESE TWO NUMBERS SHOULD BE THE SAME:".
PRINT (SHIP:ALTITIUDE - SHIP:GEOPOSITION:TERRAINHEIGHT).
PRINT ALT:RADAR.
```


## Reference Frames

This page describes the \\(x,y,z)\\ reference frame used for most of **kOS**’s vectors. kOS inherits its reference frame mostly from the base Kerbal Space Program game itself. The coordinate system of Kerbal Space Program does some strange things that don’t make a lot of sense at first.

Note

Be aware that Kerbal Space program (and in fact many of the games based on the Unity game engine) uses a **LEFT-handed** coordinate system. kOS inherits this behavior from KSP.

In all the reference frames mentioned below, the orientation of the axes is **left-handed**. What does that mean? If you open your **left** palm and point your fingers along the x-axis, then curl your fingers in the direction of the y-axis and stick out your thumb, your thumb will be pointing along the z-axis. (If you do those steps with your right hand, you will get a z-axis in the opposite direction and that is known as a **right handed** coordinate system).

This is an important thing to keep in mind, as most mathematics and physics textbooks tend to draw examples using a right handed coordinate system, and most students become familiar with that convention first. But for a variety of reasons, many computer graphics systems have a tradition of using left-handed systems instead, and Kerbal Space Program is one of them.

SHIP-RAW  
The name of the reference frame in which the origin point is **CPU Vessel (SHIP)**, and the rotation is identical to **KSP**’s native raw coordinate grid.

<!-- -->

SOI-RAW  
The name of the reference frame in which the origin point is the center of the *SOI body*, and the rotation is identical to **KSP**’s native raw coordinate grid.

<!-- -->

RAW-RAW  
The name of the reference frame in which both the origin point and the rotation of the axes is identical to **KSP**’s native raw coordinate grid. This is never exposed to the **KerbalScript** program, because the origin point is meaningless to work with.

Note

It is hoped that this may be expanded in the future, and conversion routines provided to let people pick a reference frame that makes sense depending on what the script is trying to do. At the moment the only reference frames used are SHIP-RAW and SOI-RAW, as they match closely to what **KSP** is using internally.

### Raw Orientation

(image: ../\_images/KSP_body_coords.png)

The Y axis of **KSP** is the only consistent thing. Imagine a ray starting in the center of the SOI body and pointing upward out through the north pole. That is the direction of the Y axis. (If you move to the SOI of a body with an inclined spin, presumably it will also change the angle of the Y axis to point in the new direction of the body’s spin axis).

The X and Z axes of the coordinate grid are then consequently aligned with the equator plane of the SOI body, 90 degrees to each other. **KSP** uses a left-handed coordinate system, so the Z axis will always be rotated 90 degrees to the east of the X axis.

(image: ../\_images/KSP_body_latlong.png)

However, it’s hard to predict exactly where the X and Z axes will be. They keep moving depending on where you are, to the point where it’s impossible to get a fix on just which direction they’ll point.

### Origin Position

The origin position of the \\(x,y,z)\\ coordinate grid in **KSP** is also a bit messy. It’s usually *near* but not exactly *on* the current ship. **kOS** performs some conversions for you to make this a bit simpler and keep everything consistent.

Regardless of where the origin of the underlying **KSP** system is, in **kOS**, whenever a POSITION is reported, it will always be reported in a frame of reference where the origin is located at the **CPU Vessel**.

However, for the sake of VELOCITY, the origin point of all vectors is usually not SHIP, but the SOI body’s center. This is because if the origin point was the SHIP, then the ship’s velocity would always be zero in that frame of reference, and that would not be useful.

(The makers of **kOS** are aware that this is not technically a proper frame of reference, because the origin point varies depending on if you’re getting POSITION or getting VELOCITY. Fixing it at this point would break a lot of existing scripts, however.)

So the rule of thumb is:

- For POSITION returned by **KSP**, the SHIP-RAW reference frame is used: centered on SHIP, with raw axes rotation.

- For VELOCITY returned by **KSP**, the SOI-RAW reference frame is used: centered on SOI Body, with raw axes rotation.

### Converting

Converting between SHIP-RAW and SOI-RAW reference frames is a simple matter of moving the origin point by adding or subtracting the `SHIP:BODY:POSITION` vector from the coordinate. This works because both frames are using the same axes rotation.

- Any SHIP-RAW position vector *minus* `SHIP:BODY:POSITION` Gives the vector in SOI-RAW coordinates.

- Any SOI-RAW position vector *plus* `SHIP:BODY:POSITION` Gives the vector in SHIP-RAW coordinates.
