# Miscellaneous Pages

## kOS: Kerbal Operating System

|                        |              |                     |
|------------------------|--------------|---------------------|
| **Full Documentation** | **Download** | **Getting started** |

``` kerboscript
PRINT "Hello World.".
PRINT "These are the documents for Kerbal Operating System.".
```

### The do-it-yourself autopilot

**kOS**, or Kerbal Operating System, is a community-supported mod for the popular game **Kerbal Space Program**

**kOS** is an autopilot you script yourself. **kOS** is to programming, what Kerbal Space Program itself is to rocket science. You don’t have to know what you’re doing to get started, but you may find yourself learning a lot by accident as you play with it. And if you already know a lot about the topic, it will still be able to hold your interest. **kOS** is meant to scale with the skill level of the user. You can start off doing very small simple things with it, and get more and more into using its features as you go.

### What it does

**kOS** introduces a few new parts that each contain a simulated computer capable of running programs written in its own scripting language called **kerboscript**. The computer has powerful smarts built in to the hardware that allow it to do complex spacecraft operations in one command, thus making it possible to make complex programs with only a few lines of script text.

The intent of **kOS** is to be a fully in-game item that lives inside the Kerbal’s universe. The program isn’t running on your own gaming computer, but rather it’s being run in a virtual machine that is simulated in the underlying Unity engine.

### Get me Started!

There is a quickstart tutorial for people new to **kOS** that gets you off the ground with a very simple launching script, sufficient to be an introduction for people new to the mod. **Go ahead and give it a try**.

### Installation

Like other Kerbal Space Program mods, simply copy the contents of the zip file into your Kerbal Space Program folder, where it will install into your `GameData` folder.

**The mod is downloadable from a number of locations**.

### Documentation

The page you are looking at right now is the entry point into the full documentation of kOS. See the full table of contents here: **Full Documentation**.

### Online Community

**kOS has an active community** of users willing to help each other with ideas and algorithms.

### History

kOS was originally begun as a mod by a single author, Kevin Laity aka Nivekk. Although the project has undergone massive changes since then and now has a very different underlying architecture and is under active development by a **different set of people**, none of that would have been possible without his original vision and work.


## Downloads and Video Links

> Useful link resources for kOS:

### Obtaining kOS itself

> The kOS mod can be obtained a number of ways:
>
> - **Use CKAN**. The Comprehensive Kerbal Archive Network. If you install the CKAN program, it can manage your mods for you and check for updates whenever you run it. kOS sends update information to CKAN so kOS updates should appear in your CKAN manager tool as soon as they’re released.
>
> - **Download from github directly** Github is where development of the mod occurs, and new releases will apear there first, without delays, and its where old obsolete releases can be found, if you need one for use with an older version of KSP.
>
> - **Use SpaceDock** SpaceDock is a community supported Kerbal Space Program mod hosting site that behaves much like Curse, but without Curse’s embedded advertisements all over the webpage. It was designed as the successor to KerbalStuff.
>
> - **Download from Curse** Love it or Loathe it, Curse is the official place SQUAD points people to for KSP addons, so we make it available there too.

### Change Log

> - **Change Log** on Github.

### Online Community

There are two good places to go for help and sharing of ideas with other users of kOS, and the developers of the mod frequent those locations too:

- **/r/kos on reddit**

- **On Kerbal Space Program’s forum**

Of these two locations, the Reddit one tends to be more active because it allows multiple sub-threads about kOS. On the Kerbal Space Program forum, all kOS talk occurs in one uniform thread, which is a little less useful for discussing different ideas and different scripts.

### Show and Tell, and Tutorials

> There are a number of people who have created helpful tutorials for kOS, and others who’ve created show and tell videos showing the nifty things they’ve done with kOS. If you’d like to have your video added to this section please contact the authors of over on github at **https://github.com/KSP-KOS/KOS**.
>
> Note that there is category overlap as often a showoff video is also a sort of tutorial too.

**Tutorials**

> - **Seth Persigehl’s Tutorial playlist**
>
> - **CheersKevinGames** A channel devoted to a career mode game played with kOS from day 1, in which no Kerbals themselves are allowed to touch the controls. All piloting is performed by kOS programs. Also works as a good deep explanation of many topics to new users of the mod, and people new to programming in general.

**Show and Tell**

> - **Ozin’s amazing drone video**
>
> - **Dunbaratu’s user scripts playlist**
>
> - **Seth Persihel’s SpaceX-style first stage return in FAR**
>
> - **NearlyEnoughDice demonstrating a leg leveller**
>
> - **Allmhuran’s Mechs with scripted AI**
>
> - **Scripted airplane takeoff, waypoint seek, and landing** Some of these are very old and out of date, going back as far as kOS version 0.65. The actual code used may have to be tweaked a bit to work with recent kOS releases.
>
> - **Parasite’s first docking script, reddit post**


## Community Examples Library

Starting with version 0.17.0 of kOS, we have decided to support a separate repository of examples and libraries that “live” entirely in Kerboscript code only. This is a useful place to find helpful code written mostly by other users of kOS, some of whom may be members of the main kOS development team, but most of whom are not and are just ordinary users of kOS like you.

The separate repository is found here:

**https://github.com/KSP-KOS/KSLib**

Some examples of useful things you can find there are:

- A library for getting **navball orientation** information:

- An example of how to use the **sasmode** feature:

- A helpful set of routines letting you enumerate over lists, queues, and stacks, using callback delegates.

- An example of a seven-segment display controller.

- A keypad emulator that lets you move a ‘finger’ cursor around a visual keyboard and type letters.

- A library for drawing chunky lines out of the character cells of the terminal.

- A library routine to help calculate when to launch from the launchpad to match a given target inclination orbit.


## Contribute

### How to Contribute to this Project

Do you know or are willing to learn C# and the **KSP** public API? Great, we could use your help! The source code for **kOS** is kept on **github** under **https://github.com/KSP-KOS/KOS**.

If you are already quite familiar with git and Github, the usual Github project development path is used:

> - Tell github to fork the main repository to your own github clone of it.
>
> - Clone your fork to your local computer.
>
> - On your local computer, make a branch from `develop` (don’t edit `develop` directly) and make your changes in your branch.
>
> - Commit your changes and push them up to the same branch name on your github fork.
>
> - Make a Pull Request on Github to merge the branch from your fork to the `develop` branch of the main repository.
>
> - Wait for a developer to notice the Pull Request and start examining it. There should be at the very least a comment letting you know it’s being looked at, within a short time. KSP-KOS is quite actively developed and someone should notice it soon.
>
> - Your request is more likely to get merged quickly if you make sure the `develop` branch you start from is always up to date with the latest upstream develop when you first split your branch from it. If it takes a long time to finish, it may be a good idea to check again before making the Pull Request to see if there’s been any new upstream `develop` changes, and merge them into your branch yourself so the rest of the team has an easier time deciphering the git diff output.

If you do know how to program on large projects and would like to contribute, but just aren’t familiar with how git and Github do repository management, contact one of the developers and ask for help on how to get started, or ask to be added to the Slack channel first.

### Slack Chat

There is an active Slack chat channel where the developers often discuss complex ideas before even mentioning them in a github issue or pull request. If you wish to be added to this channel, please contact one of the main developers to ask to be invited to the channel.

### How to get credited in the next Release

After version 0.19.0, Only people who opt-in to being credited will be mentioned in the release notes.

When you contribute to the development of the mod, if you wish to be named a certain way in the next release notes, then add your edit to the `### Contributors` section of the CHANGELOG.md file in your pull request. In past releases we have tried to scour the github history to find all authors and it’s a bit of a pain to pull the data together. In future releases we will simply rely on this opt-in technique. If you don’t edit the file, you won’t be opted-in to the contributors section. This also avoids the hassle of having to ask everyone’s permission in the last days of putting a release out, and then waiting for people’s responses.

### How to Edit this Documentation

This documentation was written using **reStructuredText** and compiled into HTML using **Sphinx** and the **Read The Docs Theme**.

To re-build the documentation tree locally, get a local clone of the project, cd into the doc/ directory, and do these two commands:

    make clean
    make html

Note, this requires you set up Sphinx and Read-the-Docs first, as described in the links above.

This documentation system was first set up for us by Johann Goetz, to whom we are grateful:


## Getting Help

Although we do our best to be as clear as possible in the documentation, it is inevitable that some questions will be left unanswered. If you need help in any way, we have several channels for that purpose.

### Reddit

The **kOS subreddit**. The subreddit is best for questions that take a bit of time to answer, such as when you can’t figure out what’s wrong with a script and need to show it to people to ask your question. People also use the subreddit to show examples of their own kerboscript code so it can be a good place to find inspiration.

### Discord

The **Discord server** is also a place to ask questions or discuss the mod. Given the more immediate nature of Discord as opposed to Reddit, it is more suited to very short questions that take less time to answer, or just general back-and-forth discussion about the mod.

### Github Issues

If you find a bug, have a general question about the project, or want to contribute to the project, you can open an issue on **GitHub**.


## Changes from version to version

This is a place to mention important documentation changes that come with each version release. Mostly it’s here so you can have links to jump to where the changes are elsewhere in this documentation site. The changes are not fully described here because the intention is to let you go through the list and click on the links to see the changes.

This list is NOT a comprehensive list of everything. Specifically, minor one-line changes, or bug fixes that didn’t alter the documentation, are not mentioned here.

Also changes that might alter the user visual interface but not change what a script does won’t be mentioned here. (For example, putting a new button on the toolbar dialog.)

Most importantly, changes that might have broken previously working scripts are not always signposted here. To be sure, you should read the change log in the main github repository, which is repeated in the release announcements that are made in various places with each release.

- **Changes in 1.4.0.0**

  - **CLOBBERBUILTINS**

  - **VESSEL SUFFIXES THRUST, ENGINES, RCS**

  - **OPCODESLEFT**

  - **BINARY MODE FILE READ**

  - **Function BODYATMOSPHERE**

- **Changes in 1.3**

  - **Nodes with ETA or Universal Time**

  - **TimeSpan split into two types TimeStamp and TimeSpan**

  - **Search on sub-branches of a vessel**

  - **Can Set the RCS Deadband**

  - **SteeringManager Epislon**

  - **Random seed**

  - **Suppress Autopilot**

  - **GET/SET Player’s trim**

  - **Addon Trajectories changes**

  - **Launch craft picking the crew list**

  - **Asteroid-related vessel suffixes**

  - **Stock Delta-V Info**

  - **RCS Part type**

  - **Engine fuel info**

  - **CreateOrbit from position and velocity**

  - **Ranges take fractional numbers**

  - **Numerous mistake fixes**

- **Changes in 1.2**

  - **FLOOR and CEILING by decimal place**

  - **Added ROLL to HEADING()**

  - **Bodyexists**

  - **Wordwrap on Labels**

  - **CreateOrbit**

  - **Docking port partner query**

  - **Waypoint ISSELECTED**

- **Changes in 1.1.9.0**

  - **BOUNDING BOX**

  - **TERNARY OPERATOR “CHOOSE”**

  - **New suffixes for Vecdraw**

  - **Lexicon Suffixes**

  - **Terminal default size**

  - **Additional Atmospheric information**

  - **UNSET documentation**

  - **LIST command**

  - **DROPPRIORITY()**

- **Changes in 1.1.8.0**

- **Changes in 1.1.7.0**

  - **IR Next**

  - **CORE:TAG**

  - **TIME**

  - **PAUSE**

  - **List Fonts**

- **Changes in 1.1.6.2**

- **Changes in 1.1.6.1**

- **Changes in 1.1.6.0**

  - **GUI tooltips**

  - **5% null zone**

  - **Part:CID**

  - **An External Tutorial**

  - **G and G0 constants**

  - **Removed old notices**

  - **Document Simulate in BG**

  - **Stage/decouple docs**

  - **Vecdraw delegate**

  - **Vector math link changes**

  - **New suffixes on Body page**

  - **New Basic tutoial**

  - **Clarified CPU hardware page**

- **Changes in 1.1.5.2**

- **Changes in 1.1.5.0**

- **Changes in 1.1.4.0**

- **Changes in 1.1.3.0**

- **Changes in 1.1.2**

- **Changes in 1.1.1**

- **Changes in 1.1.0**

  - **GUI**

  - **Terminal Font**

  - **Regex Part Searches**

  - **Triggers take locals**

  - **Altitude pressure**

  - **LATLNG of other body**

- **Changes in 1.0.3**

- **Changes in 1.0.2**

  - **Sound/Kerbal Interface Device (SKID)**

  - **CommNet Support**

  - **Trajectories Support**

  - **Also Added**

- **Changes in 1.0.1**

  - **Terminal Input**

  - **Timewarp**

- **Changes in 1.0.0**

  - **Subdirectories**

    - **Boot Subdirectory**

    - **PATH structure**

    - **New RUNPATH command**

  - **Communications**

    - **Message Structure**

  - **Anonymous functions**

  - **Allow scripted vessel launches**

  - **ETA to SOI change**

  - **VESSEL:CONTROLPART**

  - **Maneuver nodes as a list**

  - **More pseudo-action-groups**

  - **Get Navball Mode**

  - **UniqueSet**

- **Changes in 0.20.1**

  - **3-axis Gimbal Disabling**

- **Changes in 0.20.0**

- **Changes in 0.19.3**

  - **Interuptable Triggers**

  - **Script Profiling**

  - **Compiled LOCK**

  - **ON Using Expressions**

- **Changes in 0.19.2**

  - **FORCEACTIVE**

- **Changes in 0.19.1**

  - **Mentioned PIDLoop() function in tutorial**

  - **New Terminal brightness and char size features**

- **Changes in 0.19.0**

  - **Art asset changes**

  - **Varying Power Consumption**

  - **Delegates (function pointers)**

  - **Optional Defaulted Parameters**

  - **File I/O**

  - **Serialization in JSON**

  - **Universal Object Suffixes**

  - **Multimode Engine and Gimbal Support**

  - **DMagic Orbital Science**

  - **Range**

  - **Char and Unchar**

  - **For loop on string chars**

  - **HASTARGET, HASNODE**

  - **JOIN**

  - **Hours per day**

  - **Archive**

- **Changes in 0.18.2**

  - **Queue and Stack**

  - **Run Once**

  - **Volumes and Processors integration**

  - **Debuglog**

- **Changes in 0.18.1**

- **Changes in 0.18 - Steering Much Betterer**

  - **Steering Overhaul**

  - **Lexicon**

  - **String methods**

  - **Science Experiment Control**

  - **Crew Member API**

  - **LOADISTANCE**

  - **Infernal Robotics Part suffix**

  - **Renamed built-ins**

  - **Enforces control of own-vessel only**

  - **New quickstart tutorial**

  - **A few more constants**

  - **Dynamic pressure**

  - **DEFINED keyword**

  - **KUNIVERSE**

  - **SolarPrimeVector**

- **Changes in 0.17.3**

  - **New Looping control flow, the FROM loop**

  - **Short-Circuit Booleans**

  - **New Infernal Robotics interface**

  - **New RemoteTech interface**

  - **Deprecated INCOMMRANGE**

  - **Updated thrust calculations for 1.0.x**

  - **New CORE struct**

  - **Updated boot file name handling**

  - **Docking port, element, and vessel references**

  - **New sounds and terminal features**

  - **Clear vecdraws all at once**

- **Changes in 0.17.0**

  - **Variables can now be local**

  - **Kerboscript has User Functions**

  - **Community Examples Library**

  - **Physics Ticks not Update Ticks**

  - **Ability to use SAS modes from KSP 0.90**

  - **Blizzy ToolBar Support**

  - **Ability to define colors using HSV**

  - **Ability to highlight a part in color**

  - **Better user interface for selecting boot scripts**

  - **Disks can be made bigger with tweakable slider**

  - **You Can Transfer Resources**

  - **Kerbal Alarm Clock support**

  - **Query the docked elements of a vessel**

  - **Support for Action Groups Extended**

  - **LIST constructor can now initialize lists**

  - **ISDEAD suffix for Vessel**

------------------------------------------------------------------------

### **Changes in 1.4.0.0**

#### **CLOBBERBUILTINS**

The bugfix to prevent a local variable from clobbering a builtin name could make existing scripts have to rename a variable or two. As such there is now a compiler directive, **@CLOBBERBUILTINS** to get the old behavior back again. Use this if you don’t want to rename any variables in old scripts. But be warned that renaming those variables, rather than using this directive, is probably the better practice going forward.

Documentation now describes that comma separated `LOCAL` and `SET` declaration statements now allow initializers.

#### **VESSEL SUFFIXES THRUST, ENGINES, RCS**

Added **VESSEL:THRUST**, **VESSEL:ENGINES**, and **VESSEL:RCS**

#### **OPCODESLEFT**

Added **OPCODESLEFT** bound variable

#### **BINARY MODE FILE READ**

Added **FileContent:BINARY** to let you read a binary file as a LIST of numbers 0-255 for the byte values in the file.

#### **Function BODYATMOSPHERE**

Added **BODYATMOSPHERE** as an alternate way to obtain the atmosphere information about a body. Actually this function had already existed. It just hadn’t been documented.

### **Changes in 1.3**

#### **Nodes with ETA or Universal Time**

**NODE(time, radial, normal, prograde)** now accepts time in **TimeStamp** and **TimeSpan** inputs, as well as the old practice of using scalar numbers of seconds. If a **TimeSpan** is used, the time is an ETA time, else it’s a UT time. There is also a new suffix, `Node:TIME` to report the UT time.

#### **TimeSpan split into two types TimeStamp and TimeSpan**

**What was TimeSpan is now two different types**.

#### **Search on sub-branches of a vessel**

Addition of `Part:PARTSTAGGED` and `Part:PARTSDUBBED` and `Part:PARTSNAMED`

#### **Can Set the RCS Deadband**

Addition on **RCS:DEADBAND**

#### **SteeringManager Epislon**

Addition of **SteeringManager:TORQUEEPSILONMIN** and **SteeringManager:TORQUEEPSILONMAX**

#### **Random seed**

Added **RANDOMSEED(key, seed)**.

#### **Suppress Autopilot**

Added **Config:SUPPRESSAUTOPILOT**

#### **GET/SET Player’s trim**

Added **PILOTYAWTRIM**, **PILOTPITCHTRIM**, **PILOROLLTRIM**, **PILOTWHEELSTEERTRIM**, and **PILOTWHEELTHROTTLETRIM**, which are set-able ways to control without locking out manual control.

#### **Addon Trajectories changes**

To support Trajectories 2.4 and up, many new things are on the documentation page for **Trajectories**.

#### **Launch craft picking the crew list**

**KUniverse:LAUNCHCRAFTWITHCREWFROM(template, crewlist, site)**

#### **Asteroid-related vessel suffixes**

**Vessel:STOPTRACKING**, and **Vessel:SIZECLASS**.

#### **Stock Delta-V Info**

**Vessel:DELTAV**, **Vessel:DELTAVASL**, **Vessel:DELTAVVACUUM**, **Vessel:BURNTIME**, **Stage:DELTAV**

#### **RCS Part type**

**A new part type** for when a part is an RCS thruster.

#### **Engine fuel info**

`Engine:CONSUMEDRESOURCE`, which returns a Lexicon of a new type, **ConsumedResource**. This will show you what fuels an engine consumes and in what quantities.

#### **CreateOrbit from position and velocity**

A new variant of CreateOrbit - **CREATEORBIT(pos, vel, body, ut)**, that lets you make an orbit out of state vectors instead of Kepplerian values.

#### **Ranges take fractional numbers**

**Ranges** now accept fractional values for start, stop and step. (Previously everthing had to be an integer.)

#### **Numerous mistake fixes**

Not so much new documentation, but repairing typos and incorrect descriptions in the documentation. Too numerous to mention in detail - see the associated Github issues:

**https://github.com/KSP-KOS/KOS/pull/2675** **https://github.com/KSP-KOS/KOS/pull/2680** **https://github.com/KSP-KOS/KOS/pull/2707** **https://github.com/KSP-KOS/KOS/pull/2712** **https://github.com/KSP-KOS/KOS/pull/2724** **https://github.com/KSP-KOS/KOS/pull/2751** **https://github.com/KSP-KOS/KOS/pull/2772** **https://github.com/KSP-KOS/KOS/pull/2775** **https://github.com/KSP-KOS/KOS/pull/2776** **https://github.com/KSP-KOS/KOS/pull/2777** **https://github.com/KSP-KOS/KOS/pull/2784** **https://github.com/KSP-KOS/KOS/pull/2788** **https://github.com/KSP-KOS/KOS/pull/2791** **https://github.com/KSP-KOS/KOS/pull/2800** **https://github.com/KSP-KOS/KOS/pull/2819** **https://github.com/KSP-KOS/KOS/pull/2833**

### **Changes in 1.2**

#### **FLOOR and CEILING by decimal place**

**FLOOR(a,b)** and **CEILING(a,b)** now allow you to chose the decimal place where the cutoff happens.

#### **Added ROLL to HEADING()**

**HEADING(dir,pitch,roll)** Now has a third parameter for roll. The new roll parameter is optional, so scripts using just the first two parameters should still work.

#### **Bodyexists**

New Function, **BODYEXISTS(name)**

#### **Wordwrap on Labels**

You can set wordrap off for labels by the new suffx, **Style:WORDWRAP**.

#### **CreateOrbit**

**CREATEORBIT(inc, e, sma, lan, argPe, mEp, t, body)** added.

#### **Docking port partner query**

Two new suffixes: **DockingPort:PARTNER** and **DockingPort:HASPARTNER\`**.

#### **Waypoint ISSELECTED**

**WayPoint:ISSELECTED**

### **Changes in 1.1.9.0**

#### **BOUNDING BOX**

Added the new **BOUNDS** structure for bounding box information, and made an **example using it** on the tutorials page.

#### **TERNARY OPERATOR “CHOOSE”**

A new expression ternary operator exists in kerboscript, called **CHOOSE**. (Similar to C’s “?” operator, but with different syntax.)

#### **New suffixes for Vecdraw**

New suffixes giving you more control over the appearance of vecdraws: **Vecdraw:POINTY** **Vecdraw:WIPING**

#### **Lexicon Suffixes**

**Describe using suffixes with lexicons.**

#### **Terminal default size**

Two new config settings for a default terminal size for new terminals:

`Config:DEFAULTWIDTH`, `Config:DEFAULTHEIGHT`

#### **Additional Atmospheric information**

Added some more information to the **atmosphere** structure, (mostly for people trying to perform drag calculations: MOLARMASS, ADIABATICINDEX, ALTITUDETEMPERATURE).

Also added the ability to read some more of the values the game uses for **mathematical constants**, to work with this information: Avogadro, Boltzmann, and IdealGas.

#### **UNSET documentation**

Explicitly mention the **unset command**, which has existed for a long time but apparently wasn’t in the documentation.

#### **LIST command**

Removed obsolete documentation about a no-longer-existing “FROM” variant of the LIST command that went like this: LIST *things* FROM *vessel* IN *variable*.

#### **DROPPRIORITY()**

Described the new **DROPPRIORITY()** built-in function that you can use when you want to write a long-lasting trigger body without it preventing other triggers from interrupting like it normally would.

### **Changes in 1.1.8.0**

Nothing but minor documentation error corrections - no new features documented.

### **Changes in 1.1.7.0**

#### **IR Next**

Documented the change to using **IR Next instead of IR**.

#### **CORE:TAG**

Documented **CORE:TAG**.

#### **TIME**

Documented **TIME(universal_time)**.

#### **PAUSE**

Added ability to pause the game with **Kuniverse:PAUSE()**.

#### **List Fonts**

Added **FONTS** to the things you can LIST.

### **Changes in 1.1.6.2**

Nothing of significance changed in the docs. This was a fix to switch files from PNG format to DDS format for GUI icons kOS uses.

### **Changes in 1.1.6.1**

The various thrust and ISP calculations that take pressure as a parameter prevent you from using negative values for pressure. Now they are clamped to be no lower than zero. This change documents this fact.

### **Changes in 1.1.6.0**

#### **GUI tooltips**

Described how to make GUI tooltips work. See:

- **Label:TOOLTIP**

- `GuiWidgets:TOOLTIP`

- `TIPDISPLAY`

#### **5% null zone**

Mentioned the stock **null zone** issue with RCS translation.

#### **Part:CID**

Added new suffix, **Part:CID**

#### **An External Tutorial**

Added an external tutorial link to the **Tutorials** page.

#### **G and G0 constants**

Added `constant:G` and `constant:G0`.

#### **Removed old notices**

Some “this changed in version ….” notices had aged beyond their usefulness and were removed.

#### **Document Simulate in BG**

Documented the need to have Simulate in BG enabled when playing in windwed mode, on the **Telnet** page.

#### **Stage/decouple docs**

Many edits to the pages about **stages** and **decouplers** to clarify points.

#### **Vecdraw delegate**

Documented that the **Vecdraw constructor** can now take delegates.

#### **Vector math link changes**

External links explaining vector operations such as dot product and cross product now link to different sites on the **Vectors** page.

#### **New suffixes on Body page**

**Body** page now has more fleshed-out examples and documentation to go with the new :HASOCEAN, :HASSURFACE, and :CHILDREN suffixes

#### **New Basic tutoial**

New Basic Tutorial page.

#### **Clarified CPU hardware page**

Much of the **CPU hardware** page has been re-done to reflect some of the refactors that have happened in this revision.

### **Changes in 1.1.5.2**

This was a compatibility release for KSP 1.4.1

### **Changes in 1.1.5.0**

This was a compatibility release for KSP 1.3.1

### **Changes in 1.1.4.0**

There were numerous optimizations applied to the source code that most end users will not see directly. Users should however see a performance boost. Notable modifications were to the regular expressions engine used to parse script files, optimization of internal string operations, better caching of suffix information, and migrating to a dual stack cpu instead of a single stack with hidden offsets.

File scope was also modified so that each file properly defines a scope. This means that local variables declared in script files called from other scripts are no longer treated as part of the global scope. It also means that script parameters are local to the file itself and will not overwrite global variables.

Work also began to include identifier information within opcodes themselves rather than as a pushed string literal to be evaluated separately. This should help with execution time and reduce the number of opcode calls within the kOS virtual machine.

### **Changes in 1.1.3.0**

Made documentation of how SAS fights with lock steering more prominent and mentioned in more places.

Documentation for **Skin:ADD** fixed to mention the second parameter.

Documentation no longer implies TERMVELOCITY is a suffix (it was obsoleted, but the documentation wasn’t removed).

### **Changes in 1.1.2**

None: This was a dummy version increase needed to “kick” CKAN and alert it to a version number change that we messed up on in the previous release.

### **Changes in 1.1.1**

None: This was a pure compatibility with KSP 1.3 update, nothing more.

### **Changes in 1.1.0**

#### **GUI**

The **GUI system** was added new with version 1.1.0.

#### **Terminal Font**

Now that the terminal can display any font from your OS, you can now display any Unicode character you like.

#### **Regex Part Searches**

You may now use **Vessel:PARTSTAGGEDPATTERN** to perform regular expression searches for part tags.

#### **Triggers take locals**

The previous restriction that triggers such as WHEN and ON must only use global variables in their check expressions has been removed. Now they can use local variables and will remember their closures.

#### **Altitude pressure**

**Atmosphere:ALTITUDEPRESSURE** added.

#### **LATLNG of other body**

New suffix **Body:GEOPOSITIONLATLNG** lets you get a LATLNG from a body other than the current body you are orbiting.

### **Changes in 1.0.3**

No significant changes, compiled for KSP v1.2.2.

### **Changes in 1.0.2**

#### **Sound/Kerbal Interface Device (SKID)**

The SKID chip allows scripts to output procedural sound clips. Great for custom error tones, or for playing simple music. A basic example would be:

``` kerboscript
SET V0 TO GETVOICE(0).      // Gets a reference to the zero-th voice in the chip.
V0:PLAY( NOTE(400, 2.5) ).  // Starts a note at 400 Hz for 2.5 seconds.
                            // The note will play while the program continues.
PRINT "The note is still playing".
PRINT "when this prints out.".
```

For an example of a song, check out the **Example song section of voice documentation**

Also check out the **SKID chip documentation** for an indepth explaination.

#### **CommNet Support**

kOS now supports communications networks through KSP’s stock CommNet system as well as RemoteTech (only one networking system may be enabled at a time). The underlying system was modified and abstracted to allow both systems to use a common interface. Other mods that would like to add network support can implement this system as well without a need to update kOS itself.

Check out the **Connectivity Managers documentation here**

#### **Trajectories Support**

If you have the Trajectories mod for KSP installed, you can now access data from that structure using **ADDONS:TR**. This provides access to impact prediction through the Trajectories mod. For example:

``` kerboscript
if ADDONS:TR:AVAILABLE {
    if ADDONS:TR:HASIMPACT {
        PRINT ADDONS:TR:IMPACTPOS.
    } else {
        PRINT "Impact position is not available".
    }
} else {
    PRINT "Trajectories is not available.".
}
```

For more information see the **Trajectories Addon Documentation**

#### **Also Added**

- **GeoCoordinates:VELOCITY** and `GeoCoordinates:ALTITUDEVELOCITY()`

- **String:TONUMBER()**

- **SteeringManager:ROLLCONTROLANGLERANGE**

### **Changes in 1.0.1**

#### **Terminal Input**

A new structure **TerminalInput** is available as a suffix of **Terminal**, allowing scripts to respond to user input.

Example:

``` kerboscript
terminal:input:clear().
print "Press any key to continue...".
terminal:input:getchar(). // blocking callback
print "Input will be echoed back to you.  Press q to quit".
set done to false.
until done {
    if (terminal:input:haschar) {
        set input to terminal:input:getchar().
        if input = "q" {
            set done to true.
        }
        else {
            print "Input read was: " + input + " (ascii " + unchar(input) + ")".
        }
    }
    wait 0.
}
```

#### **Timewarp**

The new **TimeWarp** structure provides better access to information about timewarp. It provides lists of warp rates, information about the physics timestep, and can tell you if the warp rate has settled.

Example:

``` kerboscript
print kuniverse:timewarp:ratelist. // prints the rates available in the current mode
set eta to 150 * 6 * 60 * 60. // 150 days
kuniverse:timewarp:warpto(time:seconds + eta).
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
wait 0.
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
wait 0.
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
wait 0.
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
wait 0.
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
wait 60 * 60.
kuniverse:timewarp:cancelwarp().
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
print "rate:    " + kuniverse:timewarp:rate.
wait until kuniverse:timewarp:issettled.
print "delta t: " + kuniverse:timewarp:physicsdeltat.  // see the step change
print "rate:    " + kuniverse:timewarp:rate.
```

### **Changes in 1.0.0**

#### **Subdirectories**

See **Understanding directories**.

You are now able to store subdirectories (“folders”) in your volumes, both in the archive and in local volumes. To accomodate the new feature new versions of the file manipulation commands had to be made (please go over the documentation in the link given above).

##### **Boot Subdirectory**

See **Special Handing of files in the “boot” directory**.

To go with Subdirectories, now you make a subdirectory in your archive called `boot/`, and put all the candidate boot files there.

##### **PATH structure**

You can now get information about a **file’s path and location**.

##### **New RUNPATH command**

**New RUNPATH command** lest you make the program to run be a varying expression.

#### **Communications**

**Communication between scripts** on different CPUs of the same vessel or between different vessels.

##### **Message Structure**

A **Message structure** added to be used with the new communications system.

#### **Anonymous functions**

**Anonymous functions** now implemented.

#### **Allow scripted vessel launches**

`GETCRAFT()`, `LAUNCHCRAFT()`, `CRAFTLIST()`, `LAUNCHCRAFTFROM()` were added as new suffixes to the **Kuniverse** structure.

#### **ETA to SOI change**

**ORBIT:NEXTPATCHETA** to get the time to the next orbit patch  
transition (SOI change).

#### **VESSEL:CONTROLPART**

**VESSEL:CONTROLPART** to get the part which has been used as the current “control from here”.

#### **Maneuver nodes as a list**

**ALLNODES** bound variable added.

#### **More pseudo-action-groups**

**Some new Pseudo-Action-Groups added** for handling a lot of new groups of parts.

#### **Get Navball Mode**

`NAVMODE` bound variable:

#### **UniqueSet**

Added a **UniqueSet** collection for holding a generic set of things where order is irrelevant and duplicates are guaranteed not to exist.

### **Changes in 0.20.1**

This release is just a bug fix release for the most part, with only just one new feature:

#### **3-axis Gimbal Disabling**

You can now selectively choose which of the 3-axes of an engine gimbal you want to lock, rather than having to lock the entire gimbal or none of it.

(See suffixes “PITCH”, “YAW”, and “ROLL” of the **gimbal documentation**.)

### **Changes in 0.20.0**

This release is functionally identical to v0.19.3, it is recompiled against the KSP 1.1 release binaries (build 1230)

### **Changes in 0.19.3**

#### **Interuptable Triggers**

Triggers are no longer required to complete within a single update frame, allowing them to be more than the IPU instructions long. This also means that they are no longer guaranteed to be atomic, and that long running triggers may prevent the execution of other triggers or the mainline code. See **the trigger documentation** for details.

#### **Script Profiling**

You may now profile the performance of your scripts to better understand how the underlying opcodes operate, as well as to identify slow executing sections of code. See **the function ProfileResult** for more information.

#### **Compiled LOCK**

In previous versions, attempting to create a lock with a duplicate identifier from within a compiled script would throw an error regarding label replacement. In this version, the handling of lock objects is updated to be more flexible at run-time, instead of relying on compile-time information.

#### **ON Using Expressions**

In previous versions, `ON` would not accept an expression as a parameter like this:

``` kerboscript
ON STAGE:READY {
    PRINT "STAGE: " + STAGE:READY.
}
ON ROUND(MAX(2000, ALT:RADAR)) {
    PRINT ROUND(ALT:RADAR).
}
```

`ON` will now evaluate the expression instead of treating it like a variable identifer.

### **Changes in 0.19.2**

This was mostly a bug fix release. Not much changed in the documentation.

#### **FORCEACTIVE**

New alias `KUNIVERSE:FORCEACTIVE()` can be used instead of the longer name `KUNIVERSE:FORCESETACTIVEVESSEL()`.

### **Changes in 0.19.1**

This change was mostly for small bug fixes and didn’t affect the documentation much.

#### **Mentioned PIDLoop() function in tutorial**

**Added section to PID loop tutorial** that explains better that there’s a new function for doing PID loops. The tutorial had been originally written before that function existed.

#### **New Terminal brightness and char size features**

**Terminal** structure now has suffixes, **TERMINAL:BRIGHTNESS**, **TERMINAL:CHARWIDTH**, and **TERMINAL:CHARHEIGHT** to go with the new widgets on the terminal GUI.

### **Changes in 0.19.0**

#### **Art asset changes**

Though not represented in these documents, numerous changes to the part models and artwork are included as part of this update, including the new KAL9000 high-end computer part.

#### **Varying Power Consumption**

**Electrical drain** is now handled in a dynamically changing way that actually notices how much you are using the CPU and uses less power if the CPU is mostly idling (if it spends most of its time on WAIT statements).

For mods that want to re-balance the meaning of electric charge units, the drain factor is also editable in **module config fields** in the various `part.cfg` files the mod ships with. This opens them up to being changed by ModuleManager rules.

#### **Delegates (function pointers)**

User functions and built-in functions (but not suffixes yet) can now be referred to with function pointers called **delegates** along with “currying” of pre-loaded arguments.

#### **Optional Defaulted Parameters**

User functions and user programs can now be configured to have **optional trailing parameters** that receive unmentioned when calling them.

#### **File I/O**

**VolumeFile** now lets you read and write arbitrary strings in files in a more natural way than using the LOG command, and allows you to read the whole file into one big string in one go.

#### **Serialization in JSON**

Automatic serialization system added to the **file operations** to save/load some kinds of data values to **JSON-format files.**

#### **Universal Object Suffixes**

All user values now are a kind of **structure** and thus there are a few universal suffixes that can be used to query what type of data a thing is (`:ISTYPE` and `:TYPENAME`).

#### **Multimode Engine and Gimbal Support**

**Engines** can now support multiple-mode information, and can acces thei gimbal information in the `:GIMBAL` suffix.

#### **DMagic Orbital Science**

Better support for **DMagic’s Orbital Science mod**

#### **Range**

New **Range** type for getting arbitrary iterable collections of ranges of integers.

#### **Char and Unchar**

**CHAR(a)** and **UNCHAR(a)** functions for getting the Unicode value of a character or making a character from its Unicode value.

#### **For loop on string chars**

The for loop can now iterate over the characters of a **string**.

#### **HASTARGET, HASNODE**

**HASTARGET**. **HASNODE**.

#### **JOIN**

Join suffix on **lists** now lets you make a string with a delimeter of the list’s elements.

#### **Hours per day**

**KUniverse** now has a suffix to let you read the user setting for whether the clock is using a 24 hour day or a Kerbin 6 hour day.

#### **Archive**

The reserved word `Archive` is now a first class citizen so that `SET FOO TO ARCHIVE.` works like you’d expect it to.

### **Changes in 0.18.2**

#### **Queue and Stack**

**Queues** and **Stacks** are now a feature you can use along with lists.

#### **Run Once**

**New ONCE argment to the run command**

#### **Volumes and Processors integration**

**Volumes** now get a default name equal to the core processor’s nametag, and have several suffixes that can be queried.

Get the volume that goes with a **core**

#### **Debuglog**

**Debuglog** suffix of KUNIVERSE for writing messages to the Unity log file.

### **Changes in 0.18.1**

(This update had only bug fixes and nothing that affected these user documentation pages.)

### **Changes in 0.18 - Steering Much Betterer**

#### **Steering Overhaul**

A major change to Cooked Steering!

Should help people using torque-less craft like with Realism Overhaul. Removed the old steering logic and replaced it with a nice auto-tuning system.

**SteeringManager** structure now lests you acccess and alter parts of the cooked steering system.

**PIDLoop** structure now lets you borrow the PID mechanism used by the new cooked steering, for your own purposes.

#### **Lexicon**

New **Lexicon** structure now allows associative arrays.

#### **String methods**

New **String** structure now allows string manipulations.

#### **Science Experiment Control**

New **ScienceExperimentModule** allows you to fire off science experiments bypassing the user interface dialog.

#### **Crew Member API**

New **CrewMember** structure allows you to query the registered crew - their class, gender, and skill.

#### **LOADISTANCE**

New **LOADDISTANCE** obsoletes the previous way it worked.

#### **Infernal Robotics Part suffix**

#### **Renamed built-ins**

“AQUIRE” on docking ports is now “ACQUIRE”. “SURFACESPEED” is now “GROUNDSPEED” instead.

#### **Enforces control of own-vessel only**

It was previously possible to control vessels that weren’t attached to the kOS computer running the script. This has been corrected.

#### **New quickstart tutorial**

**http://ksp-kos.github.io/KOS_DOC/tutorials/quickstart.html**

#### **A few more constants**

**constants**

#### **Dynamic pressure**

DYNAMICPRESSURE, or Q, a new suffix of **Vessel**.

#### **DEFINED keyword**

**DEFINED keyword** that can be used to check if a variable has been declared.

#### **KUNIVERSE**

**KUniverse** structure letting you break the 4th wall and revert from a script

#### **SolarPrimeVector**

**SolarPrimeVector**, a bound variable to provide universal longitude direction.

------------------------------------------------------------------------

### **Changes in 0.17.3**

#### **New Looping control flow, the FROM loop**

There is now a new kind of loop, **the FROM loop**, which is a bit like the typical 3-part for-loop seen in a lot of other languages with a separate init, check, and increment section.

#### **Short-Circuit Booleans**

Previously, kerboscript’s AND and OR operators were not short-circuiting. **Now they are**.

#### **New Infernal Robotics interface**

There are a few new helper addon utilities for the Infernal Robotics mod, on the **IR addon page**.

#### **New RemoteTech interface**

There are a few new helper addon utilities for the RemoteTech mod, on the **RemoteTech addon page**.

#### **Deprecated INCOMMRANGE**

Reading from the INCOMMRANGE bound variable will now throw a deprecation exception with instructions to use the new **RTAddon** structure for the RT mod.

#### **Updated thrust calculations for 1.0.x**

KSP 1.0 caused the thrust calculations to become a LOT more complex than they used to be and kOS hadn’t caught up yet. For a lot of scripts, trying to figure out a good throttle setting is no longer a matter of just taking a fraction of the engine’s MAXTHRUST.

We fixed the existing suffixes of MAXTHRUST and AVAILABLETHRUST for **engine** and **vessel** to account for the new changes in thrust based on ISP at different altitudes. MAXTHRUST is now the max the engine can put out at the CURRENT atmospheric pressure and current velocity. It might not be the maximum it could put out under other conditions. The AVAILABLETHRUST suffix is now implemented for engines (it was previously only available on vessels). There are also new suffixes MAXTHRUSTAT (engines and vessels), AVAILABLETHRUSTAT (engines and vessels), and ISPAT (engines only) to read the applicable value at a given atmospheric pressure.

#### **New CORE struct**

The **core** bound variable gives you a structure you can use to access properties of the current in-game CPU the script is running on, including the vessel part it’s inside of, and the vessel it’s inside of, as well as the currently selected volume. Moving forward this will be the struct where we enable features that interact with the processor itself, like local configuration or current operational status.

#### **Updated boot file name handling**

Boot files are now copied to the local hard disk using their original file name. This allows for uniform file name access either on the archive or local drive and fixes boot files not working when kOS is configured to start on the Archive. You can also get or set the boot file using the BOOTFILENAME suffix of the **CORE** bound variable.

#### **Docking port, element, and vessel references**

You can now get a list of docking ports on any element or vessel using the DOCKINGPORTS suffix. Vessels also expose a list of their elements (the ELEMENTS suffix) and an element will refernce it’s parent vessel (the VESSEL suffix).

#### **New sounds and terminal features**

For purely cosmetic purpopses, there are new sound features and  
a few terminal tweaks.

- A terminal keyclick option for the in-game GUI terminal.

- The ability to BEEP when printing ascii code 7 (BEL), although the only way currently to achieve this is with the KSlib’s spec_char.ksm file, as kOS has no BEL char, but this will be addressed later.

- A sound effect on exceptions, which can be turned off on the CONFIG panel.

#### **Clear vecdraws all at once**

For convenience, you can clear all vecdraws off the screen at once now with the **clearvecdraws()** function.

------------------------------------------------------------------------

### **Changes in 0.17.0**

#### **Variables can now be local**

Previously, the kOS runtime had a serious limitation in which it could only support one flat namespace of global-only variables. Considerable archetecture re-work has been done to now support **block-scoping** in the underlying runtime, which can be controlled through the use of **local declarations** in your kerboscript files.

#### **Kerboscript has User Functions**

The primary reason for the local scope variables rework was in support of the new **user functions feature** which has been a long-wished-for feature for kOS to support.

#### **Community Examples Library**

There is now a **new fledgling repository of examples and library scripts** that we hope to be something the user community contributes to. Some of the examples shown in the kOS 0.17.0 release video are located there. The addition of the ability to make user functions now makes the creation of such a library a viable option.

#### **Physics Ticks not Update Ticks**

The updates have been **moved to the physics update** portion of Unity, instead of the animation frame rate updates. This may affect your preferred CONFIG:IPU setting. The new move creates a much more uniform performance across all users, without penalizing the users of faster computers anymore. (Previously, if your computer was faster, you’d be charged more electricity as the updates came more often).

#### **Ability to use SAS modes from KSP 0.90**

Added a new **third way to control the ship**, by leaving SAS on, and just telling KSP which mode (prograde, retrograde, normal, etc) to put the SAS into.

#### **Blizzy ToolBar Support**

If you have the Blizzy Toolbar mod installed, you should be able to put the kOS control panel window under its control.

#### **Ability to define colors using HSV**

When a color is called for, such as with VECDRAW or HIGHLIGHT, you can now use the **HSV color system (hue, saturation, value)** instead of RGB, if you prefer.

#### **Ability to highlight a part in color**

Any time your script needs to communicate something to the user about which part or parts it’s dealing with, it can use KSP’s **part highlighting feature** to show a part.

#### **Better user interface for selecting boot scripts**

The selection of **boot scripts for your vessel** has been improved.

#### **Disks can be made bigger with tweakable slider**

All parts that have disk space now have a slider you can use in the VAB or SPH editors to tweak the disk space to choose whether you want it to have 1x, 2x, or 4x as much as its default size. Increasing the size increases its price and its weight cost.

#### **You Can Transfer Resources**

You can now use kOS scripts to **transfer resources between parts** for things like fuel, in the same way that a manual user can do by using the right-click menus.

#### **Kerbal Alarm Clock support**

If you have the Kerbal Alarm Clock Mod isntalled, you can now **query and manipulate its alarms** from within your kOS scripts.

#### **Query the docked elements of a vessel**

You can get the **docked components of a joined-together vessel** as separate collections of parts now.

#### **Support for Action Groups Extended**

While there was some support for the Action Groups Extended mod before, it has **been greatly improved**.

#### **LIST constructor can now initialize lists**

You can now do this:

``` kerboscript
set mylist to list(2,6,1,6,21).
```

to initialize a **list of values** from the start, so you no longer have to have a long list of list:ADD commands to populate it.

#### **ISDEAD suffix for Vessel**

Vessels now have an :ISDEAD suffix you can use to detect if the vessel has gone away since the last time you got the handle to it. (for example, you LIST TARGETS IN FOO, then the ship foo\[3\] blows up, then foo\[3\]:ISDEAD should become true to clue you in to this fact.)


## About **kOS** and **KerboScript**

kOS was originally created by Nivekk. It is under active development by the **kOS Team** and is licensed under terms of GNU General Public License Version 3, 29 June 2007, Copyright © 2007 **Free Software Foundation, Inc.**
