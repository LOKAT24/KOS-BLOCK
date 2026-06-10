# Structures

## Structure Reference

A general discussion of structures **can be found here**.

- **Generic Structure**
  - **Structure**
- **Collections**
  - **Enumerable**
  - **Iterator**
  - **Lexicon**
  - **List**
  - **Queue**
  - **Range**
  - **Stack**
  - **UniqueSet**
- **Volumes & Files**
  - **FileContent**
  - **Path**
  - **Volume**
  - **VolumeDirectory**
  - **VolumeFile**
  - **VolumeItem**
- **Vessels & Parts**
  - **AggregateResource**
  - **ALT**
  - **BOUNDS**
  - **ConsumedResource**
  - **ConsumedResourceRCS**
  - **Core**
  - **CraftTemplate**
  - **CrewMember**
  - **Decoupler**
  - **DeltaV**
  - **DockingPort**
  - **Element**
  - **Engine**
  - **Gimbal**
  - **kOSProcessor**
  - **LaunchClamp**
  - **Maneuver Node**
  - **Part**
  - **PartModule**
  - **RCS**
  - **Resource**
  - **ScienceContainerModule**
  - **ScienceData**
  - **ScienceExperimentModule**
  - **Sensor**
  - **Separator**
  - **Stage**
  - **Vessel**
  - **VesselSensors**
- **Communication**
  - **Connection**
  - **Message**
  - **MessageQueue**
- **Orbits**
  - **OrbitEta**
  - **Orbit**
  - **Orbitable (Vessels and Bodies)**
  - **OrbitableVelocity**
- **Celestial Bodies**
  - **Atmosphere**
  - **Body**
- **GUI Widgets**
  - **GUI Callbacks versus Polling**
  - **Creating a Window**
  - **Removing all Windows**
  - **Communication Delay**
  - **Structure Reference**
- **Miscellaneous**
  - **Boolean**
  - **Colors**
  - **Configuration of kOS**
  - **Part Highlighting**
  - **KOSDelegate**
  - **KUniverse 4th wall methods**
  - **Vessel Load Distance**
  - **Situation Load Distance**
  - **Note**
  - **PIDLoop**
  - **Resource Transfer**
  - **SteeringManager**
  - **String**
  - **Terminal**
  - **Terminal Input**
  - **Time**
  - **TimeStamp**
  - **TimeSpan**
  - **Constructing**
  - **Time Operators**
  - **WARP**
  - **Drawing Vectors on the Screen**
  - **Structure**
  - **Voice**
- **Waypoints**


## Reflection

“Reflection” refers to the act of a program being self-referrential by examining information about itself. Kerboscript does not provide the full reflection characteristics of some languages, but it does allow a few reflection-like abilities via its generic Structure type.

- **Structure**


## Structure

The root of all kOS data types.

- **Overview**

### **Overview**

All types of data that a kOS program can access, either via a variable, or a suffix return value, or really just any expression’s temporary result, are now directly or indirectly derived from this one base type called just `Structure`.

That means that there are a few generic suffixes that you should be able to use on any value anywhere. This page documents those suffixes.

This is true even of primitive value types such as `1.0` or `false` or `42` or `"abc"`. For example, you can do:

``` kerboscript
print Mun:typename().
Body   // <--- system prints this

print ("hello"):typename().
String // <--- system prints this

print (12345.678):typename().
Scalar // <--- system prints this
```

*structure* Structure  
| Suffix | Type | Description |
|----|----|----|
| **TOSTRING** | **String** | The string that gets shown on-screen when doing the PRINT command. |
| **HASSUFFIX(name)** | **Boolean** | Test whether or not this value has a suffix with the given name. |
| **SUFFIXNAMES** | **List** of **strings** | Gives a list of all the names of all the suffixes this thing has. |
| **ISSERIALIZABLE** | **Boolean** | Is true if this type is one that works with **WRITEJSON** |
| **TYPENAME** | **String** | Gives a string for the name of the type of this object. |
| **ISTYPE(name)** | **Boolean** | true if this value is of the given type name, or is derived from the given type name |
| **INHERITANCE** | **String** | Gives a string describing the kOS type, and the kOS types it is inherited from. |

<!-- -->

Structure:TOSTRING  
Type  
**String**

Access  
Get only

When issuing the command `PRINT aaa.`, the variable `aaa` gets converted to a string and then the string is shown on the screen. This suffix universally lets you get that string version of any item, rather than showing it on the screen.

<!-- -->

Structure:HASSUFFIX(name)  
Parameters  
- **name** – **String** name of the suffix being tested for

Return type  
**Boolean**

Access  
Get only

Given the name of a suffix, returns true if the object has a suffix by that name. For example, if you have a variable that might be a **vessel**, or might be a **Body**, then this example:

``` kerboscript
print thingy:hassuffix("maxthrust").
```

would print `True` if `thingy` was a vessel of some sort, but `False` if `thingy` was a body, because there exists a maxthrust suffix for vessels but not for bodies.

When searching for suffix names, the search is performed in a case-insensitive way. Kerboscript cannot distinguish “:AAA” and “:aaa” as being two different suffixes. In kerboscript, they’d be the same suffix.

(Note that because a **Lexicon** can use a special **Lexicon suffix syntax**, it will also return true for suffix-usable keys when you call its HASSUFFIX method.)

<!-- -->

Structure:SUFFIXNAMES  
Type  
**List** of **strings**

Access  
Get only

Returns a list of all the string names of the suffixes that can be used by the thing you call it on. As of this release, no information is shown about the parameters the suffix expects, or about the return value it gives. All you see is the suffix names.

If this object’s type is inherited from other types (for example, a **Body** is also a kind of **Orbitable**.) then what you see here contains the list of all the suffixes from the base type as well. (Therefore the suffixes described here on this very page always appear in the list for any type.)

Note, for some objects, like Vessels, this can be a rather long list.

The list is returned sorted in alphabetical order.

Example:

``` kerboscript
set v1 to V(12,41,0.1). // v1 is a vector
print v1:suffixnames.
List of 14 items:
[0] = DIRECTION
[1] = HASSUFFIX
[2] = ISSERIALIZABLE
[3] = ISTYPE
[4] = MAG
[5] = NORMALIZED
[6] = SQRMAGNITUDE
[7] = SUFFIXNAMES
[8] = TOSTRING
[9] = TYPENAME
[10] = VEC
[11] = X
[12] = Y
[13] = Z
```

(Note that because a **Lexicon** can use a special **Lexicon suffix syntax**, it will also include all of its suffix-usable keys when you call its SUFFIXNAMES method.)

<!-- -->

Structure:TYPENAME  
Type  
**String**

Access  
Get only

Gives the name of the type of the object, in kOS terminology.

Type names correspond to the types mentioned throughout these documentation pages, at the tops of the tables that list suffixes.

Examples:

``` kerboscript
set x to 1.
print x:typename
Scalar

set x to 1.1.
print x:typename
Scalar

set x to ship:parts[2].
print x:typename
Part

set x to Mun.
print x:typename
Body
```

The kOS types described in these documentaion pages correspond one-to-one with underlying types in the C# code the implements them. However they don’t have the same name as the underlying C# names. This returns an abstraction of the C# name. There are a few places in the C# code where an error message will mention the C# type name instead of the kOS type name. This is an issue that might be resolved in a later release.

<!-- -->

Structure:ISTYPE  
Parameter name  
string name of the type being checked for

Type  
**Boolean**

Access  
Get only

This is `True` if the value is of the type mentioned in the name, or if it is a type that is derived from the type mentioned in the name. Otherwise it is `False`.

Example:

``` kerboscript
set x to SHIP.
print x:istype("Vessel").
True
print x:istype("Orbitable").
True
print x:istype("Structure").
True.
print x:istype("Body").
False
print x:istype("Vector").
False
print x:istype("Some bogus type name that doesn't exist").
False
```

The type name is searched in a case-insensitive way.

<!-- -->

Structure:INHERITANCE  
Type  
**String**

Access  
Get only

Gives a string describing the typename of this value, and the typename of the type this value is inherited from, and the typename of the type that type is inherited from, etc all the way to this root type of `Structure` that all values share.

Example:

``` kerboscript
set x to SHIP.
print x:inheritance.
Vessel derived from Orbitable derived from Structure
```

(The kOS types described in that string are an abstraction of the underlying C# names in the mod’s implementation, and a few of the C# types the mod uses to abstract a few things are skipped along the way, as they are types the script code can’t see directly.)

<!-- -->

Structure:ISSERIALIZABLE  
Type  
**Boolean**

Access  
Get only

Not all types can be saved using the built-in serialization function **WRITEJSON**. For those that can, values of that type will return `True` for this suffix, otherwise it returns `False`.


## Collections

- **Enumerable**
- **Iterator**
- **Lexicon**
- **List**
- **Queue**
- **Range**
- **Stack**
- **UniqueSet**


## Enumerable

**Enumerable** is a parent structure that contains a set of suffixes common to few structures in kOS. As a user of kOS you will never handle pure instances of this structure, but rather concrete types like **List**, **Range**, **Queue** etc.

### Structure

*structure* Enumerable  
| Suffix | Type | Description |
|----|----|----|
| **ITERATOR** | **Iterator** | for iterating over the elements |
| **REVERSEITERATOR** | **Iterator** | for iterating over the elements in the reverse order |
| **LENGTH** | **Scalar** | number of elements in the enumerable |
| **CONTAINS(item)** | **Boolean** | check if enumerable contains an item |
| **EMPTY** | **Boolean** | check if enumerable is empty |
| **DUMP** | **String** | verbose dump of all contained elements |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Enumerable:ITERATOR  
Type  
**Iterator**

Access  
Get only

An alternate means of iterating over an enumerable. See: **Iterator**.

<!-- -->

Enumerable:REVERSEITERATOR  
Type  
**Iterator**

Access  
Get only

An alternate means of iterating over an enumerable. Order of items is reversed. See: **Iterator**.

<!-- -->

Enumerable:LENGTH  
Type  
**Scalar**

Access  
Get only

Returns the number of elements in the enumerable.

<!-- -->

Enumerable:CONTAINS(item)  
Parameters  
- **item** – element whose presence in the enumerable should be checked

Returns  
**Boolean**

Returns true if the enumerable contains an item equal to the one passed as an argument

<!-- -->

Enumerable:EMPTY  
Type  
**Boolean**

Access  
Get only

Returns true if the enumerable has zero items in it.

<!-- -->

Enumerable:DUMP  
Type  
**String**

Access  
Get only

Returns a string containing a verbose dump of the enumerable’s contents.


## Iterator

An iterator can be obtained from **Enumerable:ITERATOR** as well as from other places. An ITERATOR is a **generic computer programming concept**. In the general case it’s a variable type that allows you to get the value at a position in some collection, as well as increment to the next item in the collection in order to operate on all objects in the collection one at a time. In kOS it operates on **Lists** and most other collection types.

A loop using an **Iterator** on a **List** might look like this:

``` kerboscript
// Starting with a list that was built like this
SET MyList To LIST( "Hello", "Aloha", "Bonjour").

// It could be looped over like this
SET MyCurrent TO MyList:ITERATOR.
PRINT "before the first NEXT, position = " + MyCurrent:INDEX.
UNTIL NOT MyCurrent:NEXT {
    PRINT "Item at position " + MyCurrent:INDEX + " is [" + MyCurrent:VALUE + "].".
}
```

Which would result in this output:

    before the first NEXT, position = -1.
    Item at position 0 is [Hello].
    Item at position 1 is [Aloha].
    Item at position 2 is [Bonjour].

When you first create an iterator by using an ITERATOR suffix of some collection type like **List**, **List**, or even **String**, the initial position of the index is always -1, and the current value is always invalid. This represents a position just *before the start* of the list of items. Only after the first time `NEXT` is called does the value of `VALUE` become usable as the first thing in the collection.

If you want to restart an iteration you must call the `:ITERATOR` suffix of the collection again to obtain a new iterator. Older versions of kOS had a `:RESET` suffix but it was removed as it could not be supported on all types.

### Members

*structure* Iterator  
| Suffix    | Type        | Description                                 |
|-----------|-------------|---------------------------------------------|
| **RESET** | n/a         | (This method has been removed)              |
| **NEXT**  | **Boolean** | Move iterator to the next item              |
| **ATEND** | **Boolean** | Check if iterator is at the end of the list |
| **INDEX** | **Scalar**  | Current index starting from zero            |
| **VALUE** | varies      | The object currently being pointed to       |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Iterator:RESET()  
Returns  
n/a

This suffix has been deleted from kOS.

<!-- -->

Iterator:NEXT()  
Returns  
**Boolean**

Call this to move the iterator to the next item in the list. Returns true if there is such an item, or false if no such item exists because it’s already at the end of the list.

<!-- -->

Iterator:ATEND  
Access  
Get only

Type  
**Boolean**

Returns true if the iterator is at the end of the list and therefore cannot be “NEXTed”, false otherwise.

<!-- -->

Iterator:INDEX  
Access  
Get only

Type  
**Scalar** (integer)

Returns the numerical index of how far you are into the list, starting the counting at 0 for the first item in the list. The last item in the list is numbered N-1, where N is the number of items in the list.

Note

If you have just created the ITERATOR, then the value of **Iterator:INDEX** is -1. It only becomes 0 after the first call to **Iterator:NEXT**.

<!-- -->

Iterator:VALUE  
Access  
Get only

Type  
varies

Returns the thing stored at the current position in the list.


## Lexicon

A **Lexicon** is **an associative array**, and is similar to the **LIST type**. If you are an experienced programmer who already knows what “associative array” means, you can probably skip this section and go to the next part of the page further down, otherwise read on:

In a normal array, or in kerboscript’s **LIST type** you specify which item in the list you want by giving its integer position in the list.

But in a **Lexicon**, you store pairs of keys and values, where the keys can be any type of thing you like, not just integers, and then you specify which item you want by using that key’s value.

Here’s a small example:

``` kerboscript
set arr to lexicon().
arr:add( "ABC", 1234.1 ).
arr:add( "Carmine", 4.1 ).
print arr["ABC"]. // prints 1234.1
print arr["Carmine"]. // prints 4.1
```

Notice how it looks a lot like a list, but the values in the index brackets are strings instead of integers. This is the most common use of a lexicon, to use strings as the key index values (and in fact why it’s called “lexicon”). However you can really use any value you feel like for the keys - strings, RGB colors, numbers, etc.

### Lexicons are case-insensitive

One important difference between Lexicons in kerboscript and associative arrays in most other languages is that kerboscript Lexicons use case-insensitive keys by default (when the keys are strings). This behaviour can be changed with the `:CASESENSITIVE` flag described below.

### Constructing a lexicon

If you wish to make your own lexicon from scratch you can do so with the LEXICON() or LEX() built-in function:

``` kerboscript
// Make an empty lexicon with zero items in it:
set mylexicon to lexicon().
```

If `LEXICON()` is given arguments then they are interpreted as alternating keys and values:

``` kerboscript
set mylexicon to lexicon("key1", "value1", "key2", "value2").
```

Will have the same effect as:

``` kerboscript
set mylexicon to lexicon().
set mylexicon["key1"] to "value1".
set mylexicon["key2"] to "value2".
```

Obviously when this syntax is used an even number of arguments is expected.

You can also pass any enumerable to `LEXICON()`. Its elements will be interpreted as alternating keys and values just like above. The following will have the same effect as the previous code fragment:

``` kerboscript
set mylist to list("key1", "value1", "key2", "value2").
set mylexicon to lexicon(mylist).
```

The keys and the values of a lexicon can be any type you feel like, and do not need to be of a homogeneous type.

### Lexicons can use suffix syntax

One special thing can be done with a **Lexicon** that cannot be done with other types of structures in kOS - a lexicon can use the “suffix syntax”.

By “suffix syntax”, what is meant is things like the colons in these statements:

``` kerboscript
print SHIP:VELOCITY.
print MUN:RADIUS.
```

There is a special extra step when looking up a suffix. Normally kOS throws an error if the suffix name refers to a suffix that does not exist on the object. But, if the item on the left side of the colon is a **LEXICON** type, then it also will check to see if the suffix matches any of the lexicon’s keys, and if it does, that key’s value will be retrieved.

Here is an example:

``` kerboscript
local mylex is lexicon(
  "key1", "value1", "key2", "value2", "key3", "value3").
print mylex:key1. // prints "value1".
print mylex:key2. // prints "value2".
print mylex:key3. // prints "value3".
```

This is added as a convenient shortcut. It literally means the same thing as looking up the key with the square-bracket syntax:

``` kerboscript
local mylex is lexicon(
  "key1", "value1", "key2", "value2", "key3", "value3").
// These two lines are exactly the same:
print mylex["key1"].
print mylex:key1.
```

**The key must follow the rules for a valid identifier to do this:**

Lexicons can use keys that are not even strings at all, but if you want to use this suffix syntax, it will only work with string keys. Furthermore, in order to use this shortcut, you must make sure the string key you are trying to use is one that makes a valid identifier in the kerboscript language. For example:

``` kerboscript
local mylex is lexicon(
  "key_no_spaces", 100, "key with spaces", 200).
print mylex["key_no_spaces"].   // This works fine.
print mylex["key with spaces"]. // This works fine.
print mylex:key_no_spaces.      // This works fine.
print mylex:key with spaces.    // <-- BUT THIS IS AN ERROR.
```

You cannot use a key as a suffix if that key has any characters in it that make it invalid as an identifier, like spaces. This is because the parser has to be able to read the colon suffix syntax first before the system can start looking up the key value.

This suffix syntax for lexicons only works because kerboscript is a “late binding” language, where it doesn’t try to find identifier names until the moment it encounters them during the program run. Therefore it can look up the lexicon names on the spot as it encounters that line of code.

In other words, this will cause an error:

``` kerboscript
local mylex is lexicon().
print mylex:mykey. // <--- Error: no such thing in the lexicon yet.
set mylex["mykey"] to "value". // here it gets added, but it's too late.
```

While doing it in this order will work:

``` kerboscript
local mylex is lexicon().
set mylex["mykey"] to "value". // adding the value first
print mylex:mykey. // makes this line work.
```

#### Clashes between built-in suffixes versus lexicon keys

kOS will always prefer to use the built-in suffix name first when trying to search for a suffix name in a lexicon. Therefore if you make a key who’s name matches an existing built-in suffix term for Lexicons, you will get the built-in value instead of your key’s value. Here’s an example:

``` kerboscript
local mylex is lexicon().
set mylex["LENGTH"] to 20.

// prints 1.  LENGTH is already a suffix of Lexicons, so
// that's what this gets you, not the key called "length":
print mylex:length.

// This will print 20, as there's no ambiguity that you were
// definitely looking for the key called "length" in this
// case, not the built-in suffix called "length":
print mylex["length"].
```

#### Suffix keys also work with HASSUFFIX and SUFFIXNAMES

All values in kerboscript derive from **Structure**, and all such structures have `Structure:HASSUFFIX` and **Structure:SUFFIXNAMES** members. Because a Lexicon has this special ability to use the suffix syntax with keys, kOS will add all the keys of a lexicon that are “suffix-able” to the output of that lexicon’s `SUFFIXNAMES` call. Also, when you test if a suffix exists for a lexicon with `HASSUFFIX`, any key in that lexicon that could be used as a suffix will also return true, in addition to the normal built-in suffixes.

### Structure

*structure* Lexicon  
| Suffix | Type | Description |
|----|----|----|
| **ADD(key,value)** | None | append an item to the lexicon |
| **CASESENSITIVE** | **Boolean** | changes the behaviour of string based keys. Which are by default case insensitive. Setting this will clear the lexicon. |
| **CASE** | **Boolean** | A synonym for CASESENSITIVE |
| **CLEAR** | None | remove all items in the lexicon |
| **COPY** | **Lexicon** | returns a (shallow) copy of the contents of the lexicon |
| **DUMP** | **String** | verbose dump of all contained elements |
| **HASKEY(keyvalue)** | **Boolean** | does the lexicon have a key of the given value? |
| **HASVALUE(value)** | **Boolean** | does the lexicon have a value of the given value? |
| **KEYS** | **List** | gives a flat **List** of the keys in the lexicon |
| **VALUES** | **List** | gives a flat **List** of the values in the lexicon |
| **LENGTH** | **Scalar** | number of pairs in the lexicon |
| **REMOVE(keyvalue)** | None | removes the pair with the given key |
| **HASSUFFIX(name)** | **Boolean** | True if the suffix OR a key with the name, exists. |
| **SUFFIXNAMES** | **List** of **strings** | Gives both the suffixes AND the keys that work as suffixes |

Members {#id2 .colwidths-given .docutils .align-default}

Note

This type is serializable.

Lexicon:ADD(key, value)  
Parameters  
- **key** – (any type) a unique key

- **value** – (any type) a value that is to be associated to the key

Adds an additional pair to the lexicon.

<!-- -->

Lexicon:CASESENSITIVE  
Type  
**Boolean**

Access  
Get or Set

The case sensitivity behaviour of the lexicon when the keys are strings. By default, all kerboscript lexicons use case-insensitive keys, at least for those keys that are string types, meaning that mylexicon\[“AAA”\] means the same exact thing as mylexicon\[“aaa”\]. If you do not want this behaviour, and instead want the key “AAA” to be different from the key “aaa”, you can set this value to true.

Be aware, however, that if you change this, it has the side effect of *clearing out* the entire contents of the lexicon. This is done so as to avoid any potential clashes when the rules about what constitutes a duplicate key changed after the lexicon was already populated. Therefore you should probably only set this on a brand new lexicon, right after you’ve created it, and never change it after that.

<!-- -->

Lexicon:CASE  
Type  
**Boolean**

Access  
Get or Set

Synonym for CASESENSITIVE (see above).

<!-- -->

Lexicon:REMOVE(key)  
Parameters  
- **key** – the keyvalue of the pair to be removed

Remove the pair with the given key from the lexicon.

<!-- -->

Lexicon:CLEAR()  
Removes all of the pairs from the lexicon. Making it empty.

<!-- -->

Lexicon:LENGTH  
Type  
**Scalar**

Access  
Get only

Returns the number of pairs in the lexicon.

<!-- -->

Lexicon:COPY()  
Return type  
**Lexicon**

Access  
Get only

Returns a new lexicon that contains the same set of pairs as this lexicon. Note that this is a “shallow” copy, meaning that if there is a value in the list that refers to, for example, another Lexicon, or a Vessel, or a Part, the new copy will still be referring to the same object as the original copy in that value.

<!-- -->

Lexicon:HASKEY(key)  
Parameters  
- **key** – (any type)

Returns  
**Boolean**

Returns true if the lexicon contains the provided key

<!-- -->

Lexicon:HASVALUE(key)  
Parameters  
- **key** – (any type)

Returns  
**Boolean**

Returns true if the lexicon contains the provided value

<!-- -->

Lexicon:DUMP  
Type  
**String**

Access  
Get only

Returns a string containing a verbose dump of the lexicon’s contents.

The difference between a DUMP and just the normal printing of a Lexicon is in whether or not it recursively shows you the contents of every complex object inside the Lexicon.

i.e:

``` kerboscript
// Just gives a shallow list:
print mylexicon.

// Walks the entire tree of contents, descending down into
// any Lists or Lexicons that are stored inside this Lexicon:
print mylexicon:dump.
```

<!-- -->

Lexicon:KEYS  
Type  
List

Access  
Get only

Returns a List of the keys stored in this lexicon.

<!-- -->

Lexicon:VALUES  
Type  
List

Access  
Get only

Returns a List of the values stored in this lexicon.

<!-- -->

Lexicon:HASSUFFIX(name)  
Parameters  
- **name** – **String** name of the suffix being tested for

Return type  
**Boolean**

Access  
Get only

This is just like the base method **Structure:HASSUFFIX(name)** that all structures have, but with one slight difference - it will also return true if the name you pass in matches one of the keys of this lexicon that could be used with the **lexicon suffix syntax**.

<!-- -->

Lexicon:SUFFIXNAMES  
Type  
**List** of **strings**

Access  
Get only

All structures in kerboscript have a **Structure:SUFFIXNAMES** attribute that shows a list of all the suffixes on the structure, but for Lexicons the SUFFIXNAMES attribute has been altered so that it will additionally include any keys of the suffix that could be callled using the **lexicon suffix syntax**.

### Access to Individual Elements

`lexicon[expression]`  
operator: another syntax to access the element at position ‘expression’. Works for get or set. Any arbitrary complex expression may be used with this syntax, not just a number or variable name.

`FOR VAR IN LEXICON:KEYS { ... }.`  
**A type of loop** in which var iterates over all the items of lexicon from item 0 to item LENGTH-1.

### Implicit ADD when using index brackets with new key values

**(a.k.a. The difference between GETTING and SETTING with nonexistant keys)**

If you attempt to use a key that does not exist in the lexicon, to GET a value, as follows:

``` kerboscript
SET ARR TO LEXICON().
SET X TO ARR["somekey"].  // this will produce an error.
```

Then you will get a KOSKeyNotFoundException error, as you might expect, because the key `"somekey"` isn’t there in the empty lexicon you just made.

*However* if you use a key that does not exist yet to SET a value rather than to GET a value, you don’t get an error. Instead it actually implicitly ADDS the new value to the lexicon with that key. The example below will not give you an error:

``` kerboscript
SET ARR TO LEXICON().
SET ARR["somekey"] TO 100. // adds new value to the lexicon.
```

The above ends up doing the same thing as if you had done this:

``` kerboscript
SET ARR TO LEXICON().
ARR:ADD("somekey",100).
```

Note that while using `:ADD()` to make a new value in the lexicon will give you a duplicate key error if the value already does exist, using SET to create the value implicitly won’t because it simply replaces the existing value in-place rather than trying to make a new one.

This gives a duplicate key error:

``` kerboscript
SET ARR TO LEXICON().
ARR:ADD("somekey",100).
ARR:ADD("somekey",200).  // error, because "somekey" already exists.
```

While this does not:

``` kerboscript
SET ARR TO LEXICON().
SET ARR["somekey"] to 100.
SET ARR["somekey"] to 200. // no error, because it replaces the value 100 with a 200.
```

In a nutshell, using \[..\] to set a value in a lexicon does this: If the key already exists, replace the value with the new value. If the key does not already exist, make it exist and give it this new value.

### Examples

``` kerboscript
SET BAR TO LEXICON().       // Creates a new empty lexicon in BAR variable
BAR:ADD("FIRST",10).        // Adds a new element to the lexicon with the key of "FIRST"
BAR:ADD("SECOND",20).       // Adds a new element to the lexicon with the key of "SECOND"
BAR:ADD("LAST",30).         // Adds a new element to the lexicon with the key of "LAST"

PRINT BAR["FIRST"].            // Prints 10
PRINT BAR["SECOND"].            // Prints 20
PRINT BAR["LAST"].            // Prints 30

SET FOO TO LEXICON().           // Creates a new empty lexicon in FOO variable
FOO:ADD("ALTITUDE", ALTITUDE).  // Adds current altitude number to the lexicon
FOO:ADD("ETA", ETA:APOAPSIS).   // Adds current seconds to apoapsis to the lexicon at the index "ETA"

// As a reminder, at this point your lexicon, if you did all the above
// steps in order, would look like this now:
//
//  FOO["ALTITUDE"] = 99999. // or whatever your altitude was when you added it.
//  FOO["ETA"] = 99. // or whatever your ETA:APOAPSIS was when you added it.

PRINT FOO:LENGTH.        // Prints 2
PRINT FOO:LENGTH().      // Also prints 2.  LENGTH is a method that, because it takes zero arguments, can omit the parentheses.
SET x TO "ALTITUDE". PRINT FOO[x].  // Prints the same thing as FOO["ALTITUDE"].

FOO:REMOVE("ALTITUDE").              // Removes the element at "ALTITUDE" from the lexicon.
```


## List

A **List** is a collection of any type in kOS. Many places throughout the system return variables of the **List** type, and you can create your own **List** variables as well. One of the places you are likely to find that kOS gives you a **List** is when you use the **LIST command** to list some query into one of your variables.

### Constructing a list

Numerous built-in functions in kOS return a list. If you wish to make your own list from scratch you can do so with the LIST() built-in function. You pass a varying number of arguments into it to pre-populate the list with an initial list of items:

``` kerboscript
// Make an empty list with zero items in it:
set mylist to list().
// Make a list with 3 numbers in it:
set mylist to list(10,20,30).
// Make a list with 3 strings in it:
set mylist to list("10","20","30").
// Make a two dimensional 2x3 list with heterogenious contents
// mixing strings and numbers:
set mylist to list( list("a","b","c"), list(1,2,3) ).
```

The contents of a list can be any objects you feel like, and do not need to be of a homogeneous type.

### Structure

*structure* List  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Enumerable** |  | **List** objects are a type of **Enumerable** |
| **ADD(item)** | None | append an item |
| **INSERT(index,item)** | None | insert item at index |
| **REMOVE(index)** | None | remove item by index |
| **CLEAR()** | None | remove all elements |
| **COPY** | **List** | a new copy of this list |
| **SUBLIST(index,length)** | **List** | new list of given length starting with index |
| **JOIN(separator)** | **String** | joins all list elements into a string |
| **FIND(item)** | **Scalar** | returns the first index of the item within the list |
| **INDEXOF(item)** | **Scalar** | Alias for **FIND(item)** |
| **FINDLAST(item)** | **Scalar** | returns the last index of the item within the list |
| **LASTINDEXOF(item)** | **Scalar** | Alias for **FINDLAST(item)** |

Note

This type is serializable.

List:ADD(item)  
Parameters  
- **item** – (any type) item to be added

Appends the new value given to the end of the list.

<!-- -->

List:INSERT(index,item)  
Parameters  
- **index** – (integer) position in list (starting from zero)

- **item** – (any type) item to be added

Inserts a new value at the position given, pushing all the other values in the list (if any) one spot to the right.

<!-- -->

List:REMOVE(index)  
Parameters  
- **index** – (integer) position in list (starting from zero)

Remove the item from the list at the numeric index given, with counting starting at the first item being item zero

<!-- -->

List:CLEAR()  
Returns  
none

Calling this suffix will remove all of the items currently stored in the **List**.

<!-- -->

List:COPY  
Type  
**List**

Access  
Get only

Returns a new list that contains the same thing as the old list.

<!-- -->

List:SUBLIST(index,length)  
Parameters  
- **index** – (integer) starting index (from zero)

- **length** – (integer) resulting length of returned **List**

Returns  
**List**

Returns a new list that contains a subset of this list starting at the given index number, and running for the given length of items.

<!-- -->

List:JOIN(separator)  
Parameters  
- **separator** – (string) separator that will be inserted between the list items

Returns  
**String**

Returns a string created by converting each element of the array to a string, separated by the given separator.

<!-- -->

List:FIND(item)  
Parameters  
- **item** – (any type) the item to attempt to find within the list

Returns  
**Scalar**

Returns the first integer index within the list where an item equal to this item can be found. Whatever the definition of “equals” is for this item type will be used to decide if a match is found. This is a linear search from start to finish so it can be slow if the list is long.

If no such item is found, a `-1` is returned.

<!-- -->

List:INDEXOF(item)  
This is just an alias for `FIND(item)`.

<!-- -->

List:FINDLAST(item)  
Parameters  
- **item** – (any type) the item to attempt to find within the list

Returns  
**Scalar**

This is the same as `FIND(item)`, except that it searches backward instead of forward through the list. It finds the lastmost element that is equal to the item.

<!-- -->

List:LASTINDEXOF(item)  
This is just an alias for `FINDLAST(item)`.

### Access to Individual Elements

All list indexes start counting at zero. (The list elements are numbered from 0 to N-1 rather than from 1 to N.)

`list[expression]`  
operator: another syntax to access the element at position ‘expression’. Works for get or set. Any arbitrary complex expression may be used with this syntax, not just a number or variable name. This syntax is preferred over the older “#” syntax, which is kept only for backward compatibility.

`FOR VAR IN LIST { ... }.`  
**A type of loop** in which var iterates over all the items of list from item 0 to item LENGTH-1.

`ITERATOR`  
An alternate means of iterating over a list. See **Iterator**.

`list#x` *(deprecated)*  
operator: access the element at postion x. Works for get or set. X must be a hardcoded number or a variable name. This is here for backward compatibility. The syntax in the next bullet point is preferred over this.

Examples:

``` kerboscript
SET BAR TO LIST(5,3,6).  // Creates a new list with 3 integers in it.
SET FOO TO LIST().       // Creates a new empty list in FOO variable
FOO:ADD(5).              // Adds a new element to the end of the list
FOO:ADD( ALTITUDE ).     // Adds current altitude number to the end of the list
FOO:ADD(ETA:APOAPSIS).   // Adds current seconds to apoapsis to the end of the list

// As a reminder, at this point your list, if you did all the above
// steps in order, would look like this now:
//
//  FOO[0] = 5.
//  FOO[1] = 99999. // or whatever your altitude was when you added it.
//  FOO[2] = 99. // or whatever your ETA:APOAPSIS was when you added it.

PRINT FOO:LENGTH.        // Prints 3
PRINT FOO:LENGTH().      // Also prints 3.  LENGTH is a method that, because it takes zero arguments, can omit the parentheses.
PRINT FOO#0.             // Prints 5, using deprecated old '#' syntax.
PRINT FOO[0].            // Prints 5, using newer preferred '[]' syntax.
PRINT FOO[1].            // Prints altitude number.
PRINT FOO[2].            // Prints eta:apoapsis number.
SET x TO 2. PRINT FOO#x. // Prints the same thing as FOO[2], using deprecated old '#' syntax.
SET x TO 2. PRINT FOO[x].// Prints the same thing as FOO[2].
SET y to 3. PRINT FOO[ y/3 + 1 ].
                         // Prints the same thing as FOO#2, using a mathematical expression as the index.
SET FOO#0 to 4.          // Replace the 5 at position 0 with a 4.
FOO:INSERT(0,"skipper 1"). // Inserts the string "skipper 1" to the start of the list, pushing the rest of the contents right.
FOO:INSERT(2,"skipper 2"). // Inserts the string "skipper 2" at position 2 of the list, pushing the rest of the contents right.

// As a reminder, at this point your list, if you did all the above
// steps in order, would look like this now:
//
//  FOO[0] = "skipper 1".
//  FOO[1] = 5.
//  FOO[2] = "skipper 2".
//  FOO[3] = 99999. // or whatever your altitude was when you added it.
//  FOO[4] = 99. // or whatever your ETA:APOAPSIS was when you added it.

FOO:REMOVE( 1).              // Removes the element at index 1 from the list, moving everything else back one.
FOO:REMOVE(FOO:LENGTH - 1).  // Removes whatever element happens to be at the end of the list, at position length-1.

// As a reminder, at this point your list, if you did all the above
// steps in order, would look like this now:
//
//  FOO[0] = "skipper 1".
//  FOO[1] = "skipper 2".
//  FOO[2] = 99999. // or whatever your altitude was when you added it.

SET BAR TO FOO:COPY.     // Makes a copy of the FOO list
FOO:CLEAR.               // Removes all elements from the FOO list.
FOO:CLEAR().             // Also removes all elements from the FOO list.  The parentheses are optional because the method takes zero arguments.
FOR var in BAR {         // --.
  print var.             //   |-- Print all the contents of FOO.
}.                       // --'
```

### Multidimensional Arrays

A 2-D array is a **List** who’s elements are themselves also `Lists`. A 3-D array is a **List** of **Lists** of **Lists**. Any number of dimensions is possible.

`list[x][y]` (or `list#x#y`)  
Access the element at position x,y of the 2-D array (list of lists). The use of the ‘#’ syntax is deprecated and exists for backward compatibility only. The newer ‘\[\]’ square-bracket syntax is preferred.

- The elements of the array need not be uniform (any mix of strings, numbers, structures is allowed).

- The dimensions of the array need not be uniform (row 1 might have 3 columns while row 2 has 5 columns):

  ``` kerboscript
  SET FOO TO LIST(). // Empty list.
  FOO:ADD( LIST() ). // Element 0 is now itself a list.
  FOO[0]:ADD( "A" ). // Element 0,0 is now "A".
  FOO[0]:ADD( "B" ). // Element 0,1 is now "B".
  FOO:ADD(LIST()).   // Element 1 is now itself a list.
  FOO[1]:ADD(10).    // Element 1,0 is now 10.
  FOO[1]:ADD(20).    // Element 1,1 is now 20.
  FOO:ADD(LIST()).   // Element 2 is now itself a list.

  FOO[ FOO:LENGTH -1 ]:ADD(3.14159).
      // Element 2,0 is now 3.1519, using a more complex
      //     expression to dynamically obtain the current
      //     maximum index of '2'.

  FOO[ FOO:LENGTH -1 ]:ADD(7).
      // Element 2,1 is now 7, using a more complex
      //     expression to dynamically obtain the current
      //     maximum index of '2'.

  // FOO is now a 2x3 matrix looking like this:
  //    A         B
  //    10        20
  //    3.14159   7

  // or like this, depending on how you want
  // to visualize it as a row-first or column-first table:
  //    A    10     3.14159
  //    B    20     7

  PRINT FOO[0][0]. // Prints A.
  PRINT FOO[0][1]. // Prints B.
  PRINT FOO[1][0]. // Prints 10.
  PRINT FOO[1][1]. // Prints 20.
  PRINT FOO[2][0]. // Prints 3.14159.
  PRINT FOO[2][1]. // Prints 7.

  PRINT FOO#2#0.   // Prints 3.14159, using deprecated syntax.
  ```

### Comparing two lists

Note that if you have two lists, LISTA and LISTB, and you tried to compare if they were the same, in this way:

``` kerboscript
if LISTA = LISTB {
  print "they are equal".
}
```

Then the check will only be true if LISTA and LISTB are both actually the same list - not just two lists with equal contents, but in fact just two variables pointing to the same list.

This is because a LIST is a complex structure object, and like most complex structure objects, the equality check is just testing whether or not they refer to the same object, not whether or not they have equivalent content.

To test if the contents are equivalent, you have to check them item by item, like so:

``` kerboscript
set still_same to true.
FROM {local i is 0.}
  UNTIL i > LISTA:LENGTH or not still_same
  STEP {set i to i + 1.}
DO
{
  set still_same to (LISTA[i] = LISTB[i]).
}
if still_same {
  print "they are equal".
}
```


## Queue

A **Queue** is a collection of any type in kOS. Queues work according to **First-In first-out** principle. It may be useful to contrast **Queue** with **Stack** to better understand how both structures work. You can read more about queues on **Wikipedia**.

### Using a queue

``` kerboscript
SET Q TO QUEUE().
Q:PUSH("alice").
Q:PUSH("bob").

PRINT Q:POP. // will print 'alice'
PRINT Q:POP. // will print 'bob'
```

### Structure

*structure* Queue  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Enumerable** |  | **Queue** objects are a type of **Enumerable** |
| **PUSH(item)** | None | add item to the end of the queue |
| **POP()** | any type | returns the first element in the queue and removes it |
| **PEEK()** | any type | returns the first element in the queue without removing it |
| **CLEAR()** | None | remove all elements |
| **COPY** | **Queue** | a new copy of this queue |

Members {#id2 .colwidths-given .docutils .align-default}

Note

This type is serializable.

Queue:PUSH(item)  
Parameters  
- **item** – (any type) item to be added

Adds the item to the end of the queue.

<!-- -->

Queue:POP()  
Returns the item in the front of the queue and removes it.

<!-- -->

Queue:PEEK()  
Returns the item in the front of the queue without removing it.

<!-- -->

Queue:CLEAR()  
Removes all elements from the queue.

<!-- -->

Queue:COPY  
Type  
**Queue**

Access  
Get only

Returns a new queue that contains the same thing as the old one.


## Range

**Range** is a type that represents a sequence of scalar whole numbers. The sequence can start and finish at any whole number, can be either descending or ascending and can skip numbers.

Note

This is one of the few places in kOS where there is a distinction between decimal (floating point, or fractional) scalar numbers and whole (integer, or round) scalar numbers. Using a decimal scalar will not throw an error, however it may give unexpected results due to rounding.

There are 3 ways of constructing a **Range**:

- `RANGE(START, STOP, STEP)`

  Will create a sequence of numbers that starts counting with START, and stops counting just before *but not including* STOP, counting by increments of size STEP. In formal mathematics terms, the bounds are \[START,\`STOP\`), rather than \[START,\`STOP\`\].

  `RANGE(3,8,1)` will contain numbers 3, 4, 5, 6, and 7.

  `RANGE(3,8,2)` will contain numbers 3, 5 and 7.

  *Will count backward automatically if need be*: If START \> STOP then the sequence will be descending. STEP should always be \> 0 even when the sequence counts backward like this.

  `RANGE(2,-9,3)` will contain numbers 2, -1, -4 and -7.

- `RANGE(START, STOP)`

  Same as above but STEP is assumed to be 1.

- `RANGE(STOP)`

  Same as above but STEP is assumed to be 1, and START is assumed to be 0.

### Code examples

``` kerboscript
FOR I IN RANGE(5) {
  PRINT I.
}
// will print numbers 0,1,2,3,4

FOR I IN RANGE(2, 5) {
  PRINT I*I.
}
// will print 4, 9 and 16
```

### Structure

*structure* Range  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Enumerable** |  | **Range** objects are a type of **Enumerable** |
| **START** | **Scalar** | initial element of the range |
| **STOP** | **Scalar** | range limit |
| **STEP** | **Scalar** | step size |

Members {#id2 .colwidths-given .docutils .align-default}

Note

This type is serializable.

Range:START  
Type  
**Scalar**

Access  
Get only

Returns the initial element of the range. Must be a round number.

<!-- -->

Range:STOP  
Type  
**Scalar**

Access  
Get only

Returns the range limit. Must be a round number.

<!-- -->

Range:STEP  
Type  
**Scalar**

Access  
Get only

Returns the step size. Must be a round number.


## Stack

A **Stack** is a collection of any type in kOS. Stacks work according to **Last-In first-out** principle. It may be useful to contrast **Stack** with **Queue** to better understand how both structures work. You can read more about stacks on **Wikipedia**.

### Using a stack

``` kerboscript
SET S TO STACK().
S:PUSH("alice").
S:PUSH("bob").

PRINT S:POP. // will print 'bob'
PRINT S:POP. // will print 'alice'
```

### Structure

*structure* Stack  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Enumerable** |  | **Stack** objects are a type of **Enumerable** |
| **PUSH(item)** | None | add item to the top of the stack |
| **POP()** | any type | returns the item on top of the stack and removes it |
| **PEEK()** | any type | returns the item on top of the stack without removing it |
| **CLEAR()** | None | remove all elements |
| **COPY** | **Stack** | a new copy of this stack |

Members {#id2 .colwidths-given .docutils .align-default}

Note

This type is serializable.

Stack:PUSH(item)  
Parameters  
- **item** – (any type) item to be added

Adds the item to the top of the stack.

<!-- -->

Stack:POP()  
Returns the item on top of the stack and removes it.

<!-- -->

Stack:PEEK()  
Returns the item on top of the stack without removing it.

<!-- -->

Stack:CLEAR()  
Removes all elements from the stack.

<!-- -->

Stack:COPY  
Type  
**Stack**

Access  
Get only

Returns a new stack that contains the same thing as the old one.


## UniqueSet

A **UniqueSet** is a collection of any type in kOS. It doesn’t store items in any particular order and does not allow duplicate items. You can read more about sets on **Wikipedia**.

Usage example:

``` kerboscript
SET S TO UNIQUESET(1,2,3).
PRINT S:LENGTH. // will print 3
S:ADD(1). // 1 was already in the set so nothing happens
PRINT S:LENGTH. // will print 3 again
```

### Structure

*structure* UniqueSet  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Enumerable** |  | **UniqueSet** objects are a type of **Enumerable** |
| **ADD(item)** | None | append an item |
| **REMOVE(item)** | None | remove item |
| **CLEAR()** | None | remove all elements |
| **COPY** | **UniqueSet** | a new copy of this set |

Note

This type is serializable.

UniqueSet:ADD(item)  
Parameters  
- **item** – (any type) item to be added

Appends the new value given.

<!-- -->

UniqueSet:REMOVE(item)  
Parameters  
- **item** – (any type) item to be removed

Remove the item from the set.

<!-- -->

UniqueSet:CLEAR()  
Returns  
none

Calling this suffix will remove all of the items currently stored in the set.

<!-- -->

UniqueSet:COPY  
Type  
**UniqueSet**

Access  
Get only

Returns a new set that contains the same thing as the old set.


## Volumes and files

- **FileContent**
- **Path**
- **Volume**
- **VolumeDirectory**
- **VolumeFile**
- **VolumeItem**


## FileContent

Represents the contents of a file. You can obtain an instance of this class using **VolumeFile:READALL**.

Internally this class stores raw data (a byte array). It can be passed around as is, for example this will copy a file:

``` kerboscript
SET CONTENTS TO OPEN("filename"):READALL.
SET NEWFILE TO CREATE("newfile").
NEWFILE:WRITE(CONTENTS).
```

You can parse the contents to read them as a string:

``` kerboscript
SET CONTENTS_AS_STRING TO OPEN("filename"):READALL:STRING.
// do something with a string:
PRINT CONTENTS_AS_STRING:CONTAINS("test").
```

Instances of this class can be iterated over. In each iteration step a single line of the file will be read.

*structure* FileContent  
| Suffix | Type | Description |
|----|----|----|
| **LENGTH** | **Scalar** | File length (in bytes) |
| **EMPTY** | **Boolean** | True if the file is empty |
| **TYPE** | **String** | Type of the content |
| **STRING** | **String** | Contents of the file decoded using UTF-8 encoding |
| **BINARY** | **List** | Contents of the file as a list of bytes |
| **ITERATOR** | **Iterator** | Iterates over the lines of a file |

Members {#id2 .colwidths-given .docutils .align-default}

Note

This type is serializable.

FileContent:LENGTH  
Type  
**Scalar**

Access  
Get only

Length of the file.

<!-- -->

FileContent:EMPTY  
Type  
**Boolean**

Access  
Get only

True if the file is empty

<!-- -->

FileContent:TYPE  
Access  
Get only

Type  
**String**

Type of the content as a string. Can be one of the following:

TOOSHORT  
Content too short to establish a type

ASCII  
A file containing ASCII text, like the result of a LOG command.

KSM  
A type of file containing KerboMachineLanguage compiled code, that was created from the **COMPILE command**.

BINARY  
Any other type of file.

<!-- -->

FileContent:STRING  
Access  
Get only

Type  
**String**

Contents of the file decoded using UTF-8 encoding

<!-- -->

FileContent:BINARY  
Access  
Get only

Type  
**List**

Contents of the file as a list of bytes. Each item in the list is a number between 0 and 255 representing a single byte from the file.

<!-- -->

FileContent:ITERATOR  
Access  
Get only

Type  
**Iterator**

Iterates over the lines of a file


## Path

Represents a path. Contains suffixes that can be helpful when using and manipulating paths. You can use **path()** to create new instances.

Instances of this structure can be passed as arguments instead of ordinary, string paths, for example:

``` kerboscript
copypath("../file", path()).
```

*structure* Path  
| Suffix | Type | Description |
|----|----|----|
| **VOLUME** | **Volume** | Volume this path belongs to |
| **SEGMENTS** | **List** of **String** | List of this path’s segments |
| **LENGTH** | **Scalar** | Number of segments in this path |
| **NAME** | **String** | Name of file or directory this path points to |
| **HASEXTENSION** | **Boolean** | True if path contains an extension |
| **EXTENSION** | **String** | This path’s extension |
| **ROOT** | **Path** | Root path of this path’s volume |
| **PARENT** | **Path** | Parent path |
| **CHANGENAME(name)** | **Path** | Returns a new path with its name (last segment) changed |
| **CHANGEEXTENSION(extension)** | **Path** | Returns a new path with extension changed |
| **ISPARENT(path)** | **Boolean** | True if path is the parent of this path |
| **COMBINE(name1, \[name2, ...\])** | **Path** | Returns a new path created by adding further elements to this one |

<!-- -->

Path:VOLUME  
Type  
**Volume**

Access  
Get only

Volume this path belongs to.

<!-- -->

Path:SEGMENTS  
Type  
**List** of **String**

Access  
Get only

List of segments this path contains. Segments are parts of the path separated by /. For example path 0:/directory/subdirectory/script.ks contains the following segments: directory, subdirectory and script.ks.

<!-- -->

Path:LENGTH  
Type  
**Scalar**

Access  
Get only

Number of this path’s segments.

<!-- -->

Path:NAME  
Type  
**String**

Access  
Get only

Name of file or directory this path points to (same as the last segment).

<!-- -->

Path:HASEXTENSION  
Type  
**Boolean**

Access  
Get only

True if the last segment of this path has an extension.

<!-- -->

Path:EXTENSION  
Type  
**String**

Access  
Get only

Extension of the last segment of this path.

<!-- -->

Path:ROOT  
Type  
**Path**

Access  
Get only

Returns a new path that points to the root directory of this path’s volume.

<!-- -->

Path:PARENT  
Type  
**Path**

Access  
Get only

Returns a new path that points to this path’s parent. This method will throw an exception if this path does not have a parent (its length is 0).

<!-- -->

Path:CHANGENAME(name)  
Parameters  
- **name** – **String** new path name

Returns  
**Path**

Will return a new path with the value of the last segment of this path replaced (or added if there’s none).

<!-- -->

Path:CHANGEEXTENSION(extension)  
Parameters  
- **extension** – **String** new path extension

Returns  
**Path**

Will return a new path with the extension of the last segment of this path replaced (or added if there’s none).

<!-- -->

Path:ISPARENT(path)  
Parameters  
- **path** – **Path** path to check

Returns  
**Boolean**

Returns true if path is the parent of this path.

<!-- -->

Path:COMBINE(name1, \[name2, ...\])  
Parameters  
- **name** – **String** segments to add

Returns  
**Path**

Returns a new path that represents the file or directory that would be reached by starting from this path and then appending the path elements given in the list.

e.g:

``` kerboscript
set p to path("0:/home").
set p2 to p:combine("d1", "d2", "file.ks").
print p2
0:/home/d1/d2/file.ks
```


## Volume

Represents a **kOSProcessor** hard disk or the archive.

*structure* Volume  
| Suffix | Type | Description |
|----|----|----|
| **FREESPACE** | **Scalar** | Free space left on the volume |
| **CAPACITY** | **Scalar** | Total space on the volume |
| **NAME** | **String** | Get or set volume name |
| **RENAMEABLE** | **Scalar** | True if the name can be changed |
| **ROOT** | **VolumeDirectory** | Volume’s root directory |
| **FILES** | **Lexicon** | Lexicon of all files and directories on the volume |
| **POWERREQUIREMENT** | **Scalar** | Amount of power consumed when this volume is set as the current volume |
| **EXISTS(path)** | **Boolean** | Returns true if the given file or directory exists |
| **CREATE(path)** | **VolumeFile** | Creates a file |
| **CREATEDIR(path)** | **VolumeDirectory** | Creates a directory |
| **OPEN(path)** | **VolumeItem** or **Boolean** | Opens a file or directory |
| **DELETE(path)** | **Boolean** | Deletes a file or directory |

<!-- -->

Volume:FREESPACE  
Type  
**Scalar**

Access  
Get only

Free space left on the volume

<!-- -->

Volume:CAPACITY  
Type  
**Scalar**

Access  
Get only

Total space on the volume

<!-- -->

Volume:NAME  
Type  
**String**

Access  
Get and Set

Gets or sets volume name. This name can be used instead of the volumeId with some **file and volume-related commands**

<!-- -->

Volume:RENAMEABLE  
Type  
**Boolean**

Access  
Get only

True if the name of this volume can be changed. Currently only the name of the archive can’t be changed.

<!-- -->

Volume:FILES  
Type  
**Lexicon** of **VolumeItem**

Access  
Get only

List of files and directories on this volume. Keys are the names of all items on this volume and values are the associated **VolumeItem** structures.

<!-- -->

Volume:ROOT  
Type  
**VolumeDirectory**

Access  
Get only

Returns volume’s root directory

<!-- -->

Volume:POWERREQUIREMENT  
Type  
**Scalar**

Access  
Get only

Amount of power consumed when this volume is set as the current volume

<!-- -->

Volume:EXISTS(path)  
Returns  
**Boolean**

Returns true if the given file or directory exists. This will also return true when the given file does not exist, but there is a file with the same name and .ks or .ksm extension added. Use `Volume:FILES:HASKEY(name)` to perform a strict check.

Paths passed as the argument to this command should not contain a volume id or name and should not be relative.

<!-- -->

Volume:OPEN(path)  
Returns  
**VolumeItem** or **Boolean** false

Opens the file or directory pointed to by the given path and returns **VolumeItem**. It will return a boolean false if the given file or directory does not exist.

Paths passed as the argument to this command should not contain a volume id or name and should not be relative.

<!-- -->

Volume:CREATE(path)  
Returns  
**VolumeFile**

Creates a file under the given path and returns **VolumeFile**. It will fail if the file already exists.

Paths passed as the argument to this command should not contain a volume id or name and should not be relative.

<!-- -->

Volume:CREATEDIR(path)  
Returns  
**VolumeDirectory**

Creates a directory under the given path and returns **VolumeDirectory**. It will fail if the directory already exists.

Paths passed as the argument to this command should not contain a volume id or name and should not be relative.

<!-- -->

Volume:DELETE(path)  
Returns  
boolean

Deletes the given file or directory (recursively). It will return true if the given item was successfully deleted and false otherwise.

Paths passed as the argument to this command should not contain a volume id or name and should not be relative.


## VolumeDirectory

Represents a directory on a kOS file system.

Instances of this class are enumerable, every step of iteration will provide a **VolumeFile** or a **VolumeDirectory** contained in this directory.

*structure* VolumeDirectory  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **VolumeItem** |  | **VolumeDirectory** objects are a type of **VolumeItem** |
| **LEXICON** | **LEXICON** of **VolumeFile** or **VolumeDirectory** | Lists all files and directories |
| **LEX** | **LEXICON** of **VolumeFile** or **VolumeDirectory** | Alias for **LEXICON** |
| **LIST** | **LEXICON** of **VolumeFile** or **VolumeDirectory** | Alias for **LEXICON** |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

VolumeDirectory:LEXICON()  
Returns  
**Lexicon** of **VolumeFile** or **VolumeDirectory**

Returns a Lexicon of all files and directories in this directory, with each pair in the Lexcion having the string name of the file or directory as the key, and the **VolumeFile** or **VolumeDirectory** itself as the value.

<!-- -->

VolumeDirectory:LEX()  
An alias for `LEXICON`.

<!-- -->

VolumeDirectory:LIST()  
An alias for `LEXICON`. It’s slightly wrong that a method called “List” returns a Lexicon instead of a List, but it has been that way long enough that now for backward compatibility, the name “List” had to remain as an alias for this method.


## VolumeFile

File name and size information. You can obtain a list of values of type VolumeFile using the **LIST FILES** command.

*structure* VolumeFile  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **VolumeItem** |  | **VolumeFile** objects are a type of **VolumeItem** |
| **READALL** | **FileContent** | Reads file contents |
| **WRITE(String\|FileContent)** | **Boolean** | Writes the given string to the file |
| **WRITELN(string)** | **Boolean** | Writes the given string and a newline to the file |
| **CLEAR** | None | Clears this file |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

VolumeFile:READALL()  
Returns  
**FileContent**

Reads the content of the file.

<!-- -->

VolumeFile:WRITE(String\|FileContent)  
Returns  
**Boolean**

Writes the given string or a **FileContent** to the file. Returns true if successful (lack of space on the **Volume** can cause a failure).

<!-- -->

VolumeFile:WRITELN(string)  
Returns  
**Boolean**

Writes the given string followed by a newline to the file. Returns true if successful.

<!-- -->

VolumeFile:CLEAR()  
Returns  
None

Clears this file


## VolumeItem

Contains suffixes common to **files** and **directories**.

*structure* VolumeItem  
| Suffix        | Type        | Description                          |
|---------------|-------------|--------------------------------------|
| **NAME**      | **String**  | Name of the item including extension |
| **EXTENSION** | **String**  | Item extension                       |
| **SIZE**      | **Scalar**  | Size of the file                     |
| **ISFILE**    | **Boolean** | Size of the file                     |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

VolumeItem:NAME  
Access  
Get only

Type  
**String**

Name of the item, including the extension.

<!-- -->

VolumeItem:EXTENSION  
Access  
Get only

Type  
**String**

Item extension (part of the name after the last dot).

<!-- -->

VolumeItem:SIZE  
Access  
Get only

Type  
**Scalar**

Size of the item, in bytes.

<!-- -->

VolumeItem:ISFILE  
Access  
Get only

Type  
**Boolean**

True if this item is a file


## Vessels and Parts

- **AggregateResource**
- **ALT**
- **BOUNDS**
- **ConsumedResource**
- **ConsumedResourceRCS**
- **Core**
- **CraftTemplate**
- **CrewMember**
- **Decoupler**
- **DeltaV**
- **DockingPort**
- **Element**
- **Engine**
- **Gimbal**
- **kOSProcessor**
- **LaunchClamp**
- **Maneuver Node**
- **Part**
- **PartModule**
- **RCS**
- **Resource**
- **ScienceContainerModule**
- **ScienceData**
- **ScienceExperimentModule**
- **Sensor**
- **Separator**
- **Stage**
- **Vessel**
- **VesselSensors**


## AggregateResource

A ship can have many parts that contain resources (i.e. fuel, electric charge, etc). kOS has several tools for getting the summation of each resource.

This is the type returned as the elements of the list from `LIST RESOURCES.`

IN MyList \<list command\>

``` kerboscript
PRINT "THESE ARE ALL THE RESOURCES ON THE SHIP:".
LIST RESOURCES IN RESLIST.
FOR RES IN RESLIST {
    PRINT "Resource " + RES:NAME.
    PRINT "    value = " + RES:AMOUNT.
    PRINT "    which is "
          + ROUND(100*RES:AMOUNT/RES:CAPACITY)
          + "% full.".
}.
```

This is also the type returned by STAGE:RESOURCES

``` kerboscript
PRINT "THESE ARE ALL THE RESOURCES active in this stage:".
SET RESLIST TO STAGE:RESOURCES.
FOR RES IN RESLIST {
    PRINT "Resource " + RES:NAME.
    PRINT "    value = " + RES:AMOUNT.
    PRINT "    which is "
          + ROUND(100*RES:AMOUNT/RES:CAPACITY)
          + "% full.".
}.
```

*structure* AggregateResource  
| Suffix       | Type       | Description                    |
|--------------|------------|--------------------------------|
| **NAME**     | **String** | Resource name                  |
| **AMOUNT**   | **Scalar** | Total amount remaining         |
| **CAPACITY** | **Scalar** | Total amount when full         |
| **DENSITY**  | **Scalar** | Density of this resource       |
| **PARTS**    | **List**   | Parts containing this resource |

<!-- -->

AggregateResource:NAME  
Access  
Get only

Type  
**String**

The name of the resource, i.e. “LIQUIDFUEL”, “ELECTRICCHARGE”, “MONOPROP”.

<!-- -->

AggregateResource:AMOUNT  
Access  
Get only

Type  
**Scalar**

The value of how much resource is left.

<!-- -->

AggregateResource:CAPACITY  
Access  
Get only

Type  
**Scalar**

What AMOUNT would be if the resource was filled to the top.

<!-- -->

AggregateResource:DENSITY  
Access  
Get only

Type  
**Scalar**

The density value of this resource, expressed in Megagrams f mass per Unit of resource. (i.e. a value of 0.005 would mean that each unit of this resource is 5 kilograms. Megagrams \[metric tonnes\] is the usual unit that most mass in the game is represented in.)

<!-- -->

AggregateResource:PARTS  
Access  
Get only

Type  
**List**

Because this is a summation of the resources from many parts. kOS gives you the list of all parts that do or could contain the resource.


## ALT

ALT is a special object that exists just to help you get the altitudes of interest for a vessel future. It is grandfathered in for the sake of backward compatibility, but this information is also available on the Vessel structure as well, which is the better new way to do it:

*structure* ALT  
| Suffix | Type | Description |
|----|----|----|
| `APOAPSIS` | **Scalar** (m) | altitude in meters of SHIP’s apoapsis. Same as SHIP:APOAPSIS. |
| `PERIAPSIS` | **Scalar** (m) | altitude in meters of SHIP’s periapsis. Same as SHIP:PERIAPSIS. |
| `RADAR` | **Scalar** (m) | Altitude of SHIP above the ground terrain, rather than above sea level. |


## BOUNDS

kOS can return information about the “bounding box” around either a whole vessel, or a part on a vessel. When it does so, the structure it uses to tell your script about it is called a “Bounds”.

You can obtain a `Bounds` one of two ways:

- By calling **Vessel:Bounds**

- By calling **Part:Bounds**

The bounds for a whole vessel and the bounds for one part work almost exactly the same way. Places where they differ will be explained below as they arise.

The reason this could be useful to a kerboscript program is that it lets you get a partial “picture” of the size of a ship, or a part, or check more precisely when landing “*what is the altitude of my landing leg’s foot above the ground?*” instead of “what is the altitude of my ship in general above the ground?”

Before you use a Bounds be certain you have read the section below on this page about **why you should re-use bounds if you can** (instead of re-getting them again and again with the :BOUNDS suffix call.)

### Quick start 1 - Radar altitude: the most useful thing

The explanation of the “Bounds” structure might get a bit involved below.

For most players, probably the only thing you really really care deeply about is the distance of the landing legs to the ground.

And you get that with the suffix `BOTTOMALTRADAR`. Here’s an example:

``` kerboscript
// How to get the distance of the bottom corner of the vessel's
// bounding box to the ground.
// As an example, try running this while you manually land,
// so you can see it working as you fly the lander:

local bounds_box is ship:bounds. // IMPORTANT! do this up front, not in the loop.
until terminal:input:haschar {
  clearscreen.
  print "PRESS ANY KEY TO QUIT".
  print "ALT:RADAR of ship bounding box's bottom corner is:".
  print round(bounds_box:BOTTOMALTRADAR, 1).
  wait 0.
}
terminal:input:getchar().
```

It may be more useful to choose a specific landing leg part and test with it instead of the whole vessel’s box, by doing something akin to this at the top of the above script instead:

``` kerboscript
// DELETE THIS LINE:
//    local bounds_box is ship:bounds. // IMPORTANT! do this up front, not in the loop.
//
// REPLACE WITH THESE LINES:
// Assumes you gave the nametag "sensing leg" to one of your landing legs:
//
set leg_part to ship:partstagged("sensing leg")[0].
local bounds_box is leg_part:bounds.

// (rest of the example is the same as above).
```

### Quick start 2 - Finding the corner you care about

The most universally helpful suffix of a `Bounds`, if you want to just learn one suffix and ignore the others, is probably the **Bounds:FURTHESTCORNER(ray)** suffix.

It lets you say “I just want to know where is the corner of this bounding box that is the furthest ‘that way’”.

For example, this gives you a position which is the bottom-most vertex of your ship’s bounding box:

``` kerboscript
set B to ship:BOUNDS.

// The furthest corner of the box in the downward (negative up) direction:
set bottom to B:FURTHESTCORNER( - up:vector ).
```

With this one suffix you can answer a lot of the relevant “ship size” questions like “Am i getting too close to that ship?, well, lets find out which vertex of its bounding box is closest to me…”.

### Quick Start 3 - A complex visual example drawing the bounds

There is an example program in the tutorials section that brings this all together to show you the bounds boxes visually on screen:

**Click here for an example program that displays bounds**

Trying that first (without necessarily understaand it right away) will help give you a visual guide to what is happening here.

### A Part:BOUNDS or Vessel:BOUNDS will move and rotate with the object

If you get a `Bounds` from calling either **Part:BOUNDS** or **Vessel:BOUNDS**, then that “bounds” is magically tied to the vessel or part it came from.

Internally, kOS is doing some “magic” to ensure that the `Bounds` structure “remembers” the part, or vessel, that it is associated with, and keeps itself updated to that part or vessel’s new moved position and orientation. This means the values for the “absolute” suffixes described in the table below (namely `ABSMIN`, `ABSMAX`, `ABSCENTER`, `ABSORIGIN`, `FACING`, `FURTHESTCORNER`, `BOTTOMALT`, and `BOTTOMALTRADAR`) will always be kept up to date every time you get their value it will be newly calculated and correct even though the part or vessel has been rotating or moving since you last called the `:BOUNDS` suffix.

#### SETTING a suffix of Bounds can break the link to its object

This “magically keep updating things” is only guaranteed to keep happening if you restrict yourself to only using GET access on Bounds suffixes. If you ever SET the `ABSORIGIN` or `FACING` suffixes to some other value, then Bounds will no longer keep updating that suffix to match the object it came from. (and consequently the other suffixes won’t be updating themselves properly either, as they depend on calculations from these two). This is not a bug. It’s intentional. When you SET a suffix of a Bounds, you are explicitly telling it to use your new value instead of its usual practice of always re-calculating it from the part or vessel it came from.

### A Bounds structure is re-usable. Please do re-use it.

While it may seem like these two examples below are the same, the second example is MUCH less of a burden on the KSP game than the first one:

``` kerboscript
// Example 1: An expensive example using :BOUNDS again and again:
//                (THIS IS A BAD PRACTICE):
// Please set the ship rotating before doing this, to prove that
// it is indeed seeing the new rotated positions:
//
print "100 samples of my min/max corners as I rotate:".
for i in range(0,100) {
  print i + ": absmin=" + SHIP:bounds:absmin + ", absmax=" + SHIP:bounds:absmax.
  wait 0.
}
```

``` kerboscript
// Example 2: The exact same thing, done more efficiently:
//                (THIS IS BETTER PRACTICE):
// Please set the ship rotating before doing this, to prove that
// it is indeed seeing the new rotated positions:
//
local B is SHIP:bounds. // get the :bounds suffix ONCE.
print "100 samples of my min/max corners as I rotate:".
for i in range(0,100) {
  print i + ": absmin=" + B:absmin + ", absmax=" + B:absmax.
  wait 0.
}
```

The reason example 1 is more expensive is that every time you call the :bounds suffix, you make kOS under the hood re-run some coordinate transformations, and the `Bounds` structure is explicitly designed to make it so you don’t have to keep doing that to make it accurate. It “remembers” which object’s orientation it needs to be using, and it keeps re-correcting itself to that objects orientation for you every time you use it.

The expense of calling `Part:BOUNDS` isn’t that bad and calling it repeatedly probably won’t really make your script suffer noticably. But when you do it for the whole vessel, calling `Vessel:BOUNDS` repeatedly, that can definitely result in noticable unnecessary computations being done by your computer.

For a more in-depth explanation of why it’s expensive to re-call the Bounds suffix over and over, if you care, see **The bottom of this page**. For now, it is sufficient to say “it’s expensive, don’t do it”.

### Things that will invalidate an existing Bounds

As explained elsewhere on this page, it is much faster and less taxing on the KSP game to re-use a `Bounds` instead of obtaining a new one. The `Bounds` object contains some internal logic to track rotation and movement of the ship so the bounds box will rotate properly with it, and the bounds boxes of individual parts will rotate if the part rotates.

However, be aware of these following situations that can cause a previously - obtained `Bounds` to become incorrect, and require you to get a new Bounds with the suffix. Because doing so is expensive, don’t fall to the temptation of just making your script easy to write by unconditionally re-getting the `Bounds` suffix all the time. Instead be aware of what makes you have to get a new Bounds, and don’t do so if these events aren’t happening:

A list of events that can make a `Bounds` become incorrect:

- A Part Bounds will need to be recalculated if the part shrinks or grows through actions such as these:

  > - Extending or retracting solar panels.
  >
  > - Extending or retracting Landing Gear.
  >
  > - Opening or closing cargo bay doors.
  >
  > - Moving robotic parts from the Breaking Ground DLC.
  >
  > - etc.

- A Vessel Bounds will need to be recalculated if any Part Bounds inside the vessel needs to be recalculated (see above list). In addition, the items on the following list will require a Vessel’s Bounds (but not individual parts’ bounds) to be recaculated:

  > - Anything that adds/removes parts obviously alters the bounding box of the vessel. These are examples but not an exhuastive list:
  >
  >   > - Docking and Undocking
  >   >
  >   > - Decoupling stages
  >   >
  >   > - Explosions
  >   >
  >   > - Using the asteroid grabber claw.
  >
  > - Anything that changes the vessel’s “control” orientation. (As in anything that makes the navball jump to a new orientation all at once). That invalidates the old bounding box because it swaps the meaning of which axis of the ship is the “fore” and which is the “starboard” and so on. These are examples but not an exhaustive list:
  >
  >   > - Right-clicking a docking port and saying “control from here”.
  >   >
  >   > - Right-clicking a lander can and choosing a new control orientation.
  >   >
  >   > - Entering IVA view (which has the side effect of making the game do a “control from here” on the cockpit part).

Also, be aware that getting a new **Part:BOUNDS** is a LOT less expensive than getting a whole new **Vessel:BOUNDS**, so if your script task does need to constantly re-get the bounds, try writing it in such a way that it only needs to re-get the bounds of one or two parts, not the whole vessel. (For example, for a landing script, maybe try to have your script learn which part of your vessel is the bottom-most part you’ll be landing on, and just use that one part’s bounds to test the height to the ground instead of the entire vessel’s bounds.)

### Making your own Bounds

There are a few suffixes of Bounds that are settable. Doing so isn’t very useful for Bounds coming from the vessel or a part. But the reason they are settable is so you can make your own bounds objects if you feel the need to.

At minimum to make your own bounds you will need these pieces of information:

> - The ABSORIGIN of the bounds.
>
> - The FACING of the bounds.
>
> - The RELMIN of the bounds.
>
> - The RELMAX of the bounds.

The following function will let you construct your own Bounds, although it’s not clear what use this would have yet:

``` kerboscript
local my_bounds is BOUNDS( ABSORIGIN, FACING, RELMIN, RELMAX ).
```

The other suffixes are derived from calculations based on these.

Example:

``` kerboscript
// Makes a bounds that is centered around a flag,
// oriented in that flag's UP direction, which
// goes a lot further up into the sky than it does down
// into the ground (to demonstrate that the bounds box
// doesn't have to span equally far in all directions
// around the origin, and thus why the origin isn't always
// the center of the box):
local my_flag is vessel("that flag").
local my_bounds is BOUNDS(
  my_flag:position,
  my_flag:up, // In this facing, Z = up/down, X = north/south, and Y = east/west.

  // box is 20x20x502 meters, centered in east/west/north/south terms, but
  // extending higher up in the +Z direction than down in the -Z direction:
  V(-10,-10, -2),
  V(10, 10, 500)
  ).
```

Again, it’s unclear how a script might use this, but it’s there for completeness.

Obviously, a bounds box you make manually yourself this way does not have the “magic” linkage to a vessel or part that the ones kOS makes have, and therefore its position is more fixed in space unless your script manually re-assignes its properties.

### Diagram

When looking at the suffix explanations below, these diagrams may help illustrate what is being talked about:

(image: Showing bounding box around a Vessel)

What some of the terms mean for a bounding box around a vessel.

(image: Showing bounding box around a Part)

What some of the terms mean for a bounding box around a part.

*structure* Bounds  
| Suffix | Type | Access | Description |
|----|----|----|----|
| **ABSORIGIN** | **Vector** | Get/Set | origin point of box, in absolute ship-raw coords. |
| **FACING** | **Direction** | Get/Set | The orientation of the box’s own reference frame. |
| **RELMIN** | **Vector** | Get/Set | a corner of the box in box’s own reference frame. |
| **RELMAX** | **Vector** | Get/Set | opposite corner of the box from RELMIN, in box’s own reference frame. |
| **ABSMIN** | **Vector** | Get only | a corner of the box in absolute (ship-raw) reference frame. |
| **ABSMAX** | **Vector** | Get only | opposite corner of the box from RELMIN, in absolute (ship-raw) reference frame. |
| **ABSCENTER** | **Vector** | Get only | center of the box (not its origin), in absolute (ship-raw) frame. |
| **RELCENTER** | **Vector** | Get only | center of the box (not its origin), in box’s own reference frame. |
| **EXTENTS** | **Vector** | Get/Set | A vector from box center to max corner, in box’s reference frame. |
| **SIZE** | **Vector** | Get/Set | Exactly 2 times EXTENTS - the vector from min corner to max, in box’s reference frame. |
| **FURTHESTCORNER(Vector ray)** | **Vector** | Get only | Position (in absolute ship-raw coords) of the box corner most “that-a-way”. |
| **BOTTOMALT** | **Scalar** | Get Only | Sea-level altitude of bottom-most corner of box. |
| **BOTTOMALTRADAR** | **Scalar** | Get Only | Radar altitude of bottom-most corner of box. |
| RELORIGIN is missing | n/a | DOES NOT EXIST | This suffix is deliberately missing because it would always be V(0,0,0). |

<!-- -->

Bounds:ABSORIGIN  
Type  
**Vector**

Access  
Get/Set but read the note below before you SET it.

The position of the origin point of the bounding box, expressed in absolute coordinates (what kOS calls the ship-raw reference frame, that the rest of the position vectors in kOS use.)

If this bounding box came from a Part, this will be the same as that part’s `Part:POSITION`, and will keep being “magically” updated to stay with that part’s position if it moves or rotates (but see note below).

If this bounding box came from a vessel, this will be the same as that vessel’s `Vessel:PARTS[0]:POSITION` (the position of its root part) and be “magically” updated to stay with that part’s position if it moves or rotates (but see note below). It is NOT `Vessel:position`, which is important. `Vessel:position` is the *center of mass* of a vessel. While kOS prefers to use CoM as the official position of a vessel most of the time, the fact that using fuel shifts the position of the CoM within the vessel made it impractical to use CoM for the vessel’s bounding box origin.

**WARNING about using SET with this suffix:** *If this bounds box was obtained using :attr:\`Part:BOUNDS\` or :attr:\`Vessel:BOUNDS\`, then this suffix keeps changing its value to remain correct as the vessel rotates or moves. But ONLY if you restrict your use of this suffix to GET-only. If you ever SET this suffix, kOS stops that auto-updating so it won’t override the value you gave. Generally, using SET on this suffix was only ever intended for Bounds you created manually with the BOUNDS() function.*

<!-- -->

Bounds:RELORIGIN  
Type  
Nonexistent

Access  
Nonexistent

**This suffix does not exist**. It is mentioned here simply because you might be trying to look up a suffix with this name, thinking it should exist, wondering “well, there’s an ABSMIN and a RELMIN, an ABSCENTER and a RELCENTER… where’s the RELORIGIN that should go with ABSORIGIN?”.

The reason there is no RELORIGIN is that given how a `Bounds` stores values, by its very definition the RELORIGIN would be V(0,0,0), always. It’s the origin of the bounding box, in the bounding box’s own reference frame - a reference frame with this spot as its origin.

<!-- -->

Bounds:FACING  
Type  
**Direction**

Access  
Get/Set but read the note below before you SET it.

This defines the orientation of this bounding box’s local reference frame, by providing a rotation that will get you from the bounding-box relative orientation (in which the X, Y, and Z axes are parallel to the bounding box’s edges) to the absolute orientation (the ship-raw orientation the rest of kOS uses).

If this bounding box came from a Part, this will be the same as that part’s `Part:FACING`, and will keep being “magically” updated to stay aligned with that part’s facing if it moves or rotates (but see note below).

If this bounding box came from a Vessel, this will be the same as that Vessel’s `Vessel:FACING`, and will keep being “magically” updated to stay aligned with that part’s facing if it moves or rotates (but see note below).

**WARNING about using SET with this suffix:** *If this bounds box was obtained using :attr:\`Part:BOUNDS\` or :attr:\`Vessel:BOUNDS\`, then this suffix keeps changing its value to remain correct as the vessel rotates or moves. But ONLY if you restrict your use of this suffix to GET-only. If you ever SET this suffix, kOS stops that auto-updating so it won’t override the value you gave. Generally, using SET on this suffix was only ever intended for Bounds you created manually with the BOUNDS() function.*

<!-- -->

Bounds:RELMIN  
Type  
**Vector** **in bounding-box relative reference frame**

Access  
Get/Set

A vector expressed in the bounding-box-relative reference frame (where the XYZ axes are parallel to the bounding box’s edges).

This defines one corner of the bounding box. It is the “negative-most” corner of the box. If you drew a vector from the box’s origin point to its “negative-most” corner, that would be this vector. By “negative-most” that simply means the corner where the X, Y, and Z coordinates have their smallest values. (again, in the bounding box’s own reference frame, not the absolute world (ship-raw) frame.)

This corner will always be the diagonally opposite corner from **Bounds:RELMAX**.

If you SET this value, you are changing the size of the bounding box, making it larger (or smaller), as well as stretching or shrinking it, depending on the new value you pick. Doing so doesn’t *actually* change the size of a part or vessel, and is really only useful if you are working with your own `Bounds` you created manually with the `Bounds()` built-in function.

Be careful when trying to “add” the RELMIN vector to other vectors in the game. It’s not oriented in ship-raw coords. To rotate it into ship-raw coords you can multiply it by the bounds facing like so: `MyBounds:FACING * MyBounds:RELMIN`.

<!-- -->

Bounds:RELMAX  
Type  
**Vector** **in bounding-box relative reference frame**

Access  
Get/Set

A vector expressed in the bounding-box-relative reference frame (where the XYZ axes are parallel to the bounding box’s edges).

This defines one corner of the bounding box. It is the “positive-most” corner of the box. If you drew a vector from the box’s origin point to its “positive-most” corner, that would be this vector. By “positive-most” that simply means the corner where the X, Y, and Z coordinates have their greatest values. (again, in the bounding box’s own reference frame, not the absolute world (ship-raw) frame.)

This corner will always be the diagonally opposite corner from **Bounds:RELMIN**.

If you SET this value, you are changing the size of the bounding box, making it larger (or smaller), as well as stretching or shrinking it, depending on the new value you pick. Doing so doesn’t *actually* change the size of a part or vessel, and is really only useful if you are working with your own `Bounds` you created manually with the `Bounds()` built-in function.

Be careful when trying to “add” the RELMAX vector to other vectors in the game. It’s not oriented in ship-raw coords. To rotate it into ship-raw coords you can multiply it by the bounds facing like so: `MyBounds:FACING * MyBounds:RELMAX`.

<!-- -->

Bounds:ABSMIN  
Type  
**Vector**

Access  
Get

This is the same point as **Bounds:RELMIN**, except it has been rotated and translated into absolute coordinates (what kOS calls the ship-raw reference frame, that the rest of the position vectors in kOS use.)

You cannot SET this value, because it is generated from the ABSORIGIN, the FACING, and the RELMIN.

Calculating the ABSMIN could be done in kerboscript from the other Bounds suffixes (see example below), but this is provided for convenience:

``` kerboscript
// The following two print lines should print
// the same vector, within reason.  (There may be a
// small floating point precision variance between them):
set B to ship:bounds.
print B:ABSMIN.
print B:ABSORIGIN + (B:FACING * B:RELMIN).
```

<!-- -->

Bounds:ABSMAX  
Type  
**Vector**

Access  
Get

This is the same point as **Bounds:RELMAX**, except it has been rotated and translated into absolute coordinates (what kOS calls the ship-raw reference frame, that the rest of the position vectors in kOS use.)

You cannot SET this value, because it is generated from the ABSORIGIN, the FACING, and the RELMAX.

Calculating the ABSMAX could be done in kerboscript from the other Bounds suffixes (see example below), but this is provided for convenience:

``` kerboscript
// The following two print lines should print
// the same vector, within reason.  (There may be a
// small floating point precision variance between them):
set B to ship:bounds.
print B:ABSMAX.
print B:ABSORIGIN + (B:FACING * B:RELMAX).
```

<!-- -->

Bounds:RELCENTER  
Type  
**Vector** **in bounding-box relative reference frame**

Access  
Get-only

The center of the bounding box, in its own relative reference frame. (Not the absolute ship-raw reference frame the rest of kOS uses.)

This is the offset between the bounding box’s origin and its center.

The origin of a bounding box is often not at its center because a bounding box can extend further in one direction than the other. For example a vessel’s root part is often up at the top of the rocket, such a vessel’s bounding box will extend much further in the “aft” direction than it does in the “fore” direction. The wing parts in the game are often defined with their origin point at the base where they glue to the fuselage, not out in the middle of the wing.

Instead of being provided directly, this value could be calculated from the RELMIN and RELMAX. It’s simply the point exactly halfway between those two opposite corners.

<!-- -->

Bounds:ABSCENTER  
Type  
**Vector**

Access  
Get-only

This is just the same thing as **Bounds:RELCENTER**, but in the absolute (ship-raw) reference frame which scripts might find more useful.

It’s exactly equivalent to doing this:

``` kerboscript
MyBounds:ABSORIGIN + (MyBounds:FACING * MyBounds:RELCENTER).
```

Instead of being provided directly, this value could be calculated from the ABSMIN and ABSMAX. It’s simply the point exactly halfway between those two opposite corners.

<!-- -->

Bounds:EXTENTS  
Type  
**Vector** **in bounding-box relative reference frame**

Access  
Get-only

A vector (in bounding-box relative reference frame, NOT the absolute (ship-raw) reference frame the rest of kOS uses) that describes where **Bounds:RELMAX** is, relative to to the box’s center (rather than to its origin).

Note that the vector in the inverse direction of this one (that you’d get by multiplying it by -1), points from the center to the oppposite corner, the **Bounds:RELMIN**.

<!-- -->

Bounds:SIZE  
Type  
**Vector** **in bounding-box relative reference frame**

Access  
Get-only

A vector (in bounding-box relative reference frame, NOT the absolute (ship-raw) reference frame the rest of kOS uses) that describes the ray from RELMIN to RELMAX that goes diagonally across the whole box. It’s always just the same thing you’d get if you took the **Bounds:EXTENTS** vector and multiplied it by the scalar 2.

<!-- -->

Bounds:FURTHESTCORNER(ray)  
Parameters  
- **ray** – The “that-a-way” **Vector** in absolute (ship-raw) reference frame.

Returns  
**Vector** in absolute (ship-raw) referece frame.

Returns the position (in absolute (ship-raw) reference frame) of whichever of the 8 corners of this bounding box is “furthest” in the direction the ray vector is pointing. Useful when you want to know the furthest a bounding box extends in some gameworld direction.

Examples:

``` kerboscript
// Assume other_vessel has been set to some vessel nearby
// other than the current SHIP:
//
local ves_box is other_vessel:bounds.
local top is ves_box:furthestcorner(up:vector).
local bottom is ves_box:furthestcorner(-up:vector).

local from_other_to_me is ship:position - other_vessel:position.
local nearest is ves_box:furthestcorner(from_other_to_me).
print "The closest point on the other vessel's bounds box is this far away:".
print nearest:mag.

// A more complex example showing how you might use bounds boxes
// when trying to figure out how big a target vessel is so you
// know how to go around it:
//
local my_left is -ship:facing:starvector.
local leftmost is ves_box:furthestcorner(my_left).
print "In order to go around the other vessel, to the left, ".
pritn "I would need to shift myself this far to my left:".
print vdot(-ship:facing:starvector, leftmost).
```

<!-- -->

Bounds:BOTTOMALT  
Type  
**Scalar**

Access  
Get-only

The above-sea-level altitude reading from the bottom-most corner of this bounding box, toward whichever Body the current CPU vessel is orbiting.

Note that it’s always using the CPU vessel’s *current* body to decide which body is the one that defines the bounding box’s “downward” direction for picking its bottom-most corner, and it uses that same body to decide what counts as “altitude”, regardless of wether the bounds box is a bounds box of the current CPU vessel or something else.

To put it another way: You can’t “read” what the altitude of a bounding box above the Mun is if your ship is currently in Kerbin’s sphere of influence. If you are currently orbiting Kerbin, it will assume that the “bottom” of any Bounds box you refer to means “corner closest to Kerbin” and “altitude” means “distance from Kerbin’s Sea level”. Once your CPU vessel moves into the Mun’s sphere of influence this will change it it will now assume that the “bottom” of a Bounds is the corner closest to the Mun and the altitude you care about is the altitude above the Mun.

This may seem like a limitation, but it really isn’t, since you wouldn’t be able to query a vessel or a part for its bounding box if that vessel was far enough away to be outside the loading distance and thus its full set of parts isn’t “there”. It would only be a limitation for cases where you are inventing your own bounds boxes from scratch.

<!-- -->

Bounds:BOTTOMALTRADAR  
Type  
**Scalar**

Access  
Get-only

The radar-altitude reading from the bottom-most corner of this bounding box, toward whichever Body the current CPU vessel is orbiting. Same as **Bounds:BOTTOMALT** except for the difference between above-sea-level altitude versus radar altitude.

### Side topic - what is a bounding box and how does kOS know about it?

A bounding box is a rectangular box around an item that represents the smallest space that contains all verteces of the item yet is still shaped like a box. It is common in graphics and video games for the GPU and/or game engine to maintain information about the bounding boxes of items in the game. Knowing this information is part of what they do to reduce their large workload. When checking if two items are colliding, or checking if part of object A blocks the line of sight between the camera and part of object B it’s trying to draw, a check against the bounding box first is quick and simple. If the thing you’re checking isn’t even intersecting the bounding box, then it’s impossible for it to be a hit on the actual complex shape inside it. The expensive check that looks at the exact shape of the object’s mesh can be skipped when you’re not even intersecting the bounding box around it.

#### Why is calling :bounds repeatedly a slow thing to do?

The bounding box Unity tracks for items is aligned with the XYZ axes of the game’s world coordinates, what kOS calls the “ship-raw” reference frame. This is vital for the game engine’s needs, as the speedy quick bounding box intersection tests work by doing simple greater-than and less-than tests of the coordinates. This means the box will also be “too big” if the item is rotated from the world’s XYZ axes, as the world-aligned box has to accomodate the item’s “diagonal” corners pushing the box bigger. For the purposes of a graphics engine, that’s fine, since erring on the side of a too-big bounding box is okay, since it’s nothing more than a time savings to short-circuit work, and not the final say-so on whether item A is touching item B.

To get a rotated box like is needed for kOS’s needs, where its tightly snug against the object in question, kOS has to go a bit more low-level and look at the actual meshes that make up the object, and look at *their* bounding boxes, which are aligned in the mesh’s own locally rotated XYZ axes, rather than world axes. Some ugly transforms of each of the 8 vertices of the mesh bounding box Unity knows about are needed, and there isn’t really a good way to do this without running a loop across all vertices of the box, which is what kOS does internally. For the whole vessel’s bounding box, this means doing those 8 vertices per part, on every part on the ship.

#### Why then is it faster to re-use the BOUNDS suffix?

Internally, kOS stores the *relative* bounds *in* the reference frame of the object (the *facing* suffix), and uses a delegate to keep getting the new orientation and origin of that object every time you ask for a Bounds’ suffix. Thus it doesn’t have to keep re-doing the transformations described above as the part rotates or shifts. It only has to apply the rotation and translation to the existing relative bounds it already calculated the expensive way the first time.

#### Credit to kRPC

The messy problem described above wasn’t solved until peeking at the code inside the kRPC mod, which also offers bounding box information. That peek showed a hint at the similar steps kOS would need to do to support the same thing, and gave an explanation why the “raw” bounding box that Unity gave was always too big and seemed wrong. That led to a lot of looking at answers on the Unity forum from other people who had the same problem, and did similar solutions to what kRPC was doing, indicating that despite looking like a lot of work, this was really the only way to do it. (Since kRPC and kOS are both GPL3, this peeking is totally legit.)


## ConsumedResource

A single resource value an engine consumes (i.e. fuel, oxidizer, etc). This is the type returned by the **Engine:CONSUMEDRESOURCES** suffix

*structure* ConsumedResource  
| Suffix | Type | Description |
|----|----|----|
| **NAME** | **String** | Resource name |
| **AMOUNT** | **Scalar** | Total amount remaining (only valid while engine is running) |
| **CAPACITY** | **Scalar** | Total amount when full (only valid while engine is running) |
| **DENSITY** | **Scalar** | Density of this resource |
| **FUELFLOW** | **Scalar** | Current volumetric flow rate of fuel |
| **MAXFUELFLOW** | **Scalar** | Untweaked maximum volumetric flow rate of fuel |
| **REQUIREDFLOW** | **Scalar** | Required volumetric flow rate of fuel for current throttle |
| **MASSFLOW** | **Scalar** | Current mass flow rate of fuel |
| **MAXMASSFLOW** | **Scalar** | Untweaked maximum mass flow rate of fuel |
| **RATIO** | **Scalar** | Volumetric flow ratio of this resource |

<!-- -->

ConsumedResource:NAME  
Access  
Get only

Type  
**String**

The name of the resource, i.e. “LIQUIDFUEL”, “ELECTRICCHARGE”, “MONOPROP”.

<!-- -->

ConsumedResource:AMOUNT  
Access  
Get only

Type  
**Scalar**

The value of how much resource is left and accessible to this engine. Only valid while the engine is running.

<!-- -->

ConsumedResource:CAPACITY  
Access  
Get only

Type  
**Scalar**

What AMOUNT would be if the resource was filled to the top. Only valid while the engine is running.

<!-- -->

ConsumedResource:DENSITY  
Access  
Get only

Type  
**Scalar**

The density value of this resource, expressed in Megagrams f mass per Unit of resource. (i.e. a value of 0.005 would mean that each unit of this resource is 5 kilograms. Megagrams \[metric tonnes\] is the usual unit that most mass in the game is represented in.)

<!-- -->

ConsumedResource:FUELFLOW  
Access  
Get only

Type  
**Scalar**

How much volume of this fuel is this engine consuming at this very moment.

<!-- -->

ConsumedResource:MAXFUELFLOW  
Access  
Get only

Type  
**Scalar**

How much volume of this fuel would this engine consume at standard pressure and velocity if the throttle was max at 1.0, and the thrust limiter was max at 100%.

<!-- -->

ConsumedResource:REQUIREDFLOW  
Access  
Get only

Type  
**Scalar**

How much volume of this fuel does this require at this very moment for the current throttle setting. This will usually equal FUELFLOW but may be higher for INTAKEAIR for instance.

<!-- -->

ConsumedResource:MASSFLOW  
Access  
Get only

Type  
**Scalar**

How much mass of this fuel is this engine consuming at this very moment.

<!-- -->

ConsumedResource:MAXMASSFLOW  
Access  
Get only

Type  
**Scalar**

How much mass of this fuel would this engine consume at standard pressure and velocity if the throttle was max at 1.0, and the thrust limiter was max at 100%.

<!-- -->

ConsumedResource:RATIO  
Access  
Get only

Type  
**Scalar**

What is the volumetric ratio of this fuel as a proportion of the overall fuel mixture, e.g. if this is 0.5 then this fuel is half the required fuel for the engine.


## ConsumedResourceRCS

A single resource value an rcs thruster consumes (i.e. monopropellant, etc). This is the type returned by the **RCS**:CONSUMEDRESOURCES suffix

*structure* ConsumedResourceRCS  
| Suffix | Type | Description |
|----|----|----|
| **NAME** | **String** | Resource name |
| **AMOUNT** | **Scalar** | Total amount remaining (only valid while engine is running) |
| **CAPACITY** | **Scalar** | Total amount when full (only valid while engine is running) |
| **DENSITY** | **Scalar** | Density of this resource |
| **RATIO** | **Scalar** | Volumetric flow ratio of this resource |

<!-- -->

ConsumedResourceRCS:NAME  
Access  
Get only

Type  
**String**

The name of the resource, i.e. “LIQUIDFUEL”, “ELECTRICCHARGE”, “MONOPROP”.

<!-- -->

ConsumedResourceRCS:AMOUNT  
Access  
Get only

Type  
**Scalar**

The value of how much resource is left and accessible to this thruster. Only valid while the thruster is running.

<!-- -->

ConsumedResourceRCS:CAPACITY  
Access  
Get only

Type  
**Scalar**

What AMOUNT would be if the resource was filled to the top. Only valid while the thruster is running.

<!-- -->

ConsumedResourceRCS:DENSITY  
Access  
Get only

Type  
**Scalar**

The density value of this resource, expressed in Megagrams f mass per Unit of resource. (i.e. a value of 0.005 would mean that each unit of this resource is 5 kilograms. Megagrams \[metric tonnes\] is the usual unit that most mass in the game is represented in.)

<!-- -->

ConsumedResourceRCS:RATIO  
Access  
Get only

Type  
**Scalar**

What is the volumetric ratio of this fuel as a proportion of the overall fuel mixture, e.g. if this is 0.5 then this fuel is half the required fuel for the thruster.


## Core

Core represents your ability to identify and interact directly with the running kOS processor. You can use it to access the parent vessel, or to perform operations on the processor’s part. You obtain a CORE structure by using the bound variable `core`.

*structure* CORE  
| Suffix | Type |
|----|----|
| All suffixes of **kOSProcessor** | **CORE** objects are a type of **kOSProcessor** |
| **VESSEL** | **Vessel** |
| **ELEMENT** | **Element** |
| **TAG** | **String** |
| **VERSION** | **VersionInfo** |
| **CURRENTVOLUME** | **Volume** |
| **MESSAGES** | **MessageQueue** |

**Members** {#id2 .colwidths-given .docutils .align-default}

<!-- -->

CORE:VESSEL  
Type  
VesselTarget

Access  
Get only

The vessel containing the current processor.

<!-- -->

CORE:ELEMENT  
Type  
Element

Access  
Get only

The element object containing the current processor.

<!-- -->

CORE:VERSION  
Type  
**VersionInfo**

Access  
Get only

The kOS version currently running.

<!-- -->

CORE:TAG  
Type  
**String**

Access  
Get/Set

The kOS name tag currently assigned to the part this core is inside. This is the same thing as **CORE:PART:TAG**.

<!-- -->

CORE:CURRENTVOLUME  
Type  
**Volume**

Access  
Get only

The currently selected volume for the current processor. This may be useful to prevent deleting files on the Archive, or for interacting with multiple local hard disks.

<!-- -->

CORE:MESSAGES  
Type  
**MessageQueue**

Access  
Get only

Returns this processsor’s message queue.


## CraftTemplate

*structure* CraftTemplate  
You can access **CraftTemplate** objects from the **KUniverse** bound variable. Templates can be used to launch new vessels, or read initial data about a craft, such as the description.

| Suffix          | Type       | Description                              |
|-----------------|------------|------------------------------------------|
| **NAME**        | **String** | Name of this craft template              |
| **FILEPATH**    | **String** | The path to the craft file               |
| **DESCRIPTION** | **String** | The description as saved in the editor   |
| **EDITOR**      | **String** | The editor where this craft was saved    |
| **LAUNCHSITE**  | **String** | The default launch site for this craft   |
| **MASS**        | **Scalar** | The default mass of the craft            |
| **COST**        | **Scalar** | The default cost of the craft            |
| **PARTCOUNT**   | **Scalar** | The total number of parts in this craft. |

<!-- -->

CraftTemplate:NAME  
Access  
Get only

Type  
**String**

Returns the name of the craft. It may differ from the file name.

<!-- -->

CraftTemplate:FILEPATH  
Access  
Get only

Type  
**String**

Returns the absolute file path to the craft file.

<!-- -->

CraftTemplate:DESCRIPTION  
Access  
Get only

Type  
**String**

Returns the description field of the craft, which may be edited from the drop down window below the craft name in the editor.

<!-- -->

CraftTemplate:EDITOR  
Access  
Get only

Type  
**String**

Name of the editor from which the craft file was saved. Valid values are `"VAB"` and `"SPH"`.

<!-- -->

CraftTemplate:LAUNCHSITE  
Access  
Get only

Type  
**String**

Returns the name of the default launch site of the craft. Valid values are `"LAUNCHPAD"` and `"RUNWAY"`.

<!-- -->

CraftTemplate:MASS  
Access  
Get only

Type  
**Scalar**

Returns the total default mass of the craft. This includes the dry mass and the mass of any resources loaded onto the craft by default.

<!-- -->

CraftTemplate:COST  
Access  
Get only

Type  
**Scalar**

Returns the total default cost of the craft. This includes the cost of the vessel itself as well as any resources loaded onto the craft by default.

<!-- -->

CraftTemplate:PARTCOUNT  
Access  
Get only

Type  
**Scalar**

Returns the total number of parts on the craft.


## CrewMember

Represents a single crew member of a vessel.

*structure* CrewMember  
| Suffix         | Type        | Description                              |
|----------------|-------------|------------------------------------------|
| **NAME**       | **String**  | crew member’s name                       |
| **GENDER**     | **String**  | “Male” or “Female”                       |
| **EXPERIENCE** | **Scalar**  | experience level (number of stars)       |
| **TRAIT**      | **String**  | “Pilot”, “Engineer” or “Scientist”       |
| **TOURIST**    | **Boolean** | true if this crew member is a tourist    |
| **PART**       | **Part**    | part in which the crew member is located |

<!-- -->

CrewMember:NAME  
Type  
**String**

Access  
Get only

crew member’s name

<!-- -->

CrewMember:GENDER  
Type  
**String**

Access  
Get only

“Male” or “Female”

<!-- -->

CrewMember:EXPERIENCE  
Type  
**Scalar**

Access  
Get only

experience level (number of stars)

<!-- -->

CrewMember:TRAIT  
Type  
**String**

Access  
Get only

crew member’s trait (specialization), for example “Pilot”

<!-- -->

CrewMember:TOURIST  
Type  
**Boolean**

Access  
Get only

true if this crew member is a tourist

<!-- -->

CrewMember:PART  
Type  
**Part**

Access  
Get only

**Part** this crew member is located in


## Decoupler

Some of the Parts returned by **LIST PARTS** will be of type **Decoupler**. It is a type of **Part**, and therefore can use all the suffixes of **Part**. It serves as base for all decouplers, separators, launch clamps and docking ports. Most **Decoupler** parts are actually **Separator** parts, which is where most of the suffixes for them are found.

*structure* Decoupler  
| Suffix                   | Type | Description                           |
|--------------------------|------|---------------------------------------|
| All suffixes of **Part** |      | A **Decoupler** is a kind of **Part** |

Most **Decoupler** parts are also **Separator** parts, and most of the useful suffixes for them are in **Separator**.


## DeltaV

A **DeltaV** contains information about the delta-V numbers the stock KSP game calculates for you in the user interface (in the staging list display). There are in fact two different kinds of DeltaV structures in kOS - one that refers to the whole veseel, or one that refers to just one stage of the vessel.

You can obtain a DeltaV about the sum of the whole vessel with `SHIP:DELTAV`. For example:

``` kerboscript
PRINT "Vessel's total dV number is " + SHIP:DELTAV:CURRENT.
```

You can obtain a DeltaV of just one stage with `SHIP:STAGEDELTAV(num)`. For Example:

``` kerboscript
PRINT "The Current Stage dV number is " + SHIP:STAGEDELTAV(SHIP:STAGENUM):CURRENT.
PRINT "The Next Stage dV number is " + SHIP:STAGEDELTAV(SHIP:STAGENUM-1):CURRENT.
PRINT "The Next Stage dV number is " + SHIP:STAGEDELTAV(SHIP:STAGENUM-2):CURRENT.
//
// etc..  Stages number downward from SHIP:STAGENUM to 0, just like
//        in the user interface stage list display.
```

The shortcut `STAGE:DELTAV` can be used as a shorthand for `SHIP:STAGEDELTAV(SHIP:STAGENUM)` (the currently active stage’s deltaV).

### Warning - stock numbers aren’t totally reliable

The stock DeltaV system was designed for human eyeballs to read, not for computer code to make reliable decisions from it. As such it does have some less-than-accurate traps you could fall into if you try to use it for script decisions. Be aware of these:

- The values take a few update ticks to “settle in” after a staging event.

- The values naturally fluctuate a bit between update ticks. The human watching the game doesn’t see this because the display gets rounded off, but a script reading the values will notice the slight variations.

- There are complex staging techniques that the stock deltaV calculations don’t quite understand. If you stage tanks away, asparagus-style, it might not be reliable.

- The delta V values are part of the user interface about the currently active vessel. They will probably be wrong for vessels that are not currently active. (i.e. if you have two vessels in loading distance, and are running scripts on both of them, the delta-V values might only be right for the one you are looking at, and wrong for the other one.)

### DeltaV Structure

*structure* DeltaV  
| Suffix | Type (units) | Access | Description |
|----|----|----|----|
| **CURRENT** | **Scalar** | Get only | How much DeltaV (meters/second) at curent atmospheric conditions? |
| **ASL** | **Scalar** | Get only | How much DeltaV (meters/second) at sea level conditions? |
| **VACUUM** | **Scalar** | Get only | How much DeltaV (meters/second) at vacuum conditions? |
| **DURATION** | **Scalar** | Get only | How many seconds at maxthrust will emit this deltaV? |
| **FORCECALC()** | (none) | method call | Call to force KSP to re-run its simulator to recalc deltaV. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

DeltaV:CURRENT  
Access  
Get only

Type  
**Scalar** in m/s

Returns stock KSP’s notion of how much deltaV there is. The stock deltaV calculation assumes all engine burns take place at the current atmospheric pressure the ship is in. This should match the value seen in the staging list during flight, (Including the sometimes incorrect values that stock KSP gives in its DeltaV calculations, unfortunately.)

Heed the warning above: Stock delta-V values might not be getting calculated if this vessel is not the currently active vessel.

<!-- -->

DeltaV:ASL  
Access  
Get only

Type  
**Scalar** in m/s

Returns stock KSP’s notion of how much deltaV there *would be* if all the burns took place at 1 ATM (sea level atmosphere). This should match the value seen in the staging list during construction if you had the delta-V readouts in sea level mode., (Including the sometimes incorrect values that stock KSP gives in its DeltaV calculations, unfortunately.)

Heed the warning above: Stock delta-V values might not be getting calculated if this vessel is not the currently active vessel.

<!-- -->

DeltaV:VACUUM  
Access  
Get only

Type  
**Scalar** in m/s

Returns stock KSP’s notion of how much deltaV there *would be* if all the burns took place in a vacuum. This should match the value seen in the staging list during construction if you had the delta-V readouts in vacuum mode., (Including the sometimes incorrect values that stock KSP gives in its DeltaV calculations, unfortunately.)

Heed the warning above: Stock delta-V values might not be getting calculated if this vessel is not the currently active vessel.

<!-- -->

DeltaV:DURATION  
Access  
Get only

Type  
**Scalar** in seconds

Returns stock KSP’s notion of how long it will take to cause this deltaV. (How much time it takes for the engine(s) to burn up the fuel if they are at MAXTHRUST). This should match the value seen in the staging list. (Including the sometimes incorrect values that stock KSP gives in its DeltaV calculations, unfortunately.)

Heed the warning above: Stock delta-V values might not be getting calculated if this vessel is not the currently active vessel.

<!-- -->

DeltaV:FORCECALC()  
Return type  
none (void)

The stock delta-V calculations are made by constantly running a small simulation in its head during flight that takes a few update ticks to arrive at the answer. Calling this method will force the stock game to mark its current delta-V values “dirty” and make it want to re-run the calculation. **DO NOT CALL THIS REPEATEDLY IN A LOOP OR A TRIGGER**. Calling this causes the game to lag if you keep doing it all the time (it generates “garbage” for the game to “collect”.)

After calling FORCECALC(), the deltaV values you see will be quite wrong for a few update ticks, while the game calculates the new values. Unfortunately, there isn’t a good way for a kerobscript to find out when the answer is final and the recalculation is over. (Sorry, we tried, but couldn’t find the API call in KSP that would tell us this.)

The only real way to decide the recalculation is over is to examine the output of the :ASL or :VACUUM suffixes and see when they seem to have settled on a number and stayed there a while. (don’t use :CURRENT for this, as it will naturally change if you are ascending or descending in atmosphere.) Be aware that a *small* fluctuation in the value is in fact expected, as the simulation KSP runs in its head is subject to floating point errors (i.e. while you see a value like “2345 m/s” in the User display, under the hood that value could actually be varying between 2345.11112 to 2345.11135 to 2345.11102, etc.)


## DockingPort

Some of the Parts returned by **LIST PARTS** will be of type **DockingPort**. Such part can also be retrieved from **TARGET**, if docking port is selected as target.

Note

New in version 0.18: The spelling of suffixes AQUIRERANGE, AQUIREFORCE, and AQUIRETORQUE on the **DockingPort** structure has been corrected. Please use ACQUIRERANGE, ACQUIREFORCE, and ACQUIRETORQURE instead. Using the old incorrect spelling, a deprecation exception will be thrown, with instruction to use the new spelling.

*structure* DockingPort  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Decoupler** |  | A **DockingPort** is a kind of **Decoupler** (which is **Part**) |
| **ACQUIRERANGE** | **Scalar** | active range of the port |
| **ACQUIREFORCE** | **Scalar** | force experienced when docking |
| **ACQUIRETORQUE** | **Scalar** | torque experienced when docking |
| **REENGAGEDDISTANCE** | **Scalar** | distance at which the port is reset |
| **DOCKEDSHIPNAME** | **String** | name of vessel the port is docked to |
| **NODEPOSITION** | **Vector** | coords of where the docking node attachment point is in SHIP-RAW xyz |
| **NODETYPE** | **String** | two nodes are only dockable together if their NODETYPE strings match |
| **PORTFACING** | **Direction** | facing of the port |
| **STATE** | **String** | current state of the port |
| **UNDOCK** |  | callable to release the dock |
| **PARTNER** | **DockingPort** | the docking port this docking port is attached to, or “None” if no such port |
| **HASPARTNER** | **Boolean** | whether or not this docking port is attached to another docking port |
| **TARGETABLE** | **Boolean** | check if this port can be targeted |

Note

**DockingPort** is a type of **Decoupler**, and therefore can use all the suffixes of **Decoupler**. Shown below are only the suffixes that are unique to **DockingPort**.

DockingPort:ACQUIRERANGE  
Type  
scalar

Access  
Get only

gets the range at which the port will “notice” another port and pull on it.

<!-- -->

DockingPort:ACQUIREFORCE  
Type  
scalar

Access  
Get only

gets the force with which the port pulls on another port.

<!-- -->

DockingPort:ACQUIRETORQUE  
Type  
scalar

Access  
Get only

gets the rotational force with which the port pulls on another port.

<!-- -->

DockingPort:REENGAGEDDISTANCE  
Type  
scalar

Access  
Get only

how far the port has to get away after undocking in order to re-enable docking.

<!-- -->

DockingPort:DOCKEDSHIPNAME  
Type  
**String**

Access  
Get only

name of vessel on the other side of the docking port.

<!-- -->

DockingPort:NODEPOSITION  
Type  
vector

Access  
Get only

The coordinates of the point on the docking port part where the port attachment spot is located. This is different from the part’s position itself because that’s the position of the center of the whole part. This is the position of the face of the docking port. Coordinates are in SHIP-RAW xyz coords.

<!-- -->

DockingPort:NODETYPE  
Type  
**String**

Access  
Get only

Each docking port has a node type string that specifies its compatibility with other docking ports. In order for two docking ports to be able to attach to each other, the values for their NODETYPEs must be the same.

The base KSP stock docking port parts all use one of the following three values:

> - “size0” for all Junior-sized docking ports.
>
> - “size1” for all Normal-sized docking ports.
>
> - “size2” for all Senior-sized docking ports.

Mods that provide their own new kinds of docking port might use any other value they feel like here, but only if they are trying to declare that the new part isn’t supposed to be able to connect to stock docking ports. Any docking port that is meant to connect to stock ports will have to adhere to the above scheme.

<!-- -->

DockingPort:PORTFACING  
Type  
**Direction**

Access  
Get only

Gets the facing of this docking port which may differ from the facing of the part itself if the docking port is aimed out the side of the part, as in the case of the inline shielded docking port.

<!-- -->

DockingPort:STATE  
Type  
**String**

Access  
Get only

One of the following string values:

`Ready`  
Docking port is not yet attached and will attach if it touches another.

`Docked (docker)`  
One port in the joined pair is called the docker, and has this state

`Docked (dockee)`  
One port in the joined pair is called the dockee, and has this state

`Docked (same vessel)`  
Sometimes KSP says this instead. It’s unclear what it means.

`Disabled`  
Docking port will refuse to dock if it bumps another docking port.

`PreAttached`  
Temporary state during the “wobbling” while two ports are magnetically touching but not yet docked solidly. During this state the two vessels are still tracked as separate vessels and haven’t become one yet.

<!-- -->

DockingPort:UNDOCK()  
Call this to cause the docking port to detach.

<!-- -->

DockingPort:PARTNER  
Type  
**DockingPort**, or the **String** “None” if no such port.

Access  
Get only

The docking port this docking port is attached to. If this docking port is not actually attached to another port, attempting to call this will return a String instead of a DockingPort, and that String will have the value “None”. (Alternatively, you can test if this docking port has a partner port attached by calling `DockingPort:HASPARTER`.)

<!-- -->

DockingPort:HASPARTNER  
Type  
**Boolean**

Access  
Get only

Whether or not this docking port is attached to another docking port.

<!-- -->

DockingPort:TARGETABLE  
Type  
**Boolean**

Access  
Get only

True if this part can be picked with `SET TARGET TO`.


## Element

An element is a *docked component* of a **Vessel**. When you dock several vessels together to create one larger vessel, you can obtain the “chunks” of the larger vessel organized by which original vessel they came from. These “chunks” are called elements, and they are what the Element structure refers to.

A list of elements from the vessel can be created by using the command:

``` kerboscript
list elements in eList.
// now eList is a list of elements from the vessel.
```

Each item of that list is one of the elements. The rest of this page describes the elements and what they do.

Note

Element boundries are not formed between two docking ports that were launched coupled. a craft with such an arrangement will appear as one element until you uncoupled the nodes and redocked

*structure* Element  
| Suffix           | Type       | Description                  |
|------------------|------------|------------------------------|
| **NAME**         | **String** | The name of the docked craft |
| **UID**          | **String** | Unique Identifier            |
| **PARTS**        | **List**   | all **Parts**                |
| **DOCKINGPORTS** | **List**   | all **DockingPorts**         |
| **VESSEL**       | **Vessel** | the parent **Vessel**        |
| **RESOURCES**    | **List**   | all **AggrgateResources**    |

<!-- -->

Element:UID  
Type  
**String**

Access  
Get only

A unique id

<!-- -->

Element:NAME  
Type  
**String**

Access  
Get/Set

The name of the Element element, is an artifact from the vessel the element belonged to before docking. Cannot be set to an empty **String**.

<!-- -->

Element:PARTS  
Type  
**List** of **Part** objects

Access  
Get only

A List of all the **parts** on the Element. `SET FOO TO SHIP:PARTS.` has exactly the same effect as `LIST PARTS IN FOO.`. For more information, see **ship parts and modules**.

<!-- -->

Element:DOCKINGPORTS  
Type  
**List** of **DockingPort** objects

Access  
Get only

A List of all the **docking ports** on the Element.

<!-- -->

Element:VESSEL  
Type  
**Vessel**

Access  
Get only

The parent vessel containing the element.

<!-- -->

Element:RESOURCES  
Type  
**List** of **AggregateResource** objects

Access  
Get only

A List of all the **AggregateResources** on the element.


## Engine

Some of the Parts returned by **LIST PARTS** will be of type Engine. It is also possible to get just the Engine parts by executing `LIST ENGINES`, for example:

``` kerboscript
LIST ENGINES IN myVariable.
FOR eng IN myVariable {
    print "An engine exists with ISP = " + eng:ISP.
}.
```

*structure* Engine  
| Suffix | Type (units) | Description |
|----|----|----|
| All suffixes of **Part** |  |  |
| **ACTIVATE** |  | Turn engine on |
| **SHUTDOWN** |  | Turn engine off |
| **THRUSTLIMIT** | **Scalar** (%) | Tweaked thrust limit |
| **MAXTHRUST** | **Scalar** (kN) | Untweaked thrust limit. Zero if engine disabled. |
| **MAXTHRUSTAT(pressure)** | **Scalar** (kN) | Max thrust at the specified pressure (in standard Kerbin atmospheres). Zero if engine disabled. |
| **THRUST** | **Scalar** (kN) | Current thrust. Zero if engine disabled. |
| **AVAILABLETHRUST** | **Scalar** (kN) | Available thrust at full throttle accounting for thrust limiter. Zero if engine disabled. |
| **AVAILABLETHRUSTAT(pressure)** | **Scalar** (kN) | Available thrust at the specified pressure (in standard Kerbin atmospheres). Zero if engine disabled. |
| **POSSIBLETHRUST** | **Scalar** (kN) | Possible thrust at full throttle accounting for thrust limiter, when the engine is enabled. |
| **POSSIBLETHRUSTAT(pressure)** | **Scalar** (kN) | Possible thrust at the specified pressure (in standard Kerbin atmospheres), when the engine is enabled. |
| **FUELFLOW** | **Scalar** (unit/s) | Current volumetric flow rate of fuel. |
| **MAXFUELFLOW** | **Scalar** (unit/s) | Untweaked maximum volumetric flow rate of fuel at full throttle. |
| **MASSFLOW** | **Scalar** (Mg/s) | Current mass flow rate of fuel. |
| **MAXMASSFLOW** | **Scalar** (Mg/s) | Untweaked maximum mass flow rate of fuel at full throttle. |
| **ISP** | **Scalar** | **Specific impulse** |
| **ISPAT(pressure)** | **Scalar** | **Specific impulse** at the given pressure (in standard Kerbin atmospheres). |
| **VACUUMISP** | **Scalar** | Vacuum **specific impulse** |
| **VISP** | **Scalar** | Synonym for VACUUMISP |
| **SEALEVELISP** | **Scalar** | **Specific impulse** at Kerbin sealevel |
| **SLISP** | **Scalar** | Synonym for SEALEVELISP |
| **FLAMEOUT** | **Boolean** | Check if no more fuel |
| **IGNITION** | **Boolean** | Check if engine is active |
| **ALLOWRESTART** | **Boolean** | Check if engine can be reactivated |
| **ALLOWSHUTDOWN** | **Boolean** | Check if engine can be shutdown |
| **THROTTLELOCK** | **Boolean** | Check if throttle can not be changed |
| **MULTIMODE** | **Boolean** | Check if engine has multiple modes |
| **MODES** | **List** | List (string) of the engine modes |
| **MODE** | **String** | Name of the current mode (only if multiple) |
| **TOGGLEMODE()** |  | Switch to another mode (only if multiple) |
| **PRIMARYMODE** | **Boolean** | Is the engine in primary mode? (only if multiple) |
| **AUTOSWITCH** | **Boolean** | Can the engine switch modes automatically? (only if multiple) |
| **HASGIMBAL** | **Boolean** | Check if engine has gimbal |
| **GIMBAL** | **Gimbal** | Gimbal of this engine (only if available) |
| **ULLAGE** | **Boolean** | Does this engine need ullage (for RealFuels) |
| **FUELSTABILITY** | **Scalar** | How stable is the fuel for this engine (for RealFuels) |
| **PRESSUREFED** | **Boolean** | Is this engine pressure fed? (for RealFuels) |
| **IGNITIONS** | **Scalar** | Number of ignitions remaining for this engine (for RealFuels) |
| **MINTHROTTLE** | **Scalar** | The minimum throttle setting for this engine (for RealFuels) |
| **CONFIG** | **String** | Engine configuration name (for RealFuels) |
| **CONSUMEDRESOURCES** | **Lexicon** of **ConsumedResource** | The fuel resources this engine consumes, and in what ratios |

Members {#id9 .colwidths-given .docutils .align-default}

Note

**Engine** is a type of **Part**, and therefore can use all the suffixes of **Part**. Shown below are only the suffixes that are unique to **Engine**.

Engine:ACTIVATE()  
Call to make the engine turn on.

<!-- -->

Engine:SHUTDOWN()  
Call to make the engine turn off.

<!-- -->

Engine:THRUSTLIMIT  
Access  
Get/Set

Type  
**Scalar** (%)

If this an engine with a thrust limiter (tweakable) enabled, what percentage is it limited to? Note that this is expressed as a percentage, not a simple 0..1 coefficient. e.g. To set thrustlimit to half, you use a value of 50.0, not 0.5.

This value is not allowed to go outside the range \[0..100\]. If you attempt to do so, it will be clamped down into the allowed range.

Note that although a kerboscript is allowed to set the value to a very precise number (for example 10.5123), the stock in-game display widget that pops up when you right-click the engine will automatically round it to the nearest 0.5 whenever you open the panel. So if you do something like `set ship:part[20]:thrustlimit to 10.5123.` in your script, then look at the rightclick menu for the engine, the very act of just looking at the menu will cause it to become 10.5 instead of 10.5123. There isn’t much that kOS can do to change this. It’s a user interface decision baked into the stock game.

<!-- -->

Engine:MAXTHRUST  
Access  
Get only

Type  
**Scalar** (kN)

How much thrust would this engine give at its current atmospheric pressure and velocity if the throttle was max at 1.0, and the thrust limiter was max at 100%. Note this might not be the engine’s actual max thrust it could have under other air pressure conditions. Some engines have a very different value for MAXTHRUST in vacuum as opposed to at sea level pressure. Also, some jet engines have a very different value for MAXTHRUST depending on how fast they are currently being rammed through the air. Also note that this will read zero if the engine is currently disabled.

<!-- -->

Engine:MAXTHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

How much thrust would this engine give if both the throttle and thrust limtier was max at the current velocity, and at the given atmospheric pressure. Use a pressure of 0.0 for vacuum, and 1.0 for sea level (on Kerbin) (or more than 1 for thicker atmospheres like on Eve). Note that this will read zero if the engine is currently disabled. (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

Engine:THRUST  
Access  
Get only

Type  
**Scalar** (kN)

How much thrust is this engine giving at this very moment.

<!-- -->

Engine:AVAILABLETHRUST  
Access  
Get only

Type  
**Scalar** (kN)

Taking into account the thrust limiter tweakable setting, how much thrust would this engine give if the throttle was max at its current thrust limit setting and atmospheric pressure and velocity conditions. Note that this will read zero if the engine is currently disabled.

<!-- -->

Engine:AVAILABLETHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

Taking into account the thrust limiter tweakable setting, how much thrust would this engine give if the throttle was max at its current thrust limit setting and velocity, but at a different atmospheric pressure you pass into it. The pressure is measured in ATM’s, meaning 0.0 is a vacuum, 1.0 is sea level at Kerbin. Note that this will read zero if the engine is currently disabled. (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

Engine:POSSIBLETHRUST  
Access  
Get only

Type  
**Scalar** (kN)

Taking into account the thrust limiter tweakable setting, how much thrust would this engine give if the throttle was max at its current thrust limit setting and atmospheric pressure and velocity conditions. This will give the correct value even if the engine is currently disabled.

<!-- -->

Engine:POSSIBLETHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

Taking into account the thrust limiter tweakable setting, how much thrust would this engine give if the throttle was max at its current thrust limit setting and velocity, but at a different atmospheric pressure you pass into it. The pressure is measured in ATM’s, meaning 0.0 is a vacuum, 1.0 is sea level at Kerbin. This will give the correct value even if the engine is currently disabled. (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

Engine:FUELFLOW  
Access  
Get only

Type  
**Scalar** (units/s)

How much fuel volume is this engine consuming at this very moment.

<!-- -->

Engine:MAXFUELFLOW  
Access  
Get only

Type  
**Scalar** (units/s)

How much fuel volume would this engine consume at standard pressure and velocity if the throttle was max at 1.0, and the thrust limiter was max at 100%. Note this might not be the engine’s actual max fuel flow it could have under other air pressure conditions. Some jet engines have a very different fuel consumption depending on how fast they are currently being rammed through the air.

<!-- -->

Engine:MASSFLOW  
Access  
Get only

Type  
**Scalar** (Mg/s)

How much fuel mass is this engine consuming at this very moment.

<!-- -->

Engine:MAXMASSFLOW  
Access  
Get only

Type  
**Scalar** (Mg/s)

How much fuel mass would this engine consume at standard pressure and velocity if the throttle was max at 1.0, and the thrust limiter was max at 100%. Note this might not be the engine’s actual max fuel flow it could have under other air pressure conditions. Some jet engines have a very different fuel consumption depending on how fast they are currently being rammed through the air.

<!-- -->

Engine:ISP  
Access  
Get only

Type  
**Scalar**

**Specific impulse**

<!-- -->

Engine:ISPAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar**

**Specific impulse** at the given atmospheric pressure. Use a pressure of 0 for vacuum, and 1 for sea level (on Kerbin). (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

Engine:VACUUMISP  
Access  
Get only

Type  
**Scalar**

Vacuum **specific impulse**

<!-- -->

Engine:VISP  
Access  
Get only

Type  
**Scalar**

Synonym for :VACUUMISP

<!-- -->

Engine:SEALEVELISP  
Access  
Get only

Type  
**Scalar**

**Specific impulse** at Kerbin sealevel.

<!-- -->

Engine:SLISP  
Access  
Get only

Type  
**Scalar**

Synonym for :SEALEVELISP

<!-- -->

Engine:FLAMEOUT  
Access  
Get only

Type  
**Boolean**

Is this engine failed because it is starved of a resource (liquidfuel, oxidizer, oxygen)?

<!-- -->

Engine:IGNITION  
Access  
Get only

Type  
**Boolean**

Has this engine been ignited? If both **Engine:IGNITION** and **Engine:FLAMEOUT** are true, that means the engine could start up again immediately if more resources were made available to it.

<!-- -->

Engine:ALLOWRESTART  
Access  
Get only

Type  
**Boolean**

Is this an engine that can be started again? Usually True, but false for solid boosters.

<!-- -->

Engine:ALLOWSHUTDOWN  
Access  
Get only

Type  
**Boolean**

Is this an engine that can be shut off once started? Usually True, but false for solid boosters.

<!-- -->

Engine:THROTTLELOCK  
Access  
Get only

Type  
**Boolean**

Is this an engine that is stuck at a fixed throttle? (i.e. solid boosters)

<!-- -->

Engine:MULTIMODE  
Access  
Get only

Type  
**Boolean**

Does this engine have multiple modes (i.e. RAPIER)? Check this before calling multi-mode specific suffixes.

<!-- -->

Engine:MODES  
Access  
Get only

Type  
**List** of strings

Lists names of modes of this engine if multimode, returns a list of 1 string “Single mode” otherwise.

<!-- -->

Engine:MODE  
Access  
Get only

Type  
**String**

Name of the current mode. Only assessible for multi-mode engines.

<!-- -->

Engine:TOGGLEMODE()  
Call to switch to another mode. Only assessible for multi-mode engines.

<!-- -->

Engine:PRIMARYMODE  
Access  
Get/Set

Type  
**Boolean**

True for primary mode, false for secondary. Setting to other value equals toggling the mode. Only assessible for multi-mode engines.

<!-- -->

Engine:AUTOSWITCH  
Access  
Get/Set

Type  
**Boolean**

Is automatic switching enabled? Can set to switch between manual and automatic switching. Only assessible for multi-mode engines.

<!-- -->

Engine:HASGIMBAL  
Access  
Get only

Type  
**Boolean**

Does this engine have a gimbal enabled?

<!-- -->

Engine:GIMBAL  
Access  
Get only

Type  
**Gimbal**

Returns the **Gimbal** attached to this engine. Only accessible if the gimbal is present (Use **Engine:HASGIMBAL** to check if available).

<!-- -->

Engine:ULLAGE  
Access  
Get only

Type  
**Boolean**

If RealFuels is installed, returns true if this engine is a type of engine that requires ullage, otherwise returns false. Note: this is a static property of the engine, for current fuel status, check FUELSTABILITY.

<!-- -->

Engine:FUELSTABILITY  
Access  
Get only

Type  
**Scalar**

If RealFuels is installed, returns the fuel stability of this engine as a value between 0 and 1 (where 1 is fullly stable), otherwise returns 1. Engines that don’t require ullage will always return 1, unless they are pressure fed and the feed pressure is too low.

<!-- -->

Engine:PRESSUREFED  
Access  
Get only

Type  
**Boolean**

If RealFuels is installed, returns true if this engine is pressure fed, otherwise returns false.

<!-- -->

Engine:IGNITIONS  
Access  
Get only

Type  
**Scalar**

If RealFuels is installed, returns the number of ignitions remaining, or -1 if it is unlimited, otherwise returns -1.

<!-- -->

Engine:MINTHROTTLE  
Access  
Get only

Type  
**Scalar**

If RealFuels is installed, returns the minimum throttle setting as a value between 0 and 1, otherwise returns 0.

<!-- -->

Engine:CONFIG  
Access  
Get only

Type  
**String**

If RealFuels is installed, returns the configuration name of this engine if applicable, otherwise returns the part title.

<!-- -->

Engine:CONSUMEDRESOURCES  
Access  
Get only

Type  
**Lexicon** of **ConsumedResource**

The fuel resources this engine consumes, and in what ratios.


## Gimbal

Many engines in KSP have thrust vectoring gimbals which are handled by their own module

*structure* Gimbal  
| Suffix | Type (units) | Description |
|----|----|----|
| All suffixes of **PartModule** |  |  |
| **LOCK** | **Boolean** | Is the Gimbal locked in neutral position? |
| **PITCH** | **Boolean** | Does the Gimbal respond to pitch controls? |
| **YAW** | **Boolean** | Does the Gimbal respond to yaw controls? |
| **ROLL** | **Boolean** | Does the Gimbal respond to roll controls? |
| **LIMIT** | **Scalar** (%) | Percentage of the maximum range the Gimbal is allowed to travel |
| **RANGE** | **Scalar** (deg) | The Gimbal’s Possible Range of movement |
| **RESPONSESPEED** | **Scalar** | The Gimbal’s Possible Rate of travel |
| **PITCHANGLE** | **Scalar** | Current Gimbal Pitch |
| **YAWANGLE** | **Scalar** | Current Gimbal Yaw |
| **ROLLANGLE** | **Scalar** | Current Gimbal Roll |

Note

**Gimbal** is a type of **PartModule**, and therefore can use all the suffixes of **PartModule**. Shown below are only the suffixes that are unique to **Gimbal**. **Gimbal** can be accessed as **Engine:GIMBAL** atribute of **Engine**.

Gimbal:LOCK  
Type  
**Boolean**

Access  
Get/Set

Is this gimbal locked to neutral position and not responding to steering controls right now? When you set it to true it will snap the engine back to 0s for pitch, yaw and roll

<!-- -->

Gimbal:PITCH  
Type  
**Boolean**

Access  
Get/Set

Is the gimbal responding to pitch controls? Relevant only if the gimbal is not locked.

<!-- -->

Gimbal:YAW  
Type  
**Boolean**

Access  
Get/Set

Is the gimbal responding to yaw controls? Relevant only if the gimbal is not locked.

<!-- -->

Gimbal:ROLL  
Type  
**Boolean**

Access  
Get/Set

Is the gimbal responding to roll controls? Relevant only if the gimbal is not locked.

<!-- -->

Gimbal:LIMIT  
Type  
**Scalar** (%)

Access  
Get/Set

Percentage of maximum range this gimbal is allowed to travel

<!-- -->

Gimbal:RANGE  
Type  
**Scalar** (deg)

Access  
Get only

The maximum extent of travel possible for the gimbal along all 3 axis (Pitch, Yaw, Roll)

<!-- -->

Gimbal:RESPONSESPEED  
Type  
**Scalar**

Access  
Get only

A Measure of the rate of travel for the gimbal

<!-- -->

Gimbal:PITCHANGLE  
Type  
**Scalar**

Access  
Get only

The gimbals current pitch, has a range of -1 to 1. Will always be 0 when LOCK is true

<!-- -->

Gimbal:YAWANGLE  
Type  
**Scalar**

Access  
Get only

The gimbals current yaw, has a range of -1 to 1. Will always be 0 when LOCK is true

<!-- -->

Gimbal:ROLLANGLE  
Type  
**Scalar**

Access  
Get only

The gimbals current roll, has a range of -1 to 1. Will always be 0 when LOCK is true


## kOSProcessor

The type of structures returned by kOS when querying a module that contains a kOS processor.

*structure* kOSProcessor  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **PartModule** |  | **kOSProcessor** objects are a type of **PartModule** |
| **MODE** | **String** | OFF, READY or STARVED |
| **ACTIVATE** | None | Activates this processor |
| **DEACTIVATE** | None | Deactivates this processor |
| **TAG** | **String** | This processor’s name tag |
| **VOLUME** | **Volume** | This processor’s hard disk |
| **BOOTFILENAME** | **String** | The filename for the boot file on this processor |
| **CONNECTION** | **Connection** | Returns your connection to this processor |

Note

A **kOSProcessor** is a type of **PartModule**, and therefore can use all the suffixes of **PartModule**.

kOSProcessor:MODE  
Access  
Get only

Type  
**String**

Indicates the current state of this processor. OFF - deactivated, READY - active, or STARVED - no power.

<!-- -->

kOSProcessor:ACTIVATE()  
Returns  
None

Activate this processor

<!-- -->

kOSProcessor:DEACTIVATE()  
Returns  
None

Deactivate this processor

<!-- -->

kOSProcessor:TAG  
Access  
Get only

Type  
**String**

This processor’s name tag

<!-- -->

kOSProcessor:VOLUME  
Access  
Get only

Type  
**Volume**

This processor’s hard disk.

<!-- -->

kOSProcessor:BOOTFILENAME  
Access  
Get or Set

Type  
**String**

The filename for the boot file on this processor. This may be set to an empty **string** “” or to “None” to disable the use of a boot file.

<!-- -->

kOSProcessor:CONNECTION  
Return  
**Connection**

Returns your connection to this processor.


## LaunchClamp

**LaunchClamp** is there to help you identify launch clamps in parts and is of type **Decoupler** (which is **Part**).

*structure* LaunchClamp  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Decoupler** |  | A **LaunchClamp** is a kind of **Decoupler** (which is **Part**) |


## Maneuver Node

*Contents*

> - **NODE()**
>
> - **ADD**
>
> - **REMOVE**
>
> - **NEXTNODE**
>
> - **HASNODE**
>
> - **ManeuverNode**

A planned velocity change along an orbit. These are the nodes that you can set in the KSP user interface. Setting one through kOS will make it appear on the in-game map view, and creating one manually on the in-game map view will cause it to be visible to kOS.

Warning

Be aware that a limitation of KSP makes it so that some vessels’ maneuver node systems cannot be accessed. KSP appears to limit the maneuver node system to only functioning on the current PLAYER vessel, under the presumption that its the only vessel that needs them, as ever other vessel cannot be maneuvered. kOS can maneuver a vessel that is not the player vessel, but it cannot overcome this limitation of the base game that unloads the maneuver node system for other vessels.

Be aware that the effect this has is that when you try to use some of these commands on some vessels, they won’t work because those vessels do not have their maneuver node system in play. This is mostly only going to happen when you try to run a script on a vessel that is not the current player active vessel.

### Creation

NODE(time, radial, normal, prograde)  
Parameters  
- **time** – **TimeSpan** (ETA), **TimeStamp** (UT), or **Scalar** (UT)

- **radial** – (m/s) Delta-V in radial-out direction

- **normal** – (m/s) Delta-V normal to orbital plane

- **prograde** – (m/s) Delta-V in prograde direction

Returns  
**ManeuverNode**

You can make a maneuver node in a variable using the **NODE** function. The radial, normal, and prograde parameters represent the 3 axes you can adjust on the manuever node. The time parameter represents when the node is along a vessel’s path. The time parameter has two different possible meanings depending on what kind of value you pass in for it. It’s either an absolute time since the game started, or it’s a relative time (ETA) from now, according to the following rule:

Using a TimeSpan for time means it’s an ETA time offset relative to right now at the moment you called this function:

``` kerboscript
   // Example: This makes a node 2 minutes and 30 seconds from now:
   SET myNode to NODE( TimeSpan(0, 0, 0, 2, 30), 0, 50, 10 ).
   // Example: This also makes a node 2 minutes and 30 seconds from now,
   // but does it by total seconds (2*60 + 30 = 150):
   SET myNode to NODE( TimeSpan(150), 0, 50, 10 ).

Using a TimeStamp, or a Scalar number of seconds for time means
it's a time expressed in absolute universal time since game
start::

   // Example: A node at: year 5, day 23, hour 1, minute 30, second zero:
   SET myNode to NODE( TimeStamp(5,23,1,30,0), 0, 50, 10 ).

   // Using a Scalar number of seconds for time also means it's
   // a time expressed in absolute universal time (seconds since
   // epoch):
   // Example: A node exactly one hour (3600 seconds) after the
   // campaign started:
   SET myNode to NODE( 3600, 0, 50, 10 ).

Either way, once you have a maneuver node in a variable, you use the :global:`ADD` and :global:`REMOVE` commands to attach it to your vessel's flight plan. A kOS CPU can only manipulate the flight plan of its :ref:`CPU vessel <cpu vessel>`.
```

Once you have created a node, it’s just a hypothetical node that hasn’t been attached to anything yet. To attach a node to the flight path, you must use the command **ADD** to attach it to the ship.

<!-- -->

ADD  
To put a maneuver node into the flight plan of the current **CPU vessel** (i.e. `SHIP`), just **ADD** it like so:

``` kerboscript
SET myNode to NODE( TIME:SECONDS+200, 0, 50, 10 ).
ADD myNode.
```

You should immediately see it appear on the map view when you do this. The **ADD** command can add nodes anywhere within the flight plan. To insert a node earlier in the flight than an existing node, simply give it a smaller **ETA** time and then **ADD** it.

Warning

As per the warning above at the top of the section, ADD won’t work on vessels that are not the active vessel.

<!-- -->

REMOVE  
To remove a maneuver node from the flight path of the current **CPU vessel** (i.e. `SHIP`), just **REMOVE** it like so:

``` kerboscript
REMOVE myNode.
```

Warning

As per the warning above at the top of the section, REMOVE won’t work on vessels that are not the active vessel.

<!-- -->

NEXTNODE  
**NEXTNODE** is a built-in variable that always refers to the next upcoming node that has been added to your flight plan:

``` kerboscript
SET MyNode to NEXTNODE.
PRINT NEXTNODE:PROGRADE.
REMOVE NEXTNODE.
```

Currently, if you attempt to query **NEXTNODE** and there is no node on your flight plan, it produces a run-time error. (This needs to be fixed in a future release so it is possible to query whether or not you have a next node).

Warning

As per the warning above at the top of the section, NEXTNODE won’t work on vessels that are not the active vessel.

The special identifier **NEXTNODE** is a euphemism for “whichever node is coming up soonest on my flight path”. Therefore you can remove a node even if you no longer have the maneuver node variable around, by doing this:

``` kerboscript
REMOVE NEXTNODE.
```

<!-- -->

HASNODE  
Type  
**Boolean**

Access  
Get only

Returns true if there is a planned maneuver **ManeuverNode** in the **CPU vessel’s** flight plan. This will always return false for the non-active vessel, as access to maneuver nodes is limited to the active vessel.

<!-- -->

ALLNODES  
Type  
**List** of **ManeuverNode** elements

Access  
Get only

Returns a list of all **ManeuverNode** objects currently on the **CPU vessel’s** flight plan. This list will be empty if no nodes are planned, or if the **CPU vessel** is currently unable to use maneuver nodes.

Note

If you store a reference to this list in a variable, the variable’s instance will not be automatically updated if you **ADD** or **REMOVE** maneuver nodes to the flight plan.

Note

Adding a **ManeuverNode** to this list, or a reference to this list **will not** add it to the flight plan. Use the **ADD** command instead.

### Structure

*structure* ManeuverNode  
Here are some examples of accessing the suffixes of a **ManeuverNode**:

``` kerboscript
// creates a node 60 seconds from now with
// prograde = 100 m/s
SET X TO NODE(TIME:SECONDS+60, 0, 0, 100).

ADD X.            // adds maneuver to flight plan

PRINT X:PROGRADE. // prints 100.
PRINT X:ETA.      // prints seconds till maneuver
PRINT X:TIME.     // prints exact UT time of manuever
PRINT X:DELTAV    // prints delta-v vector

REMOVE X.         // remove node from flight plan

// Create a blank node
SET X TO NODE(0, 0, 0, 0).

ADD X.                 // add Node to flight plan
SET X:PROGRADE to 500. // set prograde dV to 500 m/s
SET X:ETA to 30.       // Set to 30 sec from now

PRINT X:ORBIT:APOAPSIS.  // apoapsis after maneuver
PRINT X:ORBIT:PERIAPSIS. // periapsis after maneuver
```

| Suffix | Type (units) | Access | Description |
|----|----|----|----|
| **DELTAV** | **Vector** (m/s) | Get only | The burn vector with magnitude equal to delta-V |
| **BURNVECTOR** | **Vector** (m/s) | Get only | Alias for **DELTAV** |
| **ETA** | **Scalar** (s) | Get/Set | Time until this maneuver |
| **TIME** | **Scalar** (s) | Get/Set | Universal Time of this maneuver |
| **PROGRADE** | **Scalar** (m/s) | Get/Set | Delta-V along prograde |
| **RADIALOUT** | **Scalar** (m/s) | Get/Set | Delta-V along radial to orbited **Body** |
| **NORMAL** | **Scalar** (m/s) | Get/Set | Delta-V along normal to the **Vessel**’s **Orbit** |
| **ORBIT** | **Orbit** | Get only | Expected **Orbit** after this maneuver |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

ManeuverNode:DELTAV  
Access  
Get only

Type  
**Vector**

The vector giving the total burn of the node. The vector can be used to steer with, and its magnitude is the delta V of the burn.

<!-- -->

ManeuverNode:BURNVECTOR  
Alias for **ManeuverNode:DELTAV**.

<!-- -->

ManeuverNode:ETA  
Access  
Get/Set

Type  
**Scalar**

The number of seconds until the expected burn time. If you SET this, it will actually move the maneuver node along the path in the map view, identically to grabbing the maneuver node and dragging it.

<!-- -->

ManeuverNode:TIME  
Access  
Get/Set

Type  
**Scalar**

The time of the node in universal time, rather than ETA relative to the current time. This should be the same as adding **ManeuverNode:ETA** to `TIME:SECONDS`.

<!-- -->

ManeuverNode:PROGRADE  
Access  
Get/Set

Type  
**Scalar**

The delta V in (meters/s) along just the prograde direction (the yellow and green ‘knobs’ of the maneuver node). A positive value is a prograde burn and a negative value is a retrograde burn.

<!-- -->

ManeuverNode:RADIALOUT  
Access  
Get/Set

Type  
**Scalar**

The delta V in (meters/s) along just the radial direction (the cyan knobs’ of the maneuver node). A positive value is a radial out burn and a negative value is a radial in burn.

<!-- -->

ManeuverNode:NORMAL  
Access  
Get/Set

Type  
**Scalar**

The delta V in (meters/s) along just the normal direction (the purple knobs’ of the maneuver node). A positive value is a normal burn and a negative value is an anti-normal burn.

<!-- -->

ManeuverNode:ORBIT  
Access  
Get only

Type  
**Orbit**

The new orbit patch that will begin starting with the burn of this node, under the assumption that the burn will occur exactly as planned.


## Part

These are the generic properties every PART has. You can obtain a list of values of type Part using the **LIST PARTS command**.

*structure* Part  
| Suffix | Type | Description |
|----|----|----|
| **NAME** | **String** | Name of this part |
| **TITLE** | **String** | Title as it appears in KSP |
| **MASS** | **Scalar** | Current mass of part and its resources |
| **DRYMASS** | **Scalar** | Mass of part if all resources were empty |
| **WETMASS** | **Scalar** | Mass of part if all resources were full |
| **TAG** | **String** | Name-tag if assigned by the player |
| **CONTROLFROM** | None | Call to control-from to this part |
| **STAGE** | **Scalar** | The stage this is associated with |
| **CID** | **String** | Craft-Unique identifying number of this part |
| **UID** | **String** | Universe-Unique identifying number of this part |
| **ROTATION** | **Direction** | The rotation of this part’s \\x\\-axis |
| **POSITION** | **Vector** | The location of this part in the universe |
| **FACING** | **Direction** | the direction that this part is facing |
| **BOUNDS** | **Bounds** | Bounding-box information about this part’s shape |
| **RESOURCES** | **List** | list of the **Resource** in this part |
| **TARGETABLE** | **Boolean** | true if this part can be selected as a target |
| **SHIP** | **Vessel** | the vessel that contains this part |
| **GETMODULE(name)** | **PartModule** | Get one of the **PartModules** by name |
| **GETMODULEBYINDEX(index)** | **PartModule** | Get one of the **PartModules** by index |
| **MODULES** | **List** | Names (**String**) of all **PartModules** |
| **ALLMODULES** | **List** | Same as **MODULES** |
| **HASMODULE(name)** | **Boolean** | True if the part has the named module in it, false if not. |
| **PARENT** | **Part** | Adjacent **Part** on this **Vessel**. |
| **HASPARENT** | **Boolean** | Check if this part has a parent **Part** |
| **DECOUPLER** | **Decoupler** or **String** | The decoupler/separator that will decouple this part when activated. None if no such exists. |
| **SEPARATOR** | **Decoupler** or **String** | Alias name for **DECOUPLER** |
| **DECOUPLEDIN** | **Scalar** | The stage number where this part will get decoupled. -1 if cannot be decoupled. |
| **SEPARATEDIN** | **Scalar** | Alias name for **DECOUPLEDIN** |
| **HASPHYSICS** | **Boolean** | Does this part have mass or drag |
| **CHILDREN** | **List** | List of attached **Parts** |
| **SYMMETRYCOUNT** | **Scalar** | How many parts in this part’s symmetry set |
| **REMOVESYMMETRY** | none | Like the “Remove From Symmetry” button. |
| **SYMMETRYPARTNER(index)** | **part** | Return one of the other parts symmetrical to this one. |
| **PARTSNAMED(name)** | **List** (of **Part**) | Search the branch from here down based on name. |
| **PARTSNAMEDPATTERN(pattern)** | **List** (of **Part**) | Regex search the branch from here down based on name. |
| **PARTSTITLED(name)** | **List** (of **Part**) | Search the branch from here down for parts titled this. |
| **PARTSTITLEDPATTERN(pattern)** | **List** (of **Part**) | Regex Search the branch from here down for parts titled this. |
| **PARTSTAGGED(tag)** | **List** (of **Part**) | Search the branch from here down for parts tagged this. |
| **PARTSTAGGEDPATTERN(pattern)** | **List** (of **Part**) | Regex Search the branch from here down for parts tagged this. |
| **PARTSDUBBED(name)** | **List** (of **Part**) | Search the branch from here down for parts named, titled, or tagged this. |
| **PARTSDUBBEDPATTERN(name)** | **List** (of **Part**) | Regex Search the branch from here down for parts named, titled, or tagged this. |
| **MODULESNAMED(name)** | **List** (of **PartModule**) | Search the branch from here down for modules named, titled, or tagged this. |
| **ALLTAGGEDPARTS** | **List** (of **Part**) | Search the branch from here down for all parts with a non-blank tag name. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Part:NAME  
Access  
Get only

Type  
**String**

Name of part as it is used behind the scenes in the game’s API code.

A part’s *name* is the name it is given behind the scenes in KSP. It never appears in the normal GUI for the user to see, but it is used in places like Part.cfg files, the saved game persistence file, the ModuleManager mod, and so on.

<!-- -->

Part:TITLE  
Access  
Get only

Type  
**String**

The title of the part as it appears on-screen in the gui.

A part’s *title* is the name it has inside the GUI interface on the screen that you see as the user.

<!-- -->

Part:TAG  
Access  
Get / Set

Type  
**String**

The name tag value that may exist on this part if you have given the part a name via the **name-tag system**.

A part’s *tag* is whatever custom name you have given it using the **name-tag system described here**. This is probably the best naming convention to use because it lets you make up whatever name you like for the part and use it to pick the parts you want to deal with in your script.

WARNING: This suffix is only settable for parts attached to the **CPU Vessel**

<!-- -->

Part:CONTROLFROM()  
Access  
Callable function only

Return type  
None

Call this function to cause the game to do the same thing as when you right-click a part on a vessel and select “control from here” on the menu. It rotates the control orientation so that fore/aft/left/right/up/down now match the orientation of this part. NOTE that this will not work for every type of part. It only works for those parts that KSP itself allows this for (control cores and docking ports). It accepts no arguments, and returns no value. All vessels must have at least one “control from” part on them somewhere, which is why there’s no mechanism for un-setting the “control from” setting other than to pick another part and set it to that part instead.

Warning

This suffix is only callable for parts attached to the **CPU Vessel**

<!-- -->

Part:STAGE  
Access  
Get only

Type  
**Scalar**

the stage this part is part of.

<!-- -->

Part:CID  
Access  
Get only

Type  
**String**

Part Craft ID. This is similar to **Part:UID**, except that this ID is only unique per craft design. In other words if you launch two copies of the same design without editing the design at all, then the same part in both copies of the design will have the same `Part:CID` as each other. (This value is kept in the *craft file* and repeated in each instance of the vessel that you launch).

<!-- -->

Part:UID  
Access  
Get only

Type  
**String**

Part Universal ID. All parts have a unique ID number. Part’s uid never changes because it is the same value as stored in persistent.sfs. Although you can compare parts by comparing their uid it is recommended to compare parts directly if possible.

<!-- -->

Part:ROTATION  
Access  
Get only

Type  
**Direction**

The rotation of this part’s X-axis, which points out of its side and is probably not what you want. You probably want the **Part:FACING** suffix instead.

<!-- -->

Part:POSITION  
Access  
Get only

Type  
**Vector**

The location of this part in the universe. It is expressed in the same frame of reference as all the other positions in kOS, and thus can be used to help do things like navigate toward the position of a docking port.

<!-- -->

Part:FACING  
Access  
Get only

Type  
**Direction**

The direction that this part is facing, which is also the rotation that would transform a vector from a coordinate space where the axes were oriented to match the part, to one where they’re oriented to match the world’s ship-raw coordinates.

<!-- -->

Part:BOUNDS  
Access  
Get only

Type  
**Bounds**

Constructs a “bounding box” structure that can be used to give your script some idea of the extents of the part’s shape - how wide, long, and tall it is.

It can be slightly expensive in terms of CPU time to keep calling this suffix over and over, as kOS has to perform some work to build this structure. If you need to keep looking at a part’s bounds again and again in a loop, and you know that part’s shape isn’t going to be changing (i.e. you’re not going to extend a solar panel or something like that), then it’s better for you to call this `:BOUNDS` suffix just once at the top, storing the result in a variable that you use in the loop.

More detailed information is found on the documentation page for **Bounds**.

<!-- -->

Part:MASS  
Access  
Get only

Type  
**Scalar**

The current mass or the part and its resources. If the part has no physics this will always be 0.

<!-- -->

Part:WETMASS  
Access  
Get only

Type  
**Scalar**

The mass of the part if all of its resources were full. If the part has no physics this will always be 0.

<!-- -->

Part:DRYMASS  
Access  
Get only

Type  
**Scalar**

The mass of the part if all of its resources were empty. If the part has no physics this will always be 0.

<!-- -->

Part:RESOURCES  
Access  
Get only

Type  
**List**

list of the **Resource** in this part.

<!-- -->

Part:TARGETABLE  
Access  
Get only

Type  
**Boolean**

True if this part can be selected by KSP as a target.

This example assumes you have a target vessel picked, and that the target vessel is loaded into full-physics range and not “on rails”. vessels that are “on rails” do not have their full list of parts entirely populated at the moment:

``` kerboscript
LIST PARTS FROM TARGET IN tParts.

PRINT "The target vessel has a".
PRINT "partcount of " + tParts:LENGTH.

SET totTargetable to 0.
FOR part in tParts {
    IF part:TARGETABLE {
        SET totTargetable TO totTargetable + 1.
    }
}

PRINT "...and " + totTargetable.
PRINT " of them are targetable parts.".
```

<!-- -->

Part:SHIP  
Access  
Get only

Type  
**Vessel**

the vessel that contains this part.

<!-- -->

Part:GETMODULE(name)  
Parameters  
- **name** – (**String**) Name of the part module

Returns  
**PartModule**

Get one of the **PartModules** attached to this part, given the name of the module. (See **Part:MODULES** for a list of all the names available).

<!-- -->

Part:GETMODULEBYINDEX(index)  
Parameters  
- **index** – (**Scalar**) Index number of the part module

Returns  
**PartModule**

Get one of the **PartModules** attached to this part, given the index number of the module. You can use **Part:MODULES** for a list of names of all modules on the part. The indexes are not guaranteed to always be in the same order. It is recommended to iterate over the indexes with a loop and verify the module name:

``` kerboscript
local moduleNames is part:modules.
for idx in range(0, moduleNames:length) {
    if moduleNames[idx] = "test module" {
        local pm is part:getmodulebyindex(idx).
        DoSomething(pm).
    }
}
```

<!-- -->

Part:MODULES  
Access  
Get only

Type  
**List** of strings

list of the names of **PartModules** enabled for this part.

<!-- -->

Part:ALLMODULES  
Same as **Part:MODULES**

<!-- -->

Part:HASMODULE(name)  
Parameters  
- **name** – (**String**) The name of the module to check for

Returns  
**Boolean**

Checks to see if this part contains the **PartModule** with the name given. If it does, this returns true, else it returns false. (If `HASMODULE(name)` returns false, then this means an attempt to use `GETMODULE(name)` would fail with an error.)

<!-- -->

Part:PARENT  
Access  
Get only

Type  
**Part**

When walking the **tree of parts**, this is the part that this part is attached to on the way “up” toward the root part.

<!-- -->

Part:HASPARENT  
Access  
Get only

Type  
**Boolean**

When walking the **tree of parts**, this is true as long as there is a parent part to this part, and is false if this part has no parent (which can only happen on the root part).

<!-- -->

Part:DECOUPLER  
Access  
Get only

Type  
**Decoupler** or **String**

The decoupler/separator that will decouple this part when activated. None if no such exists.

<!-- -->

Part:SEPARATOR  
Access  
Get only

Type  
**Decoupler** or **String**

Alias name for **DECOUPLER**

<!-- -->

Part:DECOUPLEDIN  
Access  
Get only

Type  
**Scalar**

The stage number where this part will get decoupled. -1 if cannot be decoupled.

<!-- -->

Part:SEPARATEDIN  
Access  
Get only

Type  
**Scalar**

Alias name for **DECOUPLEDIN**

<!-- -->

Part:HASPHYSICS  
Access  
Get only

Type  
bool

This comes from a part’s configuration and is an artifact of the KSP simulation.

For a list of stock parts that have this attribute and a fuller explanation see **the KSP wiki page about massless parts**.

<!-- -->

Part:CHILDREN  
Access  
Get only

Type  
**List** of **Parts**

When walking the **tree of parts**, this is all the parts that are attached as children of this part. It returns a list of zero length when this part is a “leaf” of the parts tree.

<!-- -->

Part:SYMMETRYCOUNT  
Access  
Get only

Type  
**Scalar**

Returns how many parts are in the same symmetry set as this part.

Note that all parts should at least return a minimum value of 1, since even a part placed without symmetry is technically in a group of 1 part, itself.

<!-- -->

Part:SYMMETRYTYPE  
Access  
Get only

Type  
**Scalar**

Tells you the type of symmetry this part has by returning a number as follows:

0 = This part has radial symmetry

1 = This part has mirror symmetry

It’s unclear if this means anything when the part’s symmetry is 1x.

<!-- -->

Part:REMOVESYMMETRY()  
Access  
method

Returns  
nothing

Call this method to remove this part from its symmetry group, reverting it back to a symmetry group of 1x (just itself). This has the same effect as pressing the “Remove From Symmetry” button in the part’s action window.

Note that just like when you press the “Remove from Symmetry” button, once a part has been removed from symmetry you don’t have a way to put it back into the symmetry group again.

<!-- -->

Part:SYMMETRYPARTNER(index)  
Access  
method

Parameters  
- **name** – (**Scalar**) Index of which part in the symmetry group

Returns  
**Part**

When a set of parts has been placed with symmetry in the Vehicle Assembly Building or Space Plane Hangar, this method can be used to find all the parts that are in the same symmetrical group.

The index is numbered from zero to :attr:`SYMMETRYCOUNT` minus one.

The zero-th symmetry partner is this part itself. Even parts placed without symmetry still are technically in a symmetry group of 1 part.

The index also wraps around in a cycle, such that if there are 4 parts in symmetry, then `SYMMETRYPARTNER(0)` and `SYMMETRYPARTNER(4)` and `SYMMETRYPARTNER(8)` would all actually be the same part.

Example:

``` kerboscript
// Print the symmetry group a part is inside:
function print_sym {
  parameter a_part.

  print a_part + " is in a " + a_part:SYMMETRYCOUNT + "x symmetry set.".

  if a_part:SYMMETRAYCOUNT = 1 {
    return. // no point in printing the list when its not in a group.
  }

  if a_part:SYMMETRYTYPE = 0 {
    print "  The symmetry is radial.".
  } else if a_part:SYMMETRYTYPE = 1 {
    print "  The symmetry is mirror.".
  } else {
    print "  The symmetry is some other weird kind that".
    print "  didn't exist back when this example was written.".
  }

  print "    The Symmetry Group is: ".
  for i in range (0, a_part:SYMMETRYCOUNT) {
    print "      [" + i + "] " + a_part:SYMMETRYPARTNER(i).
  }
}
```

<!-- -->

Part:PARTSNAMED(name)  
Parameters  
- **name** – (**String**) Name of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSNAMED(name)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSNAMEDPATTERN(namePattern)  
Parameters  
- **namePattern** – (**String**) Pattern of the name of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSNAMEDPATTERN(namePattern)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSTITLED(title)  
Parameters  
- **title** – (**String**) Title of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSTITLED(title)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSTITLEDPATTERN(titlePattern)  
Parameters  
- **titlePattern** – (**String**) Patern of the title of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSTITLEDPATTERN(titlePattern)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSTAGGED(tag)  
Parameters  
- **tag** – (**String**) Tag of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSTAGGED(tag)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSTAGGEDPATTERN(tagPattern)  
Parameters  
- **tagPattern** – (**String**) Pattern of the tag of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSTAGGEDPATTERN(tagPattern)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSDUBBED(name)  
Parameters  
- **name** – (**String**) name, title or tag of the parts

Returns  
**List** of **Part** objects

Same as **Vessel:PARTSDUBBED(name)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:PARTSDUBBEDPATTERN(namePattern)  
Parameters  
- **namePattern** – (**String**) Pattern of the name, title or tag of the parts

Returns  
**List** of **Part** objects

Same as `Vessel:PARTSDUBBEDPATERN(namePattern)` except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:MODULESNAMED(name)  
Parameters  
- **name** – (**String**) Name of the part modules

Returns  
**List** of **PartModule** objects

Same as **Vessel:MODULESNAMED(name)** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.

<!-- -->

Part:ALLTAGGEDPARTS()  
Returns  
**List** of **Part** objects

Same as **Vessel:ALLTAGGEDPARTS()** except that this version doesn’t search the entire vessel tree and instead it only searches the branch of the vessel’s part tree from the current part down through its children and its children’s children and so on.


## PartModule

Almost everything done with at right-click menus and action group action can be accessed via the **PartModule** objects that are attached to **Parts** of a **Vessel**.

The exact arrangement of **PartModule** to **Parts** to **Vessels**, and how to make use of a **PartModule** is a complex enough topic to warrant its own separate subject, described on the **Ship parts and Modules** page. If you have not read that page, it is recommended that you do so before using **PartModules**. The page you are reading now is meant as just a reference summary, not a tutorial.

Once you have a **PartModule**, you can use it to invoke the behaviors that are connected to its right-click menu and to its action groups.

*structure* PartModule  
| Suffix | Type | Description |
|----|----|----|
| **NAME** | string | Name of this part module |
| **PART** | **Part** | **Part** attached to |
| **ALLFIELDS** | **List** of strings | Accessible fields |
| **ALLFIELDNAMES** | **List** of strings | Accessible fields (name only) |
| **ALLEVENTS** | **List** of strings | Triggerable events |
| **ALLEVENTNAMES** | **List** of strings | Triggerable event names |
| **ALLACTIONS** | **List** of strings | Triggerable actions |
| **ALLACTIONNAMES** | **List** of strings | Triggerable event names |
| **GETFIELD(name)** |  | Get value of a field by name |
| **SETFIELD(name,value)** |  | Set value of a field by name |
| **DOEVENT(name)** |  | Trigger an event button |
| **DOACTION(name,bool)** |  | Activate action by name with True or False |
| **HASFIELD(name)** | **Boolean** | Check if field exists |
| **HASEVENT(name)** | **Boolean** | Check if event exists |
| **HASACTION(name)** | **Boolean** | Check if action exists |

Members {#id1 .colwidths-given .docutils .align-default}

<!-- -->

PartModule:NAME  
Access  
Get only

Test  
string

Get the name of the module. Note that it’s the same as the name given in the MODULE section of the Part.cfg file for the part.

<!-- -->

PartModule:PART  
Access  
Get only

Test  
**Part**

Get the **Part** that this PartModule is attached to.

<!-- -->

PartModule:ALLFIELDS  
Access  
Get only

Test  
**List** of strings

Get a list of all the names of KSPFields on this PartModule that the kos script is CURRENTLY allowed to get or set with :GETFIELD or :SETFIELD. Note the Security access comments below. This list can become obsolete as the game continues running depending on what the PartModule chooses to do.

<!-- -->

PartModule:ALLFIELDNAMES  
Access  
Get only

Test  
**List** of strings

Similar to :ALLFIELDS except that it returns the string without the formatting to make it easier to use in a script. This list can become obsolete as the game continues running depending on what the PartModule chooses to do.

<!-- -->

PartModule:ALLEVENTS  
Access  
Get only

Test  
**List** of strings

Get a list of all the names of KSPEvents on this PartModule that the kos script is CURRENTLY allowed to trigger with :DOEVENT. Note the Security access comments below. This list can become obsolete as the game continues running depending on what the PartModule chooses to do.

<!-- -->

PartModule:ALLEVENTNAMES  
Access  
Get only

Test  
**List** of strings

Similar to :ALLEVENTS except that it returns the string without the formatting to make it easier to use in a script. This list can become obsolete as the game continues running depending on what the PartModule chooses to do.

<!-- -->

PartModule:ALLACTIONS  
Access  
Get only

Test  
**List** of strings

Get a list of all the names of KSPActions on this PartModule that the kos script is CURRENTLY allowed to trigger with :DOACTION. Note the Security access comments below.

<!-- -->

PartModule:ALLACTIONNAMES  
Access  
Get only

Test  
**List** of strings

Similar to :ALLACTIONS except that it returns the string without the formatting to make it easier to use in a script. This list can become obsolete as the game continues running depending on what the PartModule chooses to do.

<!-- -->

PartModule:GETFIELD(name)  
Parameters  
- **name** – (**String**) Name of the field

Returns  
varies

Get the value of one of the fields that this PartModule has placed onto the rightclick menu for the part. Note the Security comments below.

<!-- -->

PartModule:SETFIELD(name,value)  
Parameters  
- **name** – (**String**) Name of the field

Set the value of one of the fields that this PartModule has placed onto the rightclick menu for the part. Note the Security comments below.

WARNING: This suffix is only settable for parts attached to the **CPU Vessel**

SYMMETRY NOTE: There is one important difference between using SETFIELD to set a field versus what happens when you use the mouse to do it in the game’s GUI. In the GUI, often if the part is in a 2x, 3x, 4x, 6x, or 8x symmetry group, setting a field on one part will cause the other parts’ fields to also change along with it. Generally that does NOT happen when you use kOS to set the field. If you want to set the same value to all the parts in a symmetry group, you need to iterate over all the parts yourself using the part’s `Part::SYMMETRYCOUNT` suffix to see how many symmetrical parts there are, and iterate over them with `Part:SYMMETRYPARTNER(index)`, calling `SETFIELD` on them one at a time.

<!-- -->

PartModule:DOEVENT(name)  
Parameters  
- **name** – (**String**) Name of the event

Trigger an “event button” that is on the rightclick part menu at the moment. Note the Security comments below.

WARNING: This suffix is only callable for parts attached to the **CPU Vessel**

<!-- -->

PartModule:DOACTION(name,bool)  
Parameters  
- **name** – (**String**) Name of the action

- **bool** – (**Boolean**) Value to set: True or False

Activate one of this PartModule’s action-group-able actions, bypassing the action group system entirely by just activating it for this one part directly. The **Boolean** value decides whether you are toggling the action ON or toggling it OFF. Note the Security comments below.

WARNING: This suffix is only callable for parts attached to the **CPU Vessel**

<!-- -->

PartModule:HASFIELD(name)  
Parameters  
- **name** – (**String**) Name of the field

Returns  
**Boolean**

Return true if the given field name is currently available for use with :GETFIELD or :SETFIELD on this PartModule, false otherwise.

<!-- -->

PartModule:HASEVENT(name)  
Parameters  
- **name** – (**String**) Name of the event

Returns  
**Boolean**

Return true if the given event name is currently available for use with :DOEVENT on this PartModule, false otherwise.

<!-- -->

PartModule:HASACTION(name)  
Parameters  
- **name** – (**String**) Name of the action

Returns  
**Boolean**

Return true if the given action name is currently available for use with :DOACTION on this PartModule, false otherwise.

### Notes

In all the above cases where there is a name being passed in to :GETFIELD, :SETFIELD, :DOEVENT, or :DOACTION, the name is meant to be the name that is seen by you, the user, in the GUI screen, and NOT necessarily the actual name of the variable that the programmer of that PartModule chose to call the value behind the scenes. This is so that you can view the GUI rightclick menu to see what to call things in your script.

Note

**Security and Respecting other Mod Authors**

There are often a lot more fields and events and actions that a partmodule can do than are usable via kOS. In designing kOS, the kOS developers have deliberately chosen NOT to expose any “hidden” fields of a partmodule that are not normally shown to the user, without the express permission of a mod’s author to do so.

The access rules that kOS uses are as follows:

#### KSPFields

Is this a value that the user can normally see on the right-click context menu for a part? If so, then let kOS scripts GET the value. Is this a value that the user can normally manipulate via “tweakable” adjustments on the right-click context menu for a part, AND, is that tweakable a CURRENTLY enabled one? If so, then let KOS scripts SET the value, BUT they must set it to one of the values that the GUI would normally allow, according to the following rules.

- If the KSPField is boolean:  
  - The value must be true, false, or 0 or 1.

- If the KSPField is an integer:  
  - The value must be a whole number.

- If the KSPField is a floating point sliding number:  
  - The GUI for this field will be defined as a slider with a min value, a max value, with a fixed increment interval where the detents are. When setting such a value, you will be constrained to the limits of this slider. For example: If a slider is defined to have a minimum value of 2.0, a maximum value of 5.0, and a minimum allowed delta increment of 0.1:

  - If you try to set it to 0, it will instead become 2, the minimum allowed value. If you try to set it to 9, it will instead become 5, the maximum allowed value. If you try to set it to 3.14159, it will instead become 3.1, because that’s rounding to the nearest increment step the slider supports.

- If the KSPField is a string:  
  - There is currently no way to set these because kOS uses the existence of a gui tweakable as “proof” that it’s okay to modify the field, and in the stock game there are no gui tweakables for string fields. This may change in the future if mods that extend the tweakables system are taken into account.

#### KSPEvents

Is this an event that has a GUI button associated with it that is currently visible on the right-click menu? If the answer is yes, then it will also be triggerable by kOSScripts, otherwise it won’t.

#### KSPActions

Is this an action that the KSP user would have been allowed to set as part of an action group during building in the VAB or SPH? If so, then allow a kOS script to use it, EVEN IF it has never actually been added to an action group for this vessel.

Note

**If a KSPField, KSPEvent, or KSPAction has been disallowed, often in kOS it won’t even appear to be a field of the PartModule at all.**

This is necessary because for some modules, the number of fields you can use are far outnumberd by the number of fields that exist but are normally hidden from view. It would become unworkable if all of the unusable ones were exposed to kOS scripts to see as fields.

Note

**Which KSPFields, KSPEvents, and KSPActions exist on a PartModule can change during runtime!**

A PartModule is allowed to change the look and feel of its rightclick menu fields on the fly as the game runs. Therefore a field that didn’t exist the last time you looked might now exist, and might not exist again next time. The list of what fields exist is context dependant. For example, a docking port may have an event button on it called “Undock Node”, that only exists when that port is connected to another port. If it’s not connected, the button may be gone. Similarly, a PartModule might toggle something by using a pair of two events that swap in and out depending on the current state. For example, many of the stock lights in the game have a “Turn on” button that after it’s been clicked, gets replaced with a “Turn off” button until it’s clicked again. A boolean toggle with a KSPFIeld would be simpler, but until “tweakables” existed in the main game, that wasn’t an option so a lot of older Partmodules still do things the old way with two KSPEvents that swap in and out.


## RCS

Some of the Parts returned by **LIST PARTS** will be of type RCS. It is also possible to get just the RCS parts by executing `LIST RCS`, for example:

``` kerboscript
LIST RCS IN myVariable.
FOR rcs IN myVariable {
    print "An rcs thruster exists with ISP = " + rcs:ISP.
}.
```

*structure* RCS  
| Suffix | Type (units) | Description |
|----|----|----|
| All suffixes of **Part** |  | **RCS** objects are a type of **Part** |
| **ENABLED** |  | Is this thruster enabled. |
| **YAWENABLED** |  | Is yaw control enabled for this thruster. |
| **PITCHENABLED** |  | Is pitch control enabled for this thruster. |
| **ROLLENABLED** |  | Is roll control enabled for this thruster. |
| **FOREENABLED** |  | Is fore/aft control enabled for this thruster. |
| **STARBOARDENABLED** |  | Is port/starboard control enabled for this thruster. |
| **TOPENABLED** |  | Is dorsal/ventral control enabled for this thruster. |
| **FOREBYTHROTTLE** |  | Does this thruster apply fore thrust when the ship throttled up. |
| **FULLTHRUST** |  | Does this thruster always apply full thrust. |
| **THRUSTLIMIT** | **Scalar** (%) | Tweaked thrust limit. |
| **DEADBAND** | **Scalar** | The game’s built-in RCS input null zone for this RCS thruster. |
| **MAXTHRUST** | **Scalar** (kN) | Untweaked thrust limit. |
| **MAXTHRUSTAT(pressure)** | **Scalar** (kN) | Max thrust at the specified pressure (in standard Kerbin atmospheres). |
| **AVAILABLETHRUST** | **Scalar** (kN) | Available thrust at full throttle accounting for thrust limiter. |
| **AVAILABLETHRUSTAT(pressure)** | **Scalar** (kN) | Available thrust at the specified pressure (in standard Kerbin atmospheres). |
| **MAXFUELFLOW** | **Scalar** (unit/s) | Untweaked maximum volumetric flow rate of fuel at full throttle. |
| **MAXMASSFLOW** | **Scalar** (Mg/s) | Untweaked maximum mass flow rate of fuel at full throttle. |
| **ISP** | **Scalar** | **Specific impulse** |
| **ISPAT(pressure)** | **Scalar** | **Specific impulse** at the given pressure (in standard Kerbin atmospheres). |
| **VACUUMISP** | **Scalar** | Vacuum **specific impulse** |
| **VISP** | **Scalar** | Synonym for VACUUMISP |
| **SEALEVELISP** | **Scalar** | **Specific impulse** at Kerbin sealevel |
| **SLISP** | **Scalar** | Synonym for SEALEVELISP |
| **FLAMEOUT** | **Boolean** | Check if no more fuel. |
| **THRUSTVECTORS** | **List** | List of thrust **Vectors** for this RCS module. |
| **CONSUMEDRESOURCES** | **Lexicon** | Lexicon of resources consumed by this thruster, keyed by resource name. |

Note

A **RCS** is a type of **Part**, and therefore can use all the suffixes of **Part**.

RCS:ENABLED  
Access  
Get/Set

Type  
**Boolean**

Is this rcs thruster enabled.

<!-- -->

RCS:YAWENABLED  
Access  
Get/Set

Type  
**Boolean**

Is yaw control enabled for this rcs thruster.

<!-- -->

RCS:PITCHENABLED  
Access  
Get/Set

Type  
**Boolean**

Is pitch control enabled for this rcs thruster.

<!-- -->

RCS:ROLLENABLED  
Access  
Get/Set

Type  
**Boolean**

Is roll control enabled for this rcs thruster.

<!-- -->

RCS:FOREENABLED  
Access  
Get/Set

Type  
**Boolean**

Is fore/aft control enabled for this rcs thruster.

<!-- -->

RCS:STARBOARDENABLED  
Access  
Get/Set

Type  
**Boolean**

Is port/starboard control enabled for this rcs thruster.

<!-- -->

RCS:TOPENABLED  
Access  
Get/Set

Type  
**Boolean**

Is dorsal/ventral control enabled for this rcs thruster.

<!-- -->

RCS:FOREBYTHROTTLE  
Access  
Get/Set

Type  
**Boolean**

Does this thruster apply fore thrust when the ship throttled up.

<!-- -->

RCS:FULLTHRUST  
Access  
Get/Set

Type  
**Boolean**

Does this thruster always apply full thrust.

<!-- -->

RCS:THRUSTLIMIT  
Access  
Get/Set

Type  
**Scalar** (%)

If this is a thruster with a thrust limiter (tweakable) enabled, what percentage is it limited to? Note that this is expressed as a percentage, not a simple 0..1 coefficient. e.g. To set thrustlimit to half, you use a value of 50.0, not 0.5.

This value is not allowed to go outside the range \[0..100\]. If you attempt to do so, it will be clamped down into the allowed range.

Note that although a kerboscript is allowed to set the value to a very precise number (for example 10.5123), the stock in-game display widget that pops up when you right-click the rcs will automatically round it to the nearest 0.5 whenever you open the panel. So if you do something like `set ship:part[20]:thrustlimit to 10.5123.` in your script, then look at the rightclick menu for the rcs, the very act of just looking at the menu will cause it to become 10.5 instead of 10.5123. There isn’t much that kOS can do to change this. It’s a user interface decision baked into the stock game.

<!-- -->

RCS:DEADBAND  
Access  
Get/Set (but Note the Warning on SET below)

Type  
**Scalar**

Default: 0.05.

**Please note the warning below before you try to SET this.**

The stock game imposes a large dead zone on RCS thrusters. By default they will not respond to any inputs less than this value. For example, at the default value of 0.05, the RCS thruster will ignore this statement:

``` kerboscript
set ship:control:yaw to 0.049.
```

but it will respond to this statement:

``` kerboscript
set ship:control:yaw to 0.051.
```

The reason this limit exists is apparently (this is speculation, warning) that it’s how the stock game prevents SAS from spending a lot of monopropellant when it wiggles the controls small amounts. When control inputs are smaller than this value, then the RCS thrusters ignore them and only the reaction wheels and engine gimbals respond. Despite the fact that this is really only a problem with SAS, the game appears to have solved the problem by imposing this null zone physically on the RCS parts themselves so the limit affects everything that uses them, including kOS autopiloting and user manual control.

The best way to deal with this, if you have a script that wants the RCS thrusters to operate at a value less than this, is to pulse the input intermittently on and off at 0.05 to achieve amounts smaller than 0.05, rather than trying to solve it by setting this value. (Remember that in the real world, thrusters have a minimum thrust they can’t go below so it’s not entirely unrealistic for this deadband to exist in the game.)

Warning

**BEWARE if you want to Set this:** Although this can be set and changing it works okay in the current version of KSP as of this writing (KSP 1.10.1), it is exactly the sort of thing that seems could break in future versions of KSP.

Be aware of that when deciding to change it. (If you are a programmer, you might understand the next sentence and get a clear picture of why this warning is here: The value in the KSP class that this affects is marked `private` and kOS is using “Reflection” to bypass that access rule.)

If you are tempted to change this value, please first consider coming up with a solution where your script pulses the input on and off between 0.05 and 0 to simulate inputs less than 0.05.

Warning

**BEWARE if you want to Set this:** Setting this value too small on your RCS thrusters will cause the stock SAS to wastefully spend RCS propellant wiggling the controls when it tries to hold position. (If you ever played KSP back in its alpha pre-release days you might remember SAS behaving like this in the old days.)

RCS:MAXTHRUST  
Access  
Get only

Type  
**Scalar** (kN)

How much thrust would this rcs thruster give at its current atmospheric pressure if one of the control axes that activates it (yaw, pitch, roll, fore, aft, or top) was maxxed, and the thrust limiter was max at 100%. Note this might not be the thruster’s actual max thrust it could have under other air pressure conditions. Some thrusters have a very different value for MAXTHRUST in vacuum as opposed to at sea level pressure.

<!-- -->

RCS:MAXTHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

How much thrust would this rcs thruster give if one of the control axes that activated it (yaw, pitch, roll, fore, aft, or top) was maxxed and thrust limiter was max at the given atmospheric pressure. Use a pressure of 0.0 for vacuum, and 1.0 for sea level (on Kerbin) (or more than 1 for thicker atmospheres like on Eve). (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

RCS:THRUST  
Access  
Get only

Type  
**Scalar** (kN)

How much thrust is this rcs thruster is giving at this very moment.

<!-- -->

RCS:AVAILABLETHRUST  
Access  
Get only

Type  
**Scalar** (kN)

Taking into account the thrust limiter tweakable setting, how much thrust would this rcs thruster give at its current thrust limit setting and atmospheric pressure conditions, if one of the control axes that activated it (yaw, pitch, roll, fore, aft, or top) was maxxed .

<!-- -->

RCS:AVAILABLETHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

Taking into account the thrust limiter tweakable setting, how much thrust at the given atmospheric pressure would this rcs thruster give at its current thrust limit setting if one of the control axes that activated it (yaw, pitch, roll, fore, aft, or top) was maxxed. The pressure is measured in ATMs, meaning 0.0 is a vacuum, 1.0 is sea level at Kerbin. (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

RCS:MAXFUELFLOW  
Access  
Get only

Type  
**Scalar** (units/s)

How much fuel volume would this rcs thruster consume at standard pressure and velocity if one of the control axes that activated it (yaw, pitch, roll, fore, aft, or top) was maxxed, and the thrust limiter was max at 100%. Note this might not be the engine’s actual max fuel flow it could have under other air pressure conditions.

<!-- -->

RCS:MAXMASSFLOW  
Access  
Get only

Type  
**Scalar** (Mg/s)

How much fuel mass would this rcs thruster consume at standard pressure and velocity if one of the control axes that activated it (yaw, pitch, roll, fore, aft, or top) was maxxed, and the thrust limiter was max at 100%. Note this might not be the engine’s actual max fuel flow it could have under other air pressure conditions.

<!-- -->

RCS:ISP  
Access  
Get only

Type  
**Scalar**

**Specific impulse**

<!-- -->

RCS:ISPAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar**

**Specific impulse** at the given atmospheric pressure. Use a pressure of 0 for vacuum, and 1 for sea level (on Kerbin). (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

RCS:VACUUMISP  
Access  
Get only

Type  
**Scalar**

Vacuum **specific impulse**

<!-- -->

RCS:VISP  
Access  
Get only

Type  
**Scalar**

Synonym for :VACUUMISP

<!-- -->

RCS:SEALEVELISP  
Access  
Get only

Type  
**Scalar**

**Specific impulse** at Kerbin sealevel.

<!-- -->

RCS:SLISP  
Access  
Get only

Type  
**Scalar**

Synonym for :SEALEVELISP

<!-- -->

RCS:FLAMEOUT  
Access  
Get only

Type  
**Boolean**

Is this rcs thruster failed because it is starved of a resource (monopropellant)?

<!-- -->

RCS:THRUSTVECTORS  
Access  
Get only

Type  
**List** of **Vectors**

This gives a list of all the vectors that this RCS module can thrust along. Vectors returned are of unit length. The vectors are returned in Ship-Raw coordinates, rather than relative to the ship. (i.e. if it thrusts along the ship’s fore axis, and the ship’s current `ship:facing:forevector` is `V(0.7071, 0.7071, 0)`, then the value this returns would be `V(0.7071, 0.7071, 0)`, not `V(0,0,1)`).

<!-- -->

RCS:CONSUMEDRESOURCES  
Access  
Get only

Type  
**Lexicon** of **CONSUMEDRESOURCERCS**

This gives a lexicon of all the resources this rcs thruster consumes, keyed by resource name.


## Resource

A single resource value a thing holds (i.e. fuel, electric charge, etc). This is the type returned by the **Part**:RESOURCES suffix

*structure* Resource  
| Suffix         | Type        | Description                                 |
|----------------|-------------|---------------------------------------------|
| **NAME**       | **String**  | Resource name                               |
| **AMOUNT**     | **Scalar**  | Amount of this resource left                |
| **DENSITY**    | **Scalar**  | Density of this resource                    |
| **CAPACITY**   | **Scalar**  | Maximum amount of this resource             |
| **TOGGLEABLE** | **Boolean** | Can this tank be removed from the fuel flow |
| **ENABLED**    | **Boolean** | Is this tank currently in the fuel flow     |

<!-- -->

Resource:NAME  
Access  
Get only

Type  
**String**

The name of the resource, i.e. “LIQUIDFUEL”, “ELECTRICCHARGE”, “MONOPROP”.

<!-- -->

Resource:AMOUNT  
Access  
Get only

Type  
**Scalar**

The value of how much resource is left.

<!-- -->

Resource:DENSITY  
Access  
Get only

Type  
**Scalar**

The density value of this resource, expressed in Megagrams f mass per Unit of resource. (i.e. a value of 0.005 would mean that each unit of this resource is 5 kilograms. Megagrams \[metric tonnes\] is the usual unit that most mass in the game is represented in.)

<!-- -->

Resource:CAPACITY  
Access  
Get only

Type  
**Scalar**

What AMOUNT would be if the resource was filled to the top.

<!-- -->

Resource:TOGGLEABLE  
Access  
Get only

Type  
**Boolean**

Many, but not all, resources can be turned on and off, this removes them from the fuel flow.

<!-- -->

Resource:ENABLED  
Access  
Get/Set

Type  
**Boolean**

If the resource is TOGGLEABLE, setting this to false will prevent the resource from being taken out normally.


## ScienceContainerModule

The type of structures returned by kOS when querying a module that stores science experiments.

*structure* ScienceContainerModule  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **PartModule** |  | **ScienceContainerModule** objects are a type of **PartModule** |
| **DUMPDATA(DATA)** |  | Discard the experiment |
| **COLLECTALL()** |  | Run the “collect all” action directly |
| **HASDATA** | **Boolean** | Does this part contain experiments |
| **DATA** | **List** of **ScienceData** | List of scientific data obtained by this experiment |

Note

A **ScienceContainerModule** is a type of **PartModule**, and therefore can use all the suffixes of **PartModule**.

ScienceContainerModule:DUMPDATA(DATA)  
Call this method to dump the particular experiment provided

<!-- -->

ScienceContainerModule:COLLECTALL()  
Call this method to run the unit’s “collect all” action

<!-- -->

ScienceContainerModule:HASDATA  
Access  
Get only

Type  
**Boolean**

True if this container has scientific data stored.

<!-- -->

ScienceContainerModule:DATA  
Access  
Get only

Type  
**List** of **ScienceData**

List of scientific data contained by this part


## ScienceData

Represents results of a **science experiment**.

*structure* ScienceData  
| Suffix | Type | Description |
|----|----|----|
| **TITLE** | **String** | Experiment title |
| **SCIENCEVALUE** | **Scalar** | Amount of science that would be gained by returning this data to KSC |
| **TRANSMITVALUE** | **Scalar** | Amount of science that would be gained by transmitting this data to KSC |
| **DATAAMOUNT** | **Scalar** | Amount of data |

<!-- -->

ScienceData:TITLE  
Access  
Get only

Type  
**String**

Experiment title

<!-- -->

ScienceData:SCIENCEVALUE  
Access  
Get only

Type  
**Scalar**

Amount of science that would be gained by returning this data to KSC

<!-- -->

ScienceData:TRANSMITVALUE  
Access  
Get only

Type  
**Scalar**

Amount of science that would be gained by transmitting this data to KSC

<!-- -->

ScienceData:DATAAMOUNT  
Access  
Get only

Type  
**Scalar**

Amount of data


## ScienceExperimentModule

The type of structures returned by kOS when querying a module that contains a science experiment.

Some of the science-related tasks are normally not available to kOS scripts. It is for example possible to deploy a science experiment:

``` kerboscript
SET P TO SHIP:PARTSNAMED("GooExperiment")[1].
SET M TO P:GETMODULE("ModuleScienceExperiment").
M:DOEVENT("observe mystery goo").
```

Hovewer, this results in a dialog being shown to the user. Only from that dialog it is possible to reset the experiment or transmit the experiment results back to Kerbin. **ScienceExperimentModule** structure introduces a few suffixes that allow the player to perform all science-related tasks without any manual intervention:

``` kerboscript
SET P TO SHIP:PARTSNAMED("GooExperiment")[0].
SET M TO P:GETMODULE("ModuleScienceExperiment").
M:DEPLOY.
WAIT UNTIL M:HASDATA.
M:TRANSMIT.
```

Please note the use of `WAIT UNTIL M:HASDATA`.

This structure should work well with stock science experiments. Mods that introduce their own science parts might not be compatible with it. One notable example is SCANsat. Even though SCANsat parts look and behave very similarly to stock science experiments under the hood they work very differently. Other mods can cause problems as well, please test them before use.

**DMagic Orbital Science** has dedicated support in kOS and should work properly.

*structure* ScienceExperimentModule  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **PartModule** |  | **ScienceExperimentModule** objects are a type of **PartModule** |
| **DEPLOY()** |  | Deploy and run the science experiment |
| **RESET()** |  | Reset this experiment if possible |
| **TRANSMIT()** |  | Transmit the scientific data back to Kerbin |
| **DUMP()** |  | Discard the data |
| **INOPERABLE** | **Boolean** | Is this experiment inoperable |
| **RERUNNABLE** | **Boolean** | Can this experiment be run multiple times |
| **DEPLOYED** | **Boolean** | Is this experiment deployed |
| **HASDATA** | **Boolean** | Does the experiment have scientific data |
| **DATA** | **List** of **ScienceData** | List of scientific data obtained by this experiment |

Note

A **ScienceExperimentModule** is a type of **PartModule**, and therefore can use all the suffixes of **PartModule**.

ScienceExperimentModule:DEPLOY()  
Call this method to deploy and run this science experiment. This method will fail if the experiment already contains scientific data or is inoperable.

<!-- -->

ScienceExperimentModule:RESET()  
Call this method to reset this experiment. This method will fail if the experiment is inoperable.

<!-- -->

ScienceExperimentModule:TRANSMIT()  
Call this method to transmit the results of the experiment back to Kerbin. This will render the experiment inoperable if it is not rerunnable. This method will fail if there is no data to send.

<!-- -->

ScienceExperimentModule:DUMP()  
Call this method to discard the data obtained as a result of running this experiment.

<!-- -->

ScienceExperimentModule:INOPERABLE  
Access  
Get only

Type  
**Boolean**

True if this experiment is no longer operable.

<!-- -->

ScienceExperimentModule:RERUNNABLE  
Access  
Get only

Type  
**Boolean**

True if this experiment can be run multiple times.

<!-- -->

ScienceExperimentModule:DEPLOYED  
Access  
Get only

Type  
**Boolean**

True if this experiment is deployed.

<!-- -->

ScienceExperimentModule:HASDATA  
Access  
Get only

Type  
**Boolean**

True if this experiment has scientific data stored.

<!-- -->

ScienceExperimentModule:DATA  
Access  
Get only

Type  
**List** of **ScienceData**

List of scientific data obtained by this experiment


## Sensor

The type of structures returned by **LIST SENSORS IN SOMEVARIABLE**. This is not fully understood because the type of **PartModule** in the KSP API called `ModuleEnviroSensor`, which all Sensors are a kind of, is not well documented. Here is an example of using **Sensor**:

``` kerboscript
PRINT "Full Sensor Dump:".
LIST SENSORS IN SENSELIST.

// TURN EVERY SINGLE SENSOR ON
FOR S IN SENSELIST {
  PRINT "SENSOR: " + S:TYPE.
  PRINT "VALUE:  " + S:DISPLAY.
  IF S:ACTIVE {
    PRINT "     SENSOR IS ALREADY ON.".
  } ELSE {
    PRINT "     SENSOR WAS OFF.  TURNING IT ON.".
    S:TOGGLE().
  }
}
```

*structure* Sensor  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Part** |  | **Sensor** objects are a type of **Part** |
| **ACTIVE** | **Boolean** | Check if this sensor is active |
| **TYPE** |  |  |
| **DISPLAY** | **String** | Value of the readout |
| **POWERCONSUMPTION** | **Scalar** | Rate of required electric charge |
| **TOGGLE()** |  | Call to activate/deactivate |

Note

A **Sensor** is a type of **Part**, and therefore can use all the suffixes of **Part**.

Sensor:ACTIVE  
Access  
Get only

Type  
**Boolean**

True of the sensor is enabled. Can SET to cause the sensor to activate or de-activate.

<!-- -->

Sensor:TYPE  
Access  
Get only

<!-- -->

Sensor:DISPLAY  
Access  
Get only

Type  
**String**

The value of the sensor’s readout, usualy including the units.

<!-- -->

Sensor:POWERCONSUMPTION  
Access  
Get only

Type  
**Scalar**

The rate at which this sensor drains ElectricCharge.

<!-- -->

Sensor:TOGGLE()  
Call this method to cause the sensor to switch between active and deactivated or visa versa.


## Separator

Some of the Parts returned by **LIST PARTS** will be of type **Separator**.

A separator part is one that detaches a vessel into at least two parts, in a permanent way (rather than a docking port, which can be re-attached). Both decouplers and separators count.

*structure* Separator  
| Suffix | Type | Description |
|----|----|----|
| All suffixes of **Decoupler** |  | A **Separator** is a kind of **Decoupler** (which is **Part**) |
| **EJECTIONFORCE** | **Scalar** | Force that applies when the decoupling event fires. |
| **ISDECOUPLED** | **Boolean** | True if this part already has had its decoupling event triggered. |
| **STAGED** | **Boolean** | True if this part is set up to decouple as part of the staging list. |

<!-- -->

Separator:EJECTIONFORCE  
Type  
**Scalar**

Access  
Get only

Force of the push that happens when this decoupler is fired.

<!-- -->

Separator:ISDECOUPLED  
Type  
**Boolean**

Access  
Get only

True if this part has already had its decoupling event triggered.

<!-- -->

Separator:STAGED  
Type  
**Boolean**

Access  
Get only

True if this part’s decoupling event is in the vessel’s staging list.


## Stage

*Contents*

> - **Staging Example**
>
> - **Staging Function**
>
> - **Staging Structure**

### Staging Example

> A very simple auto-stager using **:READY**
>
> ``` kerboscript
> LIST ENGINES IN elist.
>
> UNTIL false {
>     PRINT "Stage: " + STAGE:NUMBER AT (0,0).
>     FOR e IN elist {
>         IF e:FLAMEOUT {
>             STAGE.
>             PRINT "STAGING!" AT (0,0).
>
>             UNTIL STAGE:READY {
>                 WAIT 0.
>             }
>
>             LIST ENGINES IN elist.
>             CLEARSCREEN.
>             BREAK.
>         }
>     }
> }
> ```

### Stage Function

Stage  
Return  
None

Activates the next stage if the cpu vessel is the active vessel. This will trigger engines, decouplers, and any other parts that would normally be triggered by manually staging. The default equivalent key binding is the space bar. As with other parameter-less functions, both `STAGE.` and `STAGE().` are acceptable ways to call the function.

Note

Changed in version 1.0.1: The stage function will automatically pause execution until the next tick. This is because some of the results of the staging event take effect immediately, while others do not update until the next time that physics are calculated. Calling `STAGE.` is essentially equivalent to:

``` kerboscript
STAGE.
WAIT 0.
```

Warning

Calling the **Stage** function on a vessel other than the active vessel will throw an exception.

### Stage Structure

The “Stage” structure gives you some information about the current stage of the vessel.

*structure* Stage  
| Suffix | Type (units) | Access | Description |
|----|----|----|----|
| **READY** | **Boolean** | Get only | Is the craft ready to activate the next stage. |
| **NUMBER** | **Scalar** | Get only | The current stage number for the craft |
| **RESOURCES** | **List** | Get only | the **List** of **AggregateResource** in the current stage |
| **RESOURCESLEX** | **Lexicon** | Get only | the **Lexicon** of name **String** keyed **AggregateResource** values in the current stage |
| **NEXTDECOUPLER** | **Decoupler** or **String** | Get only | one of the nearest **Decoupler** parts that is going to be activated by staging (not necessarily in next stage). None if there is no decoupler. |
| **NEXTSEPARATOR** | **Decoupler** or **String** | Get only | Alias name for **NEXTDECOUPLER** |
| **DELTAV** | **DeltaV** | Get only | Gets delta-V information about the current stage. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Stage:READY  
Access  
Get only

Type  
**Boolean**

Kerbal Space Program enforces a small delay between staging commands, this is to allow the last staging command to complete. This bool value will let you know if kOS can activate the next stage.

<!-- -->

Stage:NUMBER  
Access  
Get only

Type  
**Scalar**

Every craft has a current stage, and that stage is represented by a number, this is it!

<!-- -->

Stage:Resources  
Access  
Get

Type  
**List**

This is a collection of the available **AggregateResource** for the current stage.

<!-- -->

Stage:Resourceslex  
Access  
Get

Type  
**Lexicon**

This is a dictionary style collection of the available **Resource** for the current stage. The **String** key in the lexicon will match the name suffix on the **AggregateResource**. This suffix walks the parts list entirely on every call, so it is recommended that you cache the value if it will be reference repeatedly.

<!-- -->

Stage:NextDecoupler  
Access  
Get

Type  
**Decoupler**

One of the nearest **Decoupler** parts that is going to be activated by staging (not necessarily in next stage, if that stage does not contain any decoupler, separator, launch clamp or docking port with staging enabled). None if there is no decoupler.

This is particularly helpful for advanced staging logic, e.g.:

``` kerboscript
STAGE.
IF stage:nextDecoupler:isType("LaunchClamp")
    STAGE.
IF stage:nextDecoupler <> "None" {
    WHEN availableThrust = 0 or (
        stage:resourcesLex["LiquidFuel"]:amount = 0 and
        stage:resourcesLex["SolidFuel"]:amount = 0)
    THEN {
        STAGE.
        return stage:nextDecoupler <> "None".
    }
}
```

<!-- -->

Stage:NextSeparator  
Access  
Get

Type  
**Decoupler**

Alias for **NEXTDECOUPLER**

<!-- -->

Stage:DELTAV  
Type  
**DeltaV**

Access  
Get only

Returns delta-V information (see **DeltaV**) about the current stage.:

``` kerboscript
// These two lines would do the same thing:
SET DV TO STAGE:DELTAV.
SET DV TO SHIP:STAGEDELTAV(SHIP:STAGRENUM).
```


## Vessel

All vessels share a structure. To get a variable referring to any vessel you can do this:

``` kerboscript
// Get a vessel by it's name.
// The name is Case Sensitive.
SET MY_VESS TO VESSEL("Some Ship Name").

// Save the current vessel in a variable,
// in case the current vessel changes.
SET MY_VESS TO SHIP.

// Save the target vessel in a variable,
// in case the target vessel changes.
SET MY_VESS TO TARGET.
```

Vessels are also **Orbitable**, and as such have all the associated suffixes as well as some additional suffixes.

*structure* Vessel  
<table class="docutils align-default">
<colgroup>
<col style="width: 21%" />
<col style="width: 16%" />
<col style="width: 63%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>Orbitable</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>CONTROL</strong></p></td>
<td><p><strong>Control</strong></p></td>
<td><p>Raw flight controls</p></td>
</tr>
<tr class="row-even">
<td><p><strong>BEARING</strong></p></td>
<td><p><strong>Scalar</strong> (deg)</p></td>
<td><p>relative heading to this vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>HEADING</strong></p></td>
<td><p><strong>Scalar</strong> (deg)</p></td>
<td><p>Absolute heading to this vessel</p></td>
</tr>
<tr class="row-even">
<td><p><strong>THRUST</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Sum of active thrusts</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>MAXTHRUST</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Sum of active maximum thrusts</p></td>
</tr>
<tr class="row-even">
<td><p><strong>MAXTHRUSTAT(pressure)</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Sum of active maximum thrusts at the given atmospheric pressure</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>AVAILABLETHRUST</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Sum of active limited maximum thrusts</p></td>
</tr>
<tr class="row-even">
<td><p><strong>AVAILABLETHRUSTAT(pressure)</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Sum of active limited maximum thrusts at the given atmospheric pressure</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>FACING</strong></p></td>
<td><p><strong>Direction</strong></p></td>
<td><p>The way the vessel is pointed</p></td>
</tr>
<tr class="row-even">
<td><p><strong>BOUNDS</strong></p></td>
<td><p><strong>Bounds</strong></p></td>
<td><p>Construct bounding box information about the vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>MASS</strong></p></td>
<td><p><strong>Scalar</strong> (metric tons)</p></td>
<td><p>Mass of the ship</p></td>
</tr>
<tr class="row-even">
<td><p><strong>WETMASS</strong></p></td>
<td><p><strong>Scalar</strong> (metric tons)</p></td>
<td><p>Mass of the ship fully fuelled</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>DRYMASS</strong></p></td>
<td><p><strong>Scalar</strong> (metric tons)</p></td>
<td><p>Mass of the ship with no resources</p></td>
</tr>
<tr class="row-even">
<td><p><strong>DYNAMICPRESSURE</strong></p></td>
<td><p><strong>Scalar</strong> (ATM’s)</p></td>
<td><p>Air Pressure surrounding the vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>Q</strong></p></td>
<td><p><strong>Scalar</strong> (ATM’s)</p></td>
<td><p>Alias name for DYNAMICPRESSURE</p></td>
</tr>
<tr class="row-even">
<td><p><strong>VERTICALSPEED</strong></p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>How fast the ship is moving “up”</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>GROUNDSPEED</strong></p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>How fast the ship is moving “horizontally”</p></td>
</tr>
<tr class="row-even">
<td><p><strong>AIRSPEED</strong></p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>How fast the ship is moving relative to the air</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>TERMVELOCITY</strong> (DEPRECATED)</p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>terminal velocity of the vessel</p></td>
</tr>
<tr class="row-even">
<td><p><strong>SHIPNAME</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>The name of the vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>NAME</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Synonym for SHIPNAME</p></td>
</tr>
<tr class="row-even">
<td><p><strong>STATUS</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Current ship status</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>DELTAV</strong></p></td>
<td><p><strong>DeltaV</strong></p></td>
<td><p>Summed Delta-V info about the ship</p></td>
</tr>
<tr class="row-even">
<td><p><strong>STAGEDELTAV(num)</strong></p></td>
<td><p><strong>DeltaV</strong></p></td>
<td><p>One stage’s Delta-V info</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>STAGENUM</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Which stage number is current</p></td>
</tr>
<tr class="row-even">
<td><p><strong>TYPE</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Ship type</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>STARTTRACKING</strong></p></td>
<td><p>None</p></td>
<td><p>Start tracking the asteroid “vessel” via the tracking station</p></td>
</tr>
<tr class="row-even">
<td><p><strong>STOPTRACKING</strong></p></td>
<td><p>None</p></td>
<td><p>Stop tracking the asteroid “vessel” via the tracking station</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>SIZECLASS</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Return the size class for an asteroid-like object</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ANGULARMOMENTUM</strong></p></td>
<td><p><strong>Vector</strong></p></td>
<td><p>In <strong>SHIP_RAW</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ANGULARVEL</strong></p></td>
<td><p><strong>Vector</strong></p></td>
<td><p>In <strong>SHIP_RAW</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>SENSORS</strong></p></td>
<td><p><strong>VesselSensors</strong></p></td>
<td><p>Sensor data</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>LOADED</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>loaded into KSP physics engine or “on rails”</p></td>
</tr>
<tr class="row-even">
<td><p><strong>UNPACKED</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>The ship has individual parts unpacked</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>LOADDISTANCE</strong></p></td>
<td><p><strong>LoadDistance</strong></p></td>
<td><p>the <strong>LoadDistance</strong> object for this vessel</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ISDEAD</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>True if the vessel refers to a ship that has gone away.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PATCHES</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Orbit</strong> patches</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ROOTPART</strong></p></td>
<td><p><strong>Part</strong></p></td>
<td><p>Root <strong>Part</strong> of this vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>CONTROLPART</strong></p></td>
<td><p><strong>Part</strong></p></td>
<td><p>Control reference <strong>Part</strong> of this vessel</p></td>
</tr>
<tr class="row-even">
<td><p><strong>PARTS</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>Parts</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ENGINES</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>Engines</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>RCS</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>RCS</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>DOCKINGPORTS</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>DockingPorts</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>ELEMENTS</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>Elements</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>RESOURCES</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>AggrgateResources</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>PARTSNAMED(name)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>NAME</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PARTSNAMEDPATTERN(namePattern)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>NAME</strong> regex pattern</p></td>
</tr>
<tr class="row-even">
<td><p><strong>PARTSTITLED(title)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>TITLE</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PARTSTITLEDPATTERN(titlePattern)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>TITLE</strong> regex pattern</p></td>
</tr>
<tr class="row-even">
<td><p><strong>PARTSTAGGED(tag)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>TAG</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PARTSTAGGEDPATTERN(tagPattern)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>TAG</strong> regex pattern</p></td>
</tr>
<tr class="row-even">
<td><p><strong>PARTSDUBBED(name)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>NAME</strong>, <strong>TITLE</strong> or <strong>TAG</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PARTSDUBBEDPATTERN(namePattern)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by <strong>NAME</strong>, <strong>TITLE</strong> or <strong>TAG</strong> regex pattern</p></td>
</tr>
<tr class="row-even">
<td><p><strong>MODULESNAMED(name)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>PartModules</strong> by <strong>NAME</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PARTSINGROUP(group)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> by action group</p></td>
</tr>
<tr class="row-even">
<td><p><strong>MODULESINGROUP(group)</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>PartModules</strong> by action group</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ALLTAGGEDPARTS()</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p><strong>Parts</strong> that have non-blank nametags</p></td>
</tr>
<tr class="row-even">
<td><p><strong>CREWCAPACITY</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Crew capacity of this vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>CREW()</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>all <strong>CrewMembers</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>CONNECTION</strong></p></td>
<td><p><strong>Connection</strong></p></td>
<td><p>Returns your connection to this vessel</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>MESSAGES</strong></p></td>
<td><p><strong>MessageQueue</strong></p></td>
<td><p>This vessel’s message queue</p></td>
</tr>
<tr class="row-even">
<td><p><strong>DELTAV</strong></p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>The total delta-v of this vessel in its current situation</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>DELTAVASL</strong></p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>The total delta-v of this vessel if it were at sea level</p></td>
</tr>
<tr class="row-even">
<td><p><strong>DELTAVVACUUM</strong></p></td>
<td><p><strong>Scalar</strong> (m/s)</p></td>
<td><p>The total delta-v of this vessel if it were in a vacuum</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>BURNTIME</strong></p></td>
<td><p><strong>Scalar</strong> (s)</p></td>
<td><p>The total burn time of this vessel (or 5 if the vessel has 0 delta/v).</p></td>
</tr>
</tbody>
</table>

Note

This type is serializable.

Vessel:CONTROL  
Type  
**Control**

Access  
Get only

The structure representing the raw flight controls for the vessel.

WARNING: This suffix is only gettable for **CPU Vessel**

<!-- -->

Vessel:BEARING  
Type  
**Scalar**

Access  
Get only

*relative* compass heading (degrees) to this vessel from the **CPU Vessel**, taking into account the CPU Vessel’s own heading.

<!-- -->

Vessel:HEADING  
Type  
**Scalar**

Access  
Get only

*absolute* compass heading (degrees) to this vessel from the **CPU Vessel**

<!-- -->

Vessel:THRUST  
Type  
**Scalar**

Access  
Get only

Sum of all the **engines’ THRUSTs** of all the currently active engines In Kilonewtons.

<!-- -->

Vessel:MAXTHRUST  
Type  
**Scalar**

Access  
Get only

Sum of all the **engines’ MAXTHRUSTs** of all the currently active engines In Kilonewtons.

<!-- -->

Vessel:MAXTHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

Sum of all the **engines’ MAXTHRUSTATs** of all the currently active engines In Kilonewtons at the given atmospheric pressure. Use a pressure of 0 for vacuum, and 1 for sea level (on Kerbin). (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

Vessel:AVAILABLETHRUST  
Type  
**Scalar**

Access  
Get only

Sum of all the **engines’ AVAILABLETHRUSTs** of all the currently active engines taking into account their throttlelimits. Result is in Kilonewtons.

<!-- -->

Vessel:AVAILABLETHRUSTAT(pressure)  
Parameters  
- **pressure** – atmospheric pressure (in standard Kerbin atmospheres)

Return type  
**Scalar** (kN)

Sum of all the **engines’ AVAILABLETHRUSTATs** of all the currently active engines taking into account their throttlelimits at the given atmospheric pressure. Result is in Kilonewtons. Use a pressure of 0 for vacuum, and 1 for sea level (on Kerbin). (Pressure must be greater than or equal to zero. If you pass in a negative value, it will be treated as if you had given a zero instead.)

<!-- -->

Vessel:FACING  
Type  
**Direction**

Access  
Get only

The way the vessel is pointed, which is also the rotation that would transform a vector from a coordinate space where the axes were oriented to match the vessel’s orientation, to one where they’re oriented to match the world’s ship-raw coordinates.

i.e. `SHIP:FACING * V(0,0,1)` gives the direction the ship is pointed (it’s Z-axis) in absolute ship-raw coordinates

<!-- -->

Vessel:BOUNDS  
Type  
**Bounds**

Access  
Get only

Constructs a “bounding box” structure that can be used to give your script some idea of the extents of the vessel’s shape - how wide, long, and tall it is.

It is rather expensive in terms of CPU time to call this suffix. (Calling **Part:BOUNDS** on ONE part on the ship is itself a *little* expensive, and this has to perform that same work on every part on the ship, finding the bounding box that would surround all the parts.) Because of that expense, kOS **forces** your script to give up its remaining instructions this update when you call this (It forces the equivalent of doing a `WAIT 0.` right after you call it). This is to discourage you from calling this suffix again and again in a fast loop. The proper way to use this suffix is to call it once, storing the result in a variable, and then use that variable repeatedly, rather than using the suffix itself repeatedly. Only call the suffix again when you have reason to expect the bounding box to change or become invalid, such as docking, staging, changing facing to a new control-from part, and so on.

More detailed information about how to read the bounds box, and what circumstances call for getting a re-generated copy of the bounds box, is found on the documentation page for **Bounds**.

<!-- -->

Vessel:MASS  
Type  
**Scalar** (metric tons)

Access  
Get only

The mass of the ship

<!-- -->

Vessel:WETMASS  
Type  
**Scalar** (metric tons)

Access  
Get only

The mass of the ship if all resources were full

<!-- -->

Vessel:DRYMASS  
Type  
**Scalar** (metric tons)

Access  
Get only

The mass of the ship if all resources were empty

<!-- -->

Vessel:DYNAMICPRESSURE  
Type  
**Scalar** (ATM’s)

Access  
Get only

Returns what the air pressure is in the atmosphere surrounding the vessel. The value is returned in units of sea-level Kerbin atmospheres. Many formulae expect you to plug in a value expressed in kiloPascals, or kPA. You can convert this value into kPa by multiplying it by constant:ATMtokPa.

<!-- -->

Vessel:Q  
Type  
**Scalar** (ATM’s)

Access  
Get only

Alias for DYNAMICPRESSURE

<!-- -->

Vessel:VERTICALSPEED  
Type  
**Scalar** (m/s)

Access  
Get only

How fast the ship is moving. in the “up” direction relative to the SOI Body’s sea level surface.

<!-- -->

Vessel:GROUNDSPEED  
Type  
**Scalar** (m/s)

Access  
Get only

How fast the ship is moving in the two dimensional plane horizontal to the SOI body’s sea level surface. The vertical component of the ship’s velocity is ignored when calculating this.

Note

New in version 0.18: The old name for this value was SURFACESPEED. The name was changed because it was confusing before. “surface speed” implied it’s the **Scalar** magnitude of “surface velocity”, but it wasn’t, because of how it ignores the vertical component.

<!-- -->

Vessel:AIRSPEED  
Type  
**Scalar** (m/s)

Access  
Get only

How fast the ship is moving relative to the air. KSP models atmosphere as simply a solid block of air “glued” to the planet surface (the weather on Kerbin is boring and there’s no wind). Therefore airspeed is generally the same thing as as the magnitude of the surface velocity.

<!-- -->

Vessel:SHIPNAME  
Type  
**String**

Access  
Get/Set

The name of the vessel as it appears in the tracking station. When you set this, it cannot be empty.

<!-- -->

Vessel:NAME  
Same as **Vessel:SHIPNAME**.

<!-- -->

Vessel:STATUS  
Type  
**String**

Access  
get only

The current status of the vessel possible results are: LANDED, SPLASHED, PRELAUNCH, FLYING, SUB_ORBITAL, ORBITING, ESCAPING and DOCKED.

<!-- -->

Vessel:DELTAV  
Type  
**DeltaV**

Access  
get only

Summed Delta-V info about the vessel.

<!-- -->

Vessel:STAGEDELTAV(num)  
Parameters  
- **num** – **Scalar** the stage number to query for

Returns  
**DeltaV**

One stage’s Delta-V info. Pass in the stage number for which stage. The curent stage can be found with `:STAGENUM`, and they count down from there to stage 0 at the “top” of the staging list.

If you pass in a number that is less than zero, it will return the info about stage 0. If you pass in a number that is greater than the current stage, it will return the info about the current stage. In other words, if there are currently stages 5, 4, 3, 2, 1, and 0, then passing in -99 gives you stage 0, and passing in stage 9999 gets you stage 5.

<!-- -->

Vessel:STAGENUM  
Type  
**Scalar**

Access  
get only

Tells you which stage number is current. Stage numbers always count down, which is backward from how you might usually refer to stages in most space lingo, but in KSP, it’s how it’s done. (Stage 5 on bottom, Stage 0 on top, for example).

e.g. if STAGENUM is 4, that tells you the vessel has 5 total stages remaining, numbered 4, 3, 2, 1, and 0.

<!-- -->

Vessel:TYPE  
Type  
**String**

Access  
Get/Set

The ship’s type as described **on the KSP wiki**.

<!-- -->

Vessel:STARTTRACKING()  
Returns  
None

Call this method to start tracking the object. This is functionally the same as clicking on the “Start Tracking” button in the Tracking Station interface. The primary purpose is to change asteroids from being displayed in the tracking station or on the map as `"Unknown"` to being displayed as `"SpaceObject"`. By doing so, the asteroid will not be de-spawned by KSP’s asteroid management system.

Note

This does not change the value returned by **Vessel:TYPE**. KSP internally manages the “discovery information” for vessels, including assteroids, in a different system. As a result, the value kOS reads for `TYPE` may be different from that displayed on the map.

<!-- -->

Vessel:STOPTRACKING()  
Returns  
None

Call this method to stop tracking an asteroid or asteroid-like object. This is functionally the same as using the Tracking Station interface to tell KSP to forget the asteroid. Doing so also tells the Tracking Station that it’s okay to de-spawn the object if it feels the need to clean it up to avoid clutter.

<!-- -->

Vessel:SIZECLASS  
Type  
**String**

Access  
Get only

Returns the size class for an asteroid or asteroid-like object (which is modeled in the game as a vessel). (i.e. class A, B, C, D, or E for varying size ranges of asteroid.) For objects that the tracking station is tracking but you have not yet rendezvous’ed with, sometimes all the game lets you know is the general class and not the specific dimensions or mass.

If you are not tracking the object yet, the returned string can come back as “UNKNOWN” rather than one of the known class sizes.

<!-- -->

Vessel:ANGULARMOMENTUM  
Type  
**Direction**

Access  
Get only

Given in **SHIP_RAW** reference frame. The vector represents the axis of the rotation (in left-handed convention, not right handed as most physics textbooks show it), and its magnitude is the angular momentum of the rotation, which varies not only with the speed of the rotation, but also with the angular inertia of the vessel.

Units are expressed in: (Megagrams \* meters^2) / (seconds \* radians)

(Normal SI units would use kilograms, but in KSP all masses use a 1000x scaling factor.)

**Justification for radians here:** Unlike the trigonometry functions in kOS, this value uses radians rather than degrees. The convention of always expressing angular momentum using a formula that assumes you’re using radians is a very strongly adhered to universal convention, for… reasons. It’s so common that it’s often not even explicitly mentioned in information you may find when doing a web search on helpful formulae about angular momentum. This is why kOS doesn’t use degrees here. (That an backward compatibility for old scripts. It’s been like this for quite a while.).

<!-- -->

Vessel:ANGULARVEL  
Angular velocity of the body’s rotation about its axis (its day) expressed as a vector.

The direction the angular velocity points is in Ship-Raw orientation, and represents the axis of rotation. Remember that everything in Kerbal Space Program uses a *left-handed coordinate system*, which affects which way the angular velocity vector will point. If you curl the fingers of your **left** hand in the direction of the rotation, and stick out your thumb, the thumb’s direction is the way the angular velocity vector will point.

The magnitude of the vector is the speed of the rotation.

Note, unlike many of the other parts of kOS, the rotation speed is expressed in radians rather than degrees. This is to make it congruent with how VESSEL:ANGULARMOMENTUM is expressed, and for backward compatibility with older kOS scripts.

<!-- -->

Vessel:SENSORS  
Type  
**VesselSensors**

Access  
Get only

Structure holding summary information of sensor data for the vessel

<!-- -->

Vessel:LOADED  
Type  
**Boolean**

Access  
Get only

True if the vessel is fully loaded into the complete KSP physics engine (false if it’s “on rails”). See **LoadDistance** for details.

<!-- -->

Vessel:UNPACKED  
Type  
**Boolean**

Access  
Get only

True if the vessel is fully unpacked. That is to say that all of the individual parts are loaded and can be interacted with. This allows docking ports to be targeted, and controls if some actions/events on parts will actually trigger. See **LoadDistance** for details.

<!-- -->

Vessel:LOADDISTANCE  
Type  
**LoadDistance**

Access  
Get only

Returns the load distance object for this vessel. The suffixes of this object may be adjusted to change the loading behavior of this vessel. Note: these settings are not persistent across flight instances, and will reset the next time you launch a craft from an editor or the tracking station.

<!-- -->

Vessel:ISDEAD  
Type  
**Boolean**

Access  
Get only

It is possible to have a variable that refers to a vessel that doesn’t exist in the Kerbal Space Program universe anymore, but did back when you first got it. For example: you could do: SET VES TO VESSEL(“OTHER”). WAIT 10. And in that intervening waiting time, the vessel might have crashed into the ground. Checking :ISDEAD lets you see if the vessel that was previously valid isn’t valid anymore.

<!-- -->

Vessel:PATCHES  
Type  
**List**

Access  
Get only

The list of **orbit patches** that describe this vessel’s current travel path based on momentum alone with no thrusting changes. If the current path has no transitions to other bodies, then this will be a list of only one orbit. If the current path intersects other bodies, then this will be a list describing the transitions into and out of the intersecting body’s sphere of influence. SHIP:PATCHES\[0\] is always exactly the same as SHIP:OBT, SHIP:PATCHES\[1\] is the same as SHIP:OBT:NEXTPATCH, SHIP:PATCHES\[2\] is the same as SHIP:OBT:NEXTPATCH:NEXTPATCH, and so on. Note that you will only see as far into the future as your KSP settings allow. (See the setting CONIC_PATCH_LIMIT in your settings.cfg file)

<!-- -->

Vessel:ROOTPART  
Type  
**Part**

Access  
Get only

The ROOTPART is usually the first **Part** that was used to begin the ship design - the command core. Vessels in KSP are built in a tree-structure, and the first part that was placed is the root of that tree. It is possible to change the root part in VAB/SPH by using Root tool, so ROOTPART does not always point to command core or command pod. Vessel:ROOTPART may change in flight as a result of docking/undocking or decoupling of some part of a Vessel.

<!-- -->

Vessel:CONTROLPART  
Type  
**Part**

Access  
Get only

Returns the **Part** serving as the control reference, relative to which the directions (as displayed on the navball and returned in `FACING`) are determined. A part may be set as the control reference part by “Control From Here” action or **PART:CONTROLFROM** command (available for parts of specific types). **NOTE:** It is possible for this to return unexpected values if the root part of the vessel cannot serve as a control reference, and the control has not been directly selected.

<!-- -->

Vessel:PARTS  
Type  
**List** of **Part** objects

Access  
Get only

A List of all the **parts** on the vessel. `SET FOO TO SHIP:PARTS.` has exactly the same effect as `LIST PARTS IN FOO.`. For more information, see **ship parts and modules**.

<!-- -->

Vessel:ENGINES  
Type  
**List** of **Engine** objects

Access  
Get only

A List of all the **engines** on the Vessel.

<!-- -->

Vessel:RCS  
Type  
**List** of **RCS** objects

Access  
Get only

A List of all the **RCS thrusters** on the Vessel.

<!-- -->

Vessel:DOCKINGPORTS  
Type  
**List** of **DockingPort** objects

Access  
Get only

A List of all the **docking ports** on the Vessel.

<!-- -->

Vessel:ELEMENTS  
Type  
**List** of **Element** objects

Access  
Get only

A List of all the **elements** on the Vessel.

<!-- -->

Vessel:RESOURCES  
Type  
**List** of **AggregateResource** objects

Access  
Get only

A List of all the **AggregateResources** on the vessel. `SET FOO TO SHIP:RESOURCES.` has exactly the same effect as `LIST RESOURCES IN FOO.`.

<!-- -->

Vessel:PARTSNAMED(name)  
Parameters  
- **name** – (**String**) Name of the parts

Returns  
**List** of **Part** objects

Returns a list of all the parts that have this as their `Part:NAME`. The matching is done case-insensitively. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSNAMEDPATTERN(namePattern)  
Parameters  
- **namePattern** – (**String**) Pattern of the name of the parts

Returns  
**List** of **Part** objects

Returns a list of all the parts that have this Regex pattern in their `Part:NAME`. The matching is done identically as in **String:MATCHESPATTERN**. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSTITLED(title)  
Parameters  
- **title** – (**String**) Title of the parts

Returns  
**List** of **Part** objects

Returns a list of all the parts that have this as their `Part:TITLE`. The matching is done case-insensitively. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSTITLEDPATTERN(titlePattern)  
Parameters  
- **titlePattern** – (**String**) Patern of the title of the parts

Returns  
**List** of **Part** objects

Returns a list of all the parts that have this Regex pattern in their `Part:TITLE`. The matching is done identically as in **String:MATCHESPATTERN**. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSTAGGED(tag)  
Parameters  
- **tag** – (**String**) Tag of the parts

Returns  
**List** of **Part** objects

Returns a list of all the parts that have this name as their `Part:TAG` value. The matching is done case-insensitively. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSTAGGEDPATTERN(tagPattern)  
Parameters  
- **tagPattern** – (**String**) Pattern of the tag of the parts

Returns  
**List** of **Part** objects

Returns a list of all the parts that match this Regex pattern in their `part:TAG` value. The matching is done identically as in **String:MATCHESPATTERN**. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSDUBBED(name)  
Parameters  
- **name** – (**String**) name, title or tag of the parts

Returns  
**List** of **Part** objects

Return a list of all the parts that match this name regardless of whether that name is the Part:Name, the Part:Tag, or the Part:Title. It is effectively the distinct union of :PARTSNAMED(val), :PARTSTITLED(val), :PARTSTAGGED(val). The matching is done case-insensitively. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSDUBBEDPATTERN(namePattern)  
Parameters  
- **namePattern** – (**String**) Pattern of the name, title or tag of the parts

Returns  
**List** of **Part** objects

Return a list of parts that match this Regex pattern regardless of whether that name is the Part:Name, the Part:Tag, or the Part:Title. It is effectively the distinct union of :PARTSNAMEDPATTERN(val), :PARTSTITLEDPATTERN(val), :PARTSTAGGEDPATTERN(val). The matching is done identically as in **String:MATCHESPATTERN**. For more information, see **ship parts and modules**.

<!-- -->

Vessel:MODULESNAMED(name)  
Parameters  
- **name** – (**String**) Name of the part modules

Returns  
**List** of **PartModule** objects

Return a list of all the **PartModule** objects that match the given name. The matching is done case-insensitively. For more information, see **ship parts and modules**.

<!-- -->

Vessel:PARTSINGROUP(group)  
Parameters  
- **group** – (integer) the action group number

Returns  
**List** of **Part** objects

one action triggered by the given action group. For more information, see **ship parts and modules**.

<!-- -->

Vessel:MODULESINGROUP(group)  
Parameters  
- **group** – (integer) the action group number

Returns  
**List** of **PartModule** objects

have at least one action triggered by the given action group. For more information, see **ship parts and modules**.

<!-- -->

Vessel:ALLTAGGEDPARTS()  
Returns  
**List** of **Part** objects

Return all parts who’s nametag isn’t blank. For more information, see **ship parts and modules**.

<!-- -->

Vessel:CREWCAPACITY  
Type  
**Scalar**

Access  
Get only

crew capacity of this vessel

<!-- -->

Vessel:CREW()  
Returns  
**List** of **CrewMember** objects

list of all **kerbonauts** aboard this vessel

<!-- -->

Vessel:CONNECTION  
Return  
**Connection**

Returns your connection to this vessel.

<!-- -->

Vessel:MESSAGES  
Return  
**MessageQueue**

Returns this vessel’s message queue. You can only access this attribute for your current vessel (using for example SHIP:MESSAGES).

<!-- -->

Vessel:DELTAV  
Return  
**Scalar**

The total delta-v of this vessel in its current situation, using the stock calulations the KSP game shows in the staging list. Note that this is only as accurate as the stock KSP game’s numbers are.

<!-- -->

Vessel:DELTAVASL  
Return  
**Scalar**

The total delta-v of this vessel if it were at sea level, using the stock calulations the KSP game shows in the staging list. Note that this is only as accurate as the stock KSP game’s numbers are.

<!-- -->

Vessel:DELTAVVACUUM  
Return  
**Scalar**

The total delta-v of this vessel if it were at sea vacuum, using the stock calulations the KSP game shows in the staging list. Note that this is only as accurate as the stock KSP game’s numbers are.

<!-- -->

Vessel:BURNTIME  
Return  
**Scalar**

The total burn time, in seconds, of this vessel (or 5 if the vessel has 0 delta/v). Burn time is not affected by atmosphere. This is using the stock calulations the KSP game shows in the staging list. Note that this is only as accurate as the stock KSP game’s numbers are.

### Deprecated Suffix

Vessel:TERMVELOCITY  
Type  
**Scalar** (m/s)

Access  
Get only

(Deprecated with KSP 1.0 atmospheric model)

Terminal velocity of the vessel in freefall through atmosphere, based on the vessel’s current altitude above sea level, and its drag properties. Warning, can cause values of Infinity if used in a vacuum, and kOS sometimes does not let you store Infinity in a variable.

Note

Deprecated since version 0.17.2: Removed to account for significant changes to planetary atmosphere mechanics introduced in KSP 1.0


## VesselSensors

When you ask a Vessel to tell you its **Vessel:SENSORS** suffix, it returns an object of this type. It is a snapshot of sensor data taken at the moment the sensor reading was requested.

Note

These values are only enabled if you have the proper type of sensor on board the vessel. If you don’t have a thermometer, for example, then the `:TEMP` suffix will always read zero.

If you store this in a variable and wait, the numbers are frozen in time and won’t change as the vessel’s condition changes.

*structure* VesselSensors  
| Suffix | Type | Description |
|----|----|----|
| **ACC** | **Vector** | Acceleration experienced by the **Vessel** |
| **PRES** | **Scalar** | Atmospheric Pressure outside this **Vessel** |
| **TEMP** | **Scalar** | Temperature outside this **Vessel** |
| **GRAV** | **Vector** (g’s) | Gravitational acceleration |
| **LIGHT** | **Scalar** | Sun exposure on the solar panels of this **Vessel** |

Members {#id1 .colwidths-given .docutils .align-default}

<!-- -->

VesselSensors:ACC  
Access  
Get only

Type  
**Vector**

Accelleration the vessel is undergoing. A combination of both the gravitational pull and the engine thrust.

<!-- -->

VesselSensors:PRES  
Access  
Get only

Type  
**Scalar**

The current pressure of this ship.

<!-- -->

VesselSensors:TEMP  
Access  
Get only

Type  
**Scalar**

The current temperature.

<!-- -->

VesselSensors:GRAV  
Access  
Get only

Type  
**Vector**

Magnitude and direction of gravity acceleration where the vessel currently is. Magnitude is expressed in “G“‘s (multiples of 9.802 m/s^2).

<!-- -->

VesselSensors:LIGHT  
Access  
Get only

Type  
**Scalar**

The total amount of sun exposure that exists here - only readable if there are solar panels on the vessel.


## Communication

- **Connection**
- **Message**
- **MessageQueue**


## Connection

Connections represent your ability to communicate with other **processors** or **vessels**. You can use them to find out whether such communication is currently possible and send messages.

### Obtaining a connection

There are 2 types of connections. The first type is used to communicate with other **processors** within the same vessel. You can obtain a connection by using CONNECTION suffix. Assuming your vessel has a second processor tagged ‘second’ it could look like this:

``` kerboscript
SET MY_PROCESSOR TO PROCESSOR("second").
SET MY_CONNECTION TO MY_PROCESSOR:CONNECTION.
```

The second type are connections to other vessels. Assuming you have a rover on duna named ‘dunarover’ you could obtain a connection to it like this:

``` kerboscript
SET MY_VESSEL TO VESSEL("dunarover").
SET MY_CONNECTION TO MY_VESSEL:CONNECTION.
```

### Structure

*structure* Connection  
| Suffix | Type | Description |
|----|----|----|
| **ISCONNECTED** | **Boolean** | true if this connection is currently opened |
| **DELAY** | **Scalar** | delay in seconds |
| **DESTINATION** | **Vessel** or **kOSProcessor** | destination of this connection |
| **SENDMESSAGE(message)** | **Boolean** | Sends a message using this connection |

<!-- -->

Connection:ISCONNECTED  
Type  
**Boolean**

True if the connection is opened and messages can be sent.

- For CPU connections:  
  - This will be true if the destination CPU belongs to the same vessel as the current CPU, and will be false otherwise.

- For Vessel connections:  
  - If you are using Stock KSP and chose the PermitAll connectivity manager, then this will aways return true.

  - If you are using Stock KSP and chose the CommNet connectivity manager, then this will obey the rules of the stock CommNet system for whether a connection path exists between the source and destination vessel.

  - If you are using the RemoteTech and chose the RemoteTech connectivity manager, then this will obey the rules of the RemoteTech mod for whether a connection path exists between the source and destination vessel.

The connection has to be opened only in the moment of sending the message in order for it to arrive. If connection is lost after the message was sent, but before it arrives at its destination, this will have no effect on whether the message will reach its destination or not.

Note

> **Debris Vessels**: If you are using the KSP Stock CommNet system, be aware that it never includes “debris” type vessels in the communications network. `ISCONNECTED` will always be false for any vessel of type “debris”, no matter what antennas it may have on it.

Note

**ISCONNECTION fails just after scene load**: If you have just loaded the scene, such as after a vessel switch, then both the Stock CommNet system and the RemoteTech mod often have a slight delay before they “find” all the communication paths that exist. This means that ISCONNECTION will often return `False` for the first second or two after a scene load, even when the correct answer should be `True`. It will be unable to report the correct answer until a second or so later after the communications paths have all been discovered by the game. Because of this, if you have a boot script that depends on an accurate answer for ISCONNECTED, it’s a good idea for that boot script to start with a short wait of a second or two at the top of the script.

<!-- -->

Connection:DELAY  
The number of seconds that it will take for messages sent using this connection to arrive at their destination. This value will be equal to -1 if connection is not opened.

- For CPU connections:  
  - This will be always equal to 0 if the destination CPU belongs to the same vessel as the current CPU. Otherwise it will be equal to -1 as no such connection is allowed.

- For vessel connections:  
  - If you are using the PermitAll Connectivity Manager, then this will always be zero, as messages arrive instantly.

  - If you are using the stock CommNet Connectivirty Manager, then this will always be zero, as stock CommNet does not impose any delay from radio signals.

  - If you are using the RemoteTech Connectivity Manager, then this will report RemoteTech’s signal delay along the path being used to form the connection. RemoteTech calculates the number of seconds of delay due radio signals traveling at the speed of light, which can be quite significant when dealing with interplanetary distances.

<!-- -->

Connection:DESTINATION  
Type  
**Vessel** or **kOSProcessor**

Destination of this connection. Will be either a vessel or a processor.

<!-- -->

Connection:SENDMESSAGE(message)  
Parameters  
- **message** – **Structure**

Returns  
(**Boolean**) true if the message was successfully sent.

Send a message using this connection. Any serializable structure or a primitive (**String**, **Scalar** or **Boolean**) can be given as an argument. It is always worth checking the return value of this function. A returned false value would indicate that the message was not sent for some reason. This method will fail to send the message and return false if **Connection:ISCONNECTED** is false.


## Message

Represents a single message stored in a CPU’s or vessel’s **MessageQueue**.

The main message content that the sender intended to send can be retrieved using **Message:CONTENT** attribute. Other suffixes are automatically added to every message by kOS.

Messages are serializable and thus can be passed along:

``` kerboscript
// if there is a message in the ship's message queue
// we can forward it to a different CPU

// cpu1
SET CPU2 TO PROCESSOR("cpu2").
CPU2:CONNECTION:SENDMESSAGE(SHIP:MESSAGES:POP).

// cpu2
SET RECEIVED TO CORE:MESSAGES:POP.
PRINT "Original message sent at: " + RECEIVED:CONTENT:SENTAT.
```

### Structure

*structure* Message  
| Suffix | Type | Description |
|----|----|----|
| **SENTAT** | **TimeStamp** | date this message was sent at |
| **RECEIVEDAT** | **TimeStamp** | date this message was received at |
| **SENDER** | **Vessel** or **Boolean** | vessel which has sent this message, or Boolean false if sender vessel is now gone |
| **HASSENDER** | **Boolean** | Tests whether or not the sender vessel still exists. |
| **CONTENT** | **Structure** | message content |

Note

This type is serializable.

Message:SENTAT  
Type  
**TimeStamp**

Date this message was sent at.

<!-- -->

Message:RECEIVEDAT  
Type  
**TimeStamp**

Date this message was received at.

<!-- -->

Message:SENDER  
Type  
**Vessel** or **Boolean**

Vessel which has sent this message, or a boolean false value if the sender vessel no longer exists.

If the sender of the message doesn’t exist anymore (see the explanation for `HASSENDER`), this suffix will return a different type altogether. It will be a **Boolean** (which is false).

You can check for this condition either by using the `HASSENDER` suffix, or by checking the `:ISTYPE` suffix of the sender to detect if it’s really a vessel or not.

<!-- -->

Message:HASSENDER  
Type  
**Boolean**

Because there can be a delay between when the message was sent and when it was processed by the receiving script, it’s possibile that the vessel that sent the message might not exist anymore. It could have either exploded, or been recovered, or been merged into another vessel via docking. You can check the value of the `:HASSENDER` suffix to find out if the sender of the message is still a valid vessel. If `HASSENDER` is false, then `SENDER` won’t give you an object of type **Vessel** and instead will give you just a **Boolean** false.

<!-- -->

Message:CONTENT  
Type  
**Structure**

Content of this message.


## MessageQueue

Just like ordinary **queues** message queues work according to **First-In first-out** principle. You can read more about queues on **Wikipedia**.

Whenever you send a message to a CPU or a vessel it gets added to the end of that CPU’s or vessel’s message queue. The recipient can then read those messages from the queue.

### Accessing message queues

You can access the current processor’s message queue using **CORE:MESSAGES**:

``` kerboscript
SET QUEUE TO CORE:MESSAGES.
PRINT "Number of messages on the queue: " + QUEUE:LENGTH.
```

The current vessel’s message queue can be accessed using **Vessel:MESSAGES**:

``` kerboscript
SET QUEUE TO SHIP:MESSAGES.
```

### Structure

*structure* MessageQueue  
| Suffix | Type | Description |
|----|----|----|
| **EMPTY** | **Boolean** | true if there are no messages in the queue |
| **LENGTH** | **Scalar** | number of messages in the queue |
| **POP()** | **Message** | returns the oldest element in the queue and removes it |
| **PEEK()** | **Message** | returns the oldest element in the queue without removing it |
| **CLEAR()** | None | remove all messages |
| **PUSH(message)** | None | explicitly append a message |

<!-- -->

MessageQueue:EMPTY  
Type  
**Boolean**

True if there are no messages in this queue.

<!-- -->

MessageQueue:LENGTH  
Type  
**Scalar**

Number of messages in this queue.

<!-- -->

MessageQueue:POP()  
Returns the first (oldest) message in the queue and removes it. Messages in the queue are always ordered by their arrival date.

<!-- -->

MessageQueue:PEEK()  
Returns  
**Message**

Returns the oldest message in the queue without removing it from the queue.

<!-- -->

MessageQueue:CLEAR()  
Removes all messages from the queue.

<!-- -->

MessageQueue:PUSH(message)  
Parameters  
- **message** – **Message** message to be added

You can use this message to explicitly add a message to this queue. This will insert this exact message to the queue, all attributes that are normally added automatically by kOS (**Message:SENTAT**, **Message:RECEIVEDAT** and **Message:SENDER**) will not be changed.


## Orbits

- **OrbitEta**
- **Orbit**
- **Orbitable (Vessels and Bodies)**
- **OrbitableVelocity**


## OrbitEta

OrbitEta is a special object that exists just to help you get the times from now to certain events in an orbit’s future. It operates on an Orbit, and can be obtained one of two ways:

- Any **Orbit** contains an `ETA` suffix that will give you the ETA values for that orbit patch, for example:

  ``` kerboscript
  print SHIP:OBT:ETA:APOAPSIS.
  print SHIP:OBT:NEXTPATCH:ETA:APOAPSIS.
  ```

- With the `ETA` keyword: Just saying `ETA` gives the same thing as saying `SHIP:OBT:ETA`. Therefore this:

  ``` kerboscript
  print ETA:APOAPSIS.
  ```

  Is a shorthand for this:

  ``` kerboscript
  print SHIP:OBT:ETA:APOAPSIS
  ```

  *structure* OrbitEta  

  | Suffix | Type | Description |
  |----|----|----|
  | `APOAPSIS` | **Scalar** (s) | Seconds from now until apoapsis. |
  | `PERIAPSIS` | **Scalar** (s) | Seconds from now until periapsis. |
  | `NEXTNODE` | **Scalar** (s) | Seconds from now until the next maneuver node. |
  | `TRANSITION` | **Scalar** (s) | Seconds from now until the next orbit patch starts. |

ETA:APOAPSIS  
Type  
**Scalar** (s)

Access  
Get-only

Seconds until the object in this orbit patch would hit its apoapsis. Note, that even hypothetical orbits created by **CREATEORBIT** which have no “object in orbit” right now, still have a hypothetical imaginary point along that orbit that represents where the “object” is “now”.

If the object is on an escape trajectory (hyperbolic orbit) such that you will never reach apoapsis, it will return the Very Big Number `3.402823E+38`. (Largest non-infinity number that can be represented in a single precision float value, if you care why it’s that number.) A reasonable script test could simply be `if eta:apoapsis > 100000000000000` you can assume it’s actually infinite, as that’s much bigger than any real elliptical orbit in the game would give you. (But a much better test for hyperbolic orbits is to look for the Apoapsis height being negative.)

Also be aware that in the stock KSP game (things may be different if you install a mod like Principia that changes the orbital calculation model) `ETA:APOAPSIS` can be decieving when looking at some large orbits. kOS will only return the fake bignum `3.402823E+38` for those orbits that are mathematically *actual* hyperbolic escape tragectories, not the orbits that are elliptical but the game still lets them escape anyway because of the limits of the Sphere of Influence model.

<!-- -->

ETA:PERIAPSIS  
Type  
**Scalar** (s)

Access  
Get only

Seconds until the object in this orbit hits its periapsis. If the ship is on an intersect with the ground, such that you’ll hit the ground first before you’d get to periapsis, it will still return the hypothetical number of seconds it would have taken to get to periapsis if you had the magical ability to pass through the ground as if it wasn’t there.

Note that in hyperbolic orbits (escape trajectories), if you are past the Periapsis, then you’ll never come back down to it. Rather than returning the Very Big Number (`3.402823E+38`) in this case to represent infinity, it will instead count time “backward” and show you a negative number, for how many seconds it’s been since periapsis.

<!-- -->

ETA:NEXTNODE  
Type  
**Scalar** (s)

Access  
Get only

Seconds until the next manuever node’s timestamp. NOTE this is the time shown on the navball for the maneuver node, and does not take into account the lead time shown on the navball.

This should give the exact same value as `NEXTNODE:ETA` with one important difference: `NEXTNODE:ETA` will throw an error if there is no next node, while this (`ETA:NEXTNODE`) will simply return a **very big number** representing the biggest floating point value (32-bit). (For various reasons, kOS does not allow the value “Infinity” in its Scalars, so “a really big number” is used in its place.)

<!-- -->

ETA:TRANSITION  
Type  
**Scalar** (s)

Access  
Get only

Seconds until the transition from this orbit patch to the next one. This ignores the effect of any intervening manuever nodes it might hit before it gets there. (This will be the path you would follow if you never execute any of those manuever nodes.)

If there *is* no next transition (you are on a closed loop that will not exit the current sphere of influence), this will return a **very big number** representing the biggest floating point value (32-bit). (For various reasons, kOS does not allow the value “Infinity” in its Scalars, so “a really big number” is used in its place.)


## Orbit

Contents

- **Creation**

- **Structure**

- **Deprecated Suffix**

- **Transition Names**

Variables of type **Orbit** hold descriptive information about the elliptical shape of a predicted orbit. Whenever there are multiple patches of orbit ellipses strung together, for example, when an encounter with a body is expected to alter the path, or when a maneuver node is planned, then each individual patch of the path is represented by one **Orbit** object.

Each **Orbitable** item such as a **Vessel** or celestial **Body** has an `:ORBIT` suffix that can be used to obtain its current **Orbit**.

Whenever you get the **Orbit** of a **Vessel**, be aware that its just the current **Orbit** patch that doesn’t take into account any planetary encounters (slingshots) or maneuver nodes that may occur. For example, your vessel might never reach `SHIP:ORBIT:APOAPSIS` if you’re going to intersect the Mun and be flung by it into a new orbit.

Warning

**Radians vs Degrees**

Some of the parameters listed below come directly from KSP’s API and there is a bit of inconsistency with whether it uses radians or degrees for angles. As much as possible we have tried to present everything in kOS as degrees for consistency, but some of these may have slipped through. If you see any of these being reported in radians, please make a bug report.

### **Creation**

It is possible to make an :struct\`Orbit\` object without it coming from either a **Vessel** or a **Body**. This could be useful when you want to be able to get information about a hypothetical orbit that an object may someday end up in, even when its not in that orbit now. One case where this may be useful is when trying to place a satellite into a desired final orbit (say to fufill a contract). You may wish to see some information about that destination orbit even though no particular objects are in that orbit at the moment. To do this you can create an :struct\`Orbit\` object using the `CREATEORBIT()` function described below. You pass in the Keplerian parameters that define the orbit (which are typically the values you will see on a contract parameter for putting satellites into desired orbits), and the orbit object you make can then be queried for things like its apoapsis, periapsis, etc.

CREATEORBIT(inc, e, sma, lan, argPe, mEp, t, body)  
Parameters  
- **inc** – (**Scalar**) inclination, in degrees.

- **e** – (**Scalar**) eccentricity

- **sma** – (**Scalar**) semi-major axis

- **lan** – (**Scalar**) longitude of ascending node, in degrees.

- **argPe** – (**Scalar**) argument of periapsis

- **mEp** – (**Scalar**) mean anomaly at epoch, in degrees.

- **t** – (**Scalar**) epoch

- **body** – (**Body**) body to orbit around

Returns  
**Orbit**

This creates a new orbit around the Mun:

``` kerboscript
SET myOrbit TO CREATEORBIT(0, 0, 270000, 0, 0, 0, 0, Mun).
```

It is also possible to create an orbit from a position and a velocity using the `CREATEORBIT()` function described below:

CREATEORBIT(pos, vel, body, ut)  
Parameters  
- **pos** – (**Vector**) position (relative to center of body, NOT the usual relative to current ship most positions in kOS use. Remember to offset a kOS position from the body’s position when calculating what to pass in here.)

- **vel** – (**Vector**) velocity

- **body** – (**Body**) body to orbit around

- **ut** – (**Scalar**) time (universal)

Returns  
**Orbit**

This creates a new orbit around Kerbin:

``` kerboscript
SET myOrbit TO CREATEORBIT(V(2295.5, 0, 0), V(0, 0, 70000 + Kerbin:RADIUS), Kerbin, 0).
```

### **Structure**

*structure* Orbit  
| Suffix | Type (units) | Description |
|----|----|----|
| **NAME** | **String** | name of this orbit |
| **APOAPSIS** | **Scalar** (m) | Maximum altitude |
| **PERIAPSIS** | **Scalar** (m) | Minimum altitude |
| **BODY** | **Body** | Focal body of orbit |
| **PERIOD** | **Scalar** (s) | **orbital period** |
| **INCLINATION** | **Scalar** (deg) | **orbital inclination** |
| **ECCENTRICITY** | **Scalar** | **orbital eccentricity** |
| **SEMIMAJORAXIS** | **Scalar** (m) | **semi-major axis** |
| **SEMIMINORAXIS** | **Scalar** (m) | **semi-minor axis** |
| **LAN** | **Scalar** (deg) | Same as **LONGITUDEOFASCENDINGNODE** |
| **LONGITUDEOFASCENDINGNODE** | **Scalar** (deg) | Longitude of the ascending node |
| **ARGUMENTOFPERIAPSIS** | **Scalar** | **argument of periapsis** |
| **TRUEANOMALY** | **Scalar** | **true anomaly** in degrees (not radians) |
| **MEANANOMALYATEPOCH** | **Scalar** | **mean anomaly** in degrees (not radians) at a specific fixed time called **EPOCH** |
| **EPOCH** | **Scalar** | The universal timestamp at which **MEANANOMALYATEPOCH** is measured. |
| **TRANSITION** | **String** | **Transition from this orbit** |
| **POSITION** | **Vector** | The current position |
| **VELOCITY** | **OrbitableVelocity** | The current velocity |
| **NEXTPATCH** | **Orbit** | Next **Orbit** (building upgrade needed) |
| **NEXTPATCHETA** | **Scalar** | ETA to next **Orbit** (building upgrade needed) |
| **ETA** | **ORBITETA** | ETA object showing time to Pe, Ap, and transition. (building upgrade needed) |
| **HASNEXTPATCH** | **Boolean** | Has a next **Orbit** (building upgrade needed) |

**Members** {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Orbit:NAME  
Type  
**String**

Access  
Get only

a name for this orbit.

<!-- -->

Orbit:APOAPSIS  
Type  
**Scalar** (m)

Access  
Get only

The max altitude expected to be reached.

<!-- -->

Orbit:PERIAPSIS  
Type  
**Scalar** (m)

Access  
Get only

The min altitude expected to be reached.

<!-- -->

Orbit:BODY  
Type  
**Body**

Access  
Get only

The celestial body this orbit is orbiting.

<!-- -->

Orbit:PERIOD  
Type  
**Scalar** (seconds)

Access  
Get only

**orbital period**

<!-- -->

Orbit:INCLINATION  
Type  
**Scalar** (degree)

Access  
Get only

**orbital inclination**

<!-- -->

Orbit:ECCENTRICITY  
Type  
**Scalar**

Access  
Get only

**orbital eccentricity**

<!-- -->

Orbit:SEMIMAJORAXIS  
Type  
**Scalar** (m)

Access  
Get only

**semi-major axis**

<!-- -->

Orbit:SEMIMINORAXIS  
Type  
**Scalar** (m)

Access  
Get only

**semi-minor axis**

<!-- -->

Orbit:LAN  
Same as **Orbit:LONGITUDEOFASCENDINGNODE**.

<!-- -->

Orbit:LONGITUDEOFASCENDINGNODE  
Type  
**Scalar** (deg)

Access  
Get only

The Longitude of the ascening node is the “celestial longitude” where the orbit crosses the body’s equator from its southern hemisphere to its northern hemisphere

Note that the “celestial longitude” in this case is NOT the planetary longitude of the orbit body. “Celestial longitudes” are expressed as the angle from the **Solar Prime Vector**, not from the body’s longitude. In order to find out where it is relative to the body’s longitude, you will have to take into account `body:rotationangle`, and take into account that the body will rotate by the time you get there.

<!-- -->

Orbit:ARGUMENTOFPERIAPSIS  
Type  
**Scalar**

Access  
Get only

**argument of periapsis**

<!-- -->

Orbit:TRUEANOMALY  
Type  
**Scalar**

Access  
Get only

**true anomaly** in degrees. Even though orbital parameters are traditionally done in radians, in keeping with the kOS standard of making everything into degrees, they are given as degrees by kOS.

**Closed versus Open orbits clamp this differently:** The range of possible values this can have differs depending on if the orbit is “closed” (elliptical, eccentricity \< 1.0) versus “open” (parabolic or hyperbolic, eccentricity \>= 1.0). If the orbit is closed, then this value will be in the range \[0..360), where values larger than 180 represent positions in the orbit where it is “coming down” from apoapsis to periapsis. But if the orbit is open, then this value will be in the range (-180..180), where negative values are used to represent the positions in the orbit where it is “coming down” to the periapsis. The difference is because it does not make sense to speak of the orbit looping all the way around 360 degrees in the case of an open orbit where it does not come back down.

Note that the above switch between 0..360 versus -180..180 happens when the orbit is *mathematically* shown to be an escaping orbit, NOT when it’s still an ellipse but the apoapsis happens to be higher than the body’s sphere of influence so the game will let it escape anyway. Both conditions look similar on the game map so it may be hard to tell them apart without actually querying the eccentricity to find out which it is.

<!-- -->

Orbit:MEANANOMALYATEPOCH  
Type  
**Scalar** degrees

Access  
Get only

**mean anomaly** in degrees. Even though orbital parameters are traditionally done in radians, in keeping with the kOS standard of making everything into degrees, they are given as degrees by kOS.

Internally, KSP tracks orbit position using `MEANANOMALYATEPOCH` and `EPOCH`. “Epoch” is an arbitrary timestamp expressed in universal time (gameworld seconds from game start, same as `TIME:SECONDS` uses) at which the mean anomaly of the orbit would be `MEANANOMALYATEPOCH`.

Given the mean anomaly at epoch, and the epoch time, and the current time, and the orbital period, it’s possible to find out the current mean anomaly. Kerbal Space Program uses this internally to track orbit positions while under time warp without using the full physics system.

**Closed versus Open orbits clamp this differently:** The range of possible values this can have differs depending on if the orbit is “closed” (elliptical, eccentricity \< 1.0) versus “open” (parabolic or hyperbolic, eccentricity \>= 1.0). If the orbit is closed, then this value will be in the range \[0..360), where values larger than 180 represent positions in the orbit where it is “coming back down” from apoapsis to periapsis. But if the orbit is open, then this value doesn’t have any limits, and furthermore negative values are used to represent the portion of the orbit that is “coming down” to the periapsis, rather than using values \> 180 for this.

Note that the above switch between MEANANOMALY behaving in the “closed” versus “open” way depends on the orbit being *mathematically* shown to be an escaping orbit, NOT merely “escaping” because it has an apoapsis higher than the body’s sphere of influence. If the orbit’s mathematical parameters show it to be an ellipse, but its apoapsis is higher than the body’s sphere of influence, then the game will let it escape anyway despite it still being an elliptical orbit. (It’s just an elliptical orbit with the top “cut off”.) The MEANANOMALY measurement will treat such elliptical-but-escaping-anyway scenarios as “closed” even though they don’t look like it on the map.

<!-- -->

Orbit:EPOCH  
Type  
**Scalar** universal timestamp (seconds)

Access  
Get only

Internally, KSP tracks orbit position using `MEANANOMALYATEPOCH` and `EPOCH`. “Epoch” is an arbitrary timestamp expressed in universal time (gameworld seconds from game start, same as `TIME:SECONDS` uses) at which the mean anomaly of the orbit would be `MEANANOMALYATEPOCH`.

Beware, if you are an experienced programmer, you may be aware of the word “Epoch” being used to mean a fixed point in time that never ever changes throughout an entire system. For example, the Unix timestamp system refers to Jan 1, 1970 as the “epoch”. This is *NOT* how the word is used in KSP’s orbit system. In Kerbal Space Program, the “epoch” is not a true “epoch”, in that it often moves and you have to re-check what it is. It’s not a hardcoded constant.

(The epoch timestamp seems to change when you go on or off from time warp.)

<!-- -->

Orbit:TRANSITION  
Type  
**String**

Access  
Get only

Describes the way in which this orbit will end and become a different orbit, with a value taken **from this list**.

<!-- -->

Orbit:POSITION  
Type  
**Vector**

Access  
Get only

The current position of whatever the object is that is in this orbit.

<!-- -->

Orbit:VELOCITY  
Type  
**OrbitableVelocity**

Access  
Get only

The current velocity of whatever the object is that is in this orbit. Be aware that this is not just a velocity vector, but a structure containing both the orbital and surface velocity vectors as a pair. (See **OrbitableVelocity**).

<!-- -->

Orbit:NEXTPATCH  
Type  
**Orbit**

Access  
Get only

*In career this requires a building upgrade* - In career mode where buildings are not upgraded at the start, this suffix won’t be allowed until your tracking station is upgraded a level.

When this orbit has a transition to another orbit coming up, this suffix returns the next Orbit patch after this one. For example, when escaping from a Mun orbit into a Kerbin orbit from which you will escape and hit a Solar orbit, then the current orbit’s **:NEXTPATCH** will show the Kerbin orbit, and `:NEXTPATCH:NEXTPATCH` will show the solar orbit. The number of patches into the future that you can peek depends on your conic patches setting in your **Kerbal Space Program** Settings.cfg file.

<!-- -->

Orbit:NEXTPATCHETA  
Type  
**Scalar**

Access  
Get only

*In career this requires a building upgrade* - In career mode where buildings are not upgraded at the start, this suffix won’t be allowed until your tracking station is upgraded a level.

When this orbit has a transition to another orbit coming up, this suffix returns the eta to that transition. This is different from the value provided by the **ETA:TRANSITION** suffix as it is not limited to the patch following the current orbit, but rather may be chained to multiple patch transitions. The number of patches depends on your conic patches setting in your **Kerbal Space Program** Settings.cfg file.

<!-- -->

Orbit:ETA  
Type  
**OrbitEta**

Access  
Get only

Returns the **OrbitEta** object that lets you access the number of seconds to important events in this orbit (periapsis, apoapsis, and transition to next orbit).

<!-- -->

Orbit:HASNEXTPATCH  
Type  
**Boolean**

Access  
Get only

*In career this requires a building upgrade* - In career mode where buildings are not upgraded at the start, this suffix won’t be allowed until your tracking station is upgraded a level.

If **:NEXTPATCH** will return a valid patch, this is true. If **:NEXTPATCH** will not return a valid patch because there are no transitions occurring in the future, then `HASNEXTPATCH <Orbit:HASNEXTPATCH` will be false.

Both **NEXTPATCH** and **HASNEXTPATCH** both only operate on the **current** momentum of the object, and do **not** take into account any potential changes planned with maneuver nodes. To see the possible new path you would have if a maneuver node gets executed exactly as planned, you need to first get the orbit that follows the manuever node, by looking at the maneuver node’s **:ORBIT** suffix, and then look at **its** **:NEXTPATCH** and **:HASNEXTPATCH**.

### **Deprecated Suffix**

> Orbit:PATCHES  
> Type  
> **List** of **Orbit** Objects
>
> Access  
> Get only
>
> Note
>
> Deprecated since version 0.15: To get the same functionality, you must use **Vessel:PATCHES** which is a suffix of the **Vessel** itself.

### **Transition Names**

INITIAL  
Refers to the pure of a new orbit, which is a value you will never see from the **Orbit:TRANSITION** suffix (it refers to the start of the orbit patch, and **Orbit:TRANSITION** only refers to the end of the patch.

FINAL  
Means that no transition to a new orbit is expected. It this orbit is the orbit that will remain forever.

ENCOUNTER  
Means that this orbit will enter a new SOI of another orbital body that is smaller in scope and is “inside” the current one. (example: currently in Sun orbit, will enter Duna Orbit.)

ESCAPE  
Means that this orbit will enter a new SOI of another orbital body that is larger in scope and is “outside” the current one. (example: currently in Kerbin orbit, will enter Sun Orbit.)

MANEUVER  
Means that this orbit will end due to a manuever node that starts a new orbit?


## Orbitable (Vessels and Bodies)

All objects that can move in orbit around other objects share some similar structure. To help keep things as consistent as possible, that similar structure is defined here. Everything you see here works for both **Vessels** and **Bodies**.

Note

**SOI Body**

Every where you see the term **SOI Body** in the descriptions below, it refers to the body at the center of the orbit of this object - the body in who’s sphere of influence this object is located. It is important to make the distinction that if this object is itself a Body, the **SOI body** is the body being orbited, not the body doing the orbiting. I.e. When talking about the Mun, the **SOI body** means “Kerbin”. When talking about Kerbin, the **SOI body** means “Sun”.

*structure* Orbitable  
**These terms are all read-only.**

| Suffix | Type (units) |
|----|----|
| **NAME** | **String** |
| **BODY** | **Body** |
| **HASBODY** | **boolean** |
| **HASORBIT** | **boolean** |
| **HASOBT** | **boolean** |
| **OBT** | **Orbit** |
| **ORBIT** | **Orbit** |
| **UP** | **Direction** |
| **NORTH** | **Direction** |
| **PROGRADE** | **Direction** |
| **SRFPROGRADE** | **Direction** |
| **RETROGRADE** | **Direction** |
| **SRFRETROGRADE** | **Direction** |
| **POSITION** | **Vector** |
| **VELOCITY** | **OrbitableVelocity** |
| **DISTANCE** | **Scalar** (m) |
| **DIRECTION** | **Direction** |
| **LATITUDE** | **Scalar** (deg) |
| **LONGITUDE** | **Scalar** (deg) |
| **ALTITUDE** | **Scalar** (m) |
| **GEOPOSITION** | **GeoCoordinates** |
| **PATCHES** | **List** of **Orbits** |
| **APOAPSIS** | **Scalar** (m) (Deprecated, use :OBT:APOAPSIS instead.) |
| **PERIAPSIS** | **Scalar** (m) (Deprecated, use :OBT:PERIAPSIS instead.) |

<!-- -->

Orbitable:NAME  
Type  
**String**

Access  
Get only

Name of this vessel or body.

<!-- -->

Orbitable:HASBODY  
Type  
**Boolean**

Access  
Get only

True if this object has a body it orbits (false only when this object is the Sun, pretty much).

<!-- -->

Orbitable:HASORBIT  
Type  
**Boolean**

Access  
Get only

Alias for HASBODY.

<!-- -->

Orbitable:HASOBT  
Type  
**Boolean**

Access  
Get only

Alias for HASBODY.

<!-- -->

Orbitable:BODY  
Type  
**Body**

Access  
Get only

The **Body** that this object is orbiting. I.e. `Mun:BODY` returns `Kerbin`.

<!-- -->

Orbitable:OBT  
Type  
**Orbit**

Access  
Get only

The current single orbit “patch” that this object is on (not the future orbits it might be expected to achieve after maneuver nodes or encounter transitions, but what the current orbit would be if nothing changed and no encounters perturbed the orbit.

<!-- -->

Orbitable:ORBIT  
Type  
**Orbit**

Access  
Get only

This is an alias for OBT, as described above.

<!-- -->

Orbitable:UP  
Type  
**Direction**

Access  
Get only

pointing straight up away from the SOI body.

<!-- -->

Orbitable:NORTH  
Type  
**Direction**

Access  
Get only

pointing straight north on the SOI body, parallel to the surface of the SOI body.

<!-- -->

Orbitable:PROGRADE  
Type  
**Direction**

Access  
Get only

pointing in the direction of this object’s **orbitable-frame** velocity

<!-- -->

Orbitable:SRFPROGRADE  
Type  
**Direction**

Access  
Get only

pointing in the direction of this object’s **surface-frame** velocity. Note that if this Orbitable is itself a body, remember that this is relative to the surface of the SOI body, not this body.

<!-- -->

Orbitable:RETROGRADE  
Type  
**Direction**

Access  
Get only

pointing in the opposite of the direction of this object’s **orbitable-frame** velocity

<!-- -->

Orbitable:SRFRETROGRADE  
Type  
**Direction**

Access  
Get only

pointing in the opposite of the direction of this object’s **surface-frame** velocity. Note that this is relative to the surface of the SOI body.

<!-- -->

Orbitable:POSITION  
Type  
**Vector**

Access  
Get only

The position of this object in the **SHIP-RAW reference frame**

<!-- -->

Orbitable:VELOCITY  
Type  
**OrbitableVelocity**

Access  
Get only

The **orbitable velocity** of this object in the **SHIP-RAW reference frame**

<!-- -->

Orbitable:DISTANCE  
Type  
**Scalar** (m)

Access  
Get only

The **Scalar** distance between this object and the center of `SHIP`.

<!-- -->

Orbitable:DIRECTION  
Type  
**Direction**

Access  
Get only

pointing in the direction of this object from `SHIP`.

<!-- -->

Orbitable:LATITUDE  
Type  
**Scalar** (deg)

Access  
Get only

The latitude in degrees of the spot on the surface of the SOI body directly under this object.

<!-- -->

Orbitable:LONGITUDE  
Type  
**Scalar** (deg)

Access  
Get only

The longitude in degrees of the spot on the surface of the SOI body directly under this object. Longitude returned will always be normalized to be in the range \[-180,180\].

<!-- -->

Orbitable:ALTITUDE  
Type  
**Scalar** (m)

Access  
Get only

The altitude in meters above the *sea level* surface of the SOI body (not the center of the SOI body. To get the true radius of the orbit for proper math calculations remember to add altitude to the SOI body’s radius.)

<!-- -->

Orbitable:GEOPOSITION  
Type  
**GeoCoordinates**

Access  
Get only

A combined structure of the latitude and longitude numbers.

<!-- -->

Orbitable:PATCHES  
Type  
**List** of **Orbit** “patches”

Access  
Get only

The list of all the orbit patches that this object will transition to, not taking into account maneuver nodes. The zero-th patch of the list is the current orbit.

<!-- -->

Orbitable:APOAPSIS  
Type  
**Scalar** (deg)

Access  
Get only

Deprecated since version 0.15: This is only kept here for backward compatibility. in new scripts you write, use **OBT:APOAPSIS**. (i.e. use `SHIP:OBT:APOAPSIS` instead of `SHIP:APOAPSIS`, or use `MUN:OBT:APOAPSIS` instead of `MUN:APOAPSIS`, etc).

<!-- -->

Orbitable:PERIAPSIS  
Type  
**Scalar** (deg)

Access  
Get only

Deprecated since version 0.15: This is only kept here for backward compatibility. in new scripts you write, use **OBT:PERIAPSIS**. (i.e. use `SHIP:OBT:PERIAPSIS` instead of `SHIP:PERIAPSIS`). or use `MUN:OBT:PERIAPSIS` instead of `MUN:PERIAPSIS`, etc).


## OrbitableVelocity

When any **Orbitable** object returns its **VELOCITY** suffix, it returns it as a structure containing a pair of both its orbit-frame velocity and its surface-frame velocity at the same instant of time. To obtain its velocity as a vector you must pick whether you want the oribtal or surface velocities by giving a further suffix:

*structure* OrbitableVelocity  
| Suffix      | Type       |
|-------------|------------|
| **ORBIT**   | **Vector** |
| **SURFACE** | **Vector** |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

OrbitableVelocity:ORBIT  
Type  
**Vector**

Access  
Get only

Returns the orbital velocity.

<!-- -->

OrbitableVelocity:SURFACE  
Type  
**Vector**

Access  
Get only

Returns the surface-frame velocity. Note that this is the surface velocity relative to the surface of the SOI body, not the orbiting object itself. (i.e. Mun:VELOCITY:SURFACE returns the Mun’s velocity relative to the surface of its SOI body, Kerbin).

Note

**Special case instance, the Sun:** Because the Sun has no parent SoI body that it orbits around (Kerbal Space Program does not simulate the existence of anything outside the one solar system), that means that the Sun’s surface velocity is just hardcoded to be the same thing as its orbital velocity. This may or may not be entirely correct, but the “correct” answer to the question, “What is sun:velocity:surface?” would technically be “I refuse to answer. That’s an invalid question.” Rather than crash or throw an exception, kOS just returns the same as the orbital velocity in this case.

Examples:

``` kerboscript
SET VORB TO SHIP:VELOCITY:ORBIT
SET VSRF TO SHIP:VELOCITY:SURFACE
SET MUNORB TO MUN:VELOCITY:ORBIT
SET MUNSRF TO MUN:VELOCITY:SURFACE
```

Note

At first glance it may seem that `Mun:VELOCITY:SURFACE` is wrong because it creates a vector in the opposite direction from `Mun:VELOCITY:ORBIT`, but this is actually correct. Kerbin’s surface rotates once every 6 hours, and the Mun takes a lot longer than 6 hours to orbit Kerbin. Therefore, relative to Kerbin’s surface, the Mun is going backward.


## Celestial Bodies

- **Atmosphere**
- **Body**


## Atmosphere

A Structure closely tied to **Body**. A variable of type **Atmosphere** contains information about the atmosphere (or lack of atmosphere) of a celestial body.

A **Atmosphere** is usually is obtained by the **:ATM** suffix of a **Body**.

A **Atmosphere** can also be obtained by using the following function:

BODYATMOSPHERE(name)  

Passing in a string (`name`) parameter, this function returns the **ATM** of the body that has that name. It’s identical to calling `BODY(name):ATM`, but accomplishes the goal in fewer steps.

It will crash with an error if no such body is found in the game.

### Structure

ALL The following values are read-only. You can’t change the value of a body’s atmosphere.

*structure* Atmosphere  
| Suffix | Type | Description |
|----|----|----|
| **BODY** | **String** | Name of the celestial body |
| **EXISTS** | **Boolean** | True if this body has an atmosphere |
| **OXYGEN** | **Boolean** | True if oxygen is present |
| **SCALE** (DEPRECATED) | **Scalar** | Used to find atmospheric density |
| **SEALEVELPRESSURE** | **Scalar** (atm) | pressure at sea level |
| **ALTITUDEPRESSURE(altitude)** | **Scalar** (atm) | pressure at the givel altitude |
| **HEIGHT** | **Scalar** (m) | advertised atmospheric height |
| **MOLARMASS** | **Scalar** (kg/mol) | The molecular mass of the atmosphere’s gas |
| **ADIABATICINDEX** | **Scalar** | The Adiabatic index of the atmosphere’s gas |
| **ADBIDX** | **Scalar** | Short alias for **ADIABATICINDEX** |
| **ALTITUDETEMPERATURE(altitude)** | **Scalar** | Estimate of temperature at the given altitude. |
| **ALTTEMP(altitude)** | **Scalar** | Short alias for `ALTITUDETEMPERATURE` |

<!-- -->

Atmosphere:BODY  
Type  
**String**

Access  
Get only

The Body that this atmosphere is around - as a STRING NAME, not a Body object.

<!-- -->

Atmosphere:EXISTS  
Type  
**Boolean**

Access  
Get only

True if this atmosphere is “real” and not just a dummy placeholder.

<!-- -->

Atmosphere:OXYGEN  
Type  
**Boolean**

Access  
Get only

True if the air has oxygen and could therefore be used by a jet engine’s intake.

<!-- -->

Atmosphere:SEALEVELPRESSURE  
Type  
**Scalar** (atm)

Access  
Get only

Pressure at the body’s sea level.

Result is returned in Atmospheres. 1.0 Atmosphere = same as Kerbin or Earth. If you prefer to see the answer in KiloPascals, multiply the answer by **Constant:AtmToKPa**.

Warning

Changed in version 1.1.0: Previous versions returned this value in KiloPascals by mistake, which has now been changed to Atmospheres.

<!-- -->

Atmosphere:ALTITUDEPRESSURE(altitude)  
Parameters  
- **altitude** – The altitude above sea level (in meters) you want to know the pressure for.

Return type  
**Scalar** (atm)

Number of Atm’s of atmospheric pressure at the given altitude. If you pass in zero, you should get the sea level pressure. If you pass in 10000, you get the pressure at altitude=10,000m. This will return zero if the body has no atmosphere, or if the altitude you pass in is above the max atmosphere altitude for the body.

Result is returned in Atmospheres. 1.0 Atmosphere = same as Kerbin or Earth. If you prefer to see the answer in KiloPascals, multiply the answer by **Constant:AtmToKPa**.

<!-- -->

Atmosphere:HEIGHT  
Type  
**Scalar** (m)

Access  
Get only

The altitude at which the atmosphere is “officially” advertised as ending. (actual ending value differs, see below).

<!-- -->

Atmosphere:MOLARMASS  
Type  
**Scalar**

Acces  
Get only

The Molecular Mass of the gas the atmosphere is composed of. Units are in kg/mol. **Wikipedia Molar Mass Explanation**.

<!-- -->

Atmosphere:ADIABATICINDEX  
Type  
**Scalar**

Access  
Get only

The Adiabatic index of the gas the atmosphere is composed of. **Wikipedia Adiabatic Index Explanation**.

<!-- -->

Atmosphere:ADBIDX  
Type  
**Scalar**

Access  
Get only

A shorthand alias for :attr:ADIABATICINDEX.

<!-- -->

Atmosphere:ALTITUDETEMPERATURE(altitude)  
Parameter  
altitude (**Scalar**) the altitude to query temperature at.

Access  
Get only

Returns an approximate atmosphere temperature on this world at the given altitude. Note that this is only approximate because the temperature will vary depending on the sun position in the sky (i.e. your latitude and what time of day it is).

<!-- -->

Atmosphere:ALTTEMP(altitude)  
A shorthand alias for :meth:ALTITUDETEMPERATURE(altitude).

### Deprecated Suffix

Atmosphere:SCALE  
Type  
**Scalar**

Access  
Get only

A math constant plugged into a formula to find atmosphere density.

Note

Deprecated since version 0.17.2: Removed to account for significant changes to planetary atmosphere mechanics introduced in KSP 1.0


## Body

BODY(name)  

This is any sort of planet or moon. To get a variable referring to a Body, you can do this:

``` kerboscript
// "name" is the name of the body,
// like "Mun" for example.
SET MY_VAR TO BODY("name").
```

Bodies are also **Orbitable**, and as such have all the associated suffixes.

Bodies’ names are added to the kerboscript language as variable names as well. This means you can use the variable `Mun` to mean the same thing as `BODY("Mun")`, and the variable `Kerbin` to mean the same thing as `BODY("Kerbin")`, and so on.

Note

Exception: If you are using a mod that replaces the stock game’s planets and moons with new bodies with new names, then there is a chance a body’s name will match an existing bound variable name in kOS and we cannot control this. Therefore if this happens, that body name will NOT become a variable name, so you can only refer to that body with the expression `BODY(name)`. (For example, this occurred when Galileo Planet Pack had a planet called “Eta” which has the same name as the bound variable “ETA”).

Changed in version 1.0.2: This behavior was only added in kOS 1.0.2. Using a version of kOS prior to 1.0.2 will cause a name clash and broken behavior if a planet or moon exists that overrides a keyword name.

BODYEXISTS(name)  

To check whether a Body exists, you can use this boolean function:

``` kerboscript
SET MUN_EXISTS TO BODYEXISTS("Mun").
IF MUN_EXISTS PRINT "Mun Exists." ELSE PRINT "Mun does not exist.".
```

### Predefined Celestial Bodies

All of the main celestial bodies in the game are reserved variable names. The following two lines do the exactly the same thing:

``` kerboscript
SET the_mun TO Mun.
SET the_mun TO Body("Mun").
```

- Sun

- Moho

- Eve  
  - Gilly

- Kerbin  
  - Mun

  - Minmus

- Duna  
  - Ike

- Jool  
  - Laythe

  - Vall

  - Tylo

  - Bop

  - Pol

- Eeloo

*structure* Body  
<table class="docutils align-default">
<colgroup>
<col style="width: 30%" />
<col style="width: 70%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type (units)</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="2"><p>Every Suffix of <strong>Orbitable</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>NAME</strong></p></td>
<td><p><strong>String</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>DESCRIPTION</strong></p></td>
<td><p><strong>String</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>MASS</strong></p></td>
<td><p><strong>Scalar</strong> (kg)</p></td>
</tr>
<tr class="row-even">
<td><p><strong>HASOCEAN</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>HASSOLIDSURFACE</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>ORBITINGCHILDREN</strong></p></td>
<td><p><strong>List</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ALTITUDE</strong></p></td>
<td><p><strong>Scalar</strong> (m)</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ROTATIONPERIOD</strong></p></td>
<td><p><strong>Scalar</strong> (s)</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>RADIUS</strong></p></td>
<td><p><strong>Scalar</strong> (m)</p></td>
</tr>
<tr class="row-even">
<td><p><strong>MU</strong></p></td>
<td><p><strong>Scalar</strong> (\(m^3 s^{−2}\))</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ATM</strong></p></td>
<td><p><strong>Atmosphere</strong></p></td>
</tr>
<tr class="row-even">
<td><p><strong>ANGULARVEL</strong></p></td>
<td><p><strong>Vector</strong> in <strong>SHIP-RAW</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>GEOPOSITIONOF</strong></p></td>
<td><p><strong>GeoCoordinates</strong> given <strong>SHIP-RAW</strong> position vector</p></td>
</tr>
<tr class="row-even">
<td><p><strong>GEOPOSITIONLATLNG</strong></p></td>
<td><p><strong>GeoCoordinates</strong> given latitude and longitude values</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ALTITUDEOF</strong></p></td>
<td><p><strong>Scalar</strong> (m)</p></td>
</tr>
<tr class="row-even">
<td><p><strong>SOIRADIUS</strong></p></td>
<td><p><strong>Scalar</strong> (m)</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ROTATIONANGLE</strong></p></td>
<td><p><strong>Scalar</strong> (deg)</p></td>
</tr>
</tbody>
</table>

Note

This type is serializable.

Body:NAME  
The name of the body. Example: “Mun”.

<!-- -->

Body:DESCRIPTION  
Longer description of the body, often just a duplicate of the name.

<!-- -->

Body:MASS  
The mass of the body in kilograms.

<!-- -->

Body:HASOCEAN  
True if this body has an ocean. Example: In the stock solar system, this is True for Kerbin and False for Mun.

<!-- -->

Body:HASSOLIDSURFACE  
True if this body has a solid surface. Example: In the stock solar system, this is True for Kerbin and False for Jool.

<!-- -->

Body:ORBITINGCHILDREN  
A list of the bodies orbiting this body. Example: In the stock solar system, Kerbin:orbitingchildren is a list two things: Mun and Minmus.

<!-- -->

Body:ALTITUDE  
The altitude of this body above the sea level surface of its parent body. I.e. the altitude of Mun above Kerbin.

<!-- -->

Body:ROTATIONPERIOD  
The number of seconds it takes the body to rotate around its own axis. This is the sidereal rotation period which can differ from the length of a day due to the fact that the body moves a bit further around the Sun while it’s rotating around its own axis.

<!-- -->

Body:RADIUS  
The radius from the body’s center to its sea level.

<!-- -->

Body:MU  
The **Gravitational Parameter** of the body.

<!-- -->

Body:ATM  
A variable that describes the atmosphere of this body.

<!-- -->

Body:ANGULARVEL  
Angular velocity of the body’s rotation about its axis (its sidereal day) expressed as a vector.

The direction the angular velocity points is in Ship-Raw orientation, and represents the axis of rotation. Remember that everything in Kerbal Space Program uses a *left-handed coordinate system*, which affects which way the angular velocity vector will point. If you curl the fingers of your **left** hand in the direction of the rotation, and stick out your thumb, the thumb’s direction is the way the angular velocity vector will point.

The magnitude of the vector is the speed of the rotation, *in radians*.

Note, unlike many of the other parts of kOS, the rotation speed is expressed in radians rather than degrees. This is to make it congruent with how VESSEL:ANGULARMOMENTUM is expressed, and for backward compatibility with older kOS scripts.

<!-- -->

Body:GEOPOSITIONOF(vectorPos)  
Parameters  
- **vectorPos** – **Vector** input position in XYZ space.

Return type  
**GeoCoordinates**

The geoposition underneath the given vector position. SHIP:BODY:GEOPOSITIONOF(SHIP:POSITION) should, in principle, give the same thing as SHIP:GEOPOSITION, while SHIP:BODY:GEOPOSITIONOF(SHIP:POSITION + 1000\*SHIP:NORTH) would give you the lat/lng of the position 1 kilometer north of you. Be careful not to confuse this with :GEOPOSITION (no “OF” in the name), which is also a suffix of Body by virtue of the fact that Body is an Orbitable, but it doesn’t mean the same thing.

(Not to be confused with the **Orbitable:GEOPOSITION** suffix, which `Body` inherits from **Orbitable**, and which gives the position that this body is directly above on the surface *of its parent body*.)

<!-- -->

Body:GEOPOSITIONLATLNG(latitude, longitude)  
Parameters  
- **latitude** – **Scalar** input latitude

- **longitude** – **Scalar** input longitude

Return type  
**GeoCoordinates**

Given a latitude and longitude, this returns a **GeoCoordinates** structure for that position on this body.

(Not to be confused with the **Orbitable:GEOPOSITION** suffix, which `Body` inherits from **Orbitable**, and which gives the position that this body is directly above on the surface *of its parent body*.)

<!-- -->

Body:ALTITUDEOF  
The altitude of the given vector position, above this body’s ‘sea level’. SHIP:BODY:ALTITUDEOF(SHIP:POSITION) should, in principle, give the same thing as SHIP:ALTITUDE. Example: Eve:ALTITUDEOF(GILLY:POSITION) gives the altitude of gilly’s current position above Eve, even if you’re not actually anywhere near the SOI of Eve at the time. Be careful not to confuse this with :ALTITUDE (no “OF” in the name), which is also a suffix of Body by virtue of the fact that Body is an Orbitable, but it doesn’t mean the same thing.

<!-- -->

Body:SOIRADIUS  
The radius of the body’s sphere of influence. Measured from the body’s center.

<!-- -->

Body:ROTATIONANGLE  
The rotation angle is the number of degrees between the **Solar Prime Vector** and the current position of the body’s prime meridian (body longitude of zero).

The value is in constant motion, and once per body’s rotation period (“sidereal day”), its `:rotationangle` will wrap around through a full 360 degrees.


## Creating GUIs

You can create an object that represents a GUI drawn on the user’s screen (not in the terminal window). It can have buttons, labels, and the usual GUI elements. In combination with a **boot file**, entirely GUI-driven vessel controls can be developed.

**(image: ../\_images/gui-HelloWorld.png)**

### GUI Callbacks versus Polling

There are two general styles of interacting with GUI widgets, called “callbacks” and “polling”.

The **callback technique** is when you create **KOSDelegate** objects that are either anonymous functions or named user functions, and then assign them to different widgets’ “hook suffixes”. In this technique you are telling the widget “Here is a function in my program that I want you to call whenever you notice this particular thing has happened.” For example:

``` kerboscript
set thisButton:ONCLICK to myclickFunction@.
// Program continues on, executing further commands after this.
```

will interrupt whatever else you are doing and call a function you wrote called `myClickFunction` whenever that button is clicked.

Note that gui callbacks that are triggered by user activity (rather than by your program changing a value) are a type of trigger, and thus run at a “higher priority” than normal code. You don’t need to think too hard about this right now, but the effect of it is that by default one gui callback cannot trigger while another one is running. There are ways to change this but they require a more in-depth discusion of how the kOS CPU works with triggers, and are thus **described elsewhere on the general CPU hardware description page**.

The **polling technique** is when you actively keep checking the widget again and again in your own script, to see if anything has happened. In this technique, you are choosing when to pay attention to the GUI widget. For example:

``` kerboscript
until thisButton:TAKEPRESS {
  // button still isn't pressed yet, let's keep waiting.
  wait 0.
}
```

In general, *if you are trying to decide between using the callback or the polling technique, you should* **prefer using the callback technique** *most of the time*. It takes less CPU time away from the rest of your program and is less of a burden on the universe simulation.

Below are longer examples of the two techniques, and how the scripts that use them would look. The suffixes and built-in functions used in these examples will be explained in detail later.

The “Hello World” program, version 1 with “callbacks”:

``` kerboscript
// "Hello World" program for kOS GUI.
//
// Create a GUI window
LOCAL my_gui IS GUI(200).
// Add widgets to the GUI
LOCAL label IS my_gui:ADDLABEL("Hello world!").
SET label:STYLE:ALIGN TO "CENTER".
SET label:STYLE:HSTRETCH TO True. // Fill horizontally
LOCAL ok TO my_gui:ADDBUTTON("OK").
// Show the GUI.
my_gui:SHOW().
// Handle GUI widget interactions.
//
// This is the technique known as "callbacks" - instead
// of actively looking again and again to see if a button was
// pressed, the script just tells kOS that it should call a
// delegate function when it notices the button has done
// something, and then the program passively waits for that
// to happen:
LOCAL isDone IS FALSE.
function myClickChecker {
  SET isDone TO TRUE.
}
SET ok:ONCLICK TO myClickChecker@. // This could also be an anonymous function instead.
wait until isDone.

print "OK pressed.  Now closing demo.".
// Hide when done (will also hide if power lost).
my_gui:HIDE().
```

The same “Hello World” program, version 2 with “polling”:

``` kerboscript
// "Hello World" program for kOS GUI.
//
// Create a GUI window
LOCAL my_gui IS GUI(200).
// Add widgets to the GUI
LOCAL label IS my_gui:ADDLABEL("Hello world!").
SET label:STYLE:ALIGN TO "CENTER".
SET label:STYLE:HSTRETCH TO True. // Fill horizontally
LOCAL ok TO my_gui:ADDBUTTON("OK").
// Show the GUI.
my_gui:SHOW().
// Handle GUI widget interactions.
//
// This is the technique known as "polling" - In a loop you
// continually check to see if something has happened:
LOCAL isDone IS FALSE.
UNTIL isDone
{
  if (ok:TAKEPRESS)
    SET isDone TO TRUE.
  WAIT 0.1. // No need to waste CPU time checking too often.
}
print "OK pressed.  Now closing demo.".
// Hide when done (will also hide if power lost).
my_gui:HIDE().
```

### Creating a Window

GUI(width \[, height\])  

This is the first place any GUI control panel starts.

The GUI built-in function creates a new **GUI** object that you can then manipulate to build up a GUI. If no height is specified, it will resize automatically to fit the contents you put inside it. The width can be set to 0 to force automatic width resizing too:

``` kerboscript
SET my_gui TO GUI(200).
SET button TO my_gui:ADDBUTTON("OK").
my_gui:SHOW().
UNTIL button:TAKEPRESS WAIT(0.1).
my_gui:HIDE().
```

See the “ADD” functions in the **BOX** structure for the other widgets you can add.

Warning: Setting BOTH width and height to 0 to let it choose automatic resizing in both dimensions will often lead to a look you won’t like. You may find that to have some control over the layout you will need to specify one of the two dimensions and only let it resize the other.

### Removing all Windows

CLEARGUIS()  

If you want to conveniently clear away all GUI windows that you created from this CPU, you can do so with the `CLEARGUIS()` built-in function. It will call **GUI:HIDE** and `GUI:DISPOSE` for all the gui windows that were made using this particular CPU part. (If you have multiple kOS CPUs, and some GUIs are showing that were made by other kOS CPUs, those will not be cleared by this.)

Note

This built-in function was added mainly so you have a way to easily clean up after a program has crashed which left behind some GUI windows that are now unresponsive because the program isn’t running anymore.

### Communication Delay

If communication delay is enabled (eg. using RemoteTech), you will still be able to interact with a GUI, but changes to values and messages will incur the same sort of signal delay that interactive control over the vessel would incur. (If your vessel can be controlled immediately because there’s a kerbal on board, then your GUI for the vessel can be controlled immediately, but if your attempts to control the vessel are being subject to a signal delay, then your attempts to click on the GUI elements will get the same delay). Similarly, changes to values in the GUI will be delayed coming back by the same rules. Some things such as GUI creation, adding widgets, etc. are immediate for simplicity.

If you want to test or experiment with what your GUI would be like under a signal delay even though you don’t *really* have a signal delay, you can simulate the effect by setting the **GUI:EXTRADELAY** suffix of the GUI window.

### Structure Reference

The GUI elements, including the GUI type itself are in the following hierarchy:

- **WIDGET** - base type of all other elements.  
  - **BOX** - a rectangular widget that contains other widgets  
    - **GUI** - the outermost `Box` that represents the GUI window panel.

    - **SCROLLBOX** - a `Box` that shows only a subset of itself at a time and can be scrolled.

  - **LABEL** - text (or image) for display  
    - **BUTTON** - label that notices when it’s clicked or toggled.  
      - **POPUPMENU** - button that when clicked shows a list to pick from.

    - **TEXTFIELD** - label that is edit-able by the user.

    - **TIPDISPLAY** - A place where tooltips for this window will be shown.

  - **SLIDER** - vertical or horizontal movable handle that edits a **Scalar** value.

  - **SPACING** - empty whitespace area within the box for layout reasons.

<!-- -->

- **Box**
- **Button**
- **Example**
- **GUI structure**
- **Label**
- **Rich Text**
- **PopupMenu**
- **Scrollbox**
- **Skin**
- **Slider**
- **Spacing**
- **Style**
- **StyleRectOffset**
- **StyleState**
- **TextField**
- **TipDisplay**
- **Widget**


## Box

*structure* Box  
`Box` objects are a type of **WIDGET**.

A `Box` is a rectangular widget that holds other widgets inside it.

A GUI window is a kind of `Box`, and is created from the **GUI** built-in function. You always need at least one `Box` created this way in order to have any GUI at all show up, and then you add the widgets you want to that `Box`.

Since a `Box` is a **WIDGET**, and a `Box` is a rectangle that contains widgets, that means you can also put a ``` Box` inside of another ``Box ```. You do so by using the **ADDHBOX** or **ADDVBOX** suffixes of a box. Usually the reason to do this is to define exactly how you want a set of widgets laid out.

<table class="docutils align-default">
<colgroup>
<col style="width: 25%" />
<col style="width: 21%" />
<col style="width: 54%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>WIDGET</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDLABEL(text)</strong></p></td>
<td><p><strong>Label</strong></p></td>
<td><p>Creates a label in the Box.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDBUTTON(text)</strong></p></td>
<td><p><strong>Button</strong></p></td>
<td><p>Creates a clickable button in the Box.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDCHECKBOX(text,on)</strong></p></td>
<td><p><strong>Button</strong></p></td>
<td><p>Creates a toggleable button in the Box.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDRADIOBUTTON(text,on)</strong></p></td>
<td><p><strong>Button</strong></p></td>
<td><p>Creates an exclusive toggleable button in the Box.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDTEXTFIELD(text)</strong></p></td>
<td><p><strong>TextField</strong></p></td>
<td><p>Creates an editable text field in the Box.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDPOPUPMENU</strong></p></td>
<td><p><strong>PopupMenu</strong></p></td>
<td><p>Creates a popup menu.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDHSLIDER(init,min,max)</strong></p></td>
<td><p><strong>Slider</strong></p></td>
<td><p>Creates a horizontal slider in the Box.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDVSLIDER(init,min,max)</strong></p></td>
<td><p><strong>Slider</strong></p></td>
<td><p>Creates a vertical slider in the Box.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDHLAYOUT</strong></p></td>
<td><p><strong>Box</strong></p></td>
<td><p>Creates an undecorated invisible Box in the Box, with horizontal flow.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDVLAYOUT</strong></p></td>
<td><p><strong>Box</strong></p></td>
<td><p>Creates an undecorated invisible Box in the Box, with vertical flow.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDHBOX</strong></p></td>
<td><p><strong>Box</strong></p></td>
<td><p>Creates a visible Box in the Box, with horizontal flow.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDVBOX</strong></p></td>
<td><p><strong>Box</strong></p></td>
<td><p>Creates a visible Box in the Box, with vertical flow.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDSTACK</strong></p></td>
<td><p><strong>Box</strong></p></td>
<td><p>Creates a nested stacked Box in the Box. Only one such box is shown at a time.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ADDSCROLLBOX</strong></p></td>
<td><p><strong>ScrollBox</strong></p></td>
<td><p>Creates a nested scrollable Box of widgets.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDSPACING(size)</strong></p></td>
<td><p><strong>Spacing</strong></p></td>
<td><p>Creates a blank space of the given size (flexible if -1).</p></td>
</tr>
<tr class="row-even">
<td><p><strong>WIDGETS</strong></p></td>
<td><p><strong>List(Widget)</strong></p></td>
<td><p>Returns a LIST of the widgets that have been added to the Box.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>RADIOVALUE</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>The string name of the currently selected radio button.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ONRADIOCHANGE</strong></p></td>
<td><p><strong>KOSDelegate</strong> (button)</p></td>
<td><p>A callback you want kOS to call whenever the radio button selection changes.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>SHOWONLY(widget)</strong></p></td>
<td></td>
<td><p>Hide all but the given widget.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>CLEAR</strong></p></td>
<td></td>
<td><p>Dispose all child widgets.</p></td>
</tr>
</tbody>
</table>

Box:ADDLABEL(text)  
Parameters  
- **text** – **String**

Returns  
**Label**

Creates a **Label** widget in this `Box`. The label will display the text message given in the parameter.

Box:ADDBUTTON(text)  
Parameters  
- **text** – **String**

Returns  
**Button**

Creates a *clickable* **Button** widget in this `Box`.

Box:ADDCHECKBOX(text, on)  
Parameters  
- **text** – **String** text to display

- **on** – **Boolean** state of the checkbox initially

Returns  
**Button**

Creates a *toggle-able* **Button** widget in this `Box`. The Button will display the text message given in the parameter. The Button will initially start off turned on or turned off depending on the state of the `on` parameter.

Box:ADDRADIOBUTTON(text, on)  
Parameters  
- **text** – **String** text to display

- **on** – **Boolean** state of the checkbox initially

Returns  
**Button**

Creates an *exclusive toggle-able* **Button** widget in this `Box`. The Button will display the text message given in the parameter. The Button will initially start off turned on or turned off depending on the state of the `on` parameter.

This button will be set to be exclusive, which means all other buttons in this **Box** which are also exclusive will be turned off when this button is turned on. All these “radio” buttons within this same box are considered to be in the same group for the sake of this check. In order to make two different radio button groups, you would need to create a box for each with **BOX:ADDHBOX** or **BOX:ADDVBOX**, and then add radio buttons to each of those boxes.

To read which radio button value is the one that is currently on, among the whole set of buttons, you can use **BOX:RADIOVALUE**.

Box:ADDTEXTFIELD(text)  
Parameters  
- **text** – struct:String initial starting text in the field.

Returns  
**TextField**

Creates a **TextField** widget in this `Box`. The textfield will allow the user to type a string into the field that you can read. The field will be a one-line string input.

Box:ADDPOPUPMENU()  
Returns  
**PopupMenu**

Creates a special kind of button known as a **PopupMenu** in the Box. This is a button that, when clicked, brings up a list of values to choose from. When the user picks a value, the popup list goes away and the button will be labeled with the selection from the list that was picked.

The list of values that will pop up are in the suffix **PopupMenu:Options**, which you must populate after having called `ADDPOPUPMENU`.

Example:

``` kerboscript
set mygui to GUI(100).
// Make a popup menu that lets you choose one of 4 color names:
set mypopup mygui:addpopupmenu().
set mypopup:options to LIST("red", "green", "yellow", "white").

mygui:show().
wait 15. // let you play with it for 15 seconds.
mygui:dispose(). // ditch the gui before leaving this example.
```

Box:ADDHSLIDER(init, min, max)  
Parameters  
- **init** – **Scalar** starting value

- **min** – **Scalar** left endpoint value

- **max** – **Scalar** right endpoint value

Returns  
**Slider**

Creates a horizontal **Slider** in the Box that adjusts a **Scalar** value. The value can take on any fractional amount between the minimum and maximum values given. Despite the names it is possible to make the `min` parameter larger than the `max` parameter, in which case the direction of the slider will be inverted, with the largest value at the left and the smallest at the right.

Box:ADDVSLIDER(init, min, max)  
Parameters  
- **init** – **Scalar** starting value

- **min** – **Scalar** top endpoint value

- **max** – **Scalar** bottom endpoint value

Returns  
**Slider**

Creates a vertical **Slider** in the Box that adjusts a **Scalar** value. The value can take on any fractional amount between the minimum and maximum values given. Despite the names it is possible to make the `min` parameter larger than the `max` parameter, in which case the direction of the slider will be inverted, with the largest value at the bottom and the smallest at the top.

Box:ADDHLAYOUT()  
Returns  
**Box**

Creates a nested transparent horizontally-arranged **Box** in this **Box**. You can’t see any visual evidence of this box other than how it forces the widgets inside it to get arranged. (The box has no borders showing, no background color, etc).

All the widgets added to such a box will arrange themselves horizontally (the more widgets you add, the wider the box gets).

There are three reasons you might want to nest one Box inside another Box:

- You wish to isolate some radio buttons into their own Box so they form one radio button group.

- You wish to force the GUI automatic layout system to place widgets in a particular arrangement by making it treat a group of widgets as a single rectangular chunk that gets arranged together as a unit.

Box:ADDVLAYOUT()  
Returns  
**Box**

Creates a nested transparent vertically-arranged **Box** in this **Box**. You can’t see any visual evidence of this box other than how it forces the widgets inside it to get arranged. (The box has no borders showing, no background color, etc).

All the widgets added to such a box will arrange themselves vertically (the more widgets you add, the taller the box gets).

(The **Box** returned by calling the built-in function **Gui** is a “VLayout” box which arranges things vertically like this.)

There are three reasons you might want to nest one Box inside another Box:

- You wish to isolate some radio buttons into their own Box so they form one radio button group.

- You wish to force the GUI automatic layout system to place widgets in a particular arrangement by making it treat a group of widgets as a single rectangular chunk that gets arranged together as a unit.

Box:ADDHBOX()  
Returns  
**Box**

This is identical to **BOX:ADDHLAYOUT**, other than the fact that it uses a different graphical style which lets you see the box.

Box:ADDVBOX()  
Returns  
**Box**

This is identical to **BOX:ADDVLAYOUT**, other than the fact that it uses a different graphical style which lets you see the box.

Box:ADDSTACK()  
Returns  
**Box**

Creates a nested stacked Box in this Box. (a Box which can be swapped for other similarly created boxes that occupy the same space on the screen.)

When you add several such boxes with multiple calls to **BOX:ADDSTACK**, then instead of these boxes being laid you horizontally or vertically next to each other as widgets would normally be, they all occupy the same space of the screen. However, only one such box in the set of stacked boxes will be visible at a time.

This is how you can implement a pane which has its contents replaced with several different variants depending on what variant you want to see at a time. (i.e. a window with an area who’s contents are toggled by hitting some “tab” buttons that change which version of the contents get shown.)

When several such boxes have been added, you can individually choose which one is shown, by which one is enabled. If two of them are enabled at the same time, then only the first enabled one it finds gets shown.

See **SHOWONLY** below for more information on how to manipulate these kinds of sub-boxes.

Box:ADDSCROLLBOX()  
Returns  
**ScrollBox**

Creates a nested scrollable box of widgets.

Using this kind of box, you can create an area of the Gui which holds contents bigger than it can show at once. It will add scrollbars to let you pan the view to see the rest of the content that is outside the visible box size.

To make this work, you will need to specify the size limits of the viewable area, otherwise the layout system will simply make the ScrollBox big enough to hold all the content, and thus it won’t need the scrollbars.

More details on how to do this can be found in the documentation for **ScrollBox**.

Box:ADDSPACING(size)  
Parameters  
- **size** – **Scalar** the size of the area to take up with empty space.

Returns  
**Spacing**

Creates blank space of the given size in pixels (flexible if -1).

This is used for cases where you’d like to force a widget to get indented, or pushed further down.

Whether this is horizontal or vertical space depends on whether it is inside a horizontal arrangement box or a vertical arrangement box. (`myBox:ADDSPACING(20).` is 20 pixels of *width* if `myBox` was a **BOX:ADDHLAYOUT**, but it’s 20 pixels of *height* if it was a **BOX:ADDVLAYOUT**.)

Example:

``` kerboscript
set mygui to GUI(400).
set mytitle to mygui:addlabel("This is my Panel").
set box1 to mygui:ADDHLAYOUT().
box1:addspacing(50). // 50 pixels indent inside horizontal box 1
set button1 to box1:addbutton("indented").
set box2 to mygui:ADDHLAYOUT().
box2:addspacing(100). // 100 pixels indent inside horizontal box 2
set button2 to box2:addbutton("indented more").
myGui:show().
print "Play with buttons for 15 seconds.".
wait 15.
myGui:dispose(). // get rid of the GUI before quitting the program.
```

Box:WIDGETS  
Type  
**List(Widget)**

Access  
Get-only

Returns a LIST of the widgets that have been added to the Box, so that you may examine them. If you think of the GUI as a tree of widgets (which is what it is), then this is how you find the children of this box. It’s sort of the opposite of **Widget:PARENT**.

Note that adding or deleting from this list will not actually add or remove widgets from the box itself. (This list is an exported copy of the list of widgets, and not the actual list the box itself uses internally.)

Box:RADIOVALUE  
Type  
**String**

Access  
Get-only

The text label of whichever radiobutton is turned on among all the radio buttons you’ve added with **BOX:ADDRADIOBUTTON(text, on)** to this box.

Because only one of the radio buttons within this box can be on at a time, this can be a faster way to see which has been selected than reading each button one a time to see which one is on.

If none of the buttons are turned on (for example, if the user hasn’t selected anything yet since the box was displayed), then this will return a value of `""` (an empty string).

Box:ONRADIOCHANGE  
Type  
**KOSDelegate**

Access  
Get/Set

The **KOSDelegate** accepts 1 parameter, a **Button**, and returns nothing.

A callback hook you want kOS to call whenever the radio button selection within this box changes.

Because a radio button set is defined at the level of a `Box` (see **BOX:ADDRADIOBUTTON(text, on)**), the callback hook you would like to be called whenever that radio button set changes which button is the selected one is also here on the `Box` widget.

The KOSDelegate must be a function (or anonymous function) that behaves as follows:

``` kerboscript
function myradiochangehook {
  parameter whichButton.

  // Do something here.  "whichButton" will be a variable set to
  // whichever radio button is the one that has just been switched
  // on.
}
set someBox:onradiochange to myradiochange@.
```

Example, using an anonymous function:

``` kerboscript
set someBox:onRadioChange to { parameter B.  print "You selected:  " + B:text. }.
```

Box:SHOWONLY(widget)  
Parameters  
- **widget** –

Type widget  
**Widget**

When multiple widgets have been placed inside this `Box`, this suffix is used to choose just one of them to be the one you want being shown at the moment. All other widgets within this box will be immediately hidden.

This is useful when you have several stacked boxes made with calls to **BOX:ADDSTACK**, and want to choose which one of them you are making visible at the moment.

Box:CLEAR()  
Returns  
none

Calling **BOX:CLEAR()** will get rid of all widgets you have added to this box by use of any of the above “ADD…..” suffixes. It will also call **Widget:DISPOSE()** on all of them.


## Button

*structure* Button  
A `Button` is a widget that can have script activity occur when the user presses it.

`Button` widgets are created inside Box objects via one of these three methods:

- **Box:ADDBUTTON** - for a button that pops back out again on its own after being clicked.

- **Box:ADDCHECKBOX** - for a toggle button that stays on when clicked and doesn’t turn off until clicked again.

- **Box:ADDRADIOBUTTON** - A kind of checkbox that forms part of a set of checkboxes that only allow one of themselves to be on at a time.

The differences between how these types of button behave come from how they will have their default **TOGGLE** and **EXCLUSIVE** suffixes set when they are created.

Buttons are a special case of **Label**, and can use all the features of **Label** to define how their text looks.

<table class="docutils align-default">
<colgroup>
<col style="width: 26%" />
<col style="width: 28%" />
<col style="width: 45%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>LABEL</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>PRESSED</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Is the button currently down?</p></td>
</tr>
<tr class="row-even">
<td><p><strong>TAKEPRESS</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Return the PRESSED value AND release the button if it’s down.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>TOGGLE</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Is this button into a toggle-style button?</p></td>
</tr>
<tr class="row-even">
<td><p><strong>EXCLUSIVE</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Does turning this button on cause other buttons to turn off?</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ONCLICK</strong></p></td>
<td><p><strong>KOSDelegate</strong> (no args)</p></td>
<td><p>Your function called whenever the button gets clicked.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ONTOGGLE</strong></p></td>
<td><p><strong>KOSDelegate</strong> (<strong>Boolean</strong>)</p></td>
<td><p>Your function called whenever the button’s PRESSED state changes.</p></td>
</tr>
</tbody>
</table>

Button:PRESSED  
Type  
**Boolean**

Access  
Get/Set

You can read this value to see if the button is currently on (true) or off (false). You can set this value to cause the button to become on or off.

Button:TAKEPRESS  
Type  
**Boolean**

Access  
Get-only

You can read this value to see if the button is currently on (true) or off (false), however reading this value has a side-effect. When you read this value, if it said the button was on (pressed in), then reading it will cause the button to become off (popped out).

This is useful only for normal buttons (buttons that have **TOGGLE** set to false). It allows you to use the **polling technique** to repeatedly check to see if the button is on, and as soon as your script notices that it’s on, it will pop it back out again so the user sees the proper visual feedback.

Button:TOGGLE  
Type  
**Boolean**

Access  
Get/Set

This suffix determines whether this button has toggle behavior or button behaviour. (Whether it stays pressed in until pressed a second time). By default, :meth\`BOX:ADDBUTTON\` will create a button with `TOGGLE` set to false, while **BOX:ADDCHECKBOX** and **BOX:ADDRADIOBUTTON** will create buttons which have their `TOGGLE` suffixes set to true.

**Behaviour when TOGGLE is false (the default):**

The conditions under which a button will automatically release itself when **TOGGLE** is set to False are:

- When the script calls the **TAKEPRESS** suffix method. When this is done, the button will become false even if it was was previously true.

- If the script defines an **ONCLICK** user delegate. (Then when the **PRESSED** value becomes true, kOS will immediately set it back to false (too fast for the kerboscript to see it) and instead call the `ONCLICK` callback delegate you gave it.)

**Behaviour when TOGGLE is true:**

If TOGGLE is set to True, then the button will **not** automatically release after it is read by the script. Instead it will need to be clicked by the user a second time to make it pop back out. In this mode, the button’s **PRESSED** value will never automatically reset to false on its own.

If the Button is created by `Button:ADDCHECKBOX`, or by `Button:ADDRADIOBUTTON`, it will have a different visual style (the style called “toggle”) and it will start already in TOGGLE mode.

Button:EXCLUSIVE  
Type  
**Boolean**

Access  
Get/Set

If the Button is created by `Button:ADDRADIOBUTTON`, it will have its `EXCLUSIVE` suffix set to true by default.

If `EXCLUSIVE` is set to True, when the button is clicked (or changed programmatically), other buttons with the same parent **Box** will be set to False (regardless of if they are EXCLUSIVE).

Button:ONCLICK  
Type  
**KOSDelegate**

Access  
Get/Set

This is a **KOSDelegate** that takes no parameters and returns nothing.

`ONCLICK` is what is known as a “callback hook”. This suffix allows you to use the **callback technique** of widget interaction.

You can assign `ONCLICK` to a **KOSDelegate** of one of your functions (named or anonymous) and from then on kOS will call that function whenever the button becomes clicked by the user.

The **ONCLICK** suffix is intended to be used for non-toggle buttons.

Example:

``` kerboscript
set mybutton:ONCLICK to { print "Do something here.". }.
```

**ONCLICK** is called with no parameters. To use it, your function must be written to expect no parameters.

Button:ONTOGGLE  
Type  
**KOSDelegate**

Access  
Get/Set

This is a **KOSDelegate** taking one parameter (new boolean state) and returning nothing

`ONTOGGLE` is what is known as a “callback hook”. This suffix allows you to use the **callback technique** of widget interaction.

The `ONTOGGLE` delegate you assign will get called whenver kOS notices that this button has changed from false to true or from true to false.

To use `ONTOGGLE`, your function must be written to expect a single boolean parameter, which is the new state the button has just be changed to.

Example:

``` kerboscript
set mybutton:ONTOGGLE to { parameter val. print "Button value just became " + val. }.
```

`ONTOGGLE` is really only useful with buttons where **TOGGLE** is true.

## Example

Here is a longer example of buttons using the button callback hooks:

``` kerboscript
LOCAL doneYet is FALSE.
LOCAL g IS GUI(200).

// b1 is a normal button that auto-releases itself:
// Note that the callback hook, myButtonDetector, is
// a named function found elsewhere in this same program:
LOCAL b1 IS g:ADDBUTTON("button 1").
SET b1:ONCLICK TO myButtonDetector@.

// b2 is also a normal button that auto-releases itself,
// but this time we'll use an anonymous callback hook for it:
LOCAL b2 IS g:ADDBUTTON("button 2").
SET b2:ONCLICK TO { print "Button Two got pressed". }

// b3 is a toggle button.
// We'll use it to demonstrate how ONTOGGLE callback hooks look:
LOCAL b3 IS g:ADDBUTTON("button 3 (toggles)").
set b3:style to g:skin:button.
SET b3:TOGGLE TO TRUE.
SET b3:ONTOGGLE TO myToggleDetector@.

// b4 is the exit button.  For this we'll use another
// anonymous function that just sets a boolean variable
// to signal the end of the program:
LOCAL b4 IS g:ADDBUTTON("EXIT DEMO").
SET b4:ONCLICK TO { set doneYet to true. }

g:show(). // Start showing the window.

wait until doneYet. // program will stay here until exit clicked.

g:hide(). // Finish the demo and close the window.

//END.

function myButtonDetector {
  print "Button One got clicked.".
}
function myToggleDetector {
  parameter newState.
  print "Button Three has just become " + newState.
}
```


## GUI structure

*structure* GUI  
This object is created with the **GUI(width,height)** function.

A GUI object is a kind of **Box** that is the outermost window that holds all the other widgets. In order to work at all, all widgets must be put inside of a `GUI` box, or in inside of another **Box** which in turn is inside a `GUI` box, etc.

(To get rid of all GUIs that you created from this CPU, you can use the **CLEARGUIS** built-in-function, which is a shorthand for calling `Widget:HIDE` and `Widget:DISPOSE` on each of them.)

<table class="docutils align-default">
<colgroup>
<col style="width: 21%" />
<col style="width: 18%" />
<col style="width: 61%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>BOX</strong>. Note, to add widgets to this window, see the BOX suffixes.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>X</strong></p></td>
<td><p><strong>Scalar</strong> (pixels)</p></td>
<td><p>X-position of the window. Negative values measure from the right.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>Y</strong></p></td>
<td><p><strong>Scalar</strong> (pixels)</p></td>
<td><p>Y-position of the window. Negative values measure from the bottom.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>DRAGGABLE</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>True = user can move window.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>EXTRADELAY</strong></p></td>
<td><p><strong>Scalar</strong> (seconds)</p></td>
<td><p>Add artificial delay to all communication with this GUI (good for testing before you get into deep space)</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>SKIN</strong></p></td>
<td><p><strong>Skin</strong></p></td>
<td><p>The skin defining the default style of widgets in this GUI.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>TOOLTIP</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Current value of hovertext</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>SHOW</strong></p></td>
<td><p>none</p></td>
<td><p>Call to make the gui appear</p></td>
</tr>
<tr class="row-even">
<td><p><strong>HIDE</strong></p></td>
<td><p>none</p></td>
<td><p>Call to make the gui disappear</p></td>
</tr>
</tbody>
</table>

GUI:X  
Type  
**Scalar**

Access  
Get/Set

This is the X position of upper-left corner of window, in pixels.

You can alter this value to move the window.

If you use a negative value for the coordinate, then the coordiante will be measured in the reverse direction, from the right edge of the screen. (i.e. setting it to -200 means 200 pixels away from the right edge of the screen.)

GUI:Y  
Type  
**Scalar**

Access  
Get/Set

This is the Y position of upper-left corner of window, in pixels.

You can alter this value to move the window.

If you use a negative value for the coordinate, then the coordiante will be measured in the reverse direction, from the bottom edge of the screen. (i.e. setting it to -200 means 200 pixels away from the bottom edge of the screen.)

GUI:DRAGGABLE  
Type  
**Boolean**

Access  
Get/Set

Set to true to allow the window to be moved by the user dragging it. If set to false, it can still be moved by the script setting **GUI:X** and **GUI:Y**, but can’t be moved by the user.

GUI:EXTRADELAY  
Type  
**Scalar**

Access  
Get/Set

This is the number of extra seconds of delay to add to the GUI for testing purposes.

If Remote Tech is installed, the GUI system **obeys the signal delay** of the Remote Tech mod such that when you click a widget it can take time before the script notices you did so. If you want to test how your GUI will work under a signal delay you can use this suffix to force a simulated additional signal delay even if you are not using RemoteTech. (Or when you are using RemoteTech but are testing your GUI in situations where there isn’t a noticable signal delay, like in Kerbin low orbit).

GUI:SKIN  
Type  
**Skin**

Access  
Get/Set

A **Skin** is a collection of **Style** objects to be used by different types of widgets within the GUI window. With this suffix you can assign a different Skin to the window, which will then be used by default by all the widgets of the appropriate type inside the window.

GUI:TOOLTIP  
Type  
**String**

Access  
Get/Set

If the mouse pointer is hovering over a GUI label widget inside this window somewhere that has its **Label:TOOLTIP** property set, then this string will contain that TOOLTIP property copied into it (otherwise it will be an empty string, `""`). This is the value that will be displayed inside this window’s **TipDisplay** widget if you add a TipDisplay widget to the window. Using this value, you can come up with your own alternate ways to display tooltips to the user, if you like, instead of using the baked-in **TipDisplay** technique.

GUI:SHOW()  
Synopsis:

``` kerboscript
set g to gui(200).
// .. call G:addbutton, G:addslider, etc etc here
g:show().
```

Call this suffix to make the GUI appear. (Note this is really just **Widget:Show** but it’s mentioned again here because it’s vital when making a GUI to know that it won’t show up if you don’t call this.)

GUI:HIDE()  
Synopsis:

``` kerboscript
set g to gui(200).
// .. call G:addbutton, G:addslider, etc etc here
g:show().
wait until done. // whatever you decide "done" is.
g:hide().
```

Call this suffix to make the GUI disappear. (Note this is really just **Widget:Show** but it’s mentioned again here.)


## Label

*structure* Label  
`Label` widgets are created inside Box objects via **BOX:ADDLABEL**.

A `Label` is a widget that just shows a bit of text or an image. The base type of Label is just used for passive content that can’t be edited or interacted with.

(However, other widgets which *are* interactive are derived from `Label`, such as **Button** and **TextField**.)

<table class="docutils align-default">
<colgroup>
<col style="width: 36%" />
<col style="width: 30%" />
<col style="width: 34%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>WIDGET</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>TEXT</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>The text on the label.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>IMAGE</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Filename of an image for the label.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>TOOLTIP</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>A tooltip for the label.</p></td>
</tr>
</tbody>
</table>

Label:TEXT  
Type  
**String**

Access  
Get/Set

The text which is shown the label.

This text can contain some limited richtext markup, **described below**, unless you have suppressed it using **Style:RICHTEXT** as follows:

``` kerboscript
set thislabel:RICHTEXT to false. // prevent richtext markup in the label
```

Label:IMAGE  
Type  
**String**

Access  
Get/Set

This is the filename of an image file to use in the label’s background.

If you prefer an image to a string label, you can set this suffix. The filenames you use must be contained in the Archive (i.e. “/Ships/Script”) volume, but are allowed to disobey the normal rules about reaching the archive with comms. This is because these images conceptually represent the look and feel of control panels in the ship and not necessarily something that takes up “space” on the disk.

PNG format images usually work best, although JPG files work as well.

You can leave off the `".png"` ending on the filename if you like and this suffix will presume you meant to read a .png file. If you wish to read a file in some other format than PNG, you will need to give its filename extension explicitly.

Label:TOOLTIP  
Type  
**String**

Access  
Get/Set

When the user hovers the mouse pointer over this item, set the global “tooltip” value for its GUI window to this string. This tooltip value can be read by your script as the `GUIWidgets:TOOLTIP` suffix of the outermost Box window this widget is inside of. It can also be shown by including a **TIPDISPLAY** widget in this window somewhere. The full details explaining tooltips can be found in the documentation page for **TIPDISPLAY**.

*Exception*: Due to a limitation of Unity3d’s IMGUI system, you cannot have a proper tooltip for a **TEXTFIELD** widget. It will not set the tooltip hint when mousing over it. Instead, when used on a **TEXTFIELD** widget, the TOOLTIP becomes the hint text that will be drawn in a ‘greyed-out’ color inside the text field when the field is an empty string.

## Rich Text

Labels (and several other widgets that take text strings) can use a limited markup system called Rich Text. (This comes from Unity itself).

It looks slightly like HTML, but with only a very small number of tags supported. The list of supported tags is shown below:

- **\<b\>string\</b\>** - Shows the string in bold face.

- **\<i\>string\</i\>** - Shows the string in italic face.

- **\<size=nnn\>string\</size\>** - Changes the font size to a number (Unity is unclear whether this is in pixels or points).

- **\<color=name\>string\</color\>** - Selects a color, which can be expressed by name, and is assumed to be opaque.

- **\<color=#nnnnnnnn\>string\</color\>** - Selects a color, expressed using 8 hexidecimal digits in pairs representing red, green, blue, and alpha. (For example, all red, fully opaque would be `#ff0000ff`, while all-red half-transparent would be `#ff000080`.)

This feature can be suppressed in a widget if you don’t like it. You suppress it by setting that widget’s **Style:RICHTEXT** suffix to false, for example:

``` kerboscript
set mylabel:style:richtext to false.
```

(Doing so can be useful if you’re trying to display text which contains the punctuation marks `"<"`, or `">"`, and want to prevent them from being interpreted as markup tags.)

Examples of usage:

``` kerboscript
set mylabel1:text to "This is <b>important</b>.". // boldface
set mylabel2:text to "This is <i>important</i>.". // italic
set mylabel3:text to "This is <size=30>important</size>.". // enlarged font
set mylabel4:text to "This is <color=orange>important</color>.". // orange by name
set mylabel5:text to "This is <color=#ffaa00FF>important</color>.". // orange by hex code, opaque
set mylabel6:text to "This is <color=#ffaa0080>important</color>.". // orange by hex code, halfway transparent
```


## PopupMenu

*structure* PopupMenu  
`PopupMenu` objects are created by calling **BOX:ADDPOPUPMENU**.

A `PopupMenu` is a special kind of button for choosing from a list of things. It looks like a button who’s face displays the currently selected thing. When a user clicks on the button, it pops up a list of displayed strings to choose from, and when one is selected the popup goes away and the new choice is displayed on the button.

The menu displays the string values in the OPTIONS property. If OPTIONS contains items that are not strings, then by default their **TOSTRING** suffixes will be used to display them as strings. You can change this default behaviour by setting the popupmenu’s **OPTIONSUFFIX**.

Example:

``` kerboscript
local popup is gui:addpopupmenu().

// Make the popup display the Body:NAME's instead of the Body:TOSTRING's:
set popup:OPTIONSUFFIX to "NAME".

list bodies in bodies.
for planet in bodies {
        if planet:hasbody and planet:body = Sun {
                popup:addoption(planet).
        }
}
set popup:value to body.
```

<table class="docutils align-default">
<colgroup>
<col style="width: 23%" />
<col style="width: 25%" />
<col style="width: 52%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>BUTTON</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>OPTIONS</strong></p></td>
<td><p><strong>List</strong></p></td>
<td><p>List of options to display.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>OPTIONSUFFIX</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Name of the suffix used for display names. Default = TOSTRING.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ADDOPTION(value)</strong></p></td>
<td></td>
<td><p>Add a value to the end of the list of options.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>VALUE</strong></p></td>
<td><p>Any</p></td>
<td><p>Returns the current selected value.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>INDEX</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>Returns the index of the current selected value.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>CHANGED</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Has the user chosen something?</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>ONCHANGE</strong></p></td>
<td><p><strong>KOSDelegate</strong> (<strong>String</strong>)</p></td>
<td><p>Your function called whenever the <strong>CHANGED</strong> state changes.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>CLEAR</strong></p></td>
<td></td>
<td><p>Removes all options.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>MAXVISIBLE</strong></p></td>
<td><p><strong>Scalar</strong> (integer)</p></td>
<td><p>How many choices to show at once in the list (if more exist, it makes it scrollable).</p></td>
</tr>
</tbody>
</table>

PopupMenu:OPTIONS  
Type  
**List** (of any Structure)

Access  
Get/Set

This is the list of options the user has to choose from. They don’t need to be Strings, but they must be capable of having a string extracted from them for display on the list, by use of the :attr”OPTIONSSUFFIX suffix.

PopupMenu:OPTIONSUFFIX  
Type  
**String**

Access  
Get/Set

This decides how you get strings from the list of items in **OPTIONS**. The usual way to use a `PopupMenu` would be to have it select from a list of strings. But you can use any other kind of object you want in the **OPTIONS** list, provided all of them share a common suffix name that builds a string from them. The default value for this is `"TOSTRING:`, which is a suffix that all things in kOS have. If you wish to use something other than **Structure:TOSTRING**, you can set this to that suffix’s string name.

This page begins with a good example of using this. See above.

PopupMenu:ADDOPTION(value)  
Parameters  
- **value** –

  - any kind of kOS type, provided it has the suffix mentioned in `OPTIONSSUFFIX` on it.

Type value  
**Structure**

Access  
Get/Set

This appends another choice to the **OPTIONS** list.

PopupMenu:VALUE  
Type  
**Structure**

Access  
Get/Set

Returns the value currently chosen from the list. If no selection has been made, it will return an empty **String** (`""`).

If you set it, you are choosing which item is selected from the list. If you set this to something that wasn’t in the list, the attempt to set it will be rejected and instead the choice will become de-selected.

PopupMenu:INDEX  
Type  
**Scalar**

Access  
Get/Set

Returns the number index into the **OPTIONS** list that goes with the current choice. If this is set to -1, that means nothing has been selected.

Setting this value causes the selected choice to change. Setting it to -1 will de-select the choice.

PopupMenu:CHANGED  
Type  
**Boolean**

Access  
Get/Set

Has the choice been changed since the last time this was checked?

Note that reading this has a side effect. When you read this value, you cause it to become false if it had been true. (The system assumes that “last time this was checked” means “now” after you’ve read the value of this suffix.)

This is intended to be used with the **polling technique** of reading the widget. You can query this field until it says it’s true, at which point you know to go have a look at the current value to see what it is.

PopupMenu:ONCHANGE  
Type  
**KOSDelegate**

Access  
Get/Set

This is a **KOSDelegate** that expects one parameter, the new value, and returns nothing.

Sets a callback hook you want called when a new selection has been made. This is for use with the **callback technique** of reading the widget.

The function you specify must be designed to take one parameter, which is the new value (same as reading the **VALUE** suffix) of this widget, and return nothing.

Example:

``` kerboscript
set myPopupMenu:ONCHANGE to { parameter choice. print "You have selected: " + choice:TOSTRING. }.
```

PopupMenu:CLEAR()  
Returns  
(nothing)

Calling this causes the `PopupMenu` to wipe out all the contents of its **OPTIONS** list.

PopupMenu:MAXVISIBLE  
Type  
**Scalar**

Access  
Get/Set

(Default value is 15).

This sets the largest number of choices (roughly) the layout system will be willing to grow the popup window to support before it resorts to using a scrollbar to show more choices, instead of letting the window get any bigger. This value is only a rough hint.

If this is set too large, it can become possible to make the popup menu so large it won’t fit on the screen, if you give it a lot of items in the options list.


## Scrollbox

*structure* ScrollBox  
`ScrollBox` objects are created by using **BOX:ADDSCROLLBOX**.

A scollbox is a box who’s contents can be bigger than it is, accessable via scrollbars.

To constrain the actual size of the box, you can use the `:style` suffix of the box. For example, this code:

``` kerboscript
set sb to mygui:addscrollbox().
set sb:style:width to 200.
set sb:style:height to 200.
```

would make a scrollbox whose visible part is limited to 200 pixels by 200 pixels.

By default, the GUI layout manager would attempt to make the scrollbox as big as it can, within the constraints of the containing window.

<table class="docutils align-default">
<colgroup>
<col style="width: 31%" />
<col style="width: 26%" />
<col style="width: 43%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>BOX</strong>.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>HALWAYS</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Always show the horizontal scrollbar.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>VALWAYS</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Always show the vertical scrollbar.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>POSITION</strong></p></td>
<td><p><strong>Vector</strong></p></td>
<td><p>The position of the scrolled content (Z is ignored).</p></td>
</tr>
</tbody>
</table>

ScrollBox:HALWAYS  
Type  
**Boolean**

Access  
Get/Set

Set to true if you want the horizontal scrollbar to always appear for the box regardless of whether the contents are large enough to require it.

ScrollBox:VALWAYS  
Type  
**Boolean**

Access  
Get/Set

Set to true if you want the vertical scrollbar to always appear for the box regardless of whether the contents are large enough to require it.

ScrollBox:POSITION  
Type  
**Vector**

Access  
Get/Set

This value tells you where within the window’s content the currently visible portion is. The Vector’s X component tells you the X coordinate of the upper-left corner of the visible portion within the content. The Vector’s Y component tells you the Y coordinate of the upper-left corner of the visible portion within the content. The Vector’s Z component is irrelevant and ignored. (This is really an X/Y pair stored inside a 3D vector).

You can set this value to force the window to scroll to a new position.


## Skin

*structure* Skin  
A `Skin` is a set of **Style** settings defined for various widget types. It defines what default style will be used for each type of widget inside the GUI. Changes to the styles on a GUI:SKIN will affect the subsequently created widgets inside that GUI window. Note that some of the styles are used by subparts of widgets, such as the HORIZONTALSLIDERTHUMB, which is used by a SLIDER when oriented horizontally.

If you create your own composite widgets, you can use ADD and GET to centralize setting up the style of your composite widgets.

If you wish to make a complete new Skin, the cleanest method would be to put all the graphics in a directory, along with a kOS script that given a GUI:SKIN, changes everything in that skin as needed, allowing users to run your script with their GUI:SKIN to make it use your custom skin.

|  |  |  |
|----|----|----|
| Suffix | Type | Description |
| **BOX** | **Style** | Style for **Box** widgets. |
| **BUTTON** | **Style** | Style for **Button** widgets. |
| **HORIZONTALSCROLLBAR** | **Style** | Style for the horizontal scrollbar of **ScrollBox** widgets. |
| **HORIZONTALSCROLLBARLEFTBUTTON** | **Style** | Style for the horizontal scrollbar left button of **ScrollBox** widgets. |
| **HORIZONTALSCROLLBARRIGHTBUTTON** | **Style** | Style for the horizontal scrollbar right button of **ScrollBox** widgets. |
| **HORIZONTALSCROLLBARTHUMB** | **Style** | Style for the horizontal scrollbar thumb of **ScrollBox** widgets. |
| **HORIZONTALSLIDER** | **Style** | Style for horizontal **Slider** widgets. |
| **HORIZONTALSLIDERTHUMB** | **Style** | Style for the thumb of horizontal **Slider** widgets. |
| **VERTICALSCROLLBAR** | **Style** | Style for the vertical scrollbar of **ScrollBox** widgets. |
| **VERTICALSCROLLBARLEFTBUTTON** | **Style** | Style for the vertical scrollbar left button of **ScrollBox** widgets. |
| **VERTICALSCROLLBARRIGHTBUTTON** | **Style** | Style for the vertical scrollbar right button of **ScrollBox** widgets. |
| **VERTICALSCROLLBARTHUMB** | **Style** | Style for the vertical scrollbar thumb of **ScrollBox** widgets. |
| **VERTICALSLIDER** | **Style** | Style for vertical **Slider** widgets. |
| **VERTICALSLIDERTHUMB** | **Style** | Style for the thumb of vertical **Slider** widgets. |
| **LABEL** | **Style** | Style for **Label** widgets. |
| **SCROLLVIEW** | **Style** | Style for **ScrollBox** widgets. |
| **TEXTFIELD** | **Style** | Style for **TextField** widgets. |
| **TOGGLE** | **Style** | Style for **Button** widgets in toggle mode (GUI:ADDCHECKBOX and GUI:ADDRADIOBUTTON). |
| **FLATLAYOUT** | **Style** | Style for **Box** transparent widgets (GUI:ADDHLAYOUT and GUI:ADDVLAYOUT). |
| **POPUPMENU** | **Style** | Style for **PopupMenu** widgets. |
| **POPUPWINDOW** | **Style** | Style for the popup window of **PopupMenu** widgets. |
| **POPUPMENUITEM** | **Style** | Style for the menu items of **PopupMenu** widgets. |
| **LABELTIPOVERLAY** | **Style** | Style for tooltips overlayed on **Label** widgets. |
| **WINDOW** | **Style** | Style for **GUI** windows. |
| **FONT** | **string** | The name of the font used (if STYLE:FONT does not change it for an element). |
| **SELECTIONCOLOR** | **Color** | The background color of selected text (eg. TEXTFIELD). |
| **ADD(name, style)** | **Style** | Adds a new style. |
| **HAS(name)** | **Boolean** | Does the skin have the named style? |
| **GET(name)** | **Style** | Gets a style by name (including ADDed styles). |

Skin:BOX  
Type  
**Style**

Access  
Get/Set

Style for **Box** widgets.

Skin:BUTTON  
Type  
**Style**

Access  
Get/Set

Style for **Button** widgets.

Skin:HORIZONTALSCROLLBAR  
Type  
**Style**

Access  
Get/Set

Style for the horizontal scrollbar of **ScrollBox** widgets.

Skin:HORIZONTALSCROLLBARLEFTBUTTON  
Type  
**Style**

Access  
Get/Set

Style for the horizontal scrollbar left button of **ScrollBox** widgets.

Skin:HORIZONTALSCROLLBARRIGHTBUTTON  
Type  
**Style**

Access  
Get/Set

Style for the horizontal scrollbar right button of **ScrollBox** widgets.

Skin:HORIZONTALSCROLLBARTHUMB  
Type  
**Style**

Access  
Get/Set

Style for the horizontal scrollbar thumb of **ScrollBox** widgets.

Skin:HORIZONTALSLIDER  
Type  
**Style**

Access  
Get/Set

Style for horizontal **Slider** widgets.

Skin:HORIZONTALSLIDERTHUMB  
Type  
**Style**

Access  
Get/Set

Style for the thumb of horizontal **Slider** widgets.

Skin:VERTICALSCROLLBAR  
Type  
**Style**

Access  
Get/Set

Style for the vertical scrollbar of **ScrollBox** widgets.

Skin:VERTICALSCROLLBARLEFTBUTTON  
Type  
**Style**

Access  
Get/Set

Style for the vertical scrollbar left button of **ScrollBox** widgets.

Skin:VERTICALSCROLLBARRIGHTBUTTON  
Type  
**Style**

Access  
Get/Set

Style for the vertical scrollbar right button of **ScrollBox** widgets.

Skin:VERTICALSCROLLBARTHUMB  
Type  
**Style**

Access  
Get/Set

Style for the vertical scrollbar thumb of **ScrollBox** widgets.

Skin:VERTICALSLIDER  
Type  
**Style**

Access  
Get/Set

Style for vertical **Slider** widgets.

Skin:VERTICALSLIDERTHUMB  
Type  
**Style**

Access  
Get/Set

Style for the thumb of vertical **Slider** widgets.

Skin:LABEL  
Type  
**Style**

Access  
Get/Set

Style for **Label** widgets.

Skin:SCROLLVIEW  
Type  
**Style**

Access  
Get/Set

Style for **ScrollBox** widgets.

Skin:TEXTFIELD  
Type  
**Style**

Access  
Get/Set

Style for **TextField** widgets.

Skin:TOGGLE  
Type  
**Style**

Access  
Get/Set

Style for **Button** widgets in toggle mode (GUI:ADDCHECKBOX and GUI:ADDRADIOBUTTON).

Skin:FLATLAYOUT  
Type  
**Style**

Access  
Get/Set

Style for **Box** transparent widgets (GUI:ADDHLAYOUT and GUI:ADDVLAYOUT).

Skin:POPUPMENU  
Type  
**Style**

Access  
Get/Set

Style for **PopupMenu** widgets.

Skin:POPUPWINDOW  
Type  
**Style**

Access  
Get/Set

Style for the popup window of **PopupMenu** widgets.

Skin:POPUPMENUITEM  
Type  
**Style**

Access  
Get/Set

Style for the menu items of **PopupMenu** widgets.

Skin:LABELTIPOVERLAY  
Type  
**Style**

Access  
Get/Set

Style for tooltips overlayed on **Label** widgets.

Skin:WINDOW  
Type  
**Style**

Access  
Get/Set

Style for **GUI** windows.

Skin:FONT  
Type  
**string**

Access  
Get/Set

The name of the font used (if STYLE:FONT does not change it for an element). If you want to see the list of available font names, you can do so with **List Fonts.**. Please note that just because you see a font in that list on your computer, that doesn’t always mean that same font will exist on someone else’s computer. KSP ships with a few fonts that it does universally put on all platform installs, but other fonts in that list might be installed locally on your computer only by other mods (like kOS itself, which loads all your monospaced fonts for optional use as the terminal font). Fonts that we know KSP itself tends to install are: Arial, CALIBRI, HEADINGFONT, calibri, calibrib, calibriz, calibril, and dotty

Skin:SELECTIONCOLOR  
Type  
**Color**

Access  
Get/Set

The background color of selected text (eg. TEXTFIELD).

Skin:ADD(name, style)  
Parameters  
- **name** – **String**

- **style** – **Style** - a style to clone here.

Returns  
**Style** - the copy of the style that was made.

Adds a new style to the skin and names it. The skin holds a list of styles by name which you can retrieve later. Note, this makes a copy of the style you pass in, so changes you make to this new style afterward shouldn’t affect the one you passed in, and visa versa.

Skin:HAS(name)  
Parameters  
- **name** – **String**

Returns  
**Style**

Does the skin have the named style?

Skin:GET(name)  
Parameters  
- **name** – **String**

Returns  
**Style**

Gets a style by name (including ADDed styles).


## Slider

*structure* Slider  
> `Slider` widgets are created via **BOX:ADDHSLIDER** and **BOX:ADDVSLIDER**.
>
> A `Slider` is a widget that holds the value of a **Scalar** that the user can adjust by moving a sliding marker along a line.
>
> It is suited for real-number varying values, but not well suited for integer values.

<table class="docutils align-default">
<colgroup>
<col style="width: 28%" />
<col style="width: 31%" />
<col style="width: 42%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>WIDGET</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>VALUE</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>The current value. Initially set to <strong>MIN</strong>.</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ONCHANGE</strong></p></td>
<td><p><strong>KOSDelegate</strong> (<strong>Scalar</strong>)</p></td>
<td><p>Your function called whenever the <strong>VALUE</strong> changes.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>MIN</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>The minimum value (leftmost on horizontal slider).</p></td>
</tr>
<tr class="row-even">
<td><p><strong>MAX</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>The maximum value (bottom on vertical slider).</p></td>
</tr>
</tbody>
</table>

Slider:VALUE  
Type  
**Scalar**

Access  
Get/Set

The current value of the slider.

Slider:ONCHANGE  
Type  
**KOSDelegate**

Access  
Get/Set

This **KOSDelegate** takes one parmaeter, the value, and returns nothing.

This allows you to set a callback delegate to be called whenever the user has moved the slider to a new value. Note that as the user moves the slider to a new position, this will get called several times along the way, giving sevearl intermediate values on the way to the final value the user leaves the slider at.

Example:

``` kerboscript
set mySlider:ONCHANGE to whenMySliderChanges@.

function whenMySliderChanges {
  parameter newValue.

  print "Value is " +
         round(100*(newValue-mySlider:min)/(mySlider:max-mySlider:min)) +
         "percent of the way between min and max.".
}
```

This suffix is intended to be used with the **callback technique** of widget interaction.

Slider:MIN  
Type  
**Scalar**

Access  
Get/Set

The “left” (for horizontal sliders) or “top” (for vertical sliders) endpoint value of the slider.

Note that despite the name, **MIN** doesn’t have to be smaller than **MAX**. If **MIN** is larger than **MAX**, then that causes the slider to swap their meaning, and reverse its direction. (i.e. where numbers normally get larger when you slide to the right, inverting MIN and MAX causes the numbers to get larger when you slide to the left.)

Slider:MAX  
Type  
**Scalar**

Access  
Get/Set

The “right” (for horizontal sliders) or “bottom” (for vertical sliders) endpoint value of the slider.

Note that despite the name, **MIN** doesn’t have to be smaller than **MAX**. If **MIN** is larger than **MAX**, then that causes the slider to swapr their meaning, and reverse its direction. (i.e. where numbers normally get larger when you slide to the right, inverting MIN and MAX causes the numbers to get larger when you slide to the left.)


## Spacing

*structure* Spacing  
`Spacing` widgets are created via **BOX:ADDSPACING**.

A `Spacing` is just an invisible space for the purpose of pushing other widgets further to the right or further down, forcing the layout to come out the way you like.

<table class="docutils align-default">
<colgroup>
<col style="width: 32%" />
<col style="width: 27%" />
<col style="width: 41%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>WIDGET</strong></p></td>
</tr>
<tr class="row-odd">
<td><p><strong>AMOUNT</strong></p></td>
<td><p><strong>Scalar</strong></p></td>
<td><p>The amount of space, or -1 for flexible spacing.</p></td>
</tr>
</tbody>
</table>

Spacing:AMOUNT  
Type  
**Scalar**

Access  
Get/Set

The number of pixels for this spacing to take up. Whether this is horizontal or vertial space depends on whether this is being added to a horizontal-layout box or a vertical-layout box.


## Style

*structure* Style  
This object represents the style of a widget. Styles can be either changed directly on a **Widget**, or changed on the GUI:SKIN so as to affect all subsequently created widgets of a particular type inside that GUI.

| Suffix | Type | Description |
|----|----|----|
| **HSTRETCH** | **Boolean** | Should the widget stretch horizontally? (default depends on widget subclass) |
| **VSTRETCH** | **Boolean** | Should the widget stretch vertically? |
| **WIDTH** | **Scalar** (pixels) | Fixed width (or 0 if flexible). |
| **HEIGHT** | **Scalar** (pixels) | Fixed height (or 0 if flexible). |
| **MARGIN** | **StyleRectOffset** | Spacing between this and other widgets. |
| **PADDING** | **StyleRectOffset** | Spacing between the outside of the widget and its contents (text, etc.). |
| **BORDER** | **StyleRectOffset** | Size of the edges in the 9-slice image for BG images in NORMAL, HOVER, etc. |
| **OVERFLOW** | **StyleRectOffset** | Extra space added to the area of the background image. Allows the background to go beyond the widget’s rectangle. |
| **ALIGN** | **String** | One of “CENTER”, “LEFT”, or “RIGHT”. See note below. |
| **FONT** | **String** | The name of the font of the text on the content or “” if the default. |
| **FONTSIZE** | **Scalar** | The size of the text on the content. |
| **RICHTEXT** | **Boolean** | Set to False to disable rich-text (\<i\>…\</i\>, etc.) |
| **NORMAL** | **StyleState** | Properties for the widget normally. |
| **ON** | **StyleState** | Properties for when the widget is under the mouse and “on”. |
| **NORMAL_ON** | **StyleState** | Alias for ON. |
| **HOVER** | **StyleState** | Properties for when the widget is under the mouse. |
| **HOVER_ON** | **StyleState** | Properties for when the widget is under the mouse and “on”. |
| **ACTIVE** | **StyleState** | Properties for when the widget is active (eg. button being held down). |
| **ACTIVE_ON** | **StyleState** | Properties for when the widget is active and “on”. |
| **FOCUSED** | **StyleState** | Properties for when the widget has keyboard focus. |
| **FOCUSED_ON** | **StyleState** | Properties for when the widget has keyboard focus and is “on”. |
| **BG** | **String** | The same as NORMAL:BG. Name of a “9-slice” image file. |
| **TEXTCOLOR** | **Color** | The same as NORMAL:TEXTCOLOR. The color of the text on the label. |
| **WORDWRAP** | **Boolean** | Can labels be broken into multiple lines on word boundaries? |

Style:HSTRETCH  
Type  
**Boolean**

Access  
Get/Set

Should the widget stretch horizontally? (default depends on widget subclass)

Style:VSTRETCH  
Type  
**Boolean**

Access  
Get/Set

Should the widget stretch vertically?

Style:WIDTH  
Type  
**Scalar**

Access  
Get/Set

(pixels) Fixed width (or 0 if flexible).

Style:HEIGHT  
Type  
**Scalar**

Access  
Get/Set

(pixels) Fixed height (or 0 if flexible).

Style:MARGIN  
Type  
**StyleRectOffset**

Access  
Get/Set

Spacing between this and other widgets.

Style:PADDING  
Type  
**StyleRectOffset**

Access  
Get/Set

Spacing between the outside of the widget and its contents (text, etc.).

Style:BORDER  
Type  
**StyleRectOffset**

Access  
Get/Set

Size of the edges in the 9-slice image for BG images in NORMAL, HOVER, etc.

Style:OVERFLOW  
Type  
**StyleRectOffset**

Access  
Get/Set

Extra space added to the area of the background image. Allows the background to go beyond the widget’s rectangle.

Style:ALIGN  
Type  
**String**

Access  
Get/Set

One of “CENTER”, “LEFT”, or “RIGHT”.

Note

The ALIGN attribute will not do anything useful unless either HSTRETCH is set to true or a fixed WIDTH is set, since otherwise it will be exactly the right size to fit the content of the widget with no alignment within that space being necessary.

It is currently only relevant for the widgets that have scalar content (Label and subclasses).

Style:FONT  
Type  
**String**

Access  
Get/Set

The name of the font of the text on the content or “” if the default. If you want to see the list of available font names, you can do so with **List Fonts.**. Please note that just because you see a font in that list on your computer, that doesn’t always mean that same font will exist on someone else’s computer. KSP ships with a few fonts that it does universally put on all platform installs, but other fonts in that list might be installed locally on your computer only by other mods (like kOS itself, which loads all your monospaced fonts for optional use as the terminal font). Fonts that we know KSP itself tends to install are: Arial, CALIBRI, HEADINGFONT, calibri, calibrib, calibriz, calibril, and dotty

Style:FONTSIZE  
Type  
**Scalar**

Access  
Get/Set

The size of the text on the content.

Style:RICHTEXT  
Type  
**Boolean**

Access  
Get/Set

Set to False to disable rich-text (\<i\>…\</i\>, etc.)

Style:NORMAL  
Type  
**StyleState**

Access  
Get/Set

Properties for the widget normally.

Style:ON  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget is under the mouse and “on”.

Style:NORMAL_ON  
Type  
**StyleState**

Access  
Get/Set

Alias for ON.

Style:HOVER  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget is under the mouse.

Style:HOVER_ON  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget is under the mouse and “on”.

Style:ACTIVE  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget is active (eg. button being held down).

Style:ACTIVE_ON  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget is active and “on”.

Style:FOCUSED  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget has keyboard focus.

Style:FOCUSED_ON  
Type  
**StyleState**

Access  
Get/Set

Properties for when the widget has keyboard focus and is “on”.

Style:BG  
Type  
**String**

Access  
Get/Set

The same as NORMAL:BG. Name of a “9-slice” image file.

Style:TEXTCOLOR  
Type  
`color`

The same as NORMAL:TEXTCOLOR. The color of the text on the label.

Style:WORDWRAP  
Type  
**Boolean**

Access  
Get/Set

Can labels be broken into multiple lines on word boundaries?


## StyleRectOffset

*structure* StyleRectOffset  
A sub-structure of **Style**.

This is used in places where you need to define a zone around the edges of a widget. (Margins, padding, defining the segments of a 9-segment stretchable image, etc).

| Suffix | Type | Description |
|----|----|----|
| **LEFT** | **Scalar** | Number of pixels on the left. |
| **RIGHT** | **Scalar** | Number of pixels on the right. |
| **TOP** | **Scalar** | Number of pixels on the top. |
| **BOTTOM** | **Scalar** | Number of pixels on the bottom. |
| **H** | **Scalar** | Sets the number of pixels on both the left and right. Reading returns LEFT. |
| **V** | **Scalar** | Sets the number of pixels on both the top and bottom. Reading returns TOP. |

StyleRectOffset:LEFT  
Type  
**Scalar**

Access  
Get/Set

Number of Pixels on the left

StyleRectOffset:RIGHT  
Type  
**Scalar**

Access  
Get/Set

Number of Pixels on the right

StyleRectOffset:TOP  
Type  
**Scalar**

Access  
Get/Set

Number of Pixels on the top

StyleRectOffset:BOTTOM  
Type  
**Scalar**

Access  
Get/Set

Number of Pixels on the bottom

StyleRectOffset:H  
Type  
**Scalar**

Access  
Get/Set

Sets the number of pixels on both the left and right to this same value. Getting the value returns just the value of LEFT (it does not test to see if RIGHT is the same value).

StyleRectOffset:V  
Type  
**Scalar**

Access  
Get/Set

Sets the number of pixels on both the top and bottom to this same value. Getting the value returns just the value of TOP (it does not test to see if BOTTOM is the same value).


## StyleState

*structure* StyleState  
A sub-structure of **Style**, used to define some properties of a style that only are applied under some dynamically changing conditions. (For example, to set the color a widget will have when focused to be different from the color it will have when not focused.)

| Suffix        | Type       | Description                                     |
|---------------|------------|-------------------------------------------------|
| **BG**        | **String** | Name of a “9-slice” image file. See note below. |
| **TEXTCOLOR** | **Color**  | The color of the text on the label.             |

StyleState:BG  
Type  
**String**

Access  
Get/Set

This string is an image filename that must be stored in the archive folder (it cannot be on a local drive). The image files are always found relative to volume 0 (the Ships/Scripts directory) and specifying a “.png” extension is optional. Note, that this ignores the normal rules about finding the archive within comms range. You are allowed to access these files even when not in range of the archive, because they represent the visual look of your ship’s control panels, not actual files sent on the ship.

This image is what is called a “9-slice image”. This is a kind of image designed to handle the difficulty of stretching an image properly to any size. When you stretch an image for a background, you usually only want to stretch the middle part of the image in width and height, and not stretch the edges and corners of the image the same way.

(image: ../../\_images/9-slice.png)

The four corner pieces of the image are used as-is without stretching.

The edge pieces of the image on the top and bottom are stretched horizontally but not vertically.

The edge pieces of the image on the left and right are stretched vertically but not horizontally.

Only the pixels in the center piece of the image are stretched both vertically and horizontally.

The **Style:BORDER** attribute of the style for the widget defines where the left, right, top and bottom coordinates are to mark these 9 sections of the image.

If set to `""`, these background images will default to the corresponding normal image and if that is also `""`, it will default to the normal `BG` image, and if that is also `""`, then it will default to completely transparent.

StyleState:TEXTCOLOR  
Type  
`Color`

Access  
Get/Set

The color of foreground text within this widget when it is in this state.


## TextField

*structure* TextField  
`TextField` objects are created via **BOX:ADDTEXTFIELD**.

A `TextField` is a special kind of **Label** that can be edited by the user. Unlike a normal **Label**, a `TextField` can only be textual (it can’t be used for image files).

A `TextField` has a default style that looks different from a passive **Label**. In the default style, a `TextField` shows the area the user can click on and type into, using a recessed background.

<table class="docutils align-default">
<colgroup>
<col style="width: 26%" />
<col style="width: 28%" />
<col style="width: 46%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>LABEL</strong>. Note you read <strong>Label:TEXT</strong> to see the TextField’s current value.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>CHANGED</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Has the text been edited?</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ONCHANGE</strong></p></td>
<td><p><strong>KOSDelegate</strong> (<strong>String</strong>)</p></td>
<td><p>Your function called whenever the <strong>CHANGED</strong> state changes.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>CONFIRMED</strong></p></td>
<td><p><strong>Boolean</strong></p></td>
<td><p>Has the user pressed Return in the field?</p></td>
</tr>
<tr class="row-even">
<td><p><strong>ONCONFIRM</strong></p></td>
<td><p><strong>KOSDelegate</strong> (<strong>String</strong>)</p></td>
<td><p>Your function called whenever the <strong>CONFIRMED</strong> state changes.</p></td>
</tr>
<tr class="row-odd">
<td><p><strong>TOOLTIP</strong></p></td>
<td><p><strong>String</strong></p></td>
<td><p>Hint Text to appear in the field when it’s empty.</p></td>
</tr>
</tbody>
</table>

TextField:CHANGED  
Type  
**Boolean**

Access  
Get/Set

Tells you whether **Label:TEXT** has been edited at all since the last time you checked. Note that any edit counts. If a user is trying to type “123” into the `TextField` and has so far written “1” and has just pressed the “2”, then this will be true. If they then press “4” this will be true again. If they then press “backspace” because this was type, this will be true again. If they then press “3” this will be true again. Literally *every* edit to the text counts, even if the user has not finished using the textfield.

As soon as you read this suffix and it returns true, it will be reset to false again until the next time an edit happens.

This suffix is intended to be used with the **polling technique** of widget interaction.

TextField:ONCHANGE  
Type  
**KOSDelegate**

Access  
Get/Set

This **KOSDelegate** expects one parameter, a **String**, and returns nothing.

This allows you to set a callback delegate to be called whenever the value of **Label:TEXT** changes in any way, whether that’s inserting a character or deleting a character.

The **KOSDelegate** you use must be made to expect one parameter, the new string value, and return nothing.

Example:

``` kerboscript
set myTextField:ONCHANGE to {parameter str. print "Value is now: " + str.}.
```

This suffix is intended to be used with the **callback technique** of widget interaction.

TextField:CONFIRMED  
Type  
**Boolean**

Access  
Get/Set

Tells you whether the user is finished editing **Label:TEXT** since the last time you checked. This does not become true merely because the user typed one character into the field or deleted one character (unlike **CHANGED**, which does). This only becomes true when the user does one of the following things:

- Presses `Enter` or `Return` on the field.

- Leaves the field (clicks on another field, tabs out, etc).

As soon as you read this suffix and it returns true, it will be reset to false again until the next time the user commits a change to this field.

This suffix is intended to be used with the **polling technique** of widget interaction.

TextField:ONCONFIRM  
Type  
**KOSDelegate**

Access  
Get/Set

This **KOSDelegate** expects one parameter, a **String**, and returns nothing.

This allows you to set a callback delegate to be called whenever the user has finished editing **Label:TEXT**. Unlike **CHANGED**, this does not get called every time the user types a key into the field. It only gets called when one of the following things happens reasons:

- User presses `Enter` or `Return` on the field.

- User leaves the field (clicks on another field, tabs out, etc).

The **KOSDelegate** you use must be made to expect one parameter, the new string value, and return nothing.

Example:

``` kerboscript
set myTextField:ONCONFIRM to {parameter str. print "Value is now: " + str.}.
```

This suffix is intended to be used with the **callback technique** of widget interaction.

TextField:TOOLTIP  
Type  
**String**

Access  
Get/Set

(Technically this is inherited from **Label**, but it behaves quite differently in **TEXTFIELD** “Labels” than it does for other more “normal” types of label.)

Unity3d’s IMGUI system cannot quite work with proper mouse hover tooltips on typing text fields. kOS can’t help this. It’s a limit of the Unity3d tool under the hood. So instead, when you set a Tooltip for a **TEXTFIELD**, kOS uses that field differently than it does for other kinds of “label”.

In the case of a **TEXTFIELD**, the TOOLTIP, instead of being a string that is set when you hover the mouse over the widget, is the string that will appear inside the field as a hint in a greyed-out way when the field is empty-string. If the user empties the value of the field, then kOS will show this TOOLTIP value inside the field as the hint about what they should type there. (The actual value of the field’s `:TEXT` attribute will still be `""`, even when the TOOLTIP is showing in the widget.)

Example:

``` kerboscript
set myTextField:TOOLTIP to "Type a Planet Name Here".
```

Note

The values of **CHANGED** and **CONFIRMED** reset to False as soon as their value is accessed.


## TipDisplay

*structure* TipDisplay  
A `TipDisplay` widget is a special case kind of **Label** widget you can put inside Box objects via `BOX:ADDTIPDISPLAY`.

In order to show tooltips in a kOS GUI, you need to place a TipDisplay Widget somewhere in your GUI window. Tooltips will not just appear in a hovering little window next to the mouse pointer like you may be used to seeing in most GUI systems. Instead to make them appear you need to define a location within the GUI window where you want them to show up. The `TipDisplay` is how you do that.

It is generally good practice to only have one `TipDisplay` per GUI window.

A good place to put a `TipDisplay` is either in a line by itself across the top of the window, or in a line by itself across the bottom of the window, although it’s up to you where you want to put it.

A `TipDisplay` is a **Label** in every way, using the same suffixes that **Label** has. The only special thing it does is that it:

- Has its own style, called “tipDisplay”, which can get seperate style settings.

- Has its `TEXT` value automatically populated by the Tooltips of the other widgets you hover over, within limits. If no such hover text is avaiable, or the mouse isn’t over a supported widget type, then the `TEXT` field will be an empty string (`""`).

Please be aware that Unity3d’s IMGUI system does not support Tooltips for all widget types. Generally they exist for any widget you see here which is derived from **Label** like Labels and Buttons. But they don’t exist for the other types of widget. The best you can do is to have a tooltip on the label of the widget in those cases.

Also, **TEXTFIELD** has a limitation to its tooltip type, which is explained on its page: **TEXTFIELD:TOOLTIP**.

<table class="docutils align-default">
<colgroup>
<col style="width: 46%" />
<col style="width: 38%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>Label</strong></p></td>
</tr>
<tr class="row-odd">
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>

Example - This small program draws a little GUI window in which the buttons have tooltips that appear at the bottom of the window when you hover the mouse over the buttons:

``` kerboscript
local done is false.
local g is gui(200).
local tiptext is g:addtipdisplay().

local buttonsBox is g:addhbox().

local b1 is buttonsBox:addbutton("low").
set b1:tooltip to "Makes low pitch note.".
set b1:onclick to {getvoice(0):play(note(200,0.5)).}.

local b2 is buttonsBox:addbutton("medium").
set b2:tooltip to "Makes medium pitch note.".
set b2:onclick to {getvoice(0):play(note(300,0.5)).}.

local b3 is buttonsBox:addbutton("high").
set b3:tooltip to "Makes high pitch note.".
set b3:onclick to {getvoice(0):play(note(400,0.5)).}.

local bClose is g:addbutton("Close").
set bClose:tooltip to "Ends program.".
set bClose:onclick to {set done to true.}.

g:show().
wait until done.
g:dispose().
```


## Widget

*structure* Widget  
This object is the base class of all GUI elements. No matter which GUI element you are dealing with, it will have these properties at minimum.

| Suffix | Type | Description |
|----|----|----|
| **SHOW** |  | Show the widget. |
| **HIDE** |  | Hide the widget. |
| **VISIBLE** |  | SET: Show or hide the widget. GET: see if it’s showing. |
| **DISPOSE** |  | Remove the widget permanently. |
| **ENABLED** | **Boolean** | Set to False to “grey out” the widget, preventing user interaction. |
| **STYLE** | **Style** | The style of the widget. |
| **GUI** | **GUI** | The GUI ultimately containing this widget. |
| **PARENT** | **BOX** | The Box containing this widget. |
| **HASPARENT** | **Boolean** | If this widget has no parent, returns false. |

Widget:SHOW()  
(No parameters, no return value).

Call `Widget:show()` when you need to make the widget in question start appearing on the screen. This is identical to setting **Widget:VISIBLE** to true.

See **Widget:VISIBLE** below for further documentation.

Note: Unless you use `show()` (or set the `Widget:VISIBLE` suffix to true) on the outermost **Box** of the GUI panel (the one you obtained from calling built-in function **GUI**), nothing will ever be visible from your GUI.

Widget:HIDE()  
(No parameters, no return value).

Call `Widget:hide()` when you need to make the widget in question disappear from the screen. This is identical to setting **Widget:VISIBLE** to false.

See **Widget:VISIBLE** below for further documentation.

Widget:VISIBLE  
Type  
**Scalar**

Access  
Get/Set

This is the setting which can also be changed by calling **Widget:show()** and **Widget:hide()**.

Most new widgets are set to be visible by default, except for the outermost **Box** that represents a GUI panel window. (The kind you can obtain by calling built-in function **Gui**.) Because of this, you generally only need to set the outermost GUI panel window to visible and then all the widgets inside of it should appear.

The typical pattern is this:

``` kerboscript
set panel to GUI(200).

// <--- Add widgets to panel by calling things like panel:addbutton,
//      panel:addhslider, panel:addvslider, panel:addlabel, etc...

panel:show(). // or 'set panel:visible to true.' does the same thing.
```

Note that the showing of a widget requires the showing of all widgets it’s contained inside of. Hiding a widget will hide all widgets inside it, regardless of their infividual visibility settings. This is what is happening when you make a **GUI** Box with a call to **GUI**, fill it with widgets, and then show it. The widgets inside it were already set to “visible”, but their visibility was suppressed by the fact that the **GUI** they were inside of was not visible. Once you made the **GUI** panel visible, all the widgets inside it (that were already set to be visible) appeared with it.

Widget:DISPOSE()  
(no parameters, no return value)

Call `Widget:DISPOSE()` to permanenly make this widget go away. Not only will it make it invisible, but it will make it impossible to set it to visible again later.

Widget:ENABLED  
Type  
**Boolean**

Access  
Get/Set

(This is true by default for all newly created widgets.)

When this is true, then the widget can be used by the user.

When this is false, then the widget becomes read-only and its skin takes on a “greyed-out” theme. The user cannot interact with it, even though it may still be visible on the screen.

Widget:STYLE  
Type  
**Style**

Access  
Get/Set

The style of the widget.

A reasonable style will be chosen by default for most widgets. It will be one that is copied from the default style used in KSP’s standard stock GUI skin. But if you wish to change the appearance of the GUI widgets that kOS provides, you can create a modified style and set the widget’s style to that style here, or you can “swap” styles by assigning this widget to the style usually used by a different widget. (For example, making a button look like it’s just a passive text label.) Such changes should be carefully thought-out if you do them at all, because they can very easily confuse a user with conflicting visual cues.

To see how to make a modified style, see the documentation for **Style**.

Widget:GUI  
Type  
**GUI**

Access  
Get-only

To be useful, all widgets (buttons, labels, textfields, etc) must either be contained inside a **GUI** widget directly, or be contained inside another **Widget** which in turn is also contained inside a **GUI** widget. (Or contained inside a widget contained inside a widget contained inside a GUI, etc..)

This suffix will find which **GUI** is the one which ultimately is the one holding this widget.

Widget:PARENT  
Type  
**Box**

Access  
Get-only

Widgets can be contained inside Boxes that are contained inside other Boxes, etc. This suffix tells you which **Box** contains this one. If you attempt to call this suffix on the outermost **GUI** Box that contains all the others in a panel, you may find that kOS throws a complaining error because there is no parent to the outermost widget. To protect your code against this, use the **Widget:HASPARENT** suffix.

Widget:HASPARENT  
Type  
**Boolean**

Access  
Get-only

If trying to use **Widget:PARENT** would generate an error because this widget has no parent, then **HASPARENT** will be false. Otherwise it will be true.


## Configurations and Miscellany

- **Boolean**
- **Colors**
- **Configuration of kOS**
- **Part Highlighting**
- **KOSDelegate**
- **KUniverse 4th wall methods**
- **Vessel Load Distance**
- **Situation Load Distance**
- **Note**
- **PIDLoop**
- **Resource Transfer**
- **SteeringManager**
- **String**
- **Terminal**
- **Terminal Input**
- **Time**
- **TimeStamp**
- **TimeSpan**
- **Constructing**
- **Time Operators**
- **WARP**
- **Drawing Vectors on the Screen**
- **Structure**
- **Voice**


## Boolean

*structure* Boolean  
| (Boolean values have no suffixes, other than the **Structure** suffixes all values have.) |
|----|
|  |

Members {#id2 .colwidths-given .docutils .align-default}

A Boolean value is the smallest unit of data possible in a computer program. It can contain one of exactly two values, either `True`, or `False`.

When setting a Boolean value, you can use the special keywords `true` or `false` to give it a value:

``` kerboscript
set myVariable to true.
set myVariable to false.
```

You can also set it equal to the value of any true/false expression, for example:

``` kerboscript
set x to 781.
set itHas3Digits to (x >= 100 and x <= 999).
print itHas3Digits.
True.
```

If printed to the terminal, a Boolean value will return the string `"True"` or `"False"`.

### Operators

Boolean expressions can use any of the following operators:

These all assume both a and b are Boolean values:

- not a returns true if a is false, or false if a is true.

- a and b returns true if and only if both a and b are true, else returns false.

- a or b returns false if either a is true, b is true, or both are true. Only returns false with both a and b are false.

The order of operations is as shown above. First it performs not, then and, then or. Parentheses can be used to force the order of operations to be the way you want, as usual.

### Example

Boolean values stored in a variable can be used in place of any conditional check syntax anywhere. Example:

``` kerboscript
set should_stage to false.

// set should_stage to true if the ship has no active engines right now:
//
set should_stage to (ship:maxthrust = 0).

// set should_stage to true if any of the active engines are flamed out,
// which should cover most "asparagus staging" strategies:
//
list engines in englist.
for eng in englist {

  // note, eng:flameout is a Boolean value here, being used as the
  // conditional check of this if-statement:
  //
  if eng:flameout {
    set should_stage to true.
  }
}

// Note 'should_stage' is a Boolean value here, being used as the
// conditional check of this if-statement:
//
if should_stage {
  stage.
}
```


## Colors

Any place you need to specify a color in the game (at the moment this is just with **VECDRAW**, **HIGHLIGHT**. and HUDTEXT) You do so with a rgba color structure defined as follows:

Method 1: Use one of these pre-arranged named colors:

- RED  

- GREEN  

- BLUE  

- YELLOW  

- CYAN  

- MAGENTA  
  - PURPLE  
    (Alias of **MAGENTA**)

- WHITE  

- BLACK  

RGB(r,g,b)  
This global function creates a color from red green and blue values:

``` kerboscript
SET myColor TO RGB(r,g,b).
```

where:

`r`  
A floating point number from 0.0 to 1.0 for the red component.

`g`  
A floating point number from 0.0 to 1.0 for the green component.

`b`  
A floating point number from 0.0 to 1.0 for the blue component.

<!-- -->

RGBA(r,g,b,a)  
Same as **RGB()** but with an alpha (transparency) channel:

``` kerboscript
SET myColor TO RGBA(r,g,b,a).
```

`r, g, b` are the same as above.

`a`  
A floating point number from 0.0 to 1.0 for the alpha component. (1.0 means opaque, 0.0 means invisibly transparent).

<!-- -->

*structure* RGBA  
| Suffix | Type | Description |
|----|----|----|
| :R or :RED | **Scalar** | the red component of the color |
| :G or :GREEN | **Scalar** | the green component of the color |
| :B or :BLUE | **Scalar** | the blue component of the color |
| :A or :ALPHA | **Scalar** | the alpha (how opaque: 1 = opaque, 0 = transparent) component of the color |
| :HTML or :HEX | string | the color rendered into a HTML tag string i.e. “#ff0000”. This format ignores the alpha channel and treats all colors as opaque. |

Members {#id2 .colwidths-given .docutils .align-default}

Examples:

``` kerboscript
SET myarrow TO VECDRAW.
SET myarrow:VEC to V(10,10,10).
SET myarrow:COLOR to YELLOW.
SET mycolor TO YELLOW.
SET myarrow:COLOR to mycolor.
SET myarrow:COLOR to RGB(1.0,1.0,0.0).

// COLOUR spelling works too
SET myarrow:COLOUR to RGB(1.0,1.0,0.0).

// half transparent yellow.
SET myarrow:COLOR to RGBA(1.0,1.0,0.0,0.5).

PRINT GREEN:HTML. // prints #00ff00
```

HSV(h,s,v)  
This global function creates a color from hue, saturation and value:

``` kerboscript
SET myColor TO HSV(h,s,v).

`More Information about HSV <http://en.wikipedia.org/wiki/HSL_and_HSV>`_,
```

where:

`h`  
A floating point number from 0.0 to 1.0 for the hue component.

`s`  
A floating point number from 0.0 to 1.0 for the saturation component.

`v`  
A floating point number from 0.0 to 1.0 for the value component.

<!-- -->

HSVA(h,s,v,a)  
Same as **HSV()** but with an alpha (transparency) channel:

``` kerboscript
SET myColor TO HSVA(h,s,v,a).
```

`h, s, v` are the same as above.

`a`  
A floating point number from 0.0 to 1.0 for the alpha component. (1.0 means opaque, 0.0 means invisibly transparent).

<!-- -->

*structure* HSVA  
The HSVA structure contains all of the suffixes from the RGBA structure in addition to these

| Suffix | Type | Description |
|----|----|----|
| :H or :HUE | **Scalar** | the hue component of the color. It is a value from 0.0 to 360.0 |
| :S or :SATURATION | **Scalar** | the saturation component of the color. It has a value from 0.0 to 1.0 |
| :V or :VALUE | **Scalar** | the value component of the color. It has a value from 0.0 to 1.0 |

Members {#id3 .colwidths-given .docutils .align-default}

Examples:

``` kerboscript
SET myarrow TO VECDRAW.
SET myarrow:VEC to V(10,10,10).
SET myarrow:COLOR to HSV(60,1,1). // Yellow
SET myarrow:COLOR:S to 0.5. // Light yellow
SET myarrow:COLOR:H to 0. // pink
```


## Configuration of kOS

*structure* Config  
**Config** is a special structure that allows your kerboscript programs to set or get the values stored in the kOS plugin’s configuration. Some of the global values are stored in an external file, while save game specific values are stored in that save file.

Note

New in version v1.0.2: Prior to this version of kOS, all settings were stored globally in a single external file. KSP version 1.2.0 introduced a new way to store settings within the save file itself, and most settings were migrated to this system.

Note

If your save file has not yet migrated to the new settings storage system and an old config file is present, you will be prompted with a dialog box offering to migrate the old settings or use the defaults. You may also choose to prevent further attempts to migrate settings. If you do so, kOS will set the `InstructionsPerUpdate` to a negative value in the old config file, as a flag to indicate no further migrations should happen. (Note the old config file is still actively used for global settings such as the telnet settings, even after you’ve done this, so don’t delete it.)

The options here can also be set by using the **App Control Panel** or the **kOS section of KSP’s Difficulty Settings**

Because the Telnet server runs as a global instance for KSP, the telnet specific settings are stored globally in kOS’s external config file. These values are noted as **global** below, but all other values may be presumed to be local to the current save file.

The config file may be found at *`[KSP Directory]`*`/GameData/kOS/Plugins/PluginData/kOS/`

| Suffix | Type | Default | Description |
|----|----|----|----|
| **IPU** | **Scalar** (integer) | 150 | Instructions per update |
| **UCP** | **Boolean** | False | Use compressed persistence |
| **STAT** | **Boolean** | False | Print statistics to screen |
| **ARCH** | **Boolean** | False | Start on archive (instead of volume 1) |
| **OBEYHIDEUI** | **Boolean** | True | Obey the KSP Hide user interface key (usually mapped to F2). |
| **SAFE** | **Boolean** | False | Enable safe mode |
| **CLOBBERBUILTINS** | **Boolean** | False | If true, built-in identifiers can be masked with user identifiers. |
| **AUDIOERR** | **Boolean** | False | Enable sound effect on kOS error |
| **VERBOSE** | **Boolean** | False | Enable verbose exceptions |
| **SUPPRESSAUTOPILOT** | **Boolean** | False | If true, kOS’s controls do nothing. |
| **TELNET** | **Boolean** | False | activate the telnet server |
| **TPORT** | **Scalar** (integer) | 5410 | set the port the telnet server will run on |
| **IPADDRESS** | **String** | “127.0.0.1” | The IP address the telnet server will try to use. |
| **BRIGHTNESS** | **Scalar** | 0.7 (from range \[0.0 .. 1.0\]) | Default brightness setting of new instances of the in-game terminal |
| **DEFAULTFONTSIZE** | **Scalar** | 12 (from range \[6 .. 20\], integers only) | Default font size in pixel height for new instances of the in-game terminal |
| **DEFAULTWIDTH** | **Scalar** | 50 (from range \[15 .. 255\], integers only) | Default width (in characters, not pixels) for new instances of the in-game terminal. |
| **DEFAULTHEIGHT** | **Scalar** | 36 (from range \[3 .. 160\], integers only) | Default height (in characters, not pixels) for new instances of the in-game terminal. |
| **DEBUGEACHOPCODE** | **Boolean** | false | Unholy debug spam used by the kOS developers |

Members (all Gettable and Settable) {#id1 .colwidths-given .docutils .align-default}

<!-- -->

Config:IPU  
Access  
Get/Set

Type  
**Scalar** integer. range = \[50,2000\]

Configures the `InstructionsPerUpdate` setting.

This is the number of kRISC psuedo-machine-language instructions that each kOS CPU will attempt to execute from the main program per **physics update tick**.

This value is constrained to stay within the range \[50..2000\]. If you set it to a value outside that range, it will reset itself to remain in that range.

<!-- -->

Config:UCP  
Access  
Get/Set

Type  
**Boolean**

Configures the `useCompressedPersistence` setting.

If true, then the contents of the kOS local volume ‘files’ stored inside the campaign save’s persistence file will be stored using a compression algorithm that has the advantage of making them take less space, but at the cost of making the data impossible to decipher with the naked human eye when looking at the persistence file.

<!-- -->

Config:STAT  
Access  
Get/Set

Type  
**Boolean**

Configures the `showStatistics` setting.

If true, then executing a program will log numbers to the screen showing execution speed statistics.

When this is set to true, it also makes the use of the **ProfileResult()** function available, for deep analysis of your program run, if you are so inclined.

<!-- -->

Config:ARCH  
Access  
Get/Set

Type  
**Boolean**

Configures the `startOnArchive` setting.

If true, then when a vessel is first loaded onto the launchpad or runway, the initial default volume will be set to volume 0, the archive, instead of volume 1, the local drive.

<!-- -->

Config:OBEYHIDEUI  
Access  
Get/Set

Type  
**Boolean**

Configures the `obeyHideUI` setting.

If true, then the kOS terminals will all hide when you toggle the user interface widgets with Kerbal Space Program’s Hide UI key (it is set to F2 by default key bindings).

<!-- -->

Config:SAFE  
Access  
Get/Set

Type  
**Boolean**

Configures the `enableSafeMode` setting. If true, then it enables the following error messages:

    Tried to push NaN into the stack.
    Tried to push Infinity into the stack.

They will be triggered any time any mathematical operation would result in something that is not a real number, such as dividing by zero, or trying to take the square root of a negative number, or the arccos of a number larger than 1. Performing such an operation will immediately terminate the program with one of the error messages shown above.

If false, then these operations are permitted, but the result may lead to code that does not function correctly if you are not careful about how you use it. Using a value that is not a real number may result in freezing Kerbal Space Program itself if that value is used in a variable that is passed into Kerbal Space Program’s API routines. KSP’s own API interface does not seem to have any protective checks in place and will faithfully try to use whatever values its given.

<!-- -->

Config:CLOBBERBUILTINS  
Access  
Get/Set

Type  
**Boolean**

Setting this config option to TRUE will allow scripts to clobber built-in idenifier names, re-enabling older behavior for backward compatibility and disabling the compiler enforcement that was introduced in kOS v 1.4.0.0 to stop this practice.

In kOS v1.4.0.0, the compiler started enforcing the rule that kerboscript programs must never create a user variable, lock, or function with a name that clashes with one of kOS’s own built-in variable, lock, or function names. This rule was introduced to prevent common bugs where a program masked over some vital kOS variable, rendering it inaccessible, like for example `SHIP`, or `VELOCITY`.

Older scripts written before kOS 1.4.0.0 might need this config option enabled to make the compiler accept them and not throw errors.

Before enabling this to make the error messages go away, first consider going through the offeding script and editing it to rename the variable, lock, or function that is causing the message. That would be the better solution. This config option is only being presented as a dirty way to make old scripts that are no longer being edited keep working on newer versions of kOS. In the long run, it’s better to edit the scripts.

**Note: This can be over-ridden by @CLOBBERBUILTINS directive:**

Note that this config option can be over-ridden on a per-file basis by using the compiler directive called **@CLOBBERBUILTINS**. The Config value here is merely the default you get for files that lack a **@CLOBBERBUILTINS** compiler directive.

<!-- -->

Config:AUDIOERR  
Access  
Get/Set

Type  
**Boolean**

Configures the `audibleExceptions` setting.

If true, then it enables a mode in which errors coming from kOS will generte a sound effect of a short little warning bleep to remind you that an exception occurred. This can be useful when you are flying hands-off and need to realize your autopilot script just died so

<!-- -->

Config:VERBOSE  
Access  
Get/Set

Type  
**Boolean**

Configures the `verboseExceptions` setting.

If true, then it enables a mode in which errors coming from kOS are very long and verbose, trying to explain every detail of the problem.

<!-- -->

Config:SUPPRESSAUTOPILOT  
Access  
Get/Set

Type  
**Boolean**

*This is settable by use of the “Toggle Autopilot” Action Group too.*

When this is set to True, it suppresses all of kOS’s attempts to override the steering, throttle, or translation controls, leaving them entirely under manual control. It is intended to be a way to let you take manual control in an emergency quickly (through the toolbar window where this setting appears) without having to quit the running program or figure out which terminal window has the program causing the control lock.

You can also bind this setting to an action group for a kOS core part in the VAB or SPH. The action is called “Toggle Suppress”. (Or “Suppress On” and “Suppress Off” for one-way action groups that don’t toggle.)

While it does suppress steering, throttle, and translation, it cannot suppress action groups or staging.

<!-- -->

Config:TELNET  
Access  
Get/Set

Type  
**Boolean**

**GLOBAL SETTING**

Configures the `EnableTelnet` setting.

When set to true, it activates a **kOS telnet server in game** that allows you to connect external terminal programs like Putty and Xterm to it. Turning the option off or on immediately toggles the server. (When you change it from false to true, it will start the server right then. When you change it from true to false, it will stop the server right then.) Therefore **to restart the server** after changing a setting like `TPORT`, DO this:

``` kerboscript
// Restart telnet server:
SET CONFIG:TELNET TO FALSE.
WAIT 0.5. // important to give kOS a moment to notice and kill the old server.
SET CONFIG:TELNET TO TRUE.
```

Of course, you can do the equivalent of that by using the GUI config panel and just clicking the button off then clicking it on.

<!-- -->

Config:TPORT  
Access  
Get/Set

Type  
**Scalar** (integer)

**GLOBAL SETTING**

Configures the `TelnetPort` setting.

Changes the TCP/IP port number that the **kOS telnet server in game** will listen to.

To make the change take effect you may have to stop, then restart the telnet server, as described above.

<!-- -->

Config:IPADDRESS  
Access  
Get/Set

Type  
**String**

**GLOBAL SETTING**

Configures the `TelnetIPAddrString` setting.

This is the IP address the telnet server will attempt to use when it is enabled. By default it will use the loopback address of “127.0.0.1” unless you change this setting to the computer’s actual IP address. Because most modern PC’s have multiple IP addresses, no attempt is made by kOS to guess which of them is “the” right one. You must tell kOS which one to use if you don’t want it to use the loopback address.

To make the change take effect you may have to stop, then restart the telnet server, as described above.

<!-- -->

Config:BRIGHTNESS  
Access  
Get/Set

Type  
**Scalar**. range = \[0,1\]

Configures the `Brightness` setting.

This is the default starting brightness setting a new kOS in-game terminal will have when it is invoked. This is just the default for new terminals. Individual terminals can have different settings, either by setting the value **Terminal:BRIGHTNESS** in a script, or by manually moving the brightness slider widget on that terminal.

The value here must be between 0 (invisible) and 1 (Max brightness).

<!-- -->

Config:DEFAULTFONTSIZE  
Access  
Get/Set

Type  
**Scalar** integer-only. range = \[6,20\]

Configures the `TerminalFontDefaultSize` setting.

This is the default starting font height (in pixels. not “points”) for all newly created kOS in-game terminals. This is just the default for new terminals. Individual terminals can have different settings, either by setting the value **Terminal:CHARHEIGHT** in a script, or by manually clicking the font adjustment buttons on that terminal.

The value here must be at least 6 (nearly impossible to read) and no greater than 30 (very big). It will be rounded to the nearest integer when setting the value.

<!-- -->

Config:DEFAULTWIDTH  
Access  
Get/Set

Type  
**Scalar** integer-only. range = \[15,255\]

Configures the `TerminalDefaultWidth` setting.

This is the default starting width (in number of character cells, not number of pixels) for all newly created kOS in-game terminals. This is just the default for new terminals. Individual terminals can have different settings, either by setting the value **Terminal:WIDTH** in a script, or by manually dragging the resize corner of the terminal with the mouse.

<!-- -->

Config:DEFAULTHEIGHT  
Access  
Get/Set

Type  
**Scalar** integer-only. range = \[3,160\]

Configures the `TerminalDefaultHeight` setting.

This is the default starting height (in number of character cells, not number of pixels) for all newly created kOS in-game terminals. This is just the default for new terminals. Individual terminals can have different settings, either by setting the value **Terminal:HEIGHT** in a script, or by manually dragging the resize corner of the terminal with the mouse.

<!-- -->

Config:DEBUGEACHOPCODE  
Access  
Get/Set

Type  
**Boolean**

Configures the `debugEachOpcode` setting.

NOTE: This makes the game VERY slow, use with caution.

If true, each opcode that is executed by the CPU will be accompanied by an entry in the KSP log. This is a debugging tool for those who are very familiar with the inner workings of kOS and should rarely be used outside the kOS dev team.

This change takes effect immediately.


## Part Highlighting

Being able to **color** tint a **part** or a collection of parts can be a powerful visualization to show their placement and status. The part highlighting structure is defined as follows:

HIGHLIGHT(p,c)  
This global function creates a part highlight:

``` kerboscript
SET foo TO HIGHLIGHT(p,c).
```

where:

`p`  
A single **part**, a list of parts or an **element**

`c`  
A **color**

<!-- -->

*structure* HIGHLIGHT  
| Suffix   | Type        | Description                                  |
|----------|-------------|----------------------------------------------|
| :COLOR   | **Color**   | the color that will be used by the highlight |
| :ENABLED | **Boolean** | controls the visibility of the highlight     |

Members {#id1 .colwidths-given .docutils .align-default}

Example:

``` kerboscript
list elements in elist.

// Color the first element pink
SET foo TO HIGHLIGHT( elist[0], HSV(350,0.25,1) ).

// Turn the highlight off
SET foo:ENABLED TO FALSE


// Turn the highlight back on
SET foo:ENABLED TO TRUE
```


## KOSDelegate

The structure KOSDelegate is what you get when you use the **Delegate at-sign syntax**, as in this example:

``` kerboscript
function myfunc { print "hello, there". }

local print_a_thing is myfunc@. // <--- Note the at-sign '@'.
// print_a_thing is now a KOSDelegate of myfunc.
```

You also get a KOSDelegate when you use the **Anonymous function** syntax like so:

``` kerboscript
set del1 to { print "hello, there". }.
// del1 is now a KOSDelegate.
```

A KOSDelegate is a reference to the function that can be used to call the function later elsewhere in the code.

Be aware, however, that it will not let you call the function after the program is gone and you are back at the interactive prompt again. (See `ISDEAD`).

The full explanation of the delegate feature **is explained elsewhere**. This page just documents the members of the KOSDelegate structure for completeness. The full explanation of how this structure works and what it’s for can be found on the **delegate page**.

### Structure

*structure* KOSDelegate  
| Suffix | Type | Description |
|----|----|----|
| **CALL(varying arguments)** | same as the function this is a delegate for. | calls the function this delegate wraps. |
| **BIND(varying arguments)** | another KOSDelegate | creates a new KOSDelegate with some arguments predefined. |
| **ISDEAD** | **Boolean** | True if the delegate refers to a program that’s gone. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

KOSDelegate:CALL(varying arguments)  
Calls the function this KOSDelegate is set up to call.

The varying arguments you pass in to this are passed on to the function this KOSDelegate is calling. The exact number of arguments you pass should match the number the function expects, minus any that you have pre-set with the `:BIND` suffix.

This is **further explained elsewhere**.

Note that in some cases you can omit the use of the explicit suffix `:CALL` and just use parentheses abutted against the KOSDelegate variable itself to indicate that you wish to call the function.

<!-- -->

KOSDelegate:BIND(varying arguments)  
Creates a new KOSDelegate from the current one, which will call the same function, but in which some or all of the parameters the function will be passed are pre-set. The arguments you pass in will be bound to the leftmost parameters of the function. When using this new KOSDelegate to call the function, you pass in only the remaining arguments that were not designated in the call to `:BIND`.

This is **further explained elsewhere**.

<!-- -->

KOSDelegate:ISDEAD  
Type  
**Boolean**

Access  
Get only

It is possible for a KOSDelegate to refer to some user code that no longer exists in memory because that program completed and exited. If so, then ISDEAD will be true.

This can happen because kOS lets global variables continue to live past the end of the program that made them. So you can do something like this:

``` kerboscript
function some_function {
    print "hello".
}
// NOTE: my_delegate is global so it keeps existing
// after this program ends:
set my_delegate to some_function@.
```

If you run that program and get back to the interactive terminal prompt, then my_delegate is still a KOSDelegate, but now it refers to some code that is gone. The body of some_function isn’t there anymore.

If you attempt to call my_delegate() at this point from the interpreter, it will complain with an error message because it knows the function it’s trying to call isn’t there.

### DONOTHING (NODELEGATE)

*structure* NoDelegate  
<table class="docutils align-default">
<colgroup>
<col style="width: 23%" />
<col style="width: 23%" />
<col style="width: 54%" />
</colgroup>
<thead>
<tr class="row-odd">
<th class="head"><p>Suffix</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even">
<td colspan="3"><p>Every suffix of <strong>KOSDelegate</strong></p></td>
</tr>
<tr class="row-odd">
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>

<!-- -->

DONOTHING  
There is a special keyword `DONOTHING` that refers to a special kind of **KosDelegate** called a **NoDelegate**.

The type string returned by `DONOTHING:TYPENAME` is `"NoDelegate"`. Otherwise an instance of **NoDelegate** has the same suffixes as one of **KOSDelegate**, although you’re not usually expected to ever use them, except maybe `TYPENAME` to discover that it is a **NoDelegate**.

`DONOTHING` is used when you’re in a situation where you had previously assigned a **KosDelegate** to some callback hook the kOS system provides, but now you want the kOS system to stop calling it. To do so, you assign that callback hook to the value `DONOTHING`.

`DONOTHING` is similar to making a **KosDelegate** that consists of just `{return.}`. If you attempt to call it from your own code, that’s how it will behave. But the one extra feature it has is that it allows kOS to understand your intent that you wish to disable a callback hook. kOS can detect when the `KosDelegate` you assign to something happens to be the `DONOTHING` delegate. When it is, kOS knows to not even bother calling the delegate at all anymore.


## KUniverse 4th wall methods

*structure* KUniverse  
**KUniverse** is a special structure that allows your Kerboscript programs to access some of the functions that break the “4th Wall”. It serves as a place to access object directly connected to the KSP game itself, rather than the interaction with the KSP world (vessels, planets, orbits, etc.).

| Suffix | Type | Get/Set | Description |
|----|----|----|----|
| **CANREVERT** | **Boolean** | Get | Is any revert possible? |
| **CANREVERTTOLAUNCH** | **Boolean** | Get | Is revert to launch possible? |
| **CANREVERTTOEDITOR** | **Boolean** | Get | Is revert to editor possible? |
| **REVERTTOLAUNCH** | None | Method | Invoke revert to launch |
| **REVERTTOEDITOR** | None | Method | Invoke revert to editor |
| **REVERTTO(name)** | **String** | Method | Invoke revert to the named editor |
| **ORIGINEDITOR** | **String** | Get | Returns the name of this vessel’s editor, “SPH” or “VAB”. |
| **PAUSE** | None | Method | Pauses KSP, bringing up the “Escape Menu”. |
| **CANQUICKSAVE** | **Boolean** | Get | Returns true if quicksave is currently enabled and available. |
| **QUICKSAVE()** | None | Method | Invoke KSP’s built in quicksave. |
| **QUICKLOAD()** | None | Method | Invoke KSP’s built in quickload. |
| **QUICKSAVETO(name)** | **String** | Method | Perform quicksave to the save with the given name. |
| **QUICKLOADFROM(name)** | None | Method | Perform quickload from the save with the given name. |
| **QUICKSAVELIST** | **List** of **String** | Get | A list of all quicksave files for this game. |
| **HOURSPERDAY** | **Scalar** | Get | Number of hours per day (6 or 24) according to your game settings. |
| **DEBUGLOG(message)** | None | Method | Causes a **String** to append to the Unity debug log file. |
| **DEFAULTLOADDISTANCE** | **LoadDistance** | Get | Returns the set of default load and pack distances for the game. |
| **TIMEWARP** | **TimeWarp** | Get | Returns a value you can use to manipulate Kerbal Space Program’s time warp. |
| **ACTIVEVESSEL** | **Vessel** | Get/Set | Returns the active vessel, or lets you set the active vessel. |
| **FORCESETACTIVEVESSEL(vessel)** | None | Method | Lets you switch active vessels even when the game refuses to allow it. |
| **FORCEACTIVE(vessel)** | None | Method | Same as **FORCESETACTIVEVESSEL** |
| **GETCRAFT(name, editor)** | **CraftTemplate** | Method | Get the file path for the craft with the given name, saved in the given editor. |
| **LAUNCHCRAFT(template)** | None | Method | Launch a new instance of the given craft at it’s default launch site. |
| **LAUNCHCRAFTFROM(template, site)** | None | Method | Launch a new instance of the given craft at the given site. |
| **LAUNCHCRAFTWITHCREWFROM(template, crewlist, site)** | None | Method | Launch a new instance of the given craft with this crew list at the given site. |
| **CRAFTLIST()** | **List** of **CraftTemplate** | Method | A list of all craft templates in the save specific and stock folders. |
| **REALTIME** | **Scalar** | Get only | Real world timestamp (outside of game) in seconds since 1970 |

<!-- -->

KUniverse:CANREVERT  
Access  
Get

Type  
**Boolean**.

Returns true if either revert to launch or revert to editor is available. Note: either option may still be unavailable, use the specific methods below to check the exact option you are looking for.

<!-- -->

KUniverse:CANREVERTTOLAUNCH  
Access  
Get

Type  
**Boolean**.

Returns true if either revert to launch is available.

<!-- -->

KUniverse:CANREVERTTOEDITOR  
Access  
Get

Type  
**Boolean**.

Returns true if either revert to the editor is available. This tends to be false after reloading from a saved game where the vessel was already in existence in the saved file when you loaded the game.

<!-- -->

KUniverse:REVERTTOLAUNCH()  
Access  
Method

Return type  
None.

Initiate the KSP game’s revert to launch function. All progress so far will be lost, and the vessel will be returned to the launch pad or runway at the time it was initially launched.

<!-- -->

KUniverse:REVERTTOEDITOR()  
Access  
Method

Return type  
None.

Initiate the KSP game’s revert to editor function. The game will revert to the editor, as selected based on the vessel type.

<!-- -->

KUniverse:REVERTTO(editor)  
Parameters  
- **editor** – The editor identifier

Returns  
None

Revert to the provided editor. Valid inputs are “VAB” and “SPH”.

<!-- -->

KUniverse:ORIGINEDITOR  
Access  
Get

Type  
**String**.

Returns the name of the originating editor based on the vessel type. The value is one of:

- “SPH” for things built in the space plane hangar,

- “VAB” for things built in the vehicle assembly building.

- “” (empty **String**) for cases where the vehicle cannot remember its editor (when KUniverse:CANREVERTTOEDITOR is false.)

<!-- -->

KUniverse:PAUSE()  
Access  
Method

Return type  
None.

Pauses Kerbal Space Program, bringing up the same pause menu that would normally appear when you hit the “Escape” key.

**Warning:** *NO lines of Kerboscript code can run while the game is paused!!! If you call this, you will be stopping your script there until a human being clicks “resume” on the pause menu.*

kOS is designed to thematically act like a computer that lives *inside* the game universe. That means it stops when the game clock stops, for the same reason a bouncing ball stops when the game clock stops.

Until a human being resumes the game by clicking the Resume button in the menu, your script will be stuck. This makes it impossible to have the program run code that decides when to un-pause the game. Once the Resume button is clicked, then the program will continue where it left off, just after the point where it called `KUniverse:PAUSE().`.

Note, if you use Control-C in the terminal to kill the program, that *will* work while the game is paused like this. If you make the mistake of having your script keep re-pausing the game every time the game resumes (i.e. you call `Kuniverse:PAUSE()` again and again in a loop), then using Control-C in the terminal can be a way to break out of this problem.

<!-- -->

KUniverse:CANQUICKSAVE  
Access  
Get

Type  
**Boolean**

Returns true if KSP’s quicksave feature is enabled and available.

<!-- -->

KUniverse:QUICKSAVE()  
Access  
Method

Return type  
None.

Initiate the KSP game’s quicksave function. The game will save the current state to the default quicksave file.

<!-- -->

KUniverse:QUICKLOAD()  
Access  
Method

Return type  
None.

Initiate the KSP game’s quickload function. The game will load the game state from the default quickload file.

<!-- -->

KUniverse:QUICKSAVETO(name)  
Parameters  
- **name** – The name of the save file

Returns  
None

Initiate the KSP game’s quicksave function. The game will save the current state to a quicksave file matching the name parameter.

<!-- -->

KUniverse:QUICKLOADFROM(name)  
Parameters  
- **name** – The name of the save file

Returns  
None

Initiate the KSP game’s quickload function. The game will load the game state from the quicksave file matching the name parameter.

<!-- -->

KUniverse:QUICKSAVELIST  
Access  
Get

Type  
**List** of **String**

Returns a list of names of all quicksave file in this KSP game.

<!-- -->

KUniverse:DEFAULTLOADDISTANCE  
Access  
Get

Type  
**LoadDistance**.

Get or set the default loading distances for vessels loaded in the future. Note: this setting will not affect any vessel currently in the universe for the current flight session. It will take effect the next time you enter a flight scene from the editor or tracking station, even on vessels that have already existed beforehand. The act of loading a new scene causes all the vessels in that scene to inherit these new default values, forgetting the values they may have had before.

(To affect the value on a vessel already existing in the current scene you have to use the :LOADDISTANCE suffix of the Vessel structure.)

<!-- -->

KUniverse:TIMEWARP  
Access  
Get

Type  
**TimeWarp**.

Returns the **TimeWarp** structure that you can use to manipulate Kerbal Space Program’s time warping features. See the documentation on **TimeWarp** for more details.

example: `set kuniverse:timewarp:rate to 50.`

<!-- -->

KUniverse:ACTIVEVESSEL  
Access  
Get/Set

Type  
**Vessel**.

Returns the active vessel object and allows you to set the active vessel. Note: KSP will not allow you to change vessels by default when the current active vessel is in the atmosphere or under acceleration. Use `FORCEACTIVE` under those circumstances.

<!-- -->

KUniverse:FORCESETACTIVEVESSEL(vessel)  
Parameters  
- **vessel** – **Vessel** to switch to.

Returns  
None

Force KSP to change the active vessel to the one specified. Note: Switching the active vessel under conditions that KSP normally disallows may cause unexpected results on the initial vessel. It is possible that the vessel will be treated as if it is re-entering the atmosphere and deleted.

<!-- -->

KUniverse:FORCEACTIVE(vessel)  
Parameters  
- **vessel** – **Vessel** to switch to.

Returns  
None

Same as `FORCESETACTIVEVESSEL`.

<!-- -->

KUniverse:HOURSPERDAY  
Access  
Get

Type  
**Scalar** (integer)

Has the value of either 6 or 24, depending on what setting you used on Kerbal Space Program’s main settings screen for whether you wanted to think in terms of Kerbal days (6 hours) or Kerbin days (24 hours). This only affects what the clock format looks like and doesn’t change the actual time in game, which is stored purely as a number of seconds since epoch anyway and is unaffected by how the time is presented to the human being watching the game. (i.e. if you allow 25 hours to pass in the game, the game merely tracks that 39000 seconds have passed (25 x 60 x 60). It doesn’t care how that translates into minutes, hours, days, and years until showing it on screen to the player.)

This setting also affects how values from **TimeSpan** and **TimeStamp** calculate the `:hours`, `:days`, and `:years` suffixes.

Note that this setting is not settable. This decision was made because the main stock KSP game only ever changes the setting on the main settings menu, which isn’t accessible during play. It’s entirely possible for kOS to support changing the value mid-game, but we’ve decided to deliberately avoid doing so because there may be other mods with code that only reads the setting once up front and then assumes it never changes after that. Because in the stock game, that assumption would be true.

<!-- -->

KUniverse:GETCRAFT(name, editor)  
Parameters  
- **name** – **String** craft name.

- **facility** – **String** editor name.

Returns  
**CraftTemplate**

Returns the **CraftTemplate** matching the given craft name saved from the given editor. Valid values for editor include `"VAB"` and `"SPH"`.

<!-- -->

KUniverse:LAUNCHCRAFT(template)  
Parameters  
- **template** – **CraftTemplate** craft template object.

Launch a new instance of the given **CraftTemplate** from the template’s default launch site.

**NOTE:** The craft will be launched with the KSP default crew assignment, as if you had clicked launch from the editor without manually adjusting the crew.

**NOTE:** Due to how KSP handles launching a new craft, this will end the current program even if the currently active vessel is located within physics range of the launch site.

<!-- -->

KUniverse:LAUNCHCRAFTFROM(template, site)  
Parameters  
- **template** – **CraftTemplate** craft template object.

- **site** – **String** launch site name.

Launch a new instance of the given **CraftTemplate** from the given launch site. Valid values for site include `"RUNWAY"` and `"LAUNCHPAD"`.

**NOTE:** The craft will be launched with the KSP default crew assignment, as if you had clicked launch from the editor without manually adjusting the crew. To pick which crew are on the craft use **Kuniverse:LAUNCHCRAFTWITHCREWFROM()** instead.

**NOTE:** Due to how KSP handles launching a new craft, this will end the current program even if the currently active vessel is located within physics range of the launch site.

<!-- -->

KUniverse:LAUNCHCRAFTWITHCREWFROM(template, crewlist, site)  
Parameters  
- **template** – **CraftTemplate** craft template object.

- **crewlist** – **List** of **String** kerbal names.

- **site** – **String** launch site name.

Launch a new instance of the given **CraftTemplate** with the given crew manifest from the given launch site. Valid values for site include `"RUNWAY"` and `"LAUNCHPAD"`.

If any of the kerbal names you use in the `crewlist` parameter don’t exist in the game, there will be no error. Instead that name just gets ignored in the list.

**NOTE:** Due to how KSP handles launching a new craft, this will end the current program even if the currently active vessel is located within physics range of the launch site.

<!-- -->

KUniverse:CRAFTLIST()  
Returns  
**List** of **CraftTemplate**

Returns a list of all **CraftTemplate** templates stored in the VAB and SPH folders of the stock Ships folder and the save specific Ships folder.

<!-- -->

KUniverse:DEBUGLOG(message)  
Parameters  
- **message** – **String** message to append to the log.

Returns  
None

All Unity games (Kerbal Space Program included) have a standard “log” file where they can store a lot of verbose messages that help developers trying to debug their games. Sometimes it may be useful to make your script log a message to *THAT* debug file, instead of using kOS’s normal `Log` function to append a message to some file of your own making.

This is useful for cases where you are trying to work with a kOS developer to trace the cause of a problem and you want your script to mark the moments when it hit different parts of the program, and have those messages get embedded in the log interleaved with the game’s own diagnostic messages.

Here is an example. Say you suspected the game was throwing an error every time you tried to lock steering to up. So you experiment with this bit of code:

``` kerboscript
kuniverse:debuglog("=== Now starting test ===").
kuniverse:debuglog("--- Locking steering to up----").
lock steering to up.
kuniverse:debuglog("--- Now forcing a physics tick ----").
wait 0.001.
kuniverse:debuglog("--- Now unlocking steering again ----").
unlock steering.
wait 0.001.
kuniverse:debuglog("=== Now done with test ===").
```

This would cause the messages you wrote to appear in the debug log, interleaved with any error messages kOS, and any other parts of the entire Kerbal Space Program game, dump into the same log.

The location of this log varies depending on your platform. For some reason, Unity chooses a different filename convention for each OS. Consult the list below to see where it is on your platform.

- Windows 32-bit: \[install_dir\]KSP_Dataoutput_log.txt

- Windows 64-bit: \[install_dir\]KSP_x64_Dataoutput_log.txt (not officially supported)

- Mac OS X: ~/Library/Logs/Unity/Player.log

- Linux: ~/.config/unity3d/Squad/”Kerbal Space Program”/Player.log

For an example of what it looks like in the log, this:

``` kerboscript
kuniverse:debuglog("this is my message").
```

ends up resulting in this in the KSP output log:

``` kerboscript
kOS: (KUNIVERSE:DEBUGLOG) this is my message
```

<!-- -->

KUniverse:REALTIME  
Access  
Get Only

Type  
**Scalar**

Returns the current time in the real world (outside of the game). It uses the so called “UNIX time” convention - that is the number of seconds since the start of 1970, right at midnight, 1st January.

<!-- -->

KUniverse:REALWORLDTIME  
Access  
Get Only

Type  
**Scalar**

An alias for `KUniverse:REALTIME`.

------------------------------------------------------------------------

### Examples

Switch to an active vessel called “vessel 2”:

``` kerboscript
SET KUNIVERSE:ACTIVEVESSEL TO VESSEL("vessel 2").
```

Revert to VAB, but only if allowed:

``` kerboscript
PRINT "ATTEMPTING TO REVERT TO THE Vehicle Assembly Building."
IF KUNIVERSE:CANREVERTTOEDITOR {
  IF KUNIVERSE:ORIGINEDITOR = "VAB" {
    PRINT "REVERTING TO VAB.".
    KUNIVERSE:REVERTTOEDITOR().
  } ELSE {
    PRINT "COULD REVERT, But only to space plane hanger, so I won't.".
  }
} ELSE {
  PRINT "Cannot revert to any editor.".
}
```


## Vessel Load Distance

*structure* LoadDistance  
**(The “on rails” settings)**

**LoadDistance** describes the set of distances at which the game causes vessels to unload, and the distances that cause a vessel to become “packed”. This requires some explanation.

Before entering into that explanation, first here’s a list of example cases where you might want to use this feature to change these values:

- Trying to have one airplane follow another.

- Trying to have two rockets fly in formation into orbit together.

- Trying to have a rover race to a flag, with several rovers seeing who gets there first.

Basically, any time you might have more than just the current active vessel running a kOS script, this is a setting you probably will want to understand and tweak.

**The explanation:**

Most players of KSP eventually discover a concept called being “on rails”. This is a term used by the player community to describe the fact that vessels that are far away from the active vessel aren’t being micro-managed under the full physics engine. At that distance, changes in movement due to things like the atmosphere, are not applied. The vessel’s physics are calculated based only on orbital motion, much like the effects of using timewarp (not physics warp).

But the actual behavior in the game is a bit more complex than that, and understanding it is necessary to use this structure.

The term “on rails” actually refers to two entirely different things that are controlled by separate settings, as described below:

**loaded** : A vessel is LOADED when all its parts are being rendered by the graphics engine and it’s possible to actually see what it looks like. A vessel that is UNLOADED doesn’t even have its parts in memory and is just a single dot in space with no dimensions. An unloaded vessel is literally impossible to see on your screen no matter how much you squint because it’s not even being rendered on camera at all. Unloaded vessels only exist as a marker icon in space, with a possible label text.

**packed** : A vessel is PACKED when it is close enough to be *loaded* (see above), but still far enough away that its full capabilities aren’t enabled. A vessel that is *loaded*, but still *packed* will be unable to have its parts interact, and the vessel will appear stuck in the same location, unmoving. You can *see* a vessel that is loaded but packed, but the vessel won’t actually be able to *do* anything. In this state, the game is still treating the entire object as if it was one single part. It’s added all the graphic models of all the parts together into one conglomerate “object” (thus the term “packed”) that exists purely so you can look at it, even though it doesn’t actually work until you get closer and it becomes *unpacked*.

**THE NEXT SENTENCE IS VERY IMPORTANT AND VITAL:**

*The kOS processor is able to run scripts any time that a vessel is loaded, but the script is not guaranteed access to all features when a ship is LOADED but not UNPACKED.* KSP limits some features (like throttle control) to only vessels that are unpacked. You may check the UNPACKED suffix of the SHIP variable to determine if these features are available.

This structure allows you to read or change the stock KSP game’s distance settings for how far a vessel has to get from the active vessel in order for it to trigger its UNLOAD or PACK states.

The distance settings are different for different vessel situations. It’s important to first read the existing values before changing them, to see what the stock game thought were reasonable for them.

Some distances are very short. For example, the fact that the pack distance for a landed vessel is short is what allows landers to stay “parked” in place without tipping over when you leave them on a long distance EVA.

Each of these suffixes returns a **SituationLoadDistance**, which is a tuple of values for the loading and packing distances in that situation.

**Wait between LOAD and PACK changes!**

Due to a strange way the game behaves, it is unsafe to change both the load/unload distance and the unpack/pack distance at the same time in the same physics tick. If you are going to increase both, then increase the load/unload distances first, followed by a `WAIT 0.001.` to force a new physics tick and let the change take effect, then increase the unpack/pack distances after the wait is over.

**Beware the space kraken when changing these:**

There’s a reason the stock game has these distance limitations. Setting them very large can degrade your performance, and can cause buggy inaccuracies in the position and velocity calculations that cause the game to think things have collided together when they haven’t. This is the classic “space kraken” that KSP players talk about a lot. Computer floating point numbers get less precise the farther from zero they are. So allowing the game to try to perform microcalculations on tiny time scales using floating point numbers that have imprecision because they are large in magnitude (i.e. the positions of parts that are many kilometers away from you), can cause phantom collisions, which make the game explode things for “no reason”.

These distance limits were put in place by SQUAD specifically for the purpose of trying to avoid the space kraken. If you set them too large again, you can risk invoking the Kraken again. They typically CAN be enlarged some, because the settings are very low to provide a overly large safety margin, but be careful with it. Don’t go overboard and set the ranges to several thousand kilometers.

Also, don’t set the PACK distance to be higher than the LOAD distance, as that is undefined behavior in the main game. Always keep the LOAD distance higher than or equal to the PACK distance.

| Suffix | Type | Get/Set | Description |
|----|----|----|----|
| `ESCAPING` | **SituationLoadDistance** | Get | Load and pack Distances while escaping the current body |
| `FLYING` | **SituationLoadDistance** | Get | Load and pack Distances while flying in atmosphere |
| `LANDED` | **SituationLoadDistance** | Get | Load and pack Distances while landed on the surface |
| `ORBIT` | **SituationLoadDistance** | Get | Load and pack Distances while in orbit |
| `PRELAUNCH` | **SituationLoadDistance** | Get | Load and pack Distances while on the launch pad or runway |
| `SPLASHED` | **SituationLoadDistance** | Get | Load and pack Distances while splashed in water |
| `SUBORBITAL` | **SituationLoadDistance** | Get | Load and pack Distances while on a suborbital trajectory |

Members and Methods {#id1 .colwidths-given .docutils .align-default}

## Situation Load Distance

Each of the above

*structure* SituationLoadDistance  
**SituationLoadDistance** is what is returned by each of the above suffixes mentioned in the LoadDistance suffix list above.

**Order Matters.** - Becuse of the protections in place to prevent you from setting some values bigger than others (see the descriptions below), sometimes the order in which you change the values matters and you have to be careful to change them in the correct order, or else the attempt to change them will be denied.

| Suffix     | Type           | Get/Set | Description         |
|------------|----------------|---------|---------------------|
| **LOAD**   | **Scalar** (m) | Get/Set | The load distance   |
| **UNLOAD** | **Scalar** (m) | Get/Set | The unload distance |
| **UNPACK** | **Scalar** (m) | Get/Set | The unpack distance |
| **PACK**   | **Scalar** (m) | Get/Set | The pack distance   |

Members and Methods {#id2 .colwidths-given .docutils .align-default}

<!-- -->

SituationLoadDistance:LOAD  
Access  
Get/Set

Type  
**Scalar** (m)

Get or set the load distance in meters. When another vessel is getting closer to you, because you are moving toward it or it is moving toward you, when that vessel becomes this distance *or closer* to the active vessel, it will transition from being *unloaded* to being *loaded*. See the description above for what it means for a vessel to be *loaded*.

This value must be less than `UNLOAD`, and will automatically be adjusted accordingly.

<!-- -->

SituationLoadDistance:UNLOAD  
Access  
Get/Set

Type  
**Scalar** (m)

Get or set the unload distance in meters. When another vessel is becoming more distant as you move away from it, or it moves away from you, when that vessel becomes this distance *or greater* from the active vessel, it will transition from being *loaded* to being *unloaded*. See the description above for what it means for a vessel to be *loaded*.

This value must be greater than `LOAD`, and will automatically be adjusted accordingly.

<!-- -->

SituationLoadDistance:UNPACK  
Access  
Get/Set

Type  
**Scalar** (m)

Get or set the unpack distance in meters. When another vessel is getting closer to you, because you are moving toward it or it is moving toward you, when that vessel becomes this distance *or closer* to the active vessel, it will transition from being *packed* to being *unpacked*. See the description above for what it means for a vessel to be *packed*.

This value must be less than `PACK`, and will automatically be adjusted accordingly.

<!-- -->

SituationLoadDistance:PACK  
Access  
Get/Set

Type  
**Scalar** (m)

Get or set the pack distance in meters. When another vessel is getting farther away from you, because you are moving away from it or it is moving away from you, when that vessel becomes this distance *or greater* from the active vessel, it will transition from being *unpacked* to being *packed*. See the description above for what it means for a vessel to be *packed*.

This value must be greater than `UNPACK`, and will automatically be adjusted accordingly.

===Examples===

Print out all the current settings:

``` kerboscript
SET distances TO KUNIVERSE:DEFAULTLOADDISTANCE.

PRINT "escaping distances:".
print "    load: " + distances:ESCAPING:LOAD + "m".
print "  unload: " + distances:ESCAPING:UNLOAD + "m".
print "  unpack: " + distances:ESCAPING:UNPACK + "m".
print "    pack: " + distances:ESCAPING:PACK + "m".
PRINT "flying distances:".
print "    load: " + distances:FLYING:LOAD + "m".
print "  unload: " + distances:FLYING:UNLOAD + "m".
print "  unpack: " + distances:FLYING:UNPACK + "m".
print "    pack: " + distances:FLYING:PACK + "m".
PRINT "landed distances:".
print "    load: " + distances:LANDED:LOAD + "m".
print "  unload: " + distances:LANDED:UNLOAD + "m".
print "  unpack: " + distances:LANDED:UNPACK + "m".
print "    pack: " + distances:LANDED:PACK + "m".
PRINT "orbit distances:".
print "    load: " + distances:ORBIT:LOAD + "m".
print "  unload: " + distances:ORBIT:UNLOAD + "m".
print "  unpack: " + distances:ORBIT:UNPACK + "m".
print "    pack: " + distances:ORBIT:PACK + "m".
PRINT "prelaunch distances:".
print "    load: " + distances:PRELAUNCH:LOAD + "m".
print "  unload: " + distances:PRELAUNCH:UNLOAD + "m".
print "  unpack: " + distances:PRELAUNCH:UNPACK + "m".
print "    pack: " + distances:PRELAUNCH:PACK + "m".
PRINT "splashed distances:".
print "    load: " + distances:SPLASHED:LOAD + "m".
print "  unload: " + distances:SPLASHED:UNLOAD + "m".
print "  unpack: " + distances:SPLASHED:UNPACK + "m".
print "    pack: " + distances:SPLASHED:PACK + "m".
PRINT "suborbital distances:".
print "    load: " + distances:SUBORBITAL:LOAD + "m".
print "  unload: " + distances:SUBORBITAL:UNLOAD + "m".
print "  unpack: " + distances:SUBORBITAL:UNPACK + "m".
print "    pack: " + distances:SUBORBITAL:PACK + "m".
```

Change the settings while flying or landed or splashed or on launchpad or runway, For the purpose of allowing more vessels to fly around the Kerbal Space Center at a greater distances from each other:

``` kerboscript
// 30 km for in-flight
// Note the order is important.  set UNLOAD BEFORE LOAD,
// and PACK before UNPACK.  Otherwise the protections in
// place to prevent invalid values will deny your attempt
// to change some of the values:
SET KUNIVERSE:DEFAULTLOADDISTANCE:FLYING:UNLOAD TO 30000.
SET KUNIVERSE:DEFAULTLOADDISTANCE:FLYING:LOAD TO 29500.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"
SET KUNIVERSE:DEFAULTLOADDISTANCE:FLYING:PACK TO 29999.
SET KUNIVERSE:DEFAULTLOADDISTANCE:FLYING:UNPACK TO 29000.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"

// 30 km for parked on the ground:
// Note the order is important.  set UNLOAD BEFORE LOAD,
// and PACK before UNPACK.  Otherwise the protections in
// place to prevent invalid values will deny your attempt
// to change some of the values:
SET KUNIVERSE:DEFAULTLOADDISTANCE:LANDED:UNLOAD TO 30000.
SET KUNIVERSE:DEFAULTLOADDISTANCE:LANDED:LOAD TO 29500.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"
SET KUNIVERSE:DEFAULTLOADDISTANCE:LANDED:PACK TO 39999.
SET KUNIVERSE:DEFAULTLOADDISTANCE:LANDED:UNPACK TO 29000.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"

// 30 km for parked in the sea:
// Note the order is important.  set UNLOAD BEFORE LOAD,
// and PACK before UNPACK.  Otherwise the protections in
// place to prevent invalid values will deny your attempt
// to change some of the values:
SET KUNIVERSE:DEFAULTLOADDISTANCE:SPLASHED:UNLOAD TO 30000.
SET KUNIVERSE:DEFAULTLOADDISTANCE:SPLASHED:LOAD TO 29500.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"
SET KUNIVERSE:DEFAULTLOADDISTANCE:SPLASHED:PACK TO 29999.
SET KUNIVERSE:DEFAULTLOADDISTANCE:SPLASHED:UNPACK TO 29000.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"

// 30 km for being on the launchpad or runway
// Note the order is important.  set UNLOAD BEFORE LOAD,
// and PACK before UNPACK.  Otherwise the protections in
// place to prevent invalid values will deny your attempt
// to change some of the values:
SET KUNIVERSE:DEFAULTLOADDISTANCE:PRELAUNCH:UNLOAD TO 30000.
SET KUNIVERSE:DEFAULTLOADDISTANCE:PRELAUNCH:LOAD TO 29500.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"
SET KUNIVERSE:DEFAULTLOADDISTANCE:PRELAUNCH:PACK TO 29999.
SET KUNIVERSE:DEFAULTLOADDISTANCE:PRELAUNCH:UNPACK TO 29000.
WAIT 0.001. // See paragraph above: "wait between load and pack changes"
```


## Note

Notes are structures that get passed in to the **SKID chip** to tell it what tone to play and for how long.

All the suffixes of a **Note** are read-only, and you’re only ever expected to set them by constructing a new Note using the built-in Note() function, or the built-in SlideNote() function:

NOTE(frequency, duration, keyDownLength, volume)  
This global function creates a note object from the given values.

where:

`frequency`  
**Mandatory**: The frequency can be given as either a number or a string. If it is a number, then it is the frequency in hertz (Hz). If it is a string, then it’s using the letter notation **described here**.

`duration`  
**Mandatory**: The total amount of time the note takes up before the next note can begin, *including* the small gap between the end of its keyDownLength and the start of the next note. Note that the value here gets multiplied by the voice’s `TEMPO` to decide the actual duration in seconds when it gets played.

`keyDownLength`  
**Optional**: The amount of time the note takes up before the “synthesizer key” is released. In terms of the **ADSR Envelope**, this is the portion of the note’s time taken up by the Attack, Decay, and Sustain part of the note, but not including the Release part of the note. In order to hear the note fade away during its Release portion, the keyDownLength must be shorter than the Duration, or else there’s no gap of time to fit the release in before the next note starts. By default, if you leave the KeyDownLength off, you get a default KeyDownLength of 90% of the Duration, leaving 10% of the Duration left to hear the “Release” time before the next note starts. If you wish to force the notes to immediately blend from one to the next with no audible gaps between them, then for each note you need to specify a keyDownLength that is equal to the Duration. Note that the value here gets multiplied by the voice’s `TEMPO` to decide the actual duration in seconds when it gets played.

`volume`  
**Optional**: If present, then the note can be given a different volume than the default for the voice it’s being played on, to make it louder or quieter than the other notes this voice is playing. This setting is a relative multiplier applied to the voice’s volume. (i.e. 1.0 means play at the same volume as the voice’s setting, 1.1 means play a bit louder than the voice’s setting, and 0.9 means play a bit quieter than the voice’s setting).

This is an example of it being used in conjunction with the Voice’s **PLAY()** suffix method:

``` kerboscript
SET V1 TO GETVOICE(0).
V1:PLAY( NOTE(440, 0.2, 0.25, 1) ).
```

<!-- -->

SLIDENOTE(frequency, endFrequency, duration, keyDownLength, volume)  
This global function creates a note object that makes a sliding note that changes linearly from the start frequency to the end frequency across the duration of the note.

where:

`frequency`  
**Mandatory**: This is the frequency the sliding note begins at. If it is a number, then it is the frequency in hertz (Hz). If it is a string, then it’s using the letter notation **described here**.

`endFrequency`  
**Mandatory**: This is the frequency the sliding note ends at. If it is a number, then it is the frequency in hertz (Hz). If it is a string, then it’s using the letter notation **described here**.

`duration`  
**Mandatory**: Same as the duration for the **NOTE()** built-in function. If it is missing it will be the same thing as the keyDownLength.

`keyDownLength`  
**Optional**: Same as the keyDownLength for the **NOTE()** built-in function.

`volume`  
**Optional**: Same as the volume for the **NOTE()** built-in function.

The note’s frequency will change linearly from the starting to the ending frequency over the note’s duration. (For example, If the duration is shorter, but all the other values are the kept the same, that makes the frequency change go faster so it can all fit within the given duration.)

You can make the note pitch up over time or pitch down over time depending on whether the endFrequency is higher or lower than the initial frequency.

This is an example of it being used in conjunction with the Voice’s PLAY() suffix method:

``` kerboscript
SET V1 TO GETVOICE(0).
// A fast "whoop" sound that pitches up from 300 Hz to 600 Hz quickly:
V1:PLAY( SLIDENOTE(300, 600, 0.2, 0.25, 1) ).
```

<!-- -->

*structure* Note  
| Suffix | Type | Description |
|----|----|----|
| **FREQUENCY** | **Scalar** | initial frequency of the note in hertz (Hz) |
| **ENDFREQUENCY** | **Scalar** | final frequency of the note in hertz (Hz) |
| **KEYDOWNLENGTH** | **Scalar** | time to hold the “synthesizer key” down for |
| **DURATION** | **Scalar** | total time of the note including |
| **VOLUME** | **Scalar** | multiplier for how loud this note is relative to others notes |

Members {#id2 .colwidths-given .docutils .align-default}

Note:FREQUENCY  
Access  
Get Only

Type  
**Scalar** (Hz)

The initial frequency of the note in hertz (Hz).

Note:ENDFREQUENCY  
Access  
Get Only

Type  
**Scalar** (Hz)

If the note was created using **SlideNote()** this is the final frequency of the note, in hertz (Hz). Otherwise the value is identical to **FREQUENCY**.

Note:KEYDOWNLENGTH  
Access  
Get Only

Type  
**Scalar** (s)

The seconds that the “synthesizer key” is held down for. In the **ADSR Envelope** this represents the total of the “attack”, “decay”, and “sustain” components.

Note:DURATION  
Access  
Get Only

Type  
**Scalar** (s)

The total seconds of the note, encompassing the entire **ADSR Envelope** including the “release” component.

Note:VOLUME  
Access  
Get Only

Type  
**Scalar**

The multiplier which effects how loud this note is relative to other notes played on this voice. Smaller values are quieter an larger values are louder. While values greater than 1 are allowed, increasing this value excessively may result in audio distortion.


## PIDLoop

A PID loop is a standard control mechanism taught in many control theory textbooks. It’s a simple way to deal with a scenario where you want a program to move a control lever of some sort in order to cause a measured phenomenon to settle on a target value. That base description actually covers many scenarios:

> - A car’s cruise control moving the accelerator pedal to seek a target speed.
>
> - A ship at sea moving the rudder to seek a target compass heading.
>
> - An electric oven changing the amount of current to the heating element to seek a target temperature.
>
> - 

It should be clear why such a thing would come up a lot in kOS, which is all about having a computer move the controls to seek some kind of target result.

PID stands for “Proportional, Integral, Derivative”. It tracks the thing you are measuring and how it changes over time, and uses that to decide how you should set the control.

The kOS documenation has a **tutorial about what PID loops are** that goes over the general principles and shows code examples of how to create your own PID loop with your own script code.

But, you don’t actually need to do that (make your own PID loop code) because kOS comes with a built-in PID loop type you can use, which is what this page describes. However, to make sense out of what these terms mean and what they are for, it’s still recommended that you read the **tutorial about what PID loops are** first.

### Constructors

The PIDLoop constructor function has a number of parametres, and they can be left off, leaving optional defaults.

The full version is this:

``` kerboscript
SET MYPID TO PIDLOOP(Kp, Ki, Kd, min_output, max_output, epsilon).
```

With these defaults:

> | Parameter | Default if left off | Meaning |
> |----|----|----|
> | Kp | 1.0 | Proportional gain |
> | Ki | 0.0 | Integral gain |
> | Kd | 0.0 | Derivative gain |
> | min_output | Very Big negative number. about -1.7e308 | The minimum value this PIDLoop will output. |
> | max_output | Very Big positive number. about -1.7e308 | The maximum value this PIDLoop will output. |
> | epsilon | 0.0 | The PIDLoop will ignore any input error smaller than this. |

#### Examples

``` kerboscript
// With zero parameters, the PIDLoop has default parameters:
// kp = 1, ki = 0, kd = 0
// maxoutput = maximum number value
// minoutput = minimum number value
SET PID TO PIDLOOP().

// Create a PIDLoop with a few stated paremeters:
SET PID TO PIDLOOP(2.5).
SET PID TO PIDLOOP(2.0, 0.05, 0.1).
SET PID TO PIDLOOP(2.0, 0.05, 0.1, -1, 1).
```

#### Example of using it:

``` kerboscript
// Throttle up when below target altitude, throttle down when above
// target altitude, trying to hover:
local target_alt is 100.
set HOVERPID to PIDLOOP(
    50,  // adjust throttle 0.1 per 5m in error from desired altitude.
    0.1, // adjust throttle 0.1 per second spent at 1m error in altitude.
    30,  // adjust throttle 0.1 per 3 m/s speed toward desired altitude.
    0,   // min possible throttle is zero.
    1    // max possible throttle is one.
  ).
set HOVERPID:SETPOINT to target_alt.
set mythrot to 0.
lock throttle to mythrot.
until false {
  set mythrot to HOVERPID:UPDATE(TIME:SECONDS, alt:radar).
  wait 0.
}
```

Please see the bottom of this page for information on the derivation of the loop’s output.

### Basic PIDloop Example

Here is a simple example that would move a throttle on a hovering rocket to get it to settle in at an `alt:radar` of 100 meters:

``` kerboscript
// Example PIDLoop usage to hover a rocket at 100 meters off the ground:
// Please use it with a rocket that has lots of fuel to test it,
// and a TWR between about 1.75 and 2.0.

lock steering to up.

print "Setting up PID structure:".
set hoverPID to PIDLoop(0.02, 0.0015, 0.02, 0, 1).
set hoverPID:SETPOINT to 100.

set wanted_throttle to 0. // for now.
lock throttle to wanted_throttle.

print "Now starting loop:".
print "Make sure you stage until the engine is active.".
print "You will have to kill it with CTRL-C".
until false {
  set wanted_throttle to hoverPID:UPDATE(time:seconds, alt:radar).
  print "Radar Alt " + round(alt:radar,1) + "m, PID wants throttle=" + round(wanted_throttle,3).
  wait 0.
}
```

### Using SETPOINT is better than using Zero

The **PIDloop** type has a `SETPOINT` suffix, which tells the loop what the desired target value is that the loop should be seeking. In most cases the result of using `SETPOINT` would be the same as just adjusting the value yourself to center it around zero, and you’d think the following two would product identical results, but they don’t:

Version (A):

``` kerboscript
// assume `wanted` is a variable with the desired target value:
// when initializing, do:
set myPid to PIDLOOP(1, 0.2, 0.02, -1, 1).

// later, when updating in a loop, do:
set ctrl to myPid:UPDATE(time:seconds, measurement - wanted).
```

Version (B):

``` kerboscript
// assume `wanted` is a variable with the desired target value:
// when initializing, do:
set myPid to PIDLOOP(1, 0.2, 0.02, -1, 1).
set myPid:SETPOINT to wanted.

// Later, when updating in a loop, do:
set ctrl to myPid:UPDATE(time:seconds, measurement).
```

Actually, with kOS’s PIDLoop, the second version, Version(B), works a bit better and should be preferred. The reason is that when calcualting the D term, **PIDLoop** uses the change in the raw measure, not the error of the the measure, to calculate the rate of change of the value. This becomes relevant when your script suddenly changes its mind what the target value is supposed to be. If you change your mind when using Version(B) above, by saying `Set MyPid:SETPOINT to newValue.`, then the PIDLoop is aware that the D value didn’t actually suddenly change to an enormously large number, because it measures the change in raw value not the change in error. If using Version(A), the PIDLoop would think there has been a huge sudden large change all at once, and thus the D term calculation would take that to mean it needs to violently counteract that change. Using Version(B) with kOS’s PIDLoop allows it to respond to the change less violently because it knows the actual raw value didn’t suddenly jump - just the desired target value did.

### Structure

*structure* PIDLoop  
| Suffix | Type | Description |
|----|----|----|
| **LASTSAMPLETIME** | **Scalar** | decimal value of the last sample time |
| **KP** | **Scalar** | The proportional gain factor |
| **KI** | **Scalar** | The integral gain factor |
| **KD** | **Scalar** | The derivative gain factor |
| **INPUT** | **Scalar** | The most recent input value |
| **SETPOINT** | **Scalar** | The current setpoint |
| **ERROR** | **Scalar** | The most recent error value |
| **OUTPUT** | **Scalar** | The most recent output value |
| **MAXOUTPUT** | **Scalar** | The maximum output value |
| **MINOUTPUT** | **Scalar** | The maximum output value |
| **EPSILON** | **Scalar** | The “don’t care” tolerance of error |
| **IGNOREERROR** | **Scalar** | Alias for **EPSILON**. |
| **ERRORSUM** | **Scalar** | The time weighted sum of error |
| **PTERM** | **Scalar** | The proportional component of output |
| **ITERM** | **Scalar** | The integral component of output |
| **DTERM** | **Scalar** | The derivative component of output |
| **CHANGERATE** | **Scalar** (/s) | The most recent input rate of change |
| **RESET** | none | Reset the integral and derivative components |
| **UPDATE(time, input)** | **Scalar** | Returns output based on time and input |

<!-- -->

PIDLoop:LASTSAMPLETIME  
Type  
**Scalar**

Access  
Get only

The value representing the time of the last sample. This value is equal to the time parameter of the `UPDATE` method.

<!-- -->

PIDLoop:KP  
Type  
**Scalar**

Access  
Get/Set

The proportional gain factor.

<!-- -->

PIDLoop:KI  
Type  
**Scalar**

Access  
Get/Set

The integral gain factor.

<!-- -->

PIDLoop:KD  
Type  
**Scalar**

Access  
Get/Set

The derivative gain factor.

<!-- -->

PIDLoop:INPUT  
Type  
**Scalar**

Access  
Get only

The value representing the input of the last sample. This value is equal to the input parameter of the `UPDATE` method.

<!-- -->

PIDLoop:SETPOINT  
Type  
**Scalar**

Access  
Get/Set

The current setpoint. This is the value to which input is compared when `UPDATE` is called. It may not be synced with the last sample.

It is desirable to use `SETPOINT` for the **reasons described above**.

<!-- -->

PIDLoop:ERROR  
Type  
**Scalar**

Access  
Get only

The calculated error from the last sample (setpoint - input).

<!-- -->

PIDLoop:OUTPUT  
Type  
**Scalar**

Access  
Get only

The calculated output from the last sample.

<!-- -->

PIDLoop:MAXOUTPUT  
Type  
**Scalar**

Access  
Get/Set

The current maximum output value. This value also helps with regulating integral wind up mitigation.

<!-- -->

PIDLoop:MINOUTPUT  
Type  
**Scalar**

Access  
Get/Set

The current minimum output value. This value also helps with regulating integral wind up mitigation.

<!-- -->

PIDLoop:EPSILON  
Type  
**Scalar**

Access  
Get/Set

Default = 0.

The size of the “don’t care” tolerance window of the error measurement.

When the error measurement (difference between input and setpoint) is smaller than this number, then this PID loop will simply *pretend* the error is actually zero and react accordingly (it won’t output any control deflection to bother correcting the error until after it’s bigger than epsilon.) This can be handy when you want a null zone in the input measure. (This is different from having a null zone in the output, as in having a lever that can’t do anything unless it’s moved far enough. This is more of a null zone on the input measurement.)

(In the PIDLoops that are contained internally within the **SteeringManager** that `lock steering` uses, they use this epsilon to try to reduce the use of RCS propellant that comes from wiggling the controls unnecessarily.)

Because the PIDloop will pretend any error smaller than epsilon is zero, it also will not incur any “integral windup” for that error.

<!-- -->

PIDLoop:IGNOREERROR  
Type  
**Scalar**

Access  
Get/Set

This is just an alias that is the same thing as `EPSILON`.

<!-- -->

PIDLoop:ERRORSUM  
Type  
**Scalar**

Access  
Get only

The value representing the time weighted sum of all errrors. It will be equal to `ITERM` / `KI`. This value is adjusted by the integral windup mitigation logic.

<!-- -->

PIDLoop:PTERM  
Type  
**Scalar**

Access  
Get only

The value representing the proportional component of `OUTPUT`.

<!-- -->

PIDLoop:ITERM  
Type  
**Scalar**

Access  
Get only

The value representing the integral component of `OUTPUT`. This value is adjusted by the integral windup mitigation logic.

<!-- -->

PIDLoop:DTERM  
Type  
**Scalar**

Access  
Get only

The value representing the derivative component of `OUTPUT`.

<!-- -->

PIDLoop:CHANGERATE  
Type  
**Scalar**

Access  
Get only

The rate of change of the `INPUT` during the last sample. It will be equal to (input - last input) / (change in time).

<!-- -->

PIDLoop:RESET()  
Returns  
none

Call this method to clear the `ERRORSUM`, `ITERM`, and `LASTSAMPLETIME` components of the PID calculation.

<!-- -->

PIDLoop:UPDATE(time, input)  
Parameters  
- **time** – (**Scalar**) the decimal time in seconds

- **input** – (**Scalar**) the input variable to compare to the setpoint

Returns  
**Scalar** representing the calculated output

Upon calling this method, the PIDLoop will calculate the output based on this this basic framework (see below for detailed derivation): output = error \* kp + errorsum \* ki + (change in input) / (change in time) \* kd. This method is usually called with the current time in seconds (TIME:SECONDS), however it may be called using whatever rate measurement you prefer. Windup mitigation is included, based on `MAXOUTPUT` and `MINOUTPUT`. Both integral components and derivative components are guarded against a change in time greater than 1s, and will not be calculated on the first iteration.

### PIDLoop Update Derivation

The internal update method of the **PIDLoop** structure is the equivalent of the following in kerboscript

``` kerboscript
// assume that the terms LastInput, LastSampleTime, ErrorSum, Kp, Ki, Kd, Setpoint, MinOutput, MaxOutput, and Epsilon are previously defined
declare function Update {
    declare parameter sampleTime, input.
    set Error to Setpoint - input.
    if Error > -Epsilon and Error < Epsilon {
      set Error to 0. // pretend there is no error.
      set input to Setpoint. // pretend there is no error.
    }
    set PTerm to error * Kp.
    set ITerm to 0.
    set DTerm to 0.
    if (LastSampleTime < sampleTime) {
        set dt to sampleTime - LastSampleTime.
        // only calculate integral and derivative if their gain is not 0.
        if Ki <> 0 {
            set ITerm to (ErrorSum + Error * dt) * Ki.
        }
        set ChangeRate to (input - LastInput) / dt.
        if Kd <> 0 {
            set DTerm to -ChangeRate * Kd.
        }
    }
    set Output to pTerm + iTerm + dTerm.
    // if the output goes beyond the max/min limits, reset it and adjust ITerm.
    if Output > MaxOutput {
        set Output to MaxOutput.
        // adjust the value of ITerm as well to prevent the value
        // from winding up out of control.
        if (Ki <> 0) and (LastSampleTime < sampleTime) {
            set ITerm to Output - min(Pterm + DTerm, MaxOutput).
        }
    }
    else if Output < MinOutput {
        set Output to MinOutput.
        // adjust the value of ITerm as well to prevent the value
        // from winding up out of control.
        if (Ki <> 0) and (LastSampleTime < sampleTime) {
            set ITerm to Output - max(Pterm + DTerm, MinOutput).
        }
    }
    set LastSampleTime to sampleTime.
    set LastInput to input.
    if Ki <> 0 set ErrorSum to ITerm / Ki.
    else set ErrorSum to 0.
    return Output.
}
```


## Resource Transfer

Usage is covered elsewhere \<../commands/resource_transfer.html\>\`\_\_

### Structure

*structure* ResourceTransfer  
| Suffix | Type (units) | Access | Description |
|----|----|----|----|
| **STATUS** | **String** | Get only | The **String** status of the transfer (eg “Inactive”, “Transferring”, “Failed”, “Finished”) |
| **MESSAGE** | **String** | Get only | A message about the current status |
| **GOAL** | **Scalar** | Get only | This is how much of the resource will be transferred. |
| **TRANSFERRED** | **Scalar** | Get only | This is how much of the resource has been transferred. |
| **RESOURCE** | **String** | Get only | The name of the resource (eg oxidizer, liquidfuel) |
| **ACTIVE** | **Boolean** | Get / Set | Setting this value will either start, pause or restart a transfer. Default is false. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

RESOURCETRANSFER:STATUS  
Access  
Get only

Type  
**String**

This enumerated type shows the status of the transfer. the possible values are:

- Inactive (default)  
  - Transfer is stopped

- Finished  
  - Transfer has reached its goal

- Failed  
  - There was an error in the transfer, see `MESSAGE` for details

- Transferring  
  - The transfer is in progress.

<!-- -->

RESOURCETRANSFER:MESSAGE  
Access  
Get only

Type  
**String**

This shows the detail related to `STATUS`

<!-- -->

RESOURCETRANSFER:GOAL  
Access  
Get only

Type  
**Scalar**

If you specified an amount to transfer in your transfer request, it will be shown here. If you did not, this will return the sentinel value -1.

<!-- -->

RESOURCETRANSFER:TRANSFERRED  
Access  
Get only

Type  
**Scalar**

Returns the amount of the specified resource that has been transferred by this resource transfer.

<!-- -->

RESOURCETRANSFER:RESOURCE  
Access  
Get only

Type  
**String**

The name of the resource that will be transferred. (eg, oxidizer, liquidfuel)

<!-- -->

RESOURCETRANSFER:ACTIVE  
Access  
Get / Set

Type  
**Boolean**

When getting, this suffix is simply a shortcut to tell you if `STATUS` is Transferring. Setting true will change the status of the transfer to Transferring, setting false will change status to inactive.


## SteeringManager

See **the cooked control tuning explanation** for information to help with tuning the steering manager. It’s important to read that section first to understand which setting below is affecting which portion of the steering system.

The SteeringManager is a bound variable, not a suffix to a specific vessel. This prevents access to the SteeringManager of other vessels. You can access the steering manager as shown below:

``` kerboscript
// Display the ship facing, target facing, and world coordinates vectors.
SET STEERINGMANAGER:SHOWFACINGVECTORS TO TRUE.

// Change the torque calculation to multiply the available torque by 1.5.
SET STEERINGMANAGER:ROLLTORQUEFACTOR TO 1.5.
```

*structure* SteeringManager  
| Suffix | Type | Description |
|----|----|----|
| **PITCHPID** | **PIDLoop** | The PIDLoop for the pitch **rotational velocity PID**. |
| **YAWPID** | **PIDLoop** | The PIDLoop for the yaw **rotational velocity PID**. |
| **ROLLPID** | **PIDLoop** | The PIDLoop for the roll **rotational velocity PID**. |
| **ENABLED** | **Boolean** | Returns true if the SteeringManager is currently controlling the vessel |
| **TARGET** | **Direction** | The direction that the vessel is currently steering towards |
| **RESETPIDS()** | none | Called to call RESET on all steering PID loops. |
| **RESETTODEFAULT()** | none | Called to reset all steering tuning parameters. |
| **SHOWFACINGVECTORS** | **Boolean** | Enable/disable display of ship facing, target, and world coordinates vectors. |
| **SHOWANGULARVECTORS** | **Boolean** | Enable/disable display of angular rotation vectors |
| **SHOWSTEERINGSTATS** | **Boolean** | Enable/disable printing of the steering information on the terminal |
| **WRITECSVFILES** | **Boolean** | Enable/disable logging steering to csv files. |
| **PITCHTS** | **Scalar** (s) | Settling time for the pitch torque calculation. |
| **YAWTS** | **Scalar** (s) | Settling time for the yaw torque calculation. |
| **ROLLTS** | **Scalar** (s) | Settling time for the roll torque calculation. |
| **TORQUEEPSILONMIN** | **Scalar** (s) | Torque deadzone when not rotating at max rate |
| **TORQUEEPSILONMAX** | **Scalar** (s) | Torquw deadzone when rotating at max roatation rate |
| **MAXSTOPPINGTIME** | **Scalar** (s) | The maximum amount of stopping time to limit angular turn rate. |
| **ROLLCONTROLANGLERANGE** | **Scalar** (deg) | The maximum value of **ANGLEERROR** for which to control roll. |
| **ANGLEERROR** | **Scalar** (deg) | The angle between vessel:facing and target directions |
| **PITCHERROR** | **Scalar** (deg) | The angular error in the pitch direction |
| **YAWERROR** | **Scalar** (deg) | The angular error in the yaw direction |
| **ROLLERROR** | **Scalar** (deg) | The angular error in the roll direction |
| **PITCHTORQUEADJUST** | **Scalar** (kN) | Additive adjustment to pitch torque (calculated) |
| **YAWTORQUEADJUST** | **Scalar** (kN) | Additive adjustment to yaw torque (calculated) |
| **ROLLTORQUEADJUST** | **Scalar** (kN) | Additive adjustment to roll torque (calculated) |
| **PITCHTORQUEFACTOR** | **Scalar** | Multiplicative adjustment to pitch torque (calculated) |
| **YAWTORQUEFACTOR** | **Scalar** | Multiplicative adjustment to yaw torque (calculated) |
| **ROLLTORQUEFACTOR** | **Scalar** | Multiplicative adjustment to roll torque (calculated) |

Warning

New in version v0.20.1: The suffixes `SHOWRCSVECTORS` and `SHOWTHRUSTVECTORS` were deprecated with the move to using stock torque calculation with KSP 1.1.

SteeringManager:PITCHPID  
Type  
**PIDLoop**

Access  
Get only

Returns the PIDLoop object responsible for calculating the **target angular velocity** in the pitch direction. This allows direct manipulation of the gain parameters, and other components of the **PIDLoop** structure. Changing the loop’s MAXOUTPUT or MINOUTPUT values will have no effect as they are overwritten every physics frame. They are set to limit the maximum turning rate to that which can be stopped in a `MAXSTOPPINGTIME` seconds (calculated based on available torque, and the ship’s moment of inertia).

<!-- -->

SteeringManager:YAWPID  
Type  
**PIDLoop**

Access  
Get only

Returns the PIDLoop object responsible for calculating the **target angular velocity** in the yaw direction. This allows direct manipulation of the gain parameters, and other components of the **PIDLoop** structure. Changing the loop’s MAXOUTPUT or MINOUTPUT values will have no effect as they are overwritten every physics frame. They are set to limit the maximum turning rate to that which can be stopped in a `MAXSTOPPINGTIME` seconds (calculated based on available torque, and the ship’s moment of inertia).

<!-- -->

SteeringManager:ROLLPID  
Type  
**PIDLoop**

Access  
Get only

Returns the PIDLoop object responsible for calculating the **target angular velocity** in the roll direction. This allows direct manipulation of the gain parameters, and other components of the **PIDLoop** structure. Changing the loop’s MAXOUTPUT or MINOUTPUT values will have no effect as they are overwritten every physics frame. They are set to limit the maximum turning rate to that which can be stopped in a `MAXSTOPPINGTIME` seconds (calculated based on available torque, and the ship’s moment of inertia).

Note

The SteeringManager will ignore the roll component of steering until after both the pitch and yaw components are close to being correct. In other words it will try to point the nose of the craft in the right direction first, before it makes any attempt to roll the craft into the right orientation. As long as the pitch or yaw is still far off from the target aim, this PIDloop won’t be getting used at all.

<!-- -->

SteeringManager:ENABLED  
Type  
**Boolean**

Access  
Get only

Returns true if the SteeringManager is currently controlling the vessel steering.

<!-- -->

SteeringManager:TARGET  
Type  
**Direction**

Access  
Get only

Returns direction that the is currently being targeted. If steering is locked to a vector, this will return the calculated direction in which kOS chose an arbitrary roll to go with the vector. If steering is locked to “kill”, this will return the vessel’s last facing direction.

<!-- -->

SteeringManager:RESETPIDS()  
Returns  
none

Resets the integral sum to zero for all six steering PID Loops.

<!-- -->

SteeringManager:RESETTODEFAULT()  
Returns  
none

Resets the various tuning parameters of the **SteeringManager** to their default values as if the ship had just been loaded. This internally will also call **SteeringManager:RESETPIDS**.

<!-- -->

SteeringManager:SHOWFACINGVECTORS  
Type  
**Boolean**

Access  
Get/Set

Setting this suffix to true will cause the steering manager to display graphical vectors (see **VecDraw**) representing the forward, top, and starboard of the facing direction, as well as the world x, y, and z axis orientation (centered on the vessel). Setting to false will hide the vectors, as will disabling locked steering.

<!-- -->

SteeringManager:SHOWANGULARVECTORS  
Type  
**Boolean**

Access  
Get/Set

Setting this suffix to true will cause the steering manager to display graphical vectors (see **VecDraw**) representing the current and target angular velocities in the pitch, yaw, and roll directions. Setting to false will hide the vectors, as will disabling locked steering.

<!-- -->

SteeringManager:SHOWSTEERINGSTATS  
Type  
**Boolean**

Access  
Get/Set

Setting this suffix to true will cause the steering manager to clear the terminal screen and print steering data each update.

<!-- -->

SteeringManager:WRITECSVFILES  
Type  
**Boolean**

Access  
Get/Set

Setting this suffix to true will cause the steering manager log the data from all 6 PIDLoops calculating target angular velocity and target torque. The files are stored in the \[KSP Root\]GameDatakOSPluginsPluginDatakOS folder, with one file per loop and a new file created for each new manager instance (i.e. every launch, every revert, and every vessel load). These files can grow quite large, and add up quickly, so it is recommended to only set this value to true for testing or debugging and not normal operation.

<!-- -->

SteeringManager:PITCHTS  
Type  
**Scalar**

Access  
Get/Set

Represents the settling time for the **PID calculating pitch torque based on target angular velocity**. The proportional and integral gain is calculated based on the settling time and the moment of inertia in the pitch direction. Ki = (moment of inertia) \* (4 / (settling time)) ^ 2. Kp = 2 \* sqrt((moment of inertia) \* Ki).

<!-- -->

SteeringManager:YAWTS  
Type  
**Scalar**

Access  
Get/Set

Represents the settling time for the **PID calculating yaw torque based on target angular velocity**. The proportional and integral gain is calculated based on the settling time and the moment of inertia in the yaw direction. Ki = (moment of inertia) \* (4 / (settling time)) ^ 2. Kp = 2 \* sqrt((moment of inertia) \* Ki).

<!-- -->

SteeringManager:ROLLTS  
Type  
**Scalar**

Access  
Get/Set

Represents the settling time for the **PID calculating roll torque based on target angular velocity**. The proportional and integral gain is calculated based on the settling time and the moment of inertia in the roll direction. Ki = (moment of inertia) \* (4 / (settling time)) ^ 2. Kp = 2 \* sqrt((moment of inertia) \* Ki).

<!-- -->

SteeringManager:TORQUEEPSILONMIN  
Type  
**Scalar**

Access  
Get/Set

DEFAULT VALUE: 0.0002

Tweaking this value can help make the controls stop wiggling so fast.

You cannot set this value higher than **SteeringManager:TORQUEEPSILONMAX**. If you attempt to do so, then **SteeringManager:TORQUEEPSILONMAX** will be increased to match the value just set **SteeringManager:TORQUEEPSILONMIN** to.

To see how to use this value, look at the description of **SteeringManager:TORQUEEPSILONMAX** below, which has the full documentation about how these two values, Min and Max, work together.

<!-- -->

SteeringManager:TORQUEEPSILONMAX  
Type  
**Scalar**

Access  
Get/Set

DEFAULT VALUE: 0.001

Tweaking this value can help make the controls stop wiggling so fast. If you have problems wasting too much RCS propellant because kOS “cares too much” about getting the rotation rate exactly right and is wiggling the controls unnecessarily when rotating toward a new direction, setting thie value a bit higher can help.

You cannot set this value lower than **SteeringManager:TORQUEEPSILONMIN**. If you attempt to do so, then **SteeringManager:TORQUEEPSILONMIN** will be decreased to match the value just set **SteeringManager:TORQUEEPSILONMAX** to.

**HOW IT WORKS:**

If the error in the desired rotation rate is smaller than the current epsilon, then the PID that calculates desired torque will ignore that error and not bother correcting it until it gets bigger. The actual epsilon value used in the steering manager’s internal PID controller is always something between **SteeringManager:TORQUEEPSILONMIN**. and **SteeringManager:TORQUEEPSILONMAX**. It varies between these two values depending on whether the vessel is currently rotating at near the maximum rotation rate the SteeringManager allows (as determined by **SteeringManager:MAXSTOPPINGTIME**) or whether it’s quite far from its maximum rotation rate. **SteeringManager:TORQUEEPSILONMAX** is used when the vessel is at it’s maximum rotation rate (i.e. it’s coasting around to a new orientation and shouldn’t pointlessly spend RCS fuel trying to hold that angular velocity precisely). **SteeringManager:TORQUEEPSILONMIN** is used when the vessel is not trying to rotate at all and is supposed to be using the steering just to hold the aim at a standstill. In between these two states, it uses a value partway between the two, linearly interpolated between them.

If you desire a constant epsilon, set both the min and max values to the same value.

> \*\* MIN VESSEL CAPABILITY: \*\*
>
> Warning: Setting `SteeringManager:ROTATIONEPSILONMAX` too large can make the SteeringManager fail to try turning the craft at all. Use this formula to decide what is probably the maximum safe value you can set it to without it causing this problem:
>
> Let \\\omega = \text{rotational acceleration the vessel is capable of, expressed in} \frac{\text{degrees}}{\text{second}^2}\\
>
> Then \\\epsilon\\, the maximum safe `RotationEpsilonMax` to pick, is:
>
> \\\epsilon = \omega \cdot {MAXSTOPPINGTIME}\\ Where MAXSTOPPINGTIME is **SteeringManager:MAXSTOPPINGTIME**

SteeringManager:MAXSTOPPINGTIME  
Type  
**Scalar** (s)

Access  
Get/Set

This value is used to limit the turning rate when **calculating target angular velocity**. The ship will not turn faster than what it can stop in this amount of time. The maximum angular velocity about each axis is calculated as: (max angular velocity) = MAXSTOPPINGTIME \* (available torque) / (moment of inertia).

Note

This setting affects all three of the **rotational velocity PID’s** at once (pitch, yaw, and roll), rather than affecting the three axes individually one at a time.

<!-- -->

SteeringManager:ROLLCONTROLANGLERANGE  
Type  
**Scalar** (deg)

Access  
Get/Set

The maximum value of **ANGLEERROR** for which kOS will attempt to respond to error along the roll axis. If this is set to 5 (the default value), the facing direction will need to be within 5 degrees of the target direction before it actually attempts to roll the ship. Setting the value to 180 will effectivelly allow roll control at any error amount. When **ANGLEERROR** is greater than this value, kOS will only attempt to kill all roll angular velocity. The value is clamped between 180 and 1e-16.

<!-- -->

SteeringManager:ANGLEERROR  
Type  
**Scalar** (deg)

Access  
Get only

The angle between the ship’s facing direction forward vector and the target direction’s forward. This is the combined pitch and yaw error.

<!-- -->

SteeringManager:PITCHERROR  
Type  
**Scalar** (deg)

Access  
Get only

The pitch angle between the ship’s facing direction and the target direction.

<!-- -->

SteeringManager:YAWERROR  
Type  
**Scalar** (deg)

Access  
Get only

The yaw angle between the ship’s facing direction and the target direction.

<!-- -->

SteeringManager:ROLLERROR  
Type  
**Scalar** (deg)

Access  
Get only

The roll angle between the ship’s facing direction and the target direction.

<!-- -->

SteeringManager:PITCHTORQUEADJUST  
Type  
**Scalar** (kNm)

Access  
Get/Set

You can set this value to provide an additive bias to the calculated available pitch torque used in the pitch **torque PID**. (available torque) = ((calculated torque) + PITCHTORQUEADJUST) \* PITCHTORQUEFACTOR.

<!-- -->

SteeringManager:YAWTORQUEADJUST  
Type  
**Scalar** (kNm)

Access  
Get/Set

You can set this value to provide an additive bias to the calculated available yaw torque used in the yaw **torque PID**. (available torque) = ((calculated torque) + YAWTORQUEADJUST) \* YAWTORQUEFACTOR.

<!-- -->

SteeringManager:ROLLTORQUEADJUST  
Type  
**Scalar** (kNm)

Access  
Get/Set

You can set this value to provide an additive bias to the calculated available roll torque used in the roll **torque PID**. (available torque) = ((calculated torque) + ROLLTORQUEADJUST) \* ROLLTORQUEFACTOR.

<!-- -->

SteeringManager:PITCHTORQUEFACTOR  
Type  
**Scalar** (kNm)

Access  
Get/Set

You can set this value to provide an multiplicative factor bias to the calculated available pitch torque used in the **torque PID**. (available torque) = ((calculated torque) + PITCHTORQUEADJUST) \* PITCHTORQUEFACTOR.

<!-- -->

SteeringManager:YAWTORQUEFACTOR  
Type  
**Scalar** (kNm)

Access  
Get/Set

You can set this value to provide an multiplicative factor bias to the calculated available yaw torque used in the **torque PID**. (available torque) = ((calculated torque) + YAWTORQUEADJUST) \* YAWTORQUEFACTOR.

<!-- -->

SteeringManager:ROLLTORQUEFACTOR  
Type  
**Scalar** (kNm)

Access  
Get/Set

You can set this value to provide an multiplicative factor bias to the calculated available roll torque used in the **torque PID**. (available torque) = ((calculated torque) + ROLLTORQUEADJUST) \* ROLLTORQUEFACTOR.


## String

A **String** is an immutable sequence of characters in kOS.

### Creating strings

Unlike other structures, strings are created with a special syntax:

``` kerboscript
// Create a new string
SET s TO "Hello, Strings!".
```

Strings are immutable. This means, once a string has been created, it can not be directly modified. However, new strings can be created out of existing strings. For example:

``` kerboscript
// Create a new string with "Hello" replaced with "Goodbye"
SET s TO "Hello, Strings!".
SET t TO s:REPLACE("Hello", "Goodbye").
```

### ACCESSING INDIVIDUAL CHARACTERS

There’s two main ways to access the individual characters of a string - using an iterator or using index numbers:

#### Using an Iterator (FOR)

Strings can be treated a little bit like iterable lists of characters. This allows them to be used in FOR loops as in the example below:

``` kerboscript
LOCAL str is "abcde".

FOR c IN str {
  PRINT c.  // prints "a" the first time, then "b", etc.
}
```

The reason you can use Strings with the FOR loop like this is because you can obatain an **Iterator** of a string with the `ITERATOR` suffix mentioned below. (Any type that implements the ITERATOR suffix can do this.)

#### Using an Index ( \[i\] )

Strings can also be treated a little bit like lists in that they allow you to use the square-brackets operator \[..\`\]\` to choose one character by its index number (numbers start counting at zero). Here’s an example that does the same thing as the FOR loop above, but using index notation:

``` kerboscript
LOCAL str is "abcde".
local index is 0.
until index = str:LENGTH {
  print str[index].
  set index to index + 1.
}
```

Be aware that despite being able to read the characters this way, you cannot set them this way. The following will give an error:

``` kerboscript
LOCAL str is "abcde".

// The following line gives an error because you can't
// change the characters inside a string:
set str[0] to "X".
```

### Boolean Operators

#### Equality

Using the `=` and `<>` operators, two strings are equal if and only if they are the same length and have letters that differ only in capitalization (`a` and `A` are considered the same letter for this test).

#### Ordering

Using the `<`, `>`, `<=`, and `>=` operators, one string is considered to be less than the other if it is alphabetically sooner according to the ordering of its Unicode mapping, with the exception that capitalization is ingored (`a` and `A` are considered the same letter). Starting from the lefthand side of the two strings, the characters are compered one at a time until the first difference is found, and that first difference decides the ordering. If one of the strings is shorter length than the other, and the characters are all equal up until one of the two strings runs out of characters, then the shorter string will be considered “less than” the longer one.

##### Mixtures of strings and non-strings

If you attempt to compare two things only one of which is a string and the other is not, then the non-string will be converted into a string first, (Giving the same string as its :TOSTRING suffix would give), and the two will be compared as strings. Example:

``` kerboscript
print (1234 < 99).    // prints "False"
print ("1234" < 99).  // prints "True"
```

In the first example, both sides of the `<` operator are **scalars**, so the comparison is done numerically, and 1234 is much bigger than 99.

In the second example, one side of the `<` operator is a string, so the other side is converted from the **scalar** `99` into the **string** `"99"` to perform the comparison, and then the string comparison looks one character at a time and notices that “1” is less than “9” and calls “1234” the lesser value.

#### CASE SENSITIVIY

NOTE: All string comparisons for equality and ordering, all substring matches, all pattern matches, and all string searches, are currently case **in** sensive, meaning that for example the letter “A” and the letter “a” are indistinguishable. There are future plans to add mechanisms that will let you choose case-sensitivity when you prefer.

At the moment the only way to force a case-sensitive comparison is to look at the characters one at a time and obtain their numerical ordinal Unicode value with the **unchar(a)** function.

### Structure

*structure* String  
| Suffix | Type | Description |
|----|----|----|
| **CONTAINS(string)** | **Boolean** | True if the given string is contained within this string |
| **ENDSWITH(string)** | **Boolean** | True if this string ends with the given string |
| **FIND(string)** | **Scalar** | Returns the index of the first occurrence of the given string in this string (starting from 0) |
| **FINDAT(string, startAt)** | **Scalar** | Returns the index of the first occurrence of the given string in this string (starting from startAt) |
| **FINDLAST(string)** | **Scalar** | Returns the index of the last occurrence of the given string in this string (starting from 0) |
| **FINDLASTAT(string, startAt)** | **Scalar** | Returns the index of the last occurrence of the given string in this string (starting from startAt) |
| **INDEXOF(string)** | **Scalar** | Alias for FIND(string) |
| **INSERT(index, string)** | **String** | Returns a new string with the given string inserted at the given index into this string |
| **ITERATOR** | **Iterator** | generates an iterator object the elements |
| **LASTINDEXOF(string)** | **Scalar** | Alias for FINDLAST(string) |
| **LENGTH** | **Scalar** | Number of characters in the string |
| **MATCHESPATTERN(pattern)** | **Boolean** | Tests whether the string matches the given regex pattern. |
| **PADLEFT(width)** | **String** | Returns a new right-aligned version of this string padded to the given width by spaces |
| **PADRIGHT(width)** | **String** | Returns a new left-aligned version of this string padded to the given width by spaces |
| **REMOVE(index,count)** | **String** | Returns a new string out of this string with the given count of characters removed starting at the given index |
| **REPLACE(oldString, newString)** | **String** | Returns a new string out of this string with any occurrences of oldString replaced with newString |
| **SPLIT(separator)** | **String** | Breaks this string up into a list of smaller strings on each occurrence of the given separator |
| **STARTSWITH(string)** | **Boolean** | True if this string starts with the given string |
| **SUBSTRING(start, count)** | **String** | Returns a new string with the given count of characters from this string starting from the given start position |
| **TOLOWER** | **String** | Returns a new string with all characters in this string replaced with their lower case versions |
| **TOUPPER** | **String** | Returns a new string with all characters in this string replaced with their upper case versions |
| **TRIM** | **String** | returns a new string with no leading or trailing whitespace |
| **TRIMEND** | **String** | returns a new string with no trailing whitespace |
| **TRIMSTART** | **String** | returns a new string with no leading whitespace |
| **TONUMBER(defaultIfError)** | **Scalar** | Parse the string into a number that can be used for mathematics. |
| **TOSCALAR(defaultIfError)** | **Scalar** | Alias for **TONUMBER** |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

String:CONTAINS(string)  
Parameters  
- **string** – **String** to look for

Return type  
**Boolean**

True if the given string is contained within this string.

<!-- -->

String:ENDSWITH(string)  
Parameters  
- **string** – **String** to look for

Return type  
**Boolean**

True if this string ends with the given string.

<!-- -->

String:FIND(string)  
Parameters  
- **string** – **String** to look for

Return type  
**String**

Returns the index of the first occurrence of the given string in this string (starting from 0).

If the `string` passed in is not found, this returns -1.

If the `string` passed in is the empty string `""`, this always claims to have successfully “found” that empty string at the start of the search.

<!-- -->

String:FINDAT(string, startAt)  
Parameters  
- **string** – **String** to look for

- **startAt** – **Scalar** (integer) index to start searching at

Return type  
**String**

Returns the index of the first occurrence of the given string in this string (starting from startAt).

If the `string` passed in is not found, this returns -1.

If the `string` passed in is the empty string `""`, this always claims to have successfully “found” that empty string at the start of the search.

<!-- -->

String:FINDLAST(string)  
Parameters  
- **string** – **String** to look for

Return type  
**String**

Returns the index of the last occurrence of the given string in this string (starting from 0)

If the `string` passed in is not found, this returns -1.

If the `string` passed in is the empty string `""`, this always claims to have successfully “found” that empty string at the beginning of the search.

<!-- -->

String:FINDLASTAT(string, startAt)  
Parameters  
- **string** – **String** to look for

- **startAt** – **Scalar** (integer) index to start searching at

Return type  
**String**

Returns the index of the last occurrence of the given string in this string (starting from startAt)

If the `string` passed in is not found, this returns -1.

If the `string` passed in is the empty string `""`, this always claims to have successfully “found” that empty string at the beginning of the search.

<!-- -->

String:INDEXOF(string)  
Alias for FIND(string)

<!-- -->

String:INSERT(index, string)  
Parameters  
- **index** – **Scalar** (integer) index to add the string at

- **string** – **String** to insert

Return type  
**String**

Returns a new string with the given string inserted at the given index into this string

<!-- -->

String:ITERATOR  
Type  
**Iterator**

Access  
Get only

An alternate means of iterating over a string’s characters (See: **Iterator**).

For most programs you won’t have to use this directly. It’s just what enables you to use a string with a FOR loop to get access to its characters one at a time.

<!-- -->

String:LASTINDEXOF(string)  
Alias for FINDLAST(string)

<!-- -->

String:LENGTH  
Type  
**Scalar** (integer)

Access  
Get only

Number of characters in the string

<!-- -->

String:MATCHESPATTERN(pattern)  
Parameters  
- **pattern** – **String** pattern to be matched against the string

Return type  
**Boolean**

True if the string matches the given pattern (regular expression). The match is not anchored to neither the start nor the end of the string. That means that pattern `"foo"` will match `"foobar"`, `"barfoo"` and `"barfoobar"` too. If you want to match from the start, you have to explicitly specify the start of the string in the pattern, i.e. for example to match strings starting with `"foo"` you need to use the pattern `"^foo"` (or equivalently `"^foo.*"` or even `"^foo.*$"`).

Regular expressions are beyond the scope of this documentation. For reference see **Regular Expression Language - Quick Reference**.

<!-- -->

String:PADLEFT(width)  
Parameters  
- **width** – **Scalar** (integer) number of characters the resulting string will contain

Return type  
**String**

Returns a new right-aligned version of this string padded to the given width by spaces.

<!-- -->

String:PADRIGHT(width)  
Parameters  
- **width** – **Scalar** (integer) number of characters the resulting string will contain

Return type  
**String**

Returns a new left-aligned version of this string padded to the given width by spaces.

<!-- -->

String:REMOVE(index,count)  
Parameters  
- **index** – **Scalar** (integer) position of the string from which characters will be removed from the resulting string

- **count** – **Scalar** (integer) number of characters that will be removing from the resulting string

Return type  
**String**

Returns a new string out of this string with the given count of characters removed starting at the given index.

<!-- -->

String:REPLACE(oldString,newString)  
Parameters  
- **oldString** – **String** to search for

- **newString** – **String** that all occurances of oldString will be replaced with

Return type  
**String**

Returns a new string out of this string with any occurrences of oldString replaced with newString.

<!-- -->

String:SPLIT(separator)  
Parameters  
- **separator** – **String** delimiter on which this string will be split

Returns  
**List**

Breaks this string up into a list of smaller strings on each occurrence of the given separator. This will return a list of strings, none of which will contain the separator character(s).

<!-- -->

String:STARTSWITH(string)  
Parameters  
- **string** – **String** to look for

Return type  
**Boolean**

True if this string starts with the given string .

<!-- -->

String:SUBSTRING(start,count)  
Parameters  
- **start** – **Scalar** (integer) starting index (from zero)

- **count** – **Scalar** (integer) resulting length of returned **String**

Returns  
**String**

Returns a new string with the given count of characters from this string starting from the given start position.

<!-- -->

String:TOLOWER  
Type  
**String**

Access  
Get only

Returns a new string with all characters in this string replaced with their lower case versions

<!-- -->

String:TOUPPER  
Type  
**String**

Access  
Get only

Returns a new string with all characters in this string replaced with their upper case versions

<!-- -->

String:TRIM  
Type  
**String**

Access  
Get only

returns a new string with no leading or trailing whitespace

<!-- -->

String:TRIMEND  
Type  
**String**

Access  
Get only

returns a new string with no trailing whitespace

<!-- -->

String:TRIMSTART  
Type  
**String**

Access  
Get only

returns a new string with no leading whitespace

<!-- -->

String:TONUMBER(defaultIfError)  
Parameters  
- **defaultIfError** – (optional argument) **Scalar** to return as a default value if the string format is in error.

Returns  
**Scalar**

Returns the numeric version of the string, as a number that can be used for mathematics or anywhere a **Scalar** is expected. If the string is not in a format that kOS is able to convert into a number, then the value `defaultIfError` is returned instead. You can use this to either select a sane default, or to deliberately select a value you never expect to get in normal circumstances so you can use it as a test to see if the string was formatted well.

The argument `defaultIfError` is optional. If it is left off, then when there is a problem in the format of the string, you will get an error that stops the script instead of returning a value.

The valid understood format allows an optional leading sign, a decimal point with fractional part, and scientific notation using “e” as in “1.23e3” for “1230” or “1.23e-3” for “0.00123”.

You may also include optional underscores in the string to help space groups of digits, and they will be ignored. (For example you may write “one thousand” as “1_000” instead of as “1000” if you like”.)

Example - using with math:

``` kerboscript
set str to "16.8".
print "half of " + str + " is " + str:tonumber() / 2.
half of 16.8 is 8.4
```

Example - checking for bad values by using defaultIfError:

``` kerboscript
set str to "Garbage 123 that is not a proper number".
set val to str:tonumber(-9999).
if val = -9999 {
  print "that string isn't a number".
} else {
  print "the string is a number: " + val.
}
```

Example - not setting a default value can throw an error:

``` kerboscript
set str to "Garbage".
set val to str:tonumber().  // the script dies with error here.
print "value is " + val. // the script never gets this far.
```

<!-- -->

String:TOSCALAR(defaultIfError)  
Alias for **String:TONUMBER(defaultIfError)**

### Access to Individual Characters

All string indexes start counting at zero. (The characters are numbered from 0 to N-1 rather than from 1 to N.)

`string[expression]`

> - operator: access the character at position ‘expression’. Any arbitrary complex expression may be used with this syntax, not just a number or variable name.

`FOR VAR IN STRING { ... }.`

> - **A type of loop** in which var iterates over all the characters of the string from 0 to LENGTH-1.

Examples:

``` kerboscript
                                                                // CORRECT OUTPUTS
SET s TO "Hello, Strings!".                                     // ---------------
PRINT "Original String:               " + s.                    // Hello, Strings!
PRINT "string[7]:                     " + s[7].                 // S
PRINT "LENGTH:                        " + s:LENGTH.             // 15
PRINT "SUBSTRING(7, 6):               " + s:SUBSTRING(7, 6).    // String
PRINT "CONTAINS(''ring''):            " + s:CONTAINS("ring").   // True
PRINT "CONTAINS(''bling''):           " + s:CONTAINS("bling").  // False
PRINT "ENDSWITH(''ings!''):           " + s:ENDSWITH("ings!").  // True
PRINT "ENDSWITH(''outs!''):           " + s:ENDSWITH("outs").   // False
PRINT "FIND(''l''):                   " + s:FIND("l").          // 2
PRINT "FINDLAST(''l''):               " + s:FINDLAST("l").      // 3
PRINT "FINDAT(''l'', 0):              " + s:FINDAT("l", 0).     // 2
PRINT "FINDAT(''l'', 3):              " + s:FINDAT("l", 3).     // 3
PRINT "FINDLASTAT(''l'', 9):          " + s:FINDLASTAT("l", 9). // 3
PRINT "FINDLASTAT(''l'', 2):          " + s:FINDLASTAT("l", 2). // 2
PRINT "INSERT(7, ''Big ''):           " + s:INSERT(7, "Big ").  // Hello, Big Strings!

PRINT " ".
PRINT "                               |------ 18 ------|".
PRINT "PADLEFT(18):                   " + s:PADLEFT(18).        //    Hello, Strings!
PRINT "PADRIGHT(18):                  " + s:PADRIGHT(18).       // Hello, Strings!
PRINT " ".

PRINT "REMOVE(1, 3):                  " + s:REMOVE(1, 3).               // Ho, Strings!
PRINT "REPLACE(''Hell'', ''Heaven''): " + s:REPLACE("Hell", "Heaven").  // Heaveno, Strings!
PRINT "STARTSWITH(''Hell''):          " + s:STARTSWITH("Hell").         // True
PRINT "STARTSWITH(''Heaven''):        " + s:STARTSWITH("Heaven").       // False
PRINT "TOUPPER:                       " + s:TOUPPER().                  // HELLO, STRINGS!
PRINT "TOLOWER:                       " + s:TOLOWER().                  // hello, strings!

PRINT " ".
PRINT "''  Hello!  '':TRIM():         " + "  Hello!  ":TRIM().          // Hello!
PRINT "''  Hello!  '':TRIMSTART():    " + "  Hello!  ":TRIMSTART().     // Hello!
PRINT "''  Hello!  '':TRIMEND():      " + "  Hello!  ":TRIMEND().       //   Hello!

PRINT " ".
PRINT "Chained: " + "Hello!":SUBSTRING(0, 4):TOUPPER():REPLACE("ELL", "ELEPHANT").  // HELEPHANT
```


## Terminal

The TERMINAL identifier refers to a special structure that lets you access some of the information about the screen you are running on.

### Structure

*structure* Terminal  
| Suffix | Type | Get/Set | Description |
|----|----|----|----|
| **WIDTH** | **Scalar** | get and set | Terminal width in characters. |
| **HEIGHT** | **Scalar** | get and set | Terminal height in characters. |
| **REVERSE** | **Boolean** | get and set | Determines if the screen is displayed with foreground and background colors swapped. |
| **VISUALBEEP** | **Boolean** | get and set | Turns beeps into silent visual screen flashes instead. |
| **BRIGHTNESS** | **Scalar** | get and set | Adjusts brightness slider of the terminal between 0.0 (min) and 1.0 (max). |
| **CHARWIDTH** | **Scalar** | get | Width of a character cell in pixels. Get-only because the font chooses it based on CHARHEIGHT. |
| **CHARHEIGHT** | **Scalar** | get and set | Height of a character cell in pixels. |
| **INPUT** | **TerminalInput** | get | Used to read user’s input into the terminal. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Terminal:WIDTH  
Access  
Get/Set

Type  
**Scalar**

If you read the width it will return a number of character cells wide the terminal is. If you set this value, it will cause the terminal to resize. If there’s multiple terminals connected to the same CPU part via telnet clients, then kOS will attempt to keep them all the same size, and one terminal being resized will resize them all. (caveat: Some terminal types cannot be resized from the server side, and therefore this doesn’t always work in both directions).

This setting is different per kOS CPU part. Different terminal windows can have different settings for this value.

<!-- -->

Terminal:HEIGHT  
Access  
Get/Set

Type  
**Scalar**

If you read the height it will return a number of character cells tall the terminal is. If you set this value, it will cause the terminal to resize. If there’s multiple terminals connected to the same CPU part via telnet clients, then kOS will attempt to keep them all the same size, and one terminal being resized will resize them all. (caveat: Some terminal types cannot be resized from the server side, and therefore this doesn’t always work in both directions).

This setting is different per kOS CPU part. Different terminal windows can have different settings for this value.

<!-- -->

Terminal:REVERSE  
Access  
Get/Set

Type  
**Boolean**

If true, then the terminal window is currently set to show the whole screen in reversed color - swapping the background and foreground colors. Both the telnet terminals and the in-game GUI terminal respond to this setting equally.

Note, this setting can also be toggled with a radio-button on the in-game GUI terminal window.

This setting is different per kOS CPU part. Different terminal windows can have different settings for this value.

<!-- -->

Terminal:VISUALBEEP  
Access  
Get/Set

Type  
**Boolean**

If true, then the terminal window is currently set to show any BEEP characters by silently flashing the screen for a moment (inverting the background/foreground for a fraction of a second), instead of making a sound.

Note, this setting can also be toggled with a radio-button on the in-game GUI terminal window.

This will only typically affect the in-game GUI terminal window, and **not a telnet client’s** terminal window.

To affect the window you are using in a telnet session, you will have to use whatever your terminal or terminal emulator’s local settings panel has for it. Most do have some sort of visual beep setting, but it is usually not settable via a control character sequence sent across the connection. The terminals are designed to assume it’s a local user preference that isn’t overridable by the software you are running.

This setting is different per kOS CPU part. Different terminal windows can have different settings for this value.

<!-- -->

Terminal:BRIGHTNESS  
Access  
Get/Set

Type  
**Scalar**

The same thing as the brightness slider on the terminal GUI. The values range from 0.0 (minimum) to 1.0 (maximum). At zero, the effect is to entirely hide the letters altogether.

<!-- -->

Terminal:CHARWIDTH  
Access  
Get

Type  
**Scalar**

Width of a character cell in the display terminal, in pixels.

Please note that this value is not settable anymore. It can only be changed as a side-effect of changing the `CHARHEIGHT`. This is because the font is in charge of choosing the ratio between a letter’s height and its width. You can’t force the font to render a letter at a different aspect ratio than it wants to.

<!-- -->

Terminal:CHARHEIGHT  
Access  
Get/Set

Type  
**Scalar**

Height of a character cell in the display terminal, in pixels. The value is forced to remain in the range \[4..24\] and be divisible by 2. If you try to set it to any other value, it will snap to the allowed range and increment.

<!-- -->

Terminal:INPUT  
Access  
Get

Type  
**TerminalInput**

This gives you a **TerminalInput** structure, which can be used to read user’s input into the kOS terminal.


## Terminal Input

You can read the user’s keyboard input into the kOS terminal using this structure. You obtain this structure by calling **Terminal:INPUT**.

CONTENTS

- **Input is buffered**

- **Input is blocking**

- **Detecting special keys**

- **Cannot read control-C**

- **Cannot read “shift” or “alt”**

- **Structure**

### **Input is buffered**

Input is buffered if the user types faster than you process the input. (For example, if you have code that reads 1 character per second, and the user types faster than 1 character per second, then the letters they typed “in between” your reads are not lost. It just takes time for your program to catch up to the backlog and finish processing them all.) This buffer is active for the entire duration of the program, which means that you must clear the buffer using **TerminalInput:CLEAR** if you need to ensure that the contents are in response to a prompt.

### **Input is blocking**

If you attempt to read a character of input and there are none available (because the user hasn’t typed anything yet for you to read), then your program will pause and get stuck there until the user presses a key. If you want to check first to find out if a key is available before you read it, use the **HASCHAR** suffix described below.

### **Detecting special keys**

You can detect some special keys that don’t form normal ASCII codes, such as the Left arrow, Page Up, and so on.

Internally KOS uses its own mapping of these characters to its own Unicode codes. (This is part of the system it uses to support a few different types of terminal in the telnet module). You can see some of these code names and use them to test against your input characters. Some of the suffixes to **TerminalInput** are for this purpose.

Example:

``` kerboscript
set ch to terminal:input:getchar().

if ch = terminal:input:DOWNCURSORONE {
  print "You typed the down-arrow key.".
}
if ch = terminal:input:UPCURSORONE {
  print "You typed the up-arrow key.".
}
```

### **Cannot read control-C**

You cannot read the control-C character in your program, because it causes your program to break.

### **Cannot read “shift” or “alt”**

You cannot read the “shift” or “alt” keypresses pressed by themselves because they send no characters to the terminal until combined with other characters. (For example “shift A” sends an “A” character, while “A” without shift sends a “a” character, but you can’t just read the shift key itself.) This is a deliberate decision because the kOS terminal in the game is supposed to be identical to a telnet terminal window, and you can’t “send” these sorts of keypresses as characters down a stream.

### **Structure**

*structure* TerminalInput  
| Suffix | Type | Get/Set | Description |
|----|----|----|----|
| **GETCHAR** | **String** | Get | (Blocking) I/O to read the next character of terminal input. |
| **HASCHAR** | **Boolean** | Get | True if there is at least 1 character of input waiting. |
| **CLEAR** | None | Method Call | Call this method to throw away all waiting input characters, flushing the input queue. |
| **BACKSPACE** | **String** | Get | A string for testing if the character read is a backspace. |
| **DELETERIGHT** | **String** | Get | A string for testing if the character read is the delete (to the right) key. |
| **RETURN** | **String** | Get | A string for testing if the character read is the return key. |
| **ENTER** | **String** | Get | An alias for **RETURN** |
| **UPCURSORONE** | **String** | Get | A string for testing if the character read is the up-arrow key. |
| **DOWNCURSORONE** | **String** | Get | A string for testing if the character read is the down-arrow key. |
| **LEFTCURSORONE** | **String** | Get | A string for testing if the character read is the left-arrow key. |
| **RIGHTCURSORONE** | **String** | Get | A string for testing if the character read is the right-arrow key. |
| **HOMECURSOR** | **String** | Get | A string for testing if the character read is the HOME key. |
| **ENDCURSOR** | **String** | Get | A string for testing if the character read is the END key. |
| **PAGEUPCURSOR** | **String** | Get | A string for testing if the character read is the PageUp key. |
| **PAGEDOWNCURSOR** | **String** | Get | A string for testing if the character read is the PageDown key. |

Members {#id1 .colwidths-given .docutils .align-default}

<!-- -->

TerminalInput:GETCHAR()  
Access  
Get (Method call)

Returns  
**String**

Read the next character of terminal input. If the user hasn’t typed anything in that is still waiting to be read, then this will “block” (meaning it will pause the execution of the program) until there is a character that has been typed that can be processed.

The character will be expressed in a string containing 1 char.

If you need to check against “unprintable” characters such as backspace (control-H) and so on, you can do so with the **unchar** function, or by using the aliases described elsewhere in this structure.

<!-- -->

TerminalInput:HASCHAR  
Access  
Get (method call)

Type  
**Boolean**

True if there is at least 1 character of input waiting. If this is false then that would mean that an attempt to call **GETCHAR** would block and wait for user input. If this is true then an attempt to call **GETCHAR** would return immediately with an answer.

You can simulate non-blocking I/O like so:

``` kerboscript
// Read a char if it exists, else just keep going:
if terminal:input:haschar {
  process_one_char(terminal:input:getchar()).
}
```

<!-- -->

TerminalInput:CLEAR()  
Access  
Get (method call)

Returns  
None

Call this method to throw away all waiting input characters, flushing the input queue.

<!-- -->

TerminalInput:BACKSPACE  
Access  
Get

Type  
**String**

A string for testing if the character read is a backspace.

<!-- -->

TerminalInput:DELETERIGHT  
Access  
Get

Type  
**String**

A string for testing if the character read is the delete (to the right) key.

<!-- -->

TerminalInput:RETURN  
Access  
Get

Type  
**String**

A string for testing if the character read is the return key.

<!-- -->

TerminalInput:ENTER  
Access  
Get

Type  
**String**

<!-- -->

TerminalInput:UPCURSORONE  
Access  
Get

Type  
**String**

A string for testing if the character read is the up-arrow key.

<!-- -->

TerminalInput:DOWNCURSORONE  
Access  
Get

Type  
**String**

A string for testing if the character read is the down-arrow key.

<!-- -->

TerminalInput:LEFTCURSORONE  
Access  
Get

Type  
**String**

A string for testing if the character read is the left-arrow key.

<!-- -->

TerminalInput:RIGHTCURSORONE  
Access  
Get

Type  
**String**

A string for testing if the character read is the right-arrow key.

<!-- -->

TerminalInput:HOMECURSOR  
Access  
Get

Type  
**String**

A string for testing if the character read is the HOME key.

<!-- -->

TerminalInput:ENDCURSOR  
Access  
Get

Type  
**String**

A string for testing if the character read is the END key.

<!-- -->

TerminalInput:PAGEUPCURSOR  
Access  
Get

Type  
**String**

A string for testing if the character read is the PageUp key.

<!-- -->

TerminalInput:PAGEDOWNCURSOR  
Access  
Get

Type  
**String**

A string for testing if the character read is the PageDown key.


(For the documentation on controlling time **warp**, please see the **timewarp** page. This page is the documentation on the structure that holds an individual timestamp representing some universal moment in time.)

## Time

kOS provides two types you can use to work with game-time. One is the **TimeStamp** and the other is the **TimeSpan**. This page describes both, and the differences between them.

**Similarities between \`\`TimeStamp\`\` and \`\`TimeSpan\`\`**: Both **TimeStamp** and **TimeSpan** store an amount of time, and can show you that time divided up into years, days, hours, minutes, and seconds.

**Differences between \`\`TimeStamp\`\` and \`\`TimeSpan\`\`**: The diference is that **TimeStamp** is for storing a single point in time, while **TimeSpan** is for storing an offset, or duration of time. Where they differ is in what it means to call something “year 1” or “day 1”. `TimeStamp` is like a calendar moment. The first day of the year is called day 1, and the first year of the game is called year 1. `TimeSpan`, because it measures a duration of time, counts starting at zero years and zero days. Had Kerbin had a more messy calendar like Earth’s Gregorian calendar with its dissimilar months some of which are 30 days and some are 31 or occasionally 28 or 29, there would have been even more differences between the two, but thankfully Kerbals don’t reckon things in months or weeks, so the only big difference is whether you start counting at 1 or at 0 for years and days.

### Mixing TimeStamp with TimeSpan

There are rules for how you can mix and match **TimeStamp** and **TimeSpan** in artithmetic and boolean comparisons. (For example if you add a **TimeSpan** to a **TimeStamp** you get a new **TimeStamp**.) The full rules for these operations are listed in the **Time operators** section further down this page.

### Timestamps as Scalar Universal time (seconds since Epoch)

There are a number of places in kOS where a function or suffix expects a time to be expressed as a simple scalar rather than as a **TimeStamp**. When you come across these places what it means is that you simply use the number of seconds since the game clock began. (This is similar to the concept of “unix time” in real world computing, if that’s a term you’ve heard of.) For example, if you mean “Exactly 1 hour in the gameworld after the campaign began” you’d use a value of 3600 since there’s 3600 seconds in one hour. If you mean “Exactly 1 year and 20 seconds after the campaign began” you’d use a value of 9201620, since there’s 9201600 seconds in a Kerbal year (9201600 = 60 \* 60 \* 6 \* 426), plus 20 more seconds on top of that.

You may easily convert to/from this type of time and the type **TimeStamp** as follows:

> - **TimeStamp:SECONDS** converts a **TimeStamp** into a **Scalar** universal time.
>
> - **TimeStamp(universal_time)** converts a **Scalar** universal time into a **TimeStamp**.

## TimeStamp

In several places the game uses a **TimeStamp** format. This is a structure that gives the time in various formats. In combination with **TimeSpan** it also allows you to perform arithmetic on the time.

### TimeStamp represents *SIMULATED* time

When you are examining a **TimeSpan** you are looking at the “in character” **simulated** time, not the “out of character” real world time. This is a very important distinction to remember, as the following points illustrate:

- A **TimeSpan** does not count the time that was passing while the game was paused.

- If you turn off your computer and don’t play the game for several days, the **TimeSpan** does not count this time.

- If your game lags and stutters such that the simulation is taking 2 seconds of real time to calculate 1 second of game time, then the number of seconds that have passed according to a **TimeSpan** will be fewer than the number of seconds that have passed in the real world.

This allows you to use a **TimeSpan** such as is returned by the **TIME** special variable to make correct physics calculations.

### Built-in function TIMESTAMP

TIMESTAMP(universal_time)  
Parameters  
- **universal_time** – (**Scalar**)

Returns  
A :struct\`TimeStamp\` of the time represented by the seconds passed in.

Return type  
**TimeStamp**

This creates a **TimeStamp** given a “universal time”, which is a number of seconds since the current game began, IN GAMETIME. example: `TIME(3600)` will give you a **TimeSpan** representing the moment exactly 1 hour (3600 seconds) since the current game first began.

The parameter is OPTIONAL. If you leave it off, and just call `TIMESTAMP()`, then you end up getting the current time, which is the same thing that **TIME** gives you (without the parentheses).

<!-- -->

TIMESTAMP(year,day,hour,min,sec)  
Parameters  
- **year** – (**Scalar**)

- **day** – (**Scalar**)

- **hour** – (**Scalar**) \[optional\]

- **min** – (**Scalar**) \[optional\]

- **sec** – (**Scalar**) \[optional\]

Returns  
A :struct\`TimeStamp\` of the time represented by the values passed in.

Return type  
**TimeStamp**

This creates a **TimeStamp** given a year, day, hour-hand, minute-hand, and second-hand.

Because a **TimeStamp** is a calendar reckoning, the values you use for the year and the day should start counting at 1, not at 0. (The hour, minute, and second still start at zero).

In other words:

``` kerboscript
// Notice these are equal because year and day start at 1 not 0:
set t1 to TIMESTAMP(0).
set t2 to TIMESTAMP(1,1,0,0,0).
print t1:full.
print t2:full. // Prints same as above.
```

Note that the year and day are mandatory, but the remaining parameters are optional and if you leave them off it assumes you meant them to be zero (meaning it will give you a timestamp at the very start of that date, right at midnight 0:00:00 O’clock).

<!-- -->

TIME(universal_time)  
Parameters  
- **universal_time** – (**Scalar**)

Returns  
A :struct\`TimeStamp\`

Return type  
**TimeStamp**

This is an alias that means the same thing as **TIMESTAMP(universal_time)**. It exists to support older scripts written before this was renamed to `TIMESTAMP()`.

### Special variable TIME

TIME  
Access  
Get only

Type  
**TimeStamp**

The special variable **TIME** is used to get the current time in the gameworld (not the real world where you’re sitting in a chair playing Kerbal Space Program.) It is the same thing as calling **TIME** with empty parentheses.

### Kerbal Calendar Differs From Earth’s

> Note that the notion of “how many hours in a day” and “how many days in a year” depends on the gameworld, not our real world. Kerbin has a shorter day (6 hours) than Earth, and 426 of these days make up a Kerbin year. But there is an option in KSP’s main settings screen that can toggle whether the game counts with Kerbin days (6 hours per day) or Earth days (24 hours per day). kOS will use whatever option you set it to alter the meaning of the Day suffix of a **TIMESTAMP** and a **TIMESPAN**. You can see what the length of a day in the calendar is set to by reading **Kuniverse:HOURSPERDAY**.
>
> Also note that the mods that alter the calendar for other solar systems, if they inject changes into KSP’s main game, can cause these values to change too.

#### Using TIME or TIME() to detect when the physics have been updated ‘one tick’

The game will make an effort to maintain regular physics updates at a fixed rate (defaulting to 50 updates per second), sacrificing animation rate as necessary. When the game is unable to maintain regular updates at this rate, the clock time (in the upper left of the screen) will turn yellow or red instead of green.

You can use the time reported by **TIME** to detect whether or not a real physics ‘tic’ has occurred yet, which can be important for scripts that need to take measurements from the simulated universe. If no physics tic has occurred, then **TIME** will still be exactly the same value.

### TimeStamp: Difference between SECOND and SECONDS

Warning

Beware the pitfall of confusing the **TimeStamp:SECOND** (singular) suffix with the **TimeStamp:SECONDS** (plural) suffix.

**TimeStamp:SECOND**

> This is the **whole** number of **remainder** seconds leftover after all whole-number minutes, hours, days, and years have been subtracted out, and it’s never outside the range \[0..60). It’s essentially the ‘seconds hand’ on a clock.

**TimeStamp:SECONDS**

> This is the number of seconds total if you want to represent time as just a simple flat number without all the components. It’s the total count of the number of seconds since the beginning of time (Epoch). Because it’s a floating point number, it can store times less than 1 second. Note this is a measure of how much simulated Kerbal time has passed since the game began. People experienced at programming will be familiar with this concept. It’s the Kerbal’s version of “unix time”.
>
> The epoch (time zero) in the KSP game is the time at which you first started the new campaign. All campaign games begin with the planets in precisely the same position and the clock set to zero years, zero days, zero hours, and so on.

*structure* TimeStamp  

### TimeStamp Structure

> | Suffix | Type | Description |
> |----|----|----|
> | `FULL` | **String** | The full attr\`:CALENDAR\` and :attr\`:CLOCK\` as one string. |
> | `CLOCK` | **String** | “HH:MM:SS” |
> | `CALENDAR` | **String** | “\_\_y\_\_d” format (i.e. “2y31d”) |
> | `YEAR` | **Scalar** | Year-hand number |
> | `DAY` | **Scalar** (range varies by universe) | Day-hand number |
> | `HOUR` | **Scalar** (0-5) or (0-23) depending | Hour-hand number |
> | `MINUTE` | **Scalar** (0-59) | Minute-hand number |
> | `SECOND` | **Scalar** (0-59) | Second-hand number |
> | `SECONDS` | **Scalar** (fractional) | Total Seconds since Epoch (includes fractional partial seconds) |

Note

This type is serializable.

TimeStamp:FULL  
Access  
Get only

Type  
**String**

The full string for the timestamp. (Down to the second anyway. Fractions of seconds not shown), including year, day, hour, minute, and second. The format is:

`Year XX Day XX HH:MM:SS`

<!-- -->

TimeStamp:CLOCK  
Access  
Get only

Type  
**String**

Time in (HH:MM:SS) format. Does not show which year or day.

<!-- -->

TimeStamp:CALENDAR  
Access  
Get only

Type  
**String**

Date in `Year XX Day XX` format.

<!-- -->

TimeStamp:YEAR  
Access  
Get only

Type  
**Scalar**

Year-hand number. Note that the first year of the game, at “epoch” time is actullay year 1, not year 0.

<!-- -->

TimeStamp:DAY  
Access  
Get only

Type  
**Scalar** (range varies by universe)

Day-hand number. Kerbin has 426 days in its year if using Kerbin’s 6 hour day (one fourth of that if **Kuniverse:HOURSPERDAY** is 24 meaning the game is configured to show Earthlike days not Kerbin days.)

Also note that with mods installed you might not be looking at the stock universe, which could change the range this field could be if it changes how long a year is in your solar system.

Note that the first day of the year is actually day 1, not day 0.

<!-- -->

TimeStamp:HOUR  
Access  
Get only

Type  
**Scalar** (0-5) or (0-23)

Hour-hand number. Note the setting **Kuniverse:HOURSPERDAY** affects whether this will be a number from 0 to 5 (6 hour day) or a number from 0 to 23 (24 hour day).

<!-- -->

TimeStamp:MINUTE  
Access  
Get only

Type  
**Scalar** (0-59)

Minute-hand number

<!-- -->

TimeStamp:SECOND  
Access  
Get only

Type  
**Scalar** (0-59)

Second-hand number.

<!-- -->

TimeStamp:SECONDS  
Access  
Get only

Type  
**Scalar** (float)

Total Seconds since Epoch. Epoch is defined as the moment your current saved game’s universe began (the point where you started your campaign). Can be very precise to the current “physics tick” and store values less than one second. (i.e. a typical value might be something like 50402.103019 seconds). Please note that if you print this in a loop again and again it will appear to be “frozen” for a bit before moving in discrete jumps. This reflects the fact that Kerbal Space Program is a computer simulated world where time advances in discrete chunks, not smoothly.

## TimeSpan

A **TimeSpan** is like a **TimeStamp** except that it counts years starting at zero and days starting at zero, because it represents an offset of time rather than a fixed single point of time on the calendar/clock. It has fairly similar suffixes to **TimeStamp** but their meaning can be subtly different as should be carefully examined below in the suffix descriptions.

## Constructing

A **TimeSpan** can be created using built-in functions similar to those for **TimeStamp**:

TIMESPAN(universal_time)  
Parameters  
- **universal_time** – (**Scalar**)

Returns  
A :struct\`TimeSpan\` of the time represented by the seconds passed in.

Return type  
**TimeSpan**

This creates a **TimeSpan** equal to the number of seconds passed in. Fractional seconds are allowed for more precise spans.

The parameter is OPTIONAL. If you leave it off, and just call `TIMESPAN()`, then you end up getting a timespan of zero duration.

<!-- -->

TIMESPAN(year,day,hour,min,sec)  
Parameters  
- **year** – (**Scalar**)

- **day** – (**Scalar**)

- **hour** – (**Scalar**) \[optional\]

- **min** – (**Scalar**) \[optional\]

- **sec** – (**Scalar**) \[optional\]

Returns  
A :struct\`TimeSpan\` of the time represented by the values passed in.

Return type  
**TimeSpan**

This creates a **TimeSpan** that lasts this number of years plus this number of days plus this number of hours plus this number of minutes plus this number of seconds.

Because a **TimeSpan** is NOT a calendar reckoning, but an actual duration, the values you use for the year and the day should start counting at 0, not at 1.

In other words:

``` kerboscript
// Notice these are equal because year and day start at 0 not 1:
set span1 to TIMESPAN(0).
set span2 to TIMESPAN(0,0,0,0,0).
print span1:full.
print span2:full. // Prints same as above.
```

Note that the year and day are mandatory in this function, but the remaining parameters are optional and if you leave them off it assumes you meant them to be zero (meaning it will give you a timespan exactly equal to that many years and days, with no leftover hours or minutes or seconds.)

### Offsetting TimeStamps with TimeSpans

The main purpose of a **TimeSpan** is to be added or subtracted from a **TimeStamp**. The exact rules for these operations are elsewhere on this page in the **Time operators** section.

### TimeSpan: Difference between SECOND and SECONDS

Warning

Beware the pitfall of confusing the **TimeSpan:SECOND** (singular) suffix with the **TimeSpan:SECONDS** (plural) suffix.

**TimeSpan:SECOND**

> This is the **whole** number of **remainder** seconds leftover after all whole-number minutes, hours, days, and years have been subtracted out, and it’s never outside the range \[0..60). It’s essentially the ‘seconds hand’ on a clock.

**TimeSpan:SECONDS**

> This is the number of seconds total if you want to represent the span of time as just a simple flat number without all the components. It’s the total count of the number of seconds within the time span, and it can have a fractional component to represent times more precise than one second.

*structure* TimeSpan  

### TimeSpan Structure

> | Suffix | Type | Description |
> |----|----|----|
> | `FULL` | **String** | The full time duration split into fields for display. |
> | `CLOCK` | **String** | THIS DOES NOT EXIST |
> | `CALENDAR` | **String** | THIS DOES NOT EXIST |
> | `YEAR` | **Scalar** | Whole number of years in the span. |
> | `YEARS` | **Scalar** | *TOTAL* time in the span expressed in years. |
> | `DAY` | **Scalar** (range vaires by universe) | Whole number of days after the last whole year in the span. |
> | `DAYS` | **Scalar** | *TOTAL* time in the span expressed in days. |
> | `HOUR` | **Scalar** (0-5) or (0-23) | Whole number of hours after the last whole day in the span. |
> | `HOURS` | **Scalar** | *TOTAL* time in the span expressed in hours. |
> | `MINUTE` | **Scalar** (0-59) | Whole number of minutes after the last whole hour in the span. |
> | `MINUTES` | **Scalar** | *TOTAL* time in the span expressed in minutes. |
> | `SECOND` | **Scalar** (0-59) | Whole number of seconds after the last whole minute in the span. |
> | `SECONDS` | **Scalar** (fractional) | *TOTAL* Seconds since Epoch (includes fractional partial seconds) |

Note

This type is serializable.

TimeSpan:FULL  
Access  
Get only

Type  
**String**

The full string for the TimeSpan. (Down to the second anyway. Fractions of seconds not shown), including year, day, hour, minute, and second. The format is:

`_y_d_h_m_s` (where the underscores are numbers).

<!-- -->

TimeSpan:CLOCK  
Access  
Get only

Type  
**String**

**DOES NOT EXIST** `TimeSpan` has no such suffix as `:CLOCK` because it might miss the important fact that the `TimeSpan` is bigger than a day by not showing the year and day fields. Why document this then? To make it clear that this is a difference compared to **TimeStamp** in case you were looking for such a similar suffix for **TimeSpan**

<!-- -->

TimeSpan:CALENDAR  
Access  
Get only

Type  
**String**

**DOES NOT EXIST** `TimeSpan` has no such suffix as ``` :CALENDAR` because it might miss the important fact that the ``TimeSpan ``` has remainder time less than 1 day. in the hour, minute, and second fields. Why document this then? To make it clear that this is a difference compared to **TimeStamp** in case you were looking for such a similar suffix for **TimeSpan**

<!-- -->

TimeSpan:YEAR  
Access  
Get only

Type  
**Scalar**

Whole number of Years in the span. Note that TimeSpan starts counting years at 0 not at 1. This is a difference from how it works for **TimeStamp**

<!-- -->

TimeSpan:YEARS  
Access  
Get only

Type  
**Scalar**

*TOTAL* time in the span, expressed in units of years. This is not the same as **TimeSpan:YEAR** because it includes a fractional part and is the *entire* span, not just the whole number of years. Example: If there are 426 days in a Year, and the Timespan is 1 year and 213 days long, then this will return `1.5` rather than `1`, as the *entire* span is one and a half years. You can think of this as being **TimeSpan:SECONDS** divided by seconds per year.

<!-- -->

TimeSpan:DAY  
Access  
Get only

Type  
**Scalar** (range varies by universe)

Whole number of days remaining after the lst full year within the span. Kerbin has 426 days in a year if using Kerbin’s 6 hour day (one fourth as much if if **Kuniverse:HOURSPERDAY** is 24 meaning the game is configured to show Earthlike days not Kerbin days.

The range of possible values could be different if you have mods installed that replace the stock solar system with a different solar system and thus alter how long your homeworld’s year is.

Note that for spans the first day of the year is the zero-th day, not the 1-th day. This is a difference from how it works for **TimeStamp**

<!-- -->

TimeSpan:DAYS  
Access  
Get only

Type  
**Scalar**

*TOTAL* time in the span, expressed in units of days. This is not the same as **TimeSpan:DAY** because it includes a fractional part and is the *entire* span, not just the whole number of days leftover in the last partial year. Example: If there are 426 days in a Year, and the Timespan is 1 year and 213 days and 12 hours long, then this will return `639.5` rather than `213`, as the *entire* span is 639 and a half days.

<!-- -->

TimeSpan:HOUR  
Access  
Get only

Type  
**Scalar** (0-5) or (0-23)

Whole number of hours remaining after the last full day in the span. Note the setting **Kuniverse:HOURSPERDAY** affects whether this will be a number from 0 to 5 (6 hour day) or a number from 0 to 23 (24 hour day).

<!-- -->

TimeSpan:HOURS  
Access  
Get only

Type  
**Scalar**

*TOTAL* time in the span, expressed in units of hours. This is not the same as **TimeSpan:HOUR** because it includes a fractional part and is the *entire* span, not just the whole number of hours leftover in the last partial day. Example: If the Timespan is 0 years, 2 days, 3 hours, and 20 minutes, and days are 6 hours long, then this will return 15.3333333 since the *entire* span is 2 days of 6 hours each, plus 3 more hours, plus 20 minutes which is one third of an hour.

<!-- -->

TimeSpan:MINUTE  
Access  
Get only

Type  
**Scalar** (0-59)

Whole number of minutes remaining after the last full hour in the span.

<!-- -->

TimeSpan:MINUTES  
Access  
Get only

Type  
**Scalar**

*TOTAL* time in the span, expressed in units of minutes. This is not the same as **TimeSpan:MINUTE** because it includes a fractional part and is the *entire* span, not just the whole number of minutes leftover in the last partial hour. Example: If the Timespan is 0 years, 0 days, 3 hours, 20 minutes, and 30 seconds, then this will return `200.5` as that is the *entire* span: 3 60-minute hours is 180, plus 20 more minutes is 200, plus 30 seconds which is half a minute gives 200.5.

<!-- -->

TimeSpan:SECOND  
Access  
Get only

Type  
**Scalar** (0-59)

Whole number of seconds remaining after the last full minute in the span. Please note the difference between this and **TimeSpan:SECONDS**.

<!-- -->

TimeSpan:SECONDS  
Access  
Get only

Type  
**Scalar** (float)

*TOTAL* Seconds in the TimeSpan, including fractonal part. Note this is NOT the same as **TimeSpan:SECOND** (singular), because this is the total span of time expressed in seconds, and not just the leftover seconds in the last minute of the span.

## Time Operators

It is possible to mix and match **TimeStamp** with **TimeSpan** operands and **Scalar** operands in math and comparison operations.

### Time Operators - arithmetic

You may subtract (*but NOT add*) two TimeStamps, which gives a TimeSpan for the interval between the two:

> - a **TimeStamp** - a **TimeStamp** = a **TimeSpan**
>
> - a **TimeStamp** + a **TimeStamp** = Illegal operation.

Example:

``` kerboscript
// This sets A = year 1, day 3, hour 1:
set A to TIMESTAMP(1,3,1,0,0).
// This sets B = year 1, day 3, hour 2, minute 20:
set B to TIMESTAMP(1,3,2,20,0).
// This sets C to the difference between A and B, which is
// 0 years, 0 days, 1 hour, 20 minutes, 0 seconds
set C to B - A.
print C:full. // should print 0y0d1h20m0s
```

You may add or subtract a TimeSpan and a TimeStamp, which gives a TimeStamp:

> - a **TimeStamp** + a **TimeSpan** = a **TimeStamp**
>
> - a **TimeStamp** - a **TimeSpan** = a **TimeStamp**

Example:

``` kerboscript
// This sets A = right now:
set A to TIMESTAMP().
// This sets B = 1 hour and 30 minutes from right now:
set B to A + TIMESPAN(0,0,1,30,0).
// This sets C = 1 minute and 45 seconds before B:
set C to B - TIMESPAN(0,0,0,1,45).
```

You may add or subtract a Scalar to either TimeStamps or TimeSpans. In either case, *when adding or subtracting it assumes a Scalar is a number of seconds*:

> - a **TimeStamp** + a **Scalar** = a **TimeStamp**
>
> - a **TimeStamp** - a **Scalar** = a **TimeStamp**
>
> - a **TimeSpan** + a **Scalar** = a **TimeSpan**
>
> - a **TimeSpan** - a **Scalar** = a **TimeSpan**

Example:

``` kerboscript
// This sets A = right now:
set A to TIMESTAMP().
// This sets B = 3600 seconds from now:
set B to A + 3600.
// This sets C = half a second before B:
set C to B - 0.5.

// This sets D = a span of 3 minutes:
set D to TIMESPAN(0,0,0,3,0).
// This sets D = 5 seconds longer than it was before:
set D to D + 5.
```

You may add or subtract two TimeSpans to get a new longer or shorter TimeSpan:

> - a **TimeSpan** + a **TimeSpan** = a **TimeSpan**
>
> - a **TimeSpan** - a **TimeSpan** = a **TimeSpan**

Example:

``` kerboscript
// This sets A = 30 minutes:
set A to TIMESPAN(0,0,0,30,0).
// This sets B = 10 minutes:
set B to TIMESPAN(0,0,0,10,0).
// This sets C = 40 minutes:
set C to A + B.
// This sets D = 20 minutes:
set D to A - B.
```

You may divide or multiply a TimeSpan (*but NOT a TimeStamp*) by a scalar. *When using scalars this way, they are interpreted as unit-less coefficients and NOT as seconds like they are when adding or subtracting*. This gives you a larger or smaller time interval. Note that if multiplying, the order does not matter, but if dividing, then you *may not* put the TimeStamp in the denominator.

> - a **TimeSpan** \* a **Scalar** = a **TimeSpan**
>
> - a **TimeSpan** / a **Scalar** = a **TimeSpan**
>
> - a **Scalar** \* a **TimeSpan** = a **TimeSpan**
>
> - a **Scalar** / a **TimeSpan** = Illegal Operation
>
> - a **TimeSpan** / a **Scalar** = a **TimeSpan**
>
> - a **TimeStamp** \* a **Scalar** = Illegal Operation
>
> - a **TimeStamp** / a **Scalar** = Illegal Operation
>
> - a **TimeStamp** \* a **TimeSpan** = Illegal Operation
>
> - a **TimeStamp** / a **TimeSpan** = Illegal Operation
>
> - a **Scalar** \* a **TimeStamp** = Illegal Operation
>
> - a **Scalar** / a **TimeStamp** = Illegal Operation
>
> - a **Scalar** \* a **TimeStamp** = Illegal Operation
>
> - a **Scalar** / a **TimeStamp** = Illegal Operation

Example:

``` kerboscript
// This sets A = 45 minutes:
set A to TIMESPAN(0,0,0,45,0).
// This sets B to 1 hour 30 minutes (2 * 45 minutes = 90 minutes)
set B to 2 * A.
// This sets C to 22 minutes 30 seconds (half of 45 minutes):
set C to A / 2.
```

### Time Opertators - comparisons

You may check if two TimeStamps are equal, greater, or lesser.

> - (a **TimeStamp** = a **TimeStamp**) is true if they are the same time
>
> - (a **TimeStamp** \<\> a **TimeStamp**) is true if they are not the same time
>
> - (a **TimeStamp** \< a **TimeStamp**) is true if the time on the left is sooner than the one on the right
>
> - (a **TimeStamp** \> a **TimeStamp**) is true if the time on the left is later than the one on the right
>
> - (a **TimeStamp** \<= a **TimeStamp**) works as expected, given the above.
>
> - (a **TimeStamp** \>= a **TimeStamp**) works as expected, given the above.

Example:

``` kerboscript
// Run the loop until 3 seconds have passed:
local end_time is TIMESTAMP() + 3. // Now plus 3 seconds.
until TIMESTAMP() > end_time { // Note this is a TimeStamp > TimeStamp comparison
  print "3 seconds aren't up yet...".
  wait 0.2.
}
print "3 seconds have passed.".
```

You may check if two TimeSpans are equal, greater, or lesser.

> - (a **TimeSpan** = a **TimeSpan**) is true if they are the same length
>
> - (a **TimeSpan** \<\> a **TimeSpan**) is true if they are not the same length
>
> - (a **TimeSpan** \< a **TimeSpan**) is true if the span on the left is shorter than the one on the right
>
> - (a **TimeSpan** \> a **TimeSpan**) is true if the span on the left is longer than the one on the right
>
> - (a **TimeSpan** \<= a **TimeSpan**) works as expected, given the above.
>
> - (a **TimeSpan** \>= a **TimeSpan**) works as expected, given the above.

Example:

``` kerboscript
local short_span is TIMESPAN(0,0,0,0,30). // 30 seconds
local long_span is TIMESPAN(0,0,0,5,0). // 5 minutes
if short_span < long_span {
  print "I guess 30 seconds is shorter than 5 minutes.".
}
```

You may compare TimeStamps with Scalars, or TimeSpans with Scalars. In all such cases, the Scalar is interpreted as a number of seconds. In the case of comparing a TimeStamp with a Scalar, the Scalar is taken as a Universal Time expressed in seconds-since-epoch. In the case of comparing a TimeSpan to a Scalar, the Scalar is just a duration of that many seconds.

> - (a **TimeStamp** = a **Scalar**) Works as described above.
>
> - (a **TimeStamp** \<\> a **Scalar**) Works as described above.
>
> - (a **TimeStamp** \< a **Scalar**) Works as described above.
>
> - (a **TimeStamp** \> a **Scalar**) Works as described above.
>
> - (a **TimeStamp** \<= a **Scalar**) Works as described above.
>
> - (a **TimeStamp** \>= a **Scalar**) Works as described above.
>
> - (a **TimeSpan** = a **Scalar**) Works as described above.
>
> - (a **TimeSpan** \<\> a **Scalar**) Works as described above.
>
> - (a **TimeSpan** \< a **Scalar**) Works as described above.
>
> - (a **TimeSpan** \> a **Scalar**) Works as described above.
>
> - (a **TimeSpan** \<= a **Scalar**) Works as described above.
>
> - (a **TimeSpan** \>= a **Scalar**) Works as described above.

Example:

``` kerboscript
local how_many_seconds_in_3_hours is 3 * 3600.
if TIMESTAMP() > how_many_seconds_in_3_hours {
  print "This campaign universe has existed for at least 3 hours of game time.".
}
if TIMESPAN(1,0,0,0,0) > 1000000 {
  print "One year is more than 1000000 seconds.".
}
```

You *may NOT* compare TimeStamps with TimeSpans. All the following are illegal:

> - (a **TimeStamp** = a **TimeSpan**) is an Illegal Comparison
>
> - (a **TimeStamp** \<\> a **TimeSpan**) is an Illegal Comparison
>
> - (a **TimeStamp** \< a **TimeSpan**) is an Illegal Comparison
>
> - (a **TimeStamp** \> a **TimeSpan**) is an Illegal Comparison
>
> - (a **TimeStamp** \<= a **TimeSpan**) is an Illegal Comparison
>
> - (a **TimeStamp** \>= a **TimeSpan**) is an Illegal Comparison
>
> - (a **TimeSpan** = a **TimeStamp**) is an Illegal Comparison
>
> - (a **TimeSpan** \<\> a **TimeStamp**) is an Illegal Comparison
>
> - (a **TimeSpan** \< a **TimeStamp**) is an Illegal Comparison
>
> - (a **TimeSpan** \> a **TimeStamp**) is an Illegal Comparison
>
> - (a **TimeSpan** \<= a **TimeStamp**) is an Illegal Comparison
>
> - (a **TimeSpan** \>= a **TimeStamp**) is an Illegal Comparison


## WARP

CONTENTS

- **TimeWarp structure**

- **Suffixes**

- **Backward Compatible Time Warping**

### **TimeWarp structure**

*structure* TimeWarp  
**TimeWarp** allows you to control and query the KSP game’s time warping abilities. You can obtain the `TimeWarp` structure by using the **TimeWarp** suffix of **kuniverse**.

| Suffix | Type | Get/Set | Description |
|----|----|----|----|
| **RATELIST** | **List** of **Scalar** values | Get | returns either **RAILSRATELIST** or **PHYSICSRATELIST** depending on which matches the current mode. |
| **RAILSRATELIST** | **List** of **Scalar** values | Get | The list of allowed multiplier rates for on-rails-warp modes. |
| **PHYSICSRATELIST** | **List** of **Scalar** values | Get | The list of allowed multiplier rates for physics-warp modes. |
| **MODE** | **String** | Get/Set | Time warp mode. values are “PHYSICS” or “RAILS”. |
| **WARP** | **Scalar** | Get/Set | Time warp integer index. Values go 0,1,2,3, etc. |
| **RATE** | **Scalar** | Get/Set | The current multiplier timescale rate (i.e. 100 for 100x warp) |
| **WARPTO** | None | Callable method | Call to warp forward to a known timestamp. |
| **CANCELWARP** | None | Callable method | Cancel current warping (including **WARPTO**) |
| **PHYSICSDELTAT** | **SCALAR** | Get | Physics Delta-T. How much time *should* pass between ticks. |
| **ISSETTLED** | **Boolean** | Get | True once the actual rate finally arrives at the commanded rate. |

Members and Methods {#id2 .colwidths-given .docutils .align-default}

### **Suffixes**

TimeWarp:RATELIST  
Access  
Get

Type  
**Scalar**

If **MODE** is “PHYSICS”, this will return **PHYSICSRATELIST**. If **MODE** is “RAILS”, this will return **RAILSRATELIST**.

It’s always the list that goes with the current warping mode.

<!-- -->

TimeWarp:RAILSRATELIST  
Access  
Get

Type  
**List** of **Scalar** values

The list of the legal values that the game lets you set the warp rate to when in “on rails” warping mode (“normal” time warp).

(As of this writing of the documents, the values come out like the table below, but the base KSP game could change these at any time. The following table is not a guarantee.)

| WARP | RATE    |
|------|---------|
| 0    | 1x      |
| 1    | 5x      |
| 2    | 10x     |
| 3    | 50x     |
| 4    | 100x    |
| 5    | 1000x   |
| 6    | 10000x  |
| 7    | 100000x |

RAILS WARP RATE LIST {#id3 .docutils .align-default}

<!-- -->

TimeWarp:PHYSICSRATELIST  
Access  
Get

Type  
**List** of **Scalar** values

The list of the legal values that the game lets you set the warp rate to when in “physics warp” warping mode.

(As of this writing of the documents, the values come out like the table below, but the base KSP game could change these at any time. The following table is not a guarantee.)

| WARP | RATE |
|------|------|
| 0    | 1x   |
| 1    | 2x   |
| 2    | 3x   |
| 3    | 4x   |

PHYSICS WARP RATE LIST {#id4 .docutils .align-default}

<!-- -->

TimeWarp:MODE  
Access  
Get/Set

Type  
**String**

The string value indicating whether we are in “PHYSICS” or “RAILS” warping mode right now. You can set this value to change which warp mode the game will perform.

(Any experienced player of KSP should be aware of what the difference between physics warp and “time warp” (rails) is. In “physics” warp, all the normal things work, and the game simulates the entire physics engine with longer coarser delta-T time steps to achieve a faster simulation rate. In “rails” warp, many of the calculations are not working, the vessel is not controllable, and the game calculates positions of objects based on the Keplerian elliptical parameters only.)

<!-- -->

TimeWarp:WARP  
Access  
Get/Set

Type  
**Scalar**

Time warp as an integer index. In the tables listed above for **RAILSRATELIST** and **PHYSICSRATELIST**, this is the number on the lefthand side of those tables. (i.e. if **MODE** is “RAILS” and **RATE** is 50, then that means **WARP** is 3.)

If you set either **WARP** or **RATE**, the other will change along with it to agree with it. (See the full explanation in **RATE** below).

<!-- -->

TimeWarp:RATE  
Access  
Get/Set

Type  
**Scalar**

The current multiplier timescale rate (i.e. 1000 if current rate is 1000x as much as normal, etc).

If you have just changed the time warp, it takes a few moments for the game to “catch up” and achieve the desired warp rate. You can query this value to find out what the current rate is the game is operating under during this physics tick. It often takes almost a whole second of game time to finally arrive at the destination rate.

When you `set` the `:RATE` equal to a new value, then instead of directly setting the rate to that value, kOS will set the **WARP** to whatever value it would need to have to end up with that rate. The rate itself won’t change right away. For example, the following two commands are equivalent:

``` kerboscript
// This will eventually give you a rate of 100, after several
// update ticks have passed, but not right away:
set kuniverse:timewarp:warp to 4.

// This will *also* do the same thing, and not set the rate
// to 100 right away, but instead tells kOS indirectly
// to set the WARP to 4, so as to target a destination
// rate of 100.
set kuniverse:timewarp:rate to 100.
```

If you set the rate to a value that isn’t on the allowed list that the KSP game interface normally lets you pick, then kOS will pick whichever **WARP** value will get you closest to the requested rate. For example:

``` kerboscript
// If you do any of these, then the effect is the same:
set kuniverse:timewarp:rate to 89.
set kuniverse:timewarp:rate to 145.
set kuniverse:timewarp:rate to 100.
// Because the game only allows permanent rates of 1,5,10,50,100,1000, etc.
// A rate of 100 was the closest match it could allow.
```

Note, the game is actually capable of warping at arbitrary rates in between these values, and it does so temporarily when transitioning to a new warp rate, but it doesn’t allow you to hold the rate at those in-between values indefintiely.

<!-- -->

TimeWarp:WARPTO(timestamp)  
Access  
Method

Parameters  
- **timestamp** – **Scalar**

Returns  
None

Call this method to warp time forward to a universal time stamp. The argument you pass in should be a universal timestamp in seconds. Example: To warp 120 seconds into the future: `kuniverse:timewarp:warpto(time:seconds + 120)`.

Obviously this alters the values of **WARP** and **RATE** while the warping is happening.

<!-- -->

TimeWarp:CANCELWARP()  
Access  
Method

Returns  
None

Call this method to cancel any active warp. This will both interupt any current automated warp (such as one using **WARPTO** or the “Warp Here” user interface) and a manual warp setting (as if you had used the `SET WARP TO 0.` command).

<!-- -->

TimeWarp:PHYSICSDELTAT  
Access  
Get

Type  
**Scalar**

Physics Delta-T. How much time *should* pass between ticks. Note this is not the *actual* time that has passed. For that you should query **time:seconds** regularly and store the timestamps it returns, and compare those timestamps. This value is just the “expected” physics delta-T that you *should* get if everything is running smoothly and your computer can keep up with everything the game is doing.

This value changes depending on your physics warp. Note, if you query it during on-rails warping, it can return some very strange values you shouldn’t trust.

<!-- -->

TimeWarp:ISSETTLED  
Access  
Get

Type  
**Boolean**

When you have just changed the warp speed, the game takes time to “catch up” and achieve the new desired speed. (i.e. if you change your rate from 100x up to 1000x, and you look at the screen, you will see the numbers in the display saying things like “Warp 123x” then “Warp 344x” then “Warp 432x”, etc. There are several “ticks” during which the warp hasn’t yet achieved the desired 1000x level.) This can take a “long” time in computer terms to happen.

You can query this value to find out whether or not the actual warp rate has finally settled on the desired amount yet.

For example:

``` kerboscript
set kuniverse:timewarp:mode to "RAILS".
set kuniverse:timewarp:rate to 1000.
print "starting to change warp".
until kuniverse:timewarp:issettled {
    print "rate = " + round(rate,1).
    wait 0.
}
print "warp is now 1000x".

// The above would output something like this to the screen:
starting to change warp.
rate = 113.5
rate = 143.2
rate = 213.1
rate = 233.2
rate = 250.0
rate = 264.1
rate = 301.5
rate = 320.5
rate = 361.5
rate = 391.3
rate = 421.5
rate = 430.0
rate = 450.5
rate = 471.5
rate = 490.1
rate = 501.5
rate = 613.5
rate = 643.2
rate = 713.1
rate = 733.2
rate = 750.0
rate = 764.1
rate = 801.5
rate = 820.5
rate = 861.5
rate = 891.3
rate = 921.5
rate = 930.0
rate = 950.5
rate = 971.5
rate = 990.1
rate = 1000
warp is now 1000x.
```

### **Backward Compatible Time Warping**

> Time warping is accomplished using the **TimeWarp** structure described above on this page.
>
> But, for backward compatibility, the following shortcut bound names exist as aliases for the functionality in the **TimeWarp** structure.

WARPMODE  
This is identical to **MODE** above.

``` kerboscript
// These two do the same thing:
SET WARPMODE TO "PHYSICS".
SET KUNIVERSE:TIMEWARP:MODE TO "PHYSICS".

// These two do the same thing:
SET WARPMODE TO "RAILS".
SET KUNIVERSE:TIMEWARP:MODE TO "RAILS".
```

<!-- -->

WARP  
This is identical to **WARP** above.

``` kerboscript
// These do the same thing:
SET WARP TO 3.
SET KUNIVERSE:TIMEWARP:WARP to 3.
```

<!-- -->

WARPTO(timestamp)  
This is identical to **WARPTO** above.

``` kerboscript
// These two do the same thing:
WARPTO(time:seconds + 60*60). // warp 1 hour into the future.
KUNIVERSE:TIMEWARP:WARPTO(time:seconds + 60*60).
```


## Drawing Vectors on the Screen

> You can create an object that represents a vector drawn in the flight view, as a holographic image in flight. You may move it to a new location, make it appear or disappear, change its color, and label. This page describes how to do that.

VECDRAW(start, vec, color, label, scale, show, width, pointy, wiping)  

<!-- -->

VECDRAWARGS(start, vec, color, label, scale, show, width, pointy, wiping)  
Both these two function names do the same thing. For historical reasons both names exist, but now they both do the same thing. They create a new `vecdraw` object that you can then manipulate to show things on the screen.

For an explanation what the parameters start, vec, color, label, scale, show, width, pointy, and wiping mean, they correspond to the same suffix names below in the table.

Here are some examples:

``` kerboscript
SET anArrow TO VECDRAW(
      V(0,0,0),
      V(a,b,c),
      RGB(1,0,0),
      "See the arrow?",
      1.0,
      TRUE,
      0.2,
      TRUE,
      TRUE
    ).

SET anArrow TO VECDRAWARGS(
      V(0,0,0),
      V(a,b,c),
      RGB(1,0,0),
      "See the arrow?",
      1.0,
      TRUE,
      0.2,
      TRUE,
      TRUE
    ).
```

Vector arrows can also be created with dynamic positioning and color. To do this, instead of passing static values for the first three arguments of `VECDRAW()` or `VECDRAWARGS()`, you can pass a **Delegate** for any of them, which returns a value of the correct type. Here’s an example where the Start, Vec, and Color are all dynamically adjusted by anonymous delegates that kOS will frequently call for you as it draws the arrow:

``` kerboscript
// Small dynamically moving vecdraw example:
SET anArrow TO VECDRAW(
  { return (6-4*cos(100*time:seconds)) * up:vector. },
  { return (4*sin(100*time:seconds)) * up:vector.  },
  { return RGBA(1, 1, RANDOM(), 1). },
  "Jumping arrow!",
  1.0,
  TRUE,
  0.2,
  TRUE,
  TRUE
).
wait 20. // Give user time to see it in motion.
set anArrow:show to false. // Make it stop drawing.
```

In the above example, `VECDRAW()` detects that the first argument is a delegate, and it uses this information to decide to assign it into **VecDraw:STARTUPDATER**, instead of into **VecDraw:START**. Similarly it detects that the second argument is a delegate, so it assigns it into **VecDraw:VECUPDATER** instead of into **VecDraw:VEC**. And it does the same thing with the third argument, assigning it into **VecDraw:COLORUPDATER**, instead of **VecDraw:COLOR**.

All the parameters of the `VECDRAW()` and `VECDRAWARGS()` are optional. You can leave any of the lastmost parameters off and they will be given a default:

``` kerboscript
Set anArrow TO VECDRAW().
```

Causes it to have these defaults:

| Suffix     | Default                                     |
|------------|---------------------------------------------|
| `START`    | V(0,0,0) (center of the ship is the origin) |
| `VEC`      | V(0,0,0) (no length, so nothing appears)    |
| `COLO[U]R` | White                                       |
| `LABEL`    | Empty string “”                             |
| `SCALE`    | 1.0                                         |
| `SHOW`     | false                                       |
| `WIDTH`    | 0.2                                         |
| `POINTY`   | true                                        |
| `WIPING`   | true                                        |

Defaults {#id1 .colwidths-given .docutils .align-default}

Examples:

``` kerboscript
// Makes a red vecdraw at the origin, pointing 5 meters north,
// with defaults for the un-mentioned
// paramters LABEL, SCALE, SHOW, and WIDTH.
SET vd TO VECDRAW(V(0,0,0), 5*north:vector, red).
```

To make a **VecDraw** disappear, you can either set its **VecDraw:SHOW** to false or just **UNSET** the variable, or re-assign it. An example using **VecDraw** can be seen in the documentation for **POSITIONAT()**.

<!-- -->

CLEARVECDRAWS()  
Sets all visible vecdraws to invisible, everywhere in this kOS CPU. This is useful if you have lost track of the handles to them and can’t turn them off one by one, or if you don’t have the variable scopes present anymore to access the variables that hold them. The system does attempt to clear any vecdraws that go “out of scope”, however the “closures” that keep local variables alive for LOCK statements and for other reasons can keep them from every truely going away in some circumstances. To make the arrow drawings all go away, just call CLEARVECDRAWS() and it will have the same effect as if you had done `SET varname:show to FALSE` for all vecdraw varnames in the entire system.

### Very large Vecdraws only show up on map view, not flight view

If your vecdraw is very big, for example if you try to draw a vector going from your ship to the Sun, or from one planet to another, you may find that it won’t appear at all in the flight view, but will still appear in the map view. There isn’t much that kOS can do about this, as it is a feature of the camera settings chosen by KSP for the flight view camera.

The reason very long vecdraws only get drawn in map view and not the flight view is the same as the reason you can only see distant planets in the map view and not the flight view. Duna should still take up a few pixels of your screen when seen from Kerbin and yet there’s nothing there not even a dot. This has to do with a feature of computer graphics called the “camera far clipping plane”, but the short version is that KSP’s flight camera is configured to be unable to render any polygons where one of that polygons’ vertices is very far away.

### Suffixes of Vecdraw

*structure* VecDraw  
This is a structure that allows you to make a drawing of a vector on the screen in map view or in flight view.

| Suffix | Type | Description |
|----|----|----|
| **START** | **Vector** | Start position of the vector |
| **VEC** | **Vector** | The vector to draw |
| **COLOR** | **Color** | Color of the vector |
| **COLOUR** |  | Same as **COLOR** |
| **LABEL** | **String** | Text to show next to vector |
| **SCALE** | **Scalar** | Scale **VEC** and **WIDTH** but not **START** |
| **SHOW** | **Boolean** | True to enable display to screen |
| **WIDTH** | **Scalar** | width of vector, default is 0.2 |
| **POINTY** | **Boolean** | Will the pointy hat be drawn |
| **STARTUPDATER** | **KosDelegate** | assigns a delegate to auto-update the START attribute. |
| **VECUPDATER** | **KosDelegate** | assigns a delegate to auto-update the VEC attribute. |
| **VECTORUPDATER** |  | Same as **VECUPDATER** |
| **COLORUPDATER** | **KosDelegate** | assigns a delegate to auto-update the COLOR attribute. |
| **COLOURUPDATER** |  | Same as **COLORUPDATER** |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

VecDraw:START  
Access  
Get/Set

Type  
**Vector**

Optional, defaults to V(0,0,0) - position of the tail of the vector to draw in SHIP-RAW coords. V(0,0,0) means the ship Center of Mass.

<!-- -->

VecDraw:VEC  
Access  
Get/Set

Type  
**Vector**

Mandatory - The vector to draw, SHIP-RAW Coords.

<!-- -->

VecDraw:COLOR  
Access  
Get/Set

Type  
**Color**

Optional, defaults to white. This is the color to draw the vector. If you leave the **VecDraw:WIPING** suffix at its default value of True, then there will be a wipe effect such that the line will fade-in as it goes, only becoming this color at the endpoint tip.

(You can pass in an RGBA with an alpha value less than 1.0 if you would like the line to never be fully opaque even at the tip.)

<!-- -->

VecDraw:COLOUR  
Access  
Get/Set

Type  
**Color**

Alias for **VecDraw:COLOR**

<!-- -->

VecDraw:LABEL  
Access  
Get/Set

Type  
**String**

Optional, defaults to “”. Text to show on-screen at the midpoint of the vector. Note the font size the label is displayed in gets stretched when you change the `SCALE` or the `WIDTH` values.

<!-- -->

VecDraw:SCALE  
Access  
Get/Set

Type  
**Scalar**

Optional, defaults to 1.0. Scalar to multiply the VEC by, and the WIDTH, but not the START.

<!-- -->

VecDraw:SHOW  
Access  
Get/Set

Type  
**Boolean**

Set to true to make the arrow appear, false to hide it. Defaults to false until you’re ready to set it to true.

<!-- -->

VecDraw:WIDTH  
Access  
Get/Set

Type  
**Scalar**

Define the width of the drawn line, in meters. The deafult is 0.2 if left off. Note, this also causes the font of the label to be enlarged to match if set to a value larger than 0.2.

<!-- -->

VecDraw:POINTY  
Access  
Get/Set

Type  
**Boolean**

(Defaults to True if left off.) Will this line be drawn with a pointy arrowhead “hat” on the tip to show which end is the start point and which is the end point? If this is false, then Vecdraw draws just a thick line, instead of an arrow.

<!-- -->

VecDraw:WIPING  
Access  
Get/Set

Type  
**Boolean**

(Defaults to True if left off.) If true, this line will be drawn with a “wipe” effect that varies how transparent it is. At the start point it will be a more transparent version of the color you specified in **VecDraw:COLOR**. It will only become the full opacity you requested when it reaches the endpoint of the line. This effect is to help show the direction the arrow is going as it “fades in” to full opacity as it goes along.

If false, then the opacity of the line will not vary. It will draw the whole line at the exact color you specified in the in the **VecDraw:COLOR** SUFFIX. (Which can still be transparent if you use an RGBA() and provide the alpha value.)

<!-- -->

VecDraw:STARTUPDATER  
Access  
Get/Set

Type  
**KosDelegate** with no parameters, returning a **Vector**

This allows you to tell the VecDraw that you’d like it to update the START position of the vector regularly every update, according to your own scripted code.

You create a **KosDelegate** that takes no parameters, and returns a vector, which the system will automatically assign to the `START` suffix every update. Be aware that this system does eat into the instructions available per update, so if you make this delegate do too much work, it will slow down your script’s performance.

To make the system stop calling your delegate, set this suffix to the magic keyword **DONOTHING**.

Example:

``` kerboscript
// This example will bounce the arrow up and down over time for a few seconds,
// moving the location of the vector's start according to a sine wave over time:
set vd to vecdraw(v(0,0,0), ship:north:vector*5, green, "bouncing arrow", 1.0, true, 0.2).
print "Moving the arrow up and down for a few seconds.".
set vd:startupdater to { return ship:up:vector*3*sin(time:seconds*180). }.
wait 5.
print "Stopping the arrow movement.".
set vd:startupdater to DONOTHING.
wait 3.
print "Removing the arrow.".
set vd to 0.
```

New in version 1.1.0: scripted Delegate callbacks such as this did not exist prior to kOS version 1.1.0

<!-- -->

VecDraw:VECUPDATER  
Access  
Get/Set

Type  
**KosDelegate** with no parameters, returning a **Vector**

This allows you to tell the VecDraw that you’d like it to update the `VEC` suffix of the vector regularly every update, according to your own scripted code.

You create a **KosDelegate** that takes no parameters, and returns a vector, which the system will automatically assign to the `VEC` suffix every update. Be aware that this system does eat into the instructions available per update, so if you make this delegate do too much work, it will slow down your script’s performance.

To make the system stop calling your delegate, set this suffix to the magic keyword **DONOTHING**.

Example:

``` kerboscript
// This example will spin the arrow around in a circle by leaving the start
// where it is but moving the tip by trig functions:
set vd to vecdraw(v(0,0,0), v(5,0,0), green, "spinning arrow", 1.0, true, 0.2).
print "Moving the arrow in a circle for a few seconds.".
set vd:vecupdater to {
   return ship:up:vector*5*sin(time:seconds*180) + ship:north:vector*5*cos(time:seconds*180). }.
wait 5.
print "Stopping the arrow movement.".
set vd:vecupdater to DONOTHING.
wait 3.
print "Removing the arrow.".
set vd to 0.
```

New in version 1.1.0: scripted Delegate callbacks such as this did not exist prior to kOS version 1.1.0

<!-- -->

VecDraw:VECTORUPDATER  
This is just an alias for **VecDraw:VECUPDATER**.

<!-- -->

VecDraw:COLORUPDATER  
Access  
Get/Set

Type  
**KosDelegate** with no parameters, returning a `Color`

This allows you to tell the VecDraw that you’d like it to update the `COLOR`/`COLOUR` suffix of the vector regularly every update, according to your own scripted code.

You create a **KosDelegate** that takes no parameters, and returns a Color, which the system will automatically assign to the `COLOR` suffix every update. Be aware that this system does eat into the instructions available per update, so if you make this delegate do too much work, it will slow down your script’s performance.

To make the system stop calling your delegate, set this suffix to the magic keyword **DONOTHING**.

Example:

``` kerboscript
// This example will change how opaque the arrow is over time by changing
// the 'alpha' of its color:
set vd to vecdraw(v(0,0,0), ship:north:vector*5, green, "fading arrow", 1.0, true, 0.2).
print "Fading the arrow in and out for a few seconds.".
set vd:colorupdater to { return RGBA(0,1,0,sin(time:seconds*180)). }.
wait 5.
print "Stopping the color change.".
set vd:colorupdater to DONOTHING.
wait 3.
print "Removing the arrow.".
set vd to 0.
```

New in version 1.1.0: scripted Delegate callbacks such as this did not exist prior to kOS version 1.1.0

<!-- -->

VecDraw:COLOURUPDATER  
This is just an alias for **VecDraw:COLORUPDATER**.


A `VersionInfo` is a structure that breaks the version string for kOS down into its component fields as numbers (rather than as a string) so you can look at them one at a time.

You obtain a **VersionInfo** by calling **CORE:VERSION**.

## Structure

*structure* VersionInfo  
| Suffix | Type | Get/Set | Description |
|----|----|----|----|
| **MAJOR** | **Scalar** | get only | The “NN” in the version string `vNN.xx.xx.xx`. |
| **MINOR** | **Scalar** | get only | The “NN” in the version string `vxx.NN.xx.xx`. |
| **PATCH** | **Scalar** | get only | The “NN” in the version string `vxx.xx.NN.xx`. |
| **BUILD** | **Scalar** | get only | The “NN” in the version string `vxx.xx.xx.NN`. |

Members {#id1 .colwidths-given .docutils .align-default}

<!-- -->

VersionInfo:MAJOR  
Access  
Get only

Type  
**Scalar**.

The first number in the version string. i.e. the “NN” in the version string `vNN.xx.xx.xx`.

<!-- -->

VersionInfo:MINOR  
Access  
Get only

Type  
**Scalar**.

The second number in the version string. i.e. the “NN” in the version string `vxx.NN.xx.xx`.

<!-- -->

VersionInfo:PATCH  
Access  
Get only

Type  
**Scalar**.

The third number in the version string. i.e. the “NN” in the version string `vxx.xx.NN.xx`.

<!-- -->

VersionInfo:BUILD  
Access  
Get only

Type  
**Scalar**.

The fourth number in the version string. i.e. the “NN” in the version string `vxx.xx.xx.NN`.


## Voice

This structure represents a single one of the **‘voices’** in the built-in sound chip called **SKID** in the kOS CPU. Please refer to the **SKID chip** documentation page if you have not already done so before reading this page. The things mentioned here are just ways to access the features of the SKID chip so they won’t be fully explained on this page, instead just referring to the SKID documentation with links.

Contents

- **Functions**

- **Structure**

- **Example Song**

### **Functions**

GETVOICE(num)  
Returns  
**Voice**

To access one of the **voices** of the **SKID** chip, you use the `GetVoice(num)` built-in function.

Where `num` is the number of the hardware voice you’re interested in accessing. (The numbering starts with the first voice being called 0).

<!-- -->

STOPALLVOICES()  
Returns  
None

This will stop all voices. If the voice is scheduled to play additional notes, they will not be played. If the voice in the middle of playing a note, that note will be stopped.

Each voice is capable of playing one note at a time, or a series of notes from a song (a **List** of **Note**’s), but what matters is that one voice can’t play two notes at once. To do that you need to use multiple voices. For simple one-voice situations, you probably only need to ever use voice 0.

### **Structure**

*structure* Voice  
| Suffix | Type | Get/Set/Call | Description |
|----|----|----|----|
| **ATTACK** | **Scalar** | Get/Set | The *Attack* setting of the SKID voice’s **ADSR Envelope** |
| **DECAY** | **Scalar** | Get/Set | The *Decay* setting of the SKID voice’s **ADSR Envelope** |
| **SUSTAIN** | **Scalar** | Get/Set | The *Sustain* setting of the SKID voice’s **ADSR Envelope** |
| **RELEASE** | **Scalar** | Get/Set | The *Release* setting of the SKID voice’s **ADSR Envelope** |
| **VOLUME** | **Scalar** | Get/Set | The default volume to play the notes on this voice. |
| **WAVE** | **String** | Get/Set | The name for the **waveform** you want this voice to use. |
| **PLAY(note_or_list)** | None | Call | The method that actually causes the voice to make some sound. |
| **STOP()** | None | Call | Stop playing note on this voice instance. |
| **LOOP** | **Boolean** | Get/Set | Whether or not the voice should keep re-playing the song that was queued with PLAY(). |
| **ISPLAYING** | **Boolean** | Get/Set | The playing status of voice. |
| **TEMPO** | **Scalar** | Get/Set | Stretches or shrinks the duration of the notes to speed up or slow down the song. |

Members {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Voice:ATTACK  
Access  
Get/Set

Type  
**Scalar** (seconds)

The *Attack* setting of the SKID voice’s **ADSR Envelope**. This value is in seconds (usually a fractional portion of a second).

<!-- -->

Voice:DECAY  
Access  
Get/Set

Type  
**Scalar** (seconds)

The *Decay* setting of the SKID voice’s **ADSR Envelope**. This value is in seconds (usually a fractional portion of a second).

<!-- -->

Voice:SUSTAIN  
Access  
Get/Set

Type  
**Scalar** in the range \[0..1\]

The *Sustain* setting of the SKID voice’s **ADSR Envelope**. Unlike the other values in the ASDR Envelope, this setting is NOT a measure of time. This is a coefficient to multiply the volume by during the sustain portion of the notes that are being played on this voice. (i.e. 0.5 would mean “sustain at half volume”).

<!-- -->

Voice:RELEASE  
Access  
Get/Set

Type  
**Scalar** (seconds)

The *Release* setting of the SKID voice’s **ADSR Envelope**. This value is in seconds (usually a fractional portion of a second). Note, that in order for this setting to have any real effect, the notes that are being played have to have their **KeyDownLength** set to be shorter than their `Duration<Note:DURATION`, otherwise the notes will still cut off before the Release has a chance to happen.

<!-- -->

Voice:VOLUME  
Access  
Get/Set

Type  
**Scalar**

The “peak” volume of the notes played on this voice, when they hit the top of their initial spike in the **ADSR Envelope**. While conceptually the max value is 1.0, in practice it can often go higher because the KSP game setting for User Interface volume is usually only at 50%, and in that scenario putting a 1.0 here would put the max at 50%, *really*. Setting this value to 0 will silence the voice.

<!-- -->

Voice:WAVE  
Access  
Get/Set

Type  
**String**

To select which of the SKID chip’s **waveform generators** you want this voice to use, set this to the string name of that waveform. If you use a string that isn’t one of the ones listed there (i.e. “triangle”, “noise”, “square”, etc) then the attempt to set this value will be ignored and it will remain at its previous value.

<!-- -->

Voice:PLAY(note_or_list)  
Access  
Call (method)

Parameters  
- **note_or_list** – Either one **Note** or a **List** of **Note**’s

Returns  
None

To cause the SKID chip to actually emit a sound, you need to use this suffix method. There are two ways it can be called:

**Play just one note** : To play a single note, you can call PLAY(), passing it one note object. Usually you construct the note object on the fly as you call Play, like so:

``` kerboscript
SET V0 to GetVoice(0).
V0:PLAY(NOTE(440,0.5)).
```

**Play a list of notes** : To play a full list of notes (which could even encode an entire song), you can call PLAY, passing it a **List** of **Note**’s. It will recognize that it is receiving a list of notes, and begin playing through them one at a time, only playing the next note when the previous note’s **DURATION** is finished:

``` kerboscript
SET V0 to GetVoice(0).
V0:PLAY(
    LIST(
        NOTE(440, 0.5),
        NOTE(400, 0.2),
        SLIDENOTE(410, 350, 0.3)
        )
    ).
```

**Notes play in the background**: In *either case*, whether playing a single note or a list of notes, the `PLAY()` method will return immediately, *before even the first note has begun playing*. It queues the note(s) to play, rather than waiting for them to finish. This lets your main program continue doing its work without waiting for the sound to finish.

**Calling PLAY() again on the same voice aborts the previous PLAY()**: Because the notes play in the background, it’s possible to execute another PLAY() call while a previous one hasn’t finished its work yet. If you do this, then the previous thing that was playing will quit, to be replaced by the new thing.

**But PLAY() can be called simultaneously on different voices**: (In fact that’s the whole point of having different voices.). Calling PLAY() again on a *different* voice number will not abort the previous call to PLAY(). It only aborts the previous PLAY() when it’s being done on the *same* voice.

<!-- -->

Voice:STOP()  
Access  
Call (method)

Returns  
None

Calling this method will tell the voice to stop playing notes. If there are any notes queued to be played, they will not be played. If a note is currently being played, that note will be stopped.

<!-- -->

Voice:LOOP  
Access  
Get/Set

Type  
**Boolean**

If this is set to true, then the PLAY() method of this voice will keep on playing the same list of notes continually (starting over with the first note after the last note has finished). Note that for the purpose of this, a play command that was only given a single note to play still counts as a ‘song’ that is one note long (i.e. it will keep repeating the same note continually).

<!-- -->

Voice:ISPLAYING  
Access  
Get/Set

Type  
**Boolean**

**Get**: If this voice is currently playing a note or list of notes that was previously passed in to the `PLAY()` method, then this returns true. Note that if **LOOP** is true, then this will never become false unless you set it to become false.

**Set**: If you set this value to FALSE, that will force the voice to stop playing whatever it was playing, and shut it up. (Setting it to true doesn’t really mean anything. It becomes true because the PLAY() method was called. You can’t restart a song just by setting this to true because when it becomes false, the voice “throws away” its memory of the song it was playing.)

<!-- -->

Voice:TEMPO  
Access  
Get/Set

Type  
**Scalar**

When the voice is playing a **Note** or (more usefully) a **List** of **Note**’s, it will stretch or shrink the durations of those notes by multiplying them by this scaling factor. At 1.0 (the default), that means that when a note *says* it lasts for 1 second, then it really does. But if this tempo was set to, say 1.5, then that would mean that each time a note claims it wants to play for 1 second, it would really end up playing for 1.5 seconds on this voice. (or if you set the tempo to 0.5, then all songs will play their notes at double speed (each note only lasting half as long as it “should”).)

In other words, setting this to a value less than 1.0 will speed up the song, and setting it to a value greater than 1.0 will slow it down (which might be the opposite of what you’d expect with it being called “tempo”, but what else should we have called it? “slowpo”?)

Changes to this value take effect as soon as the next note in the song starts. (You do not need to re-run the PLAY() method. It will change the speed in mid-song.)

Be aware that this *only* scales the timings of the **Note**’s **KEYDOWNLENGTH** and **DURATION** timings. It does not affect the timings in the **ADSR Envelope**, as those represent what are meant to be physical properties of the “instrument” the voice is playing on. This means if you set the tempo too fast, it will start cutting off the full duration of the “envelope” of the notes, if you are playing the notes with settings that have a slow attack or decay.

### **Example Song**

Below is a more complex full example that demonstrates the chip a bit more. Type it in (or cut and paste it) to see the system at work:

``` kerboscript
brakes on.
set song to list().
song:add(note("b4", 0.25, 0.20)). // Ma-
song:add(note("a4", 0.25, 0.20)). // -ry
song:add(note("g4", 0.25, 0.20)). // had
song:add(note("a4", 0.25, 0.20)). // a
song:add(note("b4", 0.25, 0.20)). // lit-
song:add(note("b4", 0.25, 0.20)). // -tle
song:add(note("b4", 0.5 , 0.45)). // lamb,
song:add(note("a4", 0.25, 0.20)). // lit-
song:add(note("a4", 0.25, 0.20)). // -tle
song:add(note("a4", 0.5 , 0.45)). // lamb
song:add(note("b4", 0.25, 0.20)). // lit-
song:add(note("b4", 0.25, 0.20)). // -tle
song:add(note("b4", 0.5 , 0.45)). // lamb

song:add(note("b4", 0.25, 0.20)). // Ma-
song:add(note("a4", 0.25, 0.20)). // -ry
song:add(note("g4", 0.25, 0.20)). // had
song:add(note("a4", 0.25, 0.20)). // a
song:add(note("b4", 0.25, 0.20)). // lit-
song:add(note("b4", 0.25, 0.20)). // -tle
song:add(note("b4", 0.25, 0.20)). // lamb,
song:add(note("b4", 0.25, 0.20)). // Its
song:add(note("a4", 0.25, 0.20)). // fleece
song:add(note("a4", 0.25, 0.20)). // was
song:add(note("b4", 0.25, 0.20)). // white
song:add(note("a4", 0.25, 0.20)). // as
song:add(note("g4", 1   , 0.95)). // snow

set v0 to getvoice(0).

set v0:attack to 0.0333. // take 1/30 th of a second to max volume.
set v0:decay to 0.02.  // take 1/50th second to drop back down to sustain.
set v0:sustain to 0.80. // sustain at 80% of max vol.
set v0:release to 0.05. // takes 1/20th of a second to fall to zero volume at the end.

for wavename in LIST("square", "triangle", "sawtooth", "sine") { // Let's not do "noise" - it sounds dumb for music
  set v0:wave to wavename.
  v0:play(song).
  print "Playing song in waveform : " + wavename.
  wait until not v0:isplaying.
  wait 1.
}
```


## Waypoints

Waypoints are the location markers you can see on the map view showing you where contracts are targeted for. With this structure, you can obtain coordinate data for the locations of these waypoints.

WAYPOINT(name)  
Parameters  
- **name** – (**String**) Name of the waypoint as it appears on the map or in the contract description

Returns  
**Waypoint**

This creates a new Waypoint from a name of a waypoint you read from the contract paramters. Note that this only works on contracts you’ve accpted. Waypoints for proposed contracts haven’t accepted yet do not actually work in kOS.

SET spot TO WAYPOINT(“herman’s folly beta”).

The name match is case-insensitive.

<!-- -->

ALLWAYPOINTS()  
Returns  
**List** of **Waypoint**

This creates a **List** of **Waypoint** structures for all accepted contracts. Waypoints for proposed contracts you haven’t accepted yet do not appear in the list.

<!-- -->

*structure* Waypoint  
| Suffix          | Type           |
|-----------------|----------------|
| **NAME**        | **String**     |
| **BODY**        | BodyTarget     |
| **GEOPOSITION** | GeoCoordinates |
| **POSITION**    | Vector         |
| **ALTITUDE**    | **Scalar**     |
| **AGL**         | **Scalar**     |
| **NEARSURFACE** | **Boolean**    |
| **GROUNDED**    | **Boolean**    |
| **INDEX**       | **Scalar**     |
| **CLUSTERED**   | **Boolean**    |
| **ISSELECTED**  | **Boolean**    |

**Members** {#id1 .colwidths-given .docutils .align-default}

<!-- -->

Waypoint:NAME  
Type  
**String**

Access  
Get only

Name of waypoint as it appears on the map and contract

<!-- -->

Waypoint:BODY  
Type  
BodyTarget

Access  
Get only

Celestial body the waypoint is attached to

<!-- -->

Waypoint:GEOPOSITION  
Type  
GeoCoordinates

Access  
Get only

The LATLNG of this waypoint

<!-- -->

Waypoint:POSITION  
Type  
Vector

Access  
Get only

The Vector position of this waypoint in 3D space, in ship-raw coords.

<!-- -->

Waypoint:ALTITUDE  
Type  
**Scalar**

Access  
Get only

Altitude of waypoint **above “sea” level**. Warning, this a point somewhere in the midst of the contract altitude range, not the edge of the altitude range. It corresponds towhere the marker tip hovers on the map, which is not actually at the very edge of the contract condition’s range. It represents a typical midling location inside the contract’s altitude range.

<!-- -->

Waypoint:AGL  
Type  
**Scalar**

Access  
Get only

Altitude of waypoint **above ground**. Warning, this a point somewhere in the midst of the contract altitude range, not the edge of the altitude range. It corresponds to where the marker tip hovers on the map, which is not actually at the very edge of the contract condition’s range. It represents a typical midling location inside the contract’s altitude range.

<!-- -->

Waypoint:NEARSURFACE  
Type  
**Boolean**

Access  
Get only

True if waypoint is a point near or on the body rather than high in orbit.

<!-- -->

Waypoint:GROUNDED  
Type  
**Boolean**

Access  
Get only

True if waypoint is actually glued to the ground.

<!-- -->

Waypoint:INDEX  
Type  
**Scalar**

Access  
Get only

The integer index of this waypoint amongst its cluster of sibling waypoints. In other words, when you have a cluster of waypoints called “Somewhere Alpha”, “Somewhere Beta”, and “Somewhere Gamma”, then the alpha site has index 0, the beta site has index 1 and the gamma site has index 2. When Waypoint:CLUSTERED is false, this value is zero but meaningless.

<!-- -->

Waypoint:CLUSTERED  
Type  
**Boolean**

Access  
Get only

True if this waypoint is part of a set of clustered waypoints with greek letter names appended (Alpha, Beta, Gamma, etc). If true, there should be a one-to-one correspondence with the greek letter name and the :INDEX suffix. (0 = Alpha, 1 = Beta, 2 = Gamma, etc).

<!-- -->

Waypoint:ISSELECTED  
Type  
**Boolean**

Access  
Get only

True if navigation has been activated on this waypoint.
