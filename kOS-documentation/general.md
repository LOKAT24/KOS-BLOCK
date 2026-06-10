# General

## General Topics

These topics discuss the interfacing between **kOS** and **Kerbal Space Program**.

- **Bound Variables**
  - **NAMED VESSELS AND BODIES**
  - **Alias shortcuts for SHIP fields**
  - **Constants (pi, e, etc)**
  - **Terminal**
  - **Core**
  - **Archive**
  - **Stage**
  - **NextNode**
  - **HasNode**
  - **AllNodes**
  - **Resource Types**
  - **ALT ALIAS**
  - **ETA ALIAS**
  - **ENCOUNTER**
  - **BOOLEAN TOGGLE FLAGS:**
  - **Flight Control**
  - **Time**
  - **System Variables**
  - **PROFILERESULT()**
  - **SOLARPRIMEVECTOR**
  - **OPCODESLEFT**
  - **Addons**
  - **Colors**
- **CPU Vessel (SHIP)**
- **CPU Hardware**
  - **Update Ticks and Physics Ticks**
  - **Electric Drain**
  - **Triggers**
  - **Trigger Interrupt Priority**
  - **Wait!!!**
  - **CPU Update Loop**
  - **The Frozen Universe**
- **Booting**
  - **Short version and example**
  - **Telling kOS which file is the boot file**
  - **When do boot files run**
  - **Booting when spawning to launchpad**
- **Game Part**
  - **diskSpace**
  - **baseDiskSpace**
  - **ECPerInstruction:**
  - **ECPerBytePerSecond:**
  - **diskSpaceCostFactor:**
  - **baseModuleCost:**
  - **diskSpaceMassFactor:**
  - **baseModuleMass:**
- **Settings Windows**
  - **kOS Control Panel**
  - **KSP Difficulty Settings Window**
- **Making User GUIs**
- **Telnet Server**
  - **Telnet clients**
  - **Simulate in Background**
  - **Using it**
  - **Special Keys**
  - **HOWTO: Putty client**
  - **HOWTO: Command-line client**
  - **HOWTO: Other client**
  - **Security**
  - **Homemade telnet clients**
- **Files & Volumes**
  - **Script Files**
  - **File Storage Behind the Scenes**
  - **You can get more space by paying extra cost in money and mass**
  - **Multiple Volumes on One Vessel**
  - **Naming Volumes**
  - **Volume Name inherits from Tag Name**
  - **Archive**
  - **Special handling of files in the “boot” directory**
- **Machine Code**
  - **Compiling to a KSM File**
  - **How to Use KSM Files**
  - **Default File Naming Conventions**
  - **Downsides to Using KSM Files**
  - **More Reading and Fiddling with Your Bits**
- **Sound Chip (SKID)**
  - **Quick and dirty sound example:**
  - **Hardware Capabilities of SKID**
  - **Kerboscript Interface Synopsis**
- **Name Tags**
  - **Giving a Part a Name**
  - **Cloning with Symmetry**
  - **Where is it saved?**
  - **Examples of Using the Name**
- **Parts & PartModules**
  - **Tutorial**
  - **Parts**
  - **PartModules and the right-click menu:**
  - **What a PartModule means to a kOS script**
  - **Exploring what’s there to find Field/Event/Action Names:**
- **Respecting Career Limits**
  - **The rules being enforced**
  - **Structure**


## Catalog of Bound Variable Names

This is the list of special reserved keyword variable names that kOS will interpret to mean something special. If they are used as normal variable names by your kOS script program they may not work. Understanding them and their meaning is crucial to creating effective kOS scripts.

### NAMED VESSELS AND BODIES

SHIP:

- **Variable name**: SHIP

- **Gettable**: yes

- **Settable**: no

- **Type**: **Vessel**

- **Description**: Whichever vessel happens to be the one containing the CPU part that is running this Kerboscript code at the moment. This is the **CPU Vessel**.

TARGET:

- **Variable Name**: TARGET

- **Gettable**: yes

- **Settable**: yes

- **Type**: **Vessel** or **Body** or **Part**

- **Description**: Whichever **Orbitable** object happens to be the one selected as the current KSP target. If a docking port is selected as the target, it will be the corresponding part. If set to a string, it will assume the string is the name of a vessel being targeted and set it to a vessel by that name. For best results set it to Body(“some name”) or Vessel(“some name”) explicitly. This will throw an exception if called from a vessel other than the active vessel, as limitations in how KSP sets the target vessel limit the implementation to working with only the active vessel.

HASTARGET:

- **Variable Name**: TARGET

- **Gettable**: yes

- **Settable**: no

- **Type**: boolean

- **Description**: Will return true if the ship has a target selected. This will always return false when not on the active vessel, due to limitations in how KSP sets the target vessel.

### Alias shortcuts for SHIP fields

The following are all alias shortcuts for accessing the fields of the SHIP vessel. To see their definition, please consult the **Vessel** page, as they are all just instances of the standard vessel suffixes.

| Variable | Same as |
|----|----|
| HEADING | Same as SHIP:HEADING |
| PROGRADE | Same as SHIP:PROGRADE |
| RETROGRADE | Same as SHIP:RETROGRADE |
| FACING | Same as SHIP:FACING |
| MAXTHRUST | Same as SHIP:MAXTHRUST |
| VELOCITY | Same as SHIP:VELOCITY |
| GEOPOSITION | Same as SHIP:GEOPOSITION |
| LATITUDE | Same as SHIP:LATITUDE |
| LONGITUDE | Same as SHIP:LONGITUDE |
| UP | Same as SHIP:UP |
| NORTH | Same as SHIP:NORTH |
| BODY | Same as SHIP:BODY |
| ANGULARMOMENTUM | Same as SHIP:ANGULARMOMENTUM |
| ANGULARVEL | Same as SHIP:ANGULARVEL |
| ANGULARVELOCITY | Same as SHIP:ANGULARVEL |
| MASS | Same as SHIP:MASS |
| VERTICALSPEED | Same as SHIP:VERTICALSPEED |
| GROUNDSPEED | Same as SHIP:GROUNDSPEED |
| SURFACESPEED | This has been obsoleted as of kOS 0.18.0. Replace it with GROUNDSPEED. |
| AIRSPEED | Same as SHIP:AIRSPEED |
| ALTITUDE | Same as SHIP:ALTITUDE |
| APOAPSIS | Same as SHIP:APOAPSIS |
| PERIAPSIS | Same as SHIP:PERIAPSIS |
| SENSORS | Same as SHIP:SENSORS |
| SRFPROGRADE | Same as SHIP:SRFPROGRADE |
| SRFRETROGRADE | Same as SHIP:SRFRETROGRADE |
| OBT | Same as SHIP:OBT |
| STATUS | Same as SHIP:STATUS |
| SHIPNAME | Same as SHIP:NAME |

### Constants (pi, e, etc)

Get-only.

The variable `constant` provides a way to access a few **basic math and physics constants**, such as Pi, Euler’s number, and so on.

Example:

``` kerboscript
print "Kerbin's circumference: " + (2*constant:pi*Kerbin:radius) + "meters.".
```

The full list is here: **constants page**.

### Terminal

Get-only. `terminal` returns a **terminal** structure describing the attributes of the current terminal screen associated with the CPU this script is running on.

### Core

Get-only. `core` returns a **core** structure referring to the CPU you are running on.

### Archive

Get-only. `archive` returns a **Volume** structure referring to the archive. You can read more about what archive is on the **File & volumes** page.

### Stage

Get-only. `stage` returns a **stage** structure used to count resources in the current stage. Not to be confused with the COMMAND stage which triggers the next stage.

### NextNode

See the **NEXTNODE** documentation.

### HasNode

See the **HASNODE** documentation.

### AllNodes

See the **ALLNODES** documentation.

### Resource Types

Any time there is a resource on the ship it can be queried. The resources are the values that appear when you click on the upper-right corner of the screen in the KSP window. (image: Resources)

``` kerboscript
LIQUIDFUEL
OXIDIZER
ELECTRICCHARGE
MONOPROPELLANT
INTAKEAIR
SOLIDFUEL
```

All of the above resources can be queried using either the prefix SHIP or STAGE, depending on whether you are trying to query how much is left in the current stage or the entire ship:

How much liquid fuel is left in the entire ship:

``` kerboscript
PRINT "There is " + SHIP:LIQUIDFUEL + " liquid fuel on the ship.".
```

How much liquid fuel is left in just the current stage:

``` kerboscript
PRINT "There is " + STAGE:LIQUIDFUEL + " liquid fuel in this stage.".
```

How much liquid fuel is left in the target vessel:

``` kerboscript
PRINT "There is " + TARGET:LIQUIDFUEL + " liquid fuel in the target ship.".
```

Any other resources that you have added using other mods should be query-able this way, provided that you spell the term exactly as it appears in the resources window.

You can also get a list of all resources, either in SHIP: or STAGE: with the :RESOURCES suffix.

### ALT ALIAS

The special variable **ALT** gives you access to a few altitude predictions:

ALT:APOAPSIS

ALT:PERIAPSIS

ALT:RADAR

Further details are found on the **ALT page** .

### ETA ALIAS

The special variable **ETA** gives you access to a few time predictions:

ETA:APOAPSIS

ETA:PERIAPSIS

ETA:NEXTNODE

ETA:TRANSITION

Further details are found on the **ETA page**.

### ENCOUNTER

The orbit patch describing the next encounter with a body the current vessel will enter. If there is no such encounter coming, it will return the special string “None”. If there is an encounter coming, it will return an object **of type Orbit**. (i.e. to obtain the name of the planet the encounter is with, you can do: `print ENCOUNTER:BODY:NAME.`, for example.).

### BOOLEAN TOGGLE FLAGS:

These are special **Boolean** variables that interact with ship systems. They can be `True` or `False`, and can be set or toggled using the `ON`, `OFF`, and `TOGGLE` **commands**. Many of these are for stock action groups, while others are specific to kOS.

See also

**STOCK ACTION GROUPS**  
Stock action groups are independent of actual part state and must be toggled to have an effect.

**kOS PSEUDO ACTION GROUPS**  
Pseudo-action groups added by kOS which are dependent on actual part state and may still affect parts if set to the current value.

| Variable Name | Can Read | Can Set | Source | What it manages |
|----|----|----|----|----|
| **SAS** | yes | yes | stock | SAS action group |
| **RCS** | yes | yes | stock | RCS thrusters action group |
| **GEAR** | yes | yes | stock | Landing gear action group |
| **LIGHTS** | yes | yes | stock | Lights action group |
| **BRAKES** | yes | yes | stock | Brakes action group |
| **ABORT** | yes | yes | stock | Abort action group |
| **LEGS** | yes | yes | kOS | The extended state of all landing legs |
| **CHUTES** | yes | yes | kOS | The armed state of all parachutes |
| **CHUTESSAFE** | yes | yes | kOS | The armed state of all “safe” parachutes |
| **PANELS** | yes | yes | kOS | The state of retractable solar panels |
| **RADIATORS** | yes | yes | kOS | The deployed state of radiators |
| **LADDERS** | yes | yes | kOS | The extended state of ladders |
| **BAYS** | yes | yes | kOS | The opened state of payload/service bays |
| **INTAKES** | yes | yes | kOS | The opened state of all intakes |
| **DEPLOYDRILLS** | yes | yes | kOS | The deployment state of all drills |
| **DRILLS** | yes | yes | kOS | The running state of all drills |
| **FUELCELLS** | yes | yes | kOS | The running state of all fuel cells |
| **ISRU** | yes | yes | kOS | The running state of all resource converters |
| **AG1** | yes | yes | stock | Action Group 1. |
| **AG2** | yes | yes | stock | Action Group 2. |
| **AG3** | yes | yes | stock | Action Group 3. |
| **AG4** | yes | yes | stock | Action Group 4. |
| **AG5** | yes | yes | stock | Action Group 5. |
| **AG6** | yes | yes | stock | Action Group 6. |
| **AG7** | yes | yes | stock | Action Group 7. |
| **AG8** | yes | yes | stock | Action Group 8. |
| **AG9** | yes | yes | stock | Action Group 9. |
| **AG10** | yes | yes | stock | Action Group 10. |
| **AGn** | yes | yes | AGX | ActionGroupsExtended action groups |

### Flight Control

There are bound variables used in controlling the flight of a ship, which can be found at the following links:

If you want to let kOS do a lot of the work of aligning to a desired heading for you, use **Cooked Control**.

If you want your script to manipulate the controls directly (as in “set yaw axis halfway left for a few seconds (using the ‘A’ key)”, then use **Raw Control**.

If you want to be able to READ what the player is attempting to do while your script is running, and perhaps respond to it, then use **Reading the Pilot’s Control settings (i.e reading what the manual input is attempting)** (By default your script will override manual piloting attempts, but you can read what the pilot’s controls are set at and make your autopilot take them under advisement - sort of like how a fly-by-wire plane works.)

#### Controls that must be used with LOCK

``` kerboscript
THROTTLE            // Lock to a decimal value between 0 and 1.
STEERING            // Lock to a direction, either a Vector or a Direction.
WHEELTHROTTLE       // Separate throttle for wheels
WHEELSTEERING       // Separate steering system for wheels
```

### Time

#### MISSIONTIME

You can obtain the number of seconds it has been since the current CPU vessel has been launched with the bound global variable `MISSIONTIME`. In real space programs this is referred to usually as “MET” - Mission Elapsed Time, and it’s what’s being measured when you hear that familiar voice saying “T minus 10 seconds…” Point “T” is the zero point of the mission elapsed time, and everything before that is a negative number and everything after it is a positive number. kOS is only capable of returning the “T+” times, not the “T-” times, because it doesn’t read your mind to know ahead of time when you plan to launch.

#### Time Structure

**Time** is the simulated amount of time that passed since the beginning of the game’s universe epoch. (A brand new campaign that just started begins at TIME zero.)

TIME is a useful system variable for calculating the passage of time between taking physical measurements (i.e. to calculate how fast a phenomenon is changing in a loop). It returns the KSP *simulated* time, rather than the actual realtime sitting in the chair playing the game. If everything is running smoothly on a fast computer, one second of simulated time will match one second of real time, but if anything is causing the game to stutter or lag a bit, then the simulated time will be a bit slower than the real time. For any script program trying to calculate physical properties of the KSP universe, the time that matters is the simulated time, which is what TIME returns.

It’s important to be aware of the **frozen update nature** of the kOS computer when reading TIME.

### System Variables

This section is about variables that describe the things that are slightly outside the simulated universe of the game and are more about the game’s user interface or the kOS mod itself. They represent things that slightly “break the fourth wall” and let your script access something entirely outside the in-character experience.

``` kerboscript
PRINT VERSION.            // Returns operating system version number. e.g. 0.1.2.3
PRINT VERSION:MAJOR.      // Returns major version number. e.g. 0 if version is 0.1.2.3
PRINT VERSION:MINOR.      // Returns minor version number. e.g. 1 if version is 0.1.2.3
PRINT VERSION:PATCH.      // Returns patch version number. e.g. 2 if version is 0.1.2.3
PRINT VERSION:BUILD.      // Returns build version number. e.g. 3 if version is 0.1.2.3
PRINT SESSIONTIME.        // Returns amount of time, in seconds, from vessel load.
```

NOTE the following important difference:

SESSIONTIME is the time since the last time this vessel was loaded from on-rails into full physics.

TIME is the time since the entire saved game campaign started, in the kerbal universe’s time. i.e. TIME = 0 means a brand new campaign was just started.

HOMECONNECTION  
See also

**HOMECONNECTION**  
Globally bound variable for the connection to “home”.

<!-- -->

CONTROLCONNECTION  
See also

**CONTROLCONNECTION**  
Globally bound variable for the connection to a control source.

#### KUNIVERSE

**Kuniverse** is a structure that contains many settings that break the fourth wall a little bit and control the game simulation directly. The eventual goal is probably to move many of the variables you see listed below into `kuniverse`.

#### Config

CONFIG is a special variable name that refers to the configuration settings for the kOS mod, and can be used to set or get various options.

**CONFIG has its own page** for further details.

#### WARP and WARPMODE

Time warp can be controlled with the variables WARP and WARPMODE. See **WARP**

#### MAPVIEW

A boolean that is both gettable and settable.

If you query MAPVIEW, it’s true if on the map screen, and false if on the flight view screen. If you SET MAPVIEW, you can cause the game to switch between mapview and flight view or visa versa.

#### LOADDISTANCE

LOADDISTANCE sets the distance from the active vessel at which vessels get removed from the full physics engine and put on-rails, or visa versa. Note that as of KSP 1.0 the stock game supports multiple different load distance settings for different situations such that the value changes depending on where you are. But kOS does not support this at the moment so in kOS if you set the LOADDISTANCE, you are setting it to the same value universally for all situations.

### PROFILERESULT()

If you have the runtime statistics configuration option **Config:STAT** set to `True`, then in addition to the summary statistics after the program run, you can also see a detailed report of the “profiling” result of your most recent program run, by calling the built-in function `ProfileResult()`. *“Profiling”* is a programmer’s term that means gathering data about how long the program is spending doing each piece of the program. If you are trying to figure out whether your program spent more milliseconds printing numbers to the screen, or more milliseconds calculating a complex formula, or more milliseconds activating actions on a PartModule, and so on, then this feature may help. The ProfileResult() was meant mainly for kOS developers trying to internally determine which parts of the system could use the most optomizing. However, as long as it was implemented for that purpose, it may as well be made available to all the users of kOS as well.

To use:

``` kerboscript
SET CONFIG:STAT TO TRUE.
RUN MYPROGRAM.
PRINT PROFILERESULT().
// <or>
LOG PROFILERESULT() TO SOMEFIELNAME.csv.
```

The function `ProfileResult()` returns a string containing a formatted dump of your whole program, broken down into the more low-level instructions that make it up, with data values describing how long was spent in total on each instruction, how many times that instruction was executed, and the average time spent on a single execution of that instruction (by dividing the total time by the count of how many executions it had).

The format of `ProfileResult()` is designed to be suitable for importing into a spreadsheet program if you like, because it is formatted as a “comma separated values” file, or CSV for short.

### SOLARPRIMEVECTOR

Gives the Prime Meridian **Vector** for the Solar System itself, in current Ship-Raw XYZ coordinates.

Both the **Orbit:LONGITUDEOFASCENDINGNODE** orbit suffix and the **Body:ROTATIONANGLE** body suffix are expressed in terms of degree offsets from this *Prime Meridian Reference Vector*.

#### What is the Solar Prime Reference Vector?

The solar prime vector is an arbitrary vector in space used to measure some orbital parameters that are supposed to remain fixed to space regardless of how the planets underneath the orbit rotate, or where the Sun is. In a sense it can be thought of as the celestial “prime meridian” of the entire solar system, rather than the “prime meridian” of any one particular rotating planet or moon.

In a hypothetical Earthling’s solar system our Kerbal scientists have hypothesized may exist in a galaxy far away, Earthbound astronomers use a reference they called the **First Point of Aries**, for this purpose.

For Kerbals, it refers to a more arbitrary line in space, pointing at a fixed point in the firmament, also known as the “skybox”.

### OPCODESLEFT

This returns the amount of IPU (instructions per update) that are left in this physics tick. For example, if this gives you the value 20, you can run 20 more instructions within this physics update before the game will let the rest of the game run and advance time. After this amount of instructions, other CPUs will run their instructions, and the game will do the rest of its work, and then TIME:SECONDS will increase and you’ll get another physics update in which to run more of the program.

Another way to think of this is “For the next `OPCODESLEFT` instructions, the universe is still physically frozen, giving frozen values for time, position, velocity, etc. After that it will be the next physics tick and those things will have moved ahead to the next physics tick.”

OPCODESLEFT can be used to try to make sure you run a block of code in one physics tick. This is useful when working with vectors or when interacting with shared message queues.

To use:

``` kerboscript
// Will always wait the first time, becomes more accurate the second time.
GLOBAL OPCODESNEEDED TO 1000.
IF OPCODESLEFT < OPCODESNEEDED
  WAIT 0.
LOCAL STARTIPU TO OPCODESLEFT.
LOCAL STARTTIME TO TIME:SECONDS.

// your code here, make sure to keep the instruction count lower than your CONFIG:IPU

IF STARTTIME = TIME:SECONDS {
  SET OPCODESNEEDED TO STARTIPU - OPCODESLEFT.
} ELSE {
  PRINT "Code is taking too long to execute. Please make the code shorter or raise the IPU.".
}
```

### Addons

Get-only. `addons` is a special variable used to access various extensions to kOS that are designed to support the features introduced by some other mods. More info can be found on the **addons** page.

### Colors

There are several bound variables associated with **hardcoded colors** such as WHITE, BLACK, RED, etc. See the linked page for the full list.


## CPU Vessel (SHIP)

Note

When kOS documentation refers to the “CPU vessel”, it has the following definition:

- The “CPU Vessel” is whichever vessel happens to currently contain the CPU in which the executing code is running.

It’s important to distinguish this from “active vessel”, which is a KSP term referring to whichever vessel the camera is centered on, and therefore the vessel that will receive the keyboard controls for `W` `A` `S` `D` and so on.

The two terms can differ when you are in a situation where there are two vessels near each other, both of them within full physics range (i.e. 2.5 km), such as would happen during a docking operation. In such a situation it is possible for kOS programs to be running on one, both, or neither of the two vessels. The vessel on which a program is executing is not necessarily the vessel the KSP game is currently considering the “active” one.

Note

The built-in variable called `SHIP` is always set to the current CPU vessel. Whenever you see the documentation refer to CPU vessel, you can think of that as being “the `SHIP` variable”.

For all places where a kOS program needs to do something with *this vessel*, for the sake of centering **SHIP-RAW** coordinates, for the sake of deciding which ship is having maneuver nodes added to it and for the sake of deciding which vessel is being controlled by the autopilot. The vessel it is referring to is itself the **CPU vessel** and not necessarily what KSP thinks of as the “active vessel”.


## The kOS CPU hardware

While it’s possible to write some software without knowing anything about the underlying computer hardware, and there are good design principles that state one should never make assumptions about the computer hardware when writing software, there are still some basic things about how computers work in general that a good programmer needs to be aware of to write good code. Along those lines, the KSP player writing a Kerboscript program needs to know a few basic things about how the simulated kOS CPU operates in order to be able to write more advanced scripts. This page contains that type of information.

- **Update Ticks and Physics Ticks**

- **Electric Drain**

- **Triggers**

  - **Triggers for Cooked Steering**

  - **Triggers for WHEN and ON statements**

  - **Triggers for GUI callbacks**

  - **Wait in a Trigger**

  - **Do Not Loop a Long Time in a Trigger Body!**

  - **But I Want a Loop!!**

- **Trigger Interrupt Priority**

  - **Deliberately reducing your priority in long running triggers**

- **Wait!!!**

- **CPU Update Loop**

  - **How an interrupt works**

- **The Frozen Universe**

### **Update Ticks and Physics Ticks**

Kerbal Space Program simulates the universe by running the universe in small incremental time intervals that for the purpose of this document, we will call “**physics ticks**”. The exact length of time for a physics tick varies as the program runs. One physics tick might take 0.02 seconds while the next one might take 0.021 seconds and maybe the next one takes 0.019 seconds.

The game *tries* to simulate the universe using 50 physics ticks per second (0.02 seconds per tick), but there is no guarantee it succeeds at this. There is a lot of variation depending on how fast your computer is, and how heavily you are loading it with large rockets or complex mods.

If the KSP game is unable to execute *physics ticks* fast enough to keep up the 50-per-second rate, that’s when you see the time display in the upper-left of the Kerbal Space Program screen turn red as a warning that simulation is getting coarse-grain and might start getting error-prone because of it.

Note that the game may also resort to slowing down the presentation of the simulated world in order to make the simulated time still be fine-grained at 0.02 seconds per physics tick even though the computer can’t keep up with it. In this state it is showing the game in slow motion. This is what it means when the clock in the upper-left corner of the screen is yellow.

The relevant take-away from that is this: When calculating physics formulas, never assume elapsed time moves in constant amounts. It is *typically* about 0.02 seconds per physics tick, but not reliably so. You need to actually measure elapsed time in the TIME:SECONDS variable in any formulas that depend on delta time.

The entire simulated universe is utterly frozen during the duration of a physics tick. For example, if one physics tick occurs at timestamp 10.50 seconds, and the next physics tick occurs 0.02 seconds later at timestamp 10.52 seconds, then during all the intervening times, such as at timestamp 10.505 seconds, 10.51 seconds, and 10.515 seconds nothing has moved. `TIME:SECONDS` will claim the time is still 10.50 seconds during that whole time, and the fuel isn’t being consumed, and the vessel is at the same position. On the next physics tick at 10.52 seconds, then all the numbers are updated. The full details of the physics ticks system are more complex than that, but that quick description is enough to describe what you need to know about how kOS’s CPU works.

**Physics ticks are NOT your FPS:** There is another kind of time tick called an **Update tick**. It is similar to, but different from, a **physics tick**. *Update ticks* often occur a bit more often than *physics ticks*. Update ticks are exactly the same thing as your game’s Frame Rate. Each time your game renders another animation frame, it performs another Update tick. Essentially, *physics ticks* get the first dibs on execution time, while *update ticks* use up whatever time is leftover after that. If your computer is super fast so there’s a lot of leftover time after *physics ticks* are satisfied, it just uses that time to make more *update ticks*, not to make more *physics ticks*. A fast computer might have 2 or 3 *update ticks* per *physics tick*. A slow computer might only be able to manage 1 *update tick* per *physics tick*, or in extreme cases, less than 1 so animation is in fact painting the picture at a slower frame rate than the frame rate that the physical world is actually being simulated under the hood.

It is important to note that versions of kOS prior to v0.17 executed program code during these *update ticks* so they were tied to your animation FPS. But versions more recent than that started executing code on *physics ticks*, as is more proper for the simulation, and to make script behvaior more consistent across different computers with different frame rates.

### **Electric Drain**

Real world CPUs often have low power modes, and sleep modes, and these are vital to long distance probes. In these modes the computer deliberately runs slowly in order to use less power, and then the program can tell it to speed up to normal speed again when it needs to wake up and do something.

Older versions of kOS implemented this concept with a constant electric drain regardless of CPU load. As of version 0.19.0, this concept is simplified by just draining electric charge by “micropayments” of charge per instruction executed.

To change this setting if you want to re-balance the system, see the page about **kOSProcessor part config values**.

The shorthand version is this: The more instructions per update actually get executed, the more power is drained. This can be reduced by either lowering `CONFIG:IPU` or by making sure your main loop has a `WAIT` statement in it. (When encountering a `WAIT` statement, the remainder of the instructions for that update are not used and end up not counting against electric charge).

The system always costs at least 1 instruction of electric charge per update no matter what the CPU is doing, unless it’s powered down entirely, because there’s always at least 1 instruction just to check if it’s time to resume yet in a `WAIT`. The electric cost is never entirely zero as long as it’s turned on, but it can be very close to zero while it is stuck on a wait.

If your program spins in a busy loop, never waiting, it can consume quite a bit more power than it would if you explicitly throw in a `WAIT 0.001.` in the loop. Even if the wait is very small, the mere fact that it yields the remaining instructions still allowed that update can make a big difference.

### **Triggers**

There are multiple things within kerboscript that run “in the background” always updating, while the main script continues on. The way these work is a bit like a real computer’s interrupt handling system, but not *quite*.

Collectively all of these things are called “triggers”.

Triggers come in these varieties:

- **Recurring triggers:** Triggers that once they are started keep getting called again and again on a regular basis, until they are made to stop.

  - LOCKS which are attached to flight controls (THROTTLE, STEERING, etc), but not other LOCKS.

  - User Delegates assigned to recurrently updating suffixes such as **VecDraw:VECUPDATER**.

  - WHEN and ON triggers:

    - `WHEN condition THEN { some commands }`

    - `ON condition { some commands }`

<!-- -->

- **CallbackOnce triggers:** Triggers that only happen once per event. To make the trigger happen again, the event has to happen again:

  - Callback delegates you tell the system to call when the user performs GUI events (for example a button’s ONCLICK).

These two types of trigger don’t have the same priority level. It is possible for a recurring trigger to interrupt a callback-once trigger, but not the other way around. Further information about this is described in the **interrupt priority** documentation below.

All triggers work essentially like this:

The kOS CPU decides it’s time to cause a call to the trigger. (How it does this is explained below in **interrupt priority**.) Once it decides its time to call the trigger, it does so by inserting a subroutine call at the current moment that interrupts the normal program flow and jumps to the trigger’s subroutine *as if* the program itself had chosen to call the subroutine. It manipulates the call-stack in such a way that the normal work of the `Return` instruction at the end of the trigger routine will pop back to the current location of the program flow. This system works because all variables in kOS are on the stack without any registers, and so popping back to where the interruption happened puts everything back in the state it was in before the interruption so the program can continue as if nothing had happened.

Prior to kOS 0.19.3, this section was quite different but large changes to how triggers work required a re-write of this whole page. Any old kOS scripts you find that were written prior to kOS 0.19.3 that used triggers might have different behaviour because of this.

#### **Triggers for Cooked Steering**

*This is a kind of* **recurring trigger**.

The `lock` expressions associated with **Cooked Control**, meaning `STEERING`, `THROTTLE`, `WHEELSTEERING`, and `WHEELTHROTTLE`, have triggers associated with them. kOS will keep calling these expressions repeatedly as frequently as it can (once per **physics tick** if it can). That is why they are a kind of *recurring_trigger*.

Note, the `LOCK` command does not *normally* result in a trigger that runs every **physics tick**. It just does this when dealing with one of these specific values, of `STEERING`, `THROTTLE`, `WHEELSTEERING`, and `WHEELTHROTTLE`. The normal behaviour of a lock expression is to only execute the expression when it’s used inside another expression. It’s just that in the case of these special locks, the kOS system *itself* is repeatedly doing that. To do this kOS needs to interrupt whatever your code was doing at the time to perform this expression and it uses the trigger interrupt system to do so.

#### **Triggers for WHEN and ON statements**

*This is a kind of* **recurring trigger**.

Each of the `ON` and `WHEN` triggers also behave much like a function, with a body like this:

``` kerboscript
if (not conditional_expression)
    return true.  // premature quit.  preserve and try again next time.
do_rest_of_trigger_body_here.
```

**WHEN and ON Triggers always interrupt to check the condition even when the body doesn’t happen yet.**

Even a trigger who’s condition isn’t true yet still needs to execute the few instructions at the start of the trigger that *discover* that its condition isn’t true yet. The trigger causes a subroutine call once per **physics tick** (or less often if the system has too much trigger work to accomplish all the triggers in one tick). This call gets at least far enough into the routine to reach the conditional expression check and discover that it’s not time to run the rest of the body yet, so it returns. An expensive to calculate conditional expression can really starve the system of instructions because the system is attempting to run it every **physics tick** if it can.

*It’s good practice to try to keep your trigger’s conditional check short and fast to execute. If it consists of multiple clauses, try to take advantage of* **short circuit boolean** *logic by putting the fastest part of the check first.*

#### **Triggers for GUI callbacks**

Another type of trigger is the callback delegates that you can write for the **GUI system** when using the **Callback technique**. (For example, using **Button:ONCLICK**, **Slider:ONCHANGE**, and so on.)

When you give a GUI a callback hook to call, the CPU will implement that as a trigger as well. When you click the button or move the slider, etc, then kOS will interrupt your program at the next available opportunity (usually the start of the next IPU’s worth of instructions), to call your callback delegate.

#### **Wait in a Trigger**

While `WAIT` is possible from inside a trigger and it won’t crash the script to use it, it’s probably not a good design choice to use `WAIT` inside a trigger. Triggers should be designed to execute all the way through to the end in one fast pass, if possible.

Exception: If you are careful, there is a built-in function you can call that will have your trigger willingly relinquish its priority increase, reducing it back down to whatever the priority was before it rudely interrupted things. Doing that can allow other triggers of equal priority to itself to interrupt it again. To see how this works, look at **DROPPRIORITY()**, explained below on this page. In general, however, it’s a better idea not to use this unless you fully understand how the prioriy system here works.

#### **Do Not Loop a Long Time in a Trigger Body!**

For similar reasons to the explanation above about the `WAIT` command used inside triggers, it’s not really a good idea for a trigger to have a long loop inside it that just keeps going and going.

The system does allow a trigger to take more than one **physics tick** to finish. There are cases where it is entirely legitimate to do so if the trigger’s body has too much work to do to get it all done in one update. However, all triggers should be designed to finish their tasks in finite time and return. What you should not do is design a trigger’s body to go into an infinite loop, or a long-lasting loop that you thought would run in the background while the rest of the program continues on.

This is because while you are in a trigger, main-line code isn’t being executed, and other triggers of equal or lesser priority aren’t being executed. A trigger that performs a long-running loop will starve the rest of the code in your kerboscript program from being allowed to run.

Exception: If you are careful, there is a built-in function you can call that will have your trigger willingly relinquish its priority increase, reducing it back down to whatever the priority was before it rudely interrupted things. Doing that can allow other triggers of equal priority to itself to interrupt it again. To see how this works, look at **DROPPRIORITY()**, explained below on this page. In general, however, it’s a better idea not to use this unless you fully understand how the prioriy system here works.

#### **But I Want a Loop!!**

If you want a trigger body that is meant to loop a long time, the only workable way to do it is to design it to execute just once, but then make it return true (or use the `preserve` keyword, which is basically the same thing) to keep the trigger around for the next **physics tick**. Thus your trigger becomes a sort of “loop” that executes one iteration per **physics tick**.

### **Trigger Interrupt Priority**

New in version 1.1.6.0: The multiple priorities of interruption described below (GUI callbacks being lower priority than recurring callbacks) were introduced in kOS v1.1.6.0

When the CPU wants to interrupt the normal program flow and redirect it into a trigger, there are some priority rules for which kind of trigger is allowed to interrupt the program flow depending on what the program is doing right now. This is accomplished by having a few priority levels, shown in this list:

- Priority 30: **Cooked control Interrupts** (i.e. LOCK STEERING)

- Priority 20: **Recurring Interrupts** (i.e. WHEN or ON)

- Priority 10: **Callback-Once Interrupts** (i.e. GUI callbacks)

- Priority 0: Normal (non-interrupting) code.

**A Trigger will only interrupt something of lower priority than itself**.

If the CPU is currently running normal non-interrupting) code, then any trigger is allowed to interrupt it. But if it is currently already in the middle of running a trigger, and another trigger of equal priority wants to interrupt it, the second trigger will wait until the first trigger is over and the CPU has dropped back down to normal code before the second trigger will be allowed to happen.

The reason the priorities are laid out the way they are is that the assumption is that recurring interrupts need to be the highest priority because they’re often time sensitive and need to happen again and again with speed, while the callback-once interrupts are probably not as time-sensitive since they respond to one-shot events like user clicks.

**most triggers cannot interrupt \*themselves\* if they’re still running**.

When you have recurring triggers that keep re-running themselves again and again, the way they work is that they wait till the previous instance of themselves has finished running before a new instance will happen. Thus a recurring trigger will *not* run every single **physics tick** if the trigger takes longer than 1 tick to finish. Instead it will wait for the start of the next **physics tick** *after* the current execution of the trigger is over. (This is to prevent it from queuing up calls faster than they get dispatched, which would make a backlog.)

These priorities are subject to change in later future versions of kOS. Right now they’re pretty coarse-grain, which is why they count by 10’s - so there is room to split them up and make them more fine-grained if that becomes necessary later. Never write code that is too dependant on the priorities being exactly this way. (This is why these numbers aren’t even exposed to the script at the moment, to avoid that design pattern.)

#### **Deliberately reducing your priority in long running triggers**

Normally if you did something like this:

``` kerboscript
local done is false.

set Gwin to GUI(200).
set b1 to Gwin:addbutton("beep").
set b1:onclick to { getvoice(0):play(note(300,0.2)). }.
set b2 to GWin:addbutton("count").
set b2:onclick to count@.
set b3 to Gwin:addbutton("quit").
set b3:onclick to { set done to true. }.

GWin:show().
wait until done.
GWin:Dispose().

function count {
  local i is 5.
  until i = 0 {
    print "Counting.. " + i.
    set i to i - 1.
    wait 1.
  }
}
```

It would mean that while you press the “count” button, and it prints the countdown from 5 to 1, the other buttons, including “beep” and “quit” would have no effect until the countdown is done. Because `count()` is the callback for a GUI button, it runs at a higher than normal priority, which means it won’t let itself get interrupted by other GUI callbacks. Instead those other GUI callbacks will be delayed until count() is done.

If you wish, you can cause your trigger, or callback, to deliberately relinquish its hold on other interrupts, allowing them to interrupt it despite the fact that it is itself in the middle of an interrupt. You do this by deliberately reducing your current priority level back down a step to whatever it was prior to being incresed by the interrrupt, which is what this special built-in function does:

DROPPRIORITY()  
After this built-in function is executed by a trigger’s body, the current interrupt priority is dropped back down to whatever the priority of the code you interrupted was. This is your trigger’s way of saying “I don’t actually want to block interrupts anymore. Please let me be interrupted just as much as whatever *I* interrupted was allowed to be interrupted.”

SO, for example, if Priority 0 code (normal code) got interrupted by priority 10 code (GUI callback code), and the GUI callback code executed `DROPPRIORITY`, then it would now be running at priority 0 instead of 10, because priority 0 is what got interrupted, and thus allow other GUI code to interrupt it again.

On the other hand, if GUI callback code (priority 10) got interrupted by WHEN-THEN code (priority 20), and the WHEN-THEN code had called DROPPRIORITY(), then the priority level of that pass through the WHEN-THEN would only be dropped down to 10, NOT all the way to 0, because it was interrupting priority 10 code.

The reason it works this way (instead of just dropping it all the way down to normal (0) priority directly) is that, effectively, it means a trigger only has the authority to undo its own priority increase that it caused itself. It can’t force the priority down to something less than the code that got interrupted had to begin with. Had it been allowed to do that, it could have been a back-door to circumventing the priority of the thing that it interrupted.

Be aware that once you `DROPPRIORITY()`, you also are making it so that the SAME trigger you are currently inside of could fire off again too. It may be a good idea to protect yourself against that, if it is not desired, by setting a flag variable to record the fact that you are inside the trigger at the time and should not re-run it, and then test this flag variable at the top of your trigger code, skipping the body if it’s set.

So in the above GUI example, if you added `DROPPRIORITY` as shown in the edited version of the example, below, then the other buttons like the “beep” button, would work while the count() is happening:

``` kerboscript
local done is false.

set Gwin to GUI(200).
set b1 to Gwin:addbutton("beep").
set b1:onclick to { getvoice(0):play(note(300,0.2)). }.
set b2 to GWin:addbutton("count").
set b2:onclick to count@.
set b3 to Gwin:addbutton("quit").
set b3:onclick to { set done to true. }.

GWin:show().
wait until done.
GWin:Dispose().

function count {

  DROPPRIORITY(). // <--- NEW LINE ADDED HERE

  local i is 5.
  until i = 0 {
    print "Counting.. " + i.
    set i to i - 1.
    wait 1.
  }
}
```

Once you call `DROPPRIORITY()`, then from then on, you are effectively no longer a trigger, as far as the interruption system is concerned.

BE CAREFUL - if you do this then it is possible for the same trigger or callback to interrupt *itself* again. In the above example where DROPPRIORITY() was added, you could press the “count” button twice in quick succession and one press would interrupt the other. It’s up to you, if you use `DROPPRIORITY()` to deal with this problem and stop it from happening if it’s a bad thing for your program. You can do this by setting a flag that checks if your trigger is already running and if so, skips it, like so:

``` kerboscript
local count_is_running is false.
function count {

  if not(count_is_running) {
    set count_is_running to true.
    DROPPRIORITY().

    local i is 5.
    until i = 0 {
      print "Counting.. " + i.
      set i to i - 1.
      wait 1.
    }
    set count_is_running to false.
  }
}
```

Again, using `DROPPRIORITY()` is an advanced topic that should be avoided until after you understand what you’ve read here. Even then, it’s usually simpler and better to just avoid using it and instead design your script in such a way that it’s unnecessary to use it. (It’s only necessary to use it if you have interrupt triggers that run a long time instead of finishing quickly like they should.)

### **Wait!!!**

Any WAIT statement causes the kerboscript program to immediately stop executing the main program where it is, even if far fewer than **Config:IPU** instructions have been executed in this **physics tick**. It will not continue the execution until at least the next **physics tick**, when it will check to see if the WAIT condition is satisfied and it’s time to wake up and continue.

Therefore ANY WAIT of any kind will guarantee that your program will allow at least one **physics tick** to have happened before continuing. If you attempt to:

``` kerboscript
WAIT 0.001.
```

But the duration of the next physics tick is actually 0.09 seconds, then you will actually end up waiting at least 0.09 seconds. It is impossible to wait a unit of time smaller than one physics tick. Using a very small unit of time in a WAIT statement is an effective way to force the CPU to allow a physics tick to occur before continuing to the next line of code. In fact, you can just tell it to wait “zero” seconds and it will still really wait the full length of a **physics tick**. For example:

``` kerboscript
WAIT 0.
```

Ends up being effectively the same thing as `WAIT 0.01.` or `WAIT 0.001.` or `WAIT 0.000001.`. Since they all contain a time less than a **physics tick**, they all “round up” to waiting a full **physics tick**.

Similarly, if you just say:

``` kerboscript
WAIT UNTIL TRUE.
```

Then even though the condition is immediately true, it will still wait one physics tick to discover this fact and continue.

### **CPU Update Loop**

New in version 1.1.6.0: As of version 1.1.6.0, the entire layout of the CPU update loop was re-written to handle the new trigger priority system.

The guts behind the kOS emulated CPU is the main loop explained below that runs once per **physics tick**. (A “FixedUpdate” in Unity3d terms).

- 1.  instructionsExecuted = 0

- 2\. how_many_instructions_this_time = config:IPU plus or minus one. (It wavers slightly because doing so can help prevent edge cases where the interrupt triggers syhnc up perfectly with the end of an update and thus starve main code.) TODO: THIS +/- 1 thing ISN’T TRUE IN THE CODE YET. I’m WRITING THIS DOCUMENT BEFORE I’M IMPLEMENTING THIS. COME BACK AND REMOVe THIS TODO WHEN I ACTUALLY IMPLEMENT THIS.

- 3.  while instructionsExecuted \< how_many_instructions_this_time do this:

  - 3.1 Execute one instruction. It will move the instruction pointer +1 to the next opcode in the program, or in the case of a jump opcode, by some other number than +1.

  - 3.2 Break out early from this loop if instruction was a WAIT or if program is over or errored out.

  - 3.3 Check if there’s enabled triggers with priority allowing an interrupt.

    > - 3.3.1 - If so then insert a “faked” subroutine call right now that jumps to trigger’s code, with the stack arranged so it will return back to the current instruction pointer when it’s done.

  - 3.4 increment instructionsExecuted.

- 4\. Any trigger that wanted to interrupt but was waiting for the next **physics tick** boundary before it did so (recurring triggers are usually like this), gets moved from the “pending” trigger queue to the “active” queue so it will get executed next time on step 3.3 above).

#### **How an interrupt works**

Whenever the CPU decides to cause an interrupt in step 3.3 above, it does so by simulating how a subroutine call normally works in the system. It does the following:

- Create a subroutine context record which has its “came from” instruction pointer set to the current instruction pointer, and its “came from” priority level set to the current priority level.

- Push that subroutine context record on the callstack just like a normal subroutine call would do.

- Set the instruction pointer to the first instruction of the trigger’s code.

- Change the CPU priority to match the new priority of the interrupt.

Now if it just lets the CPU loop run as normal after that, it will be inside the trigger code, and when it reaches the `Return` instruction at the end of the trigger code, it will pop the context record off the call stack and end up back where it was now before the interruption happened. Not only does `Return` go back to the instruction the call came from, but it also drops back down to the priority level the call came from.

Because the kOS CPU is a pure stack machine, with all variables and scopes stored on the stack, this ensures everything will be just like it was before the interruption, and the main code can continue on, unaware that it was even interrupted.

##### Interrupts that happen at the same time

When more than one trigger of the same priority are in the queue and both try to interrupt at the same time before either one has started running, then what happens is this: The first trigger gets its interrupt to occur, but the second trigger, because the first trigger raised the priority level of the CPU, will refuse to interrupt the first one… UNTIL the first one gets to the bottom and does its `Return`. Then before executing the next normal priority instruction, the CPU hits point 3.3 in the loop above again with the priority level now reduced back to normal because the first trigger has returned, and right away it notices the second trigger still in the queue, and inserts a call to it before the main code can continue.

Thus the two interrupts happen back to back before normal code continues.

Note that the number of instructions being executed (CONFIG:IPU) are NOT lines of code or kerboscript statements, but rather the smaller instruction opcodes that they are compiled into behind the scenes. A single kerboscript statement might become anywhere from one to ten or so instructions when compiled.

### **The Frozen Universe**

Each **physics** *tick*, the kOS mod wakes up and runs through all the currently loaded CPU parts that are in “physics range” (i.e. 2.5 km), and executes a batch of instructions from your script code that’s on them. It is important to note that during the running of this batch of instructions, because no **physics ticks** are happening during it, none of the values that you might query from the KSP system will change. The clock time returned from the TIME variable will keep the same value throughout. The amount of fuel left will remain fixed throughout. The position and velocity of the vessel will remaining fixed throughout. It’s not until the next physics tick occurs that those values will change to new numbers. It’s typical that several lines of your kerboscript code will run during a single physics tick.

Effectively, as far as the *simulated* universe can tell, it’s as if your script runs several instructions in literally zero amount of time, and then pauses for a fraction of a second, and then runs more instructions in literally zero amount of time, then pauses for a fraction of a second, and so on, rather than running the program in a smoothed out continuous way.

This is a vital difference between how a kOS CPU behaves versus how a real world computer behaves. In a real world computer, you would know for certain that time will pass, even if it’s just a few picoseconds, between the execution of one statement and the next.


## Boot Files

There is a boot system you can use in kOS to have a kOS computer automatically load a kerboscript file and run it when the computer boots up.

### Short version and example

Here’s the tl;dr version of how to use a boot file:

> 1.  Place a kerboscript program file in the archive `"0:/boot/"` directory. For example, `"0:/boot/myboot.ks"`. Make sure the file ends in `.ks`.
>
> 2.  Bring up the vessel into the VAB or SPH. Rightclick the kOS computer part, and use the slider widget to select your file from step 1 above.
>
> 3.  When you save and launch this vessel, it should copy that file to the local drive and run it once the ship is loaded onto the launchpad.

Example:

``` kerboscript
// Place this file in your archive and call it "boot/myboot.ks".
wait until ship:unpacked.
clearscreen.
print "Hello. I am the boot file.".
print "If you see this, that proves the boot file ran.".
```

Then do steps 2 and 3 above. Launch the vessel and you should see the message in the boot script was run if you open the terminal.

There’s a lot more you should learn about how the booting system works before you use it - but that’s the short version.

Read on to learn more.

### Telling kOS which file is the boot file

There are two ways to tell the kOS mod which file is the one you wish to have be your boot file - one is through the VAB or SPH editor building when creating the vessel, and the other is through kerboscript code itself once the vessel is loaded and on screen.

#### In the VAB or SPH

**(image: Figure of selecting a boot file)**

You may select a boot file from the Vehicle Assembly Building or Spaceplane Hangar. To do this you must have placed the file(s) you wish to be available for booting into the `boot/` directory of your archive folder. For a reminder, this means it is located here on your computer:

`[Kerbal Space Program's Folder]/Ships/Script/boot/`

where “\[Kerbal Space Program’s Folder\]” is wherever your kerbal space program game is installed.

**Files placed here MUST end in \`\`.ks\`\`**. The files will not be seen in the VAB or SPH if they don’t have a .ks ending.

When you have files available there in the archive boot folder, then they will appear in the VAB or SPH when you right-click on a part that contains a kOS computer, as shown in the figure here.

**Be Aware that only the files that were present when you first entered the VAB/SPH will be in the list.** *If you add a new file to the \`\`boot/\`\` folder, you must exit and re-enter the VAB/SPH to make that file appear in the list.*

Please pay attention to the topic below, “Booting When Spawning to launchpad”, to see exactly when and how the files get copied to the computer when you use this method of selecting the boot file (from the VAB or SPH).

#### From Script Code

Kerboscript code can also alter the boot file on the fly with this command:

``` kerboscript
set core:bootfilename to "any_filename_here".
```

When you do this, then “any_filename_here” becomes the new boot file for that kOS computer, and it will be what gets booted on that kOS computer in the future, instead of whatever may have been selected for it in the VAB/SPH.

When using this method of selecting the boot file, unlike when using the VAB/SPH method, the file will not automatically get copied from the archive to your local drive on the kOS computer. It must be a file that *already* exists on the kOS computer’s local drive when the booting occurs. You can use a file from any folder of the local volume you like (it does not have to have `boot/` in the pathname), but it *must* be from the local volume and not from the archive. In fact if you use a drive indicator such as “0:” or “1:” in the filename, it won’t work.

### When do boot files run

If a boot file is set, then the boot file gets run under any of the following conditions:

> 1.  Whenever the kOS computer is turned on after having been turned off.
>
> 2.  When electric charge is depleted but gets restored later. (This is just a special case of case (1) above, since losing power turns the computer off and regaining power turns it back on.)
>
> 3.  When you leave the scene, then return to the scene later. The kOS computer reboots when you reload the scene.
>
> 4.  When you first launch the vessel to the launchpad or runway. See below to see the exact sequence of events that gets the file copied to the ship when you do this.
>
> 5.  When the `REBOOT.` command is run by a script or at the terminal.

Because boot files are run whenever the scene is reloaded, they can be a useful way to make your probe do things even when they have no antenna contact from home.

#### Warning about ship:unpacked

Because the boot file begins the instant the scene loads, there can be a problem. Kerbal Space Program loads the scene immediately, starts up the kOS modules, and then a second or two later it “unpacks” the vessel. Without going into too much detail about what “unpacks” means here, the short version is that for the few seconds the vessel is loaded but not yet unpacked, half the stuff on the vessel *doesn’t work yet*. You try to move the throttle and nothing happens. You try to press spacebar to stage and nothing happens. You try to steer with WASD keys and nothing happens. This also affects kOS’s own attempts to control the ship. If you run a boot script and let’s say the very first thing the boot script tries to do is throttle up and turn on the engine, it might not actually work because Kerbal Space Program still has the ship in its “packed” state when you tried to do that. The command executes without complaint, but has no effect.

To avoid this problem, you can put this line at the top of your boot file:

``` kerboscript
// put at the top of most boot files:
print "Waiting for ship to unpack.".
wait until ship:unpacked.
print "Ship is now unpacked.".
//
// .. The rest of your boot file goes here ..
//
```

**Then why doesn’t kOS itself just wait until the ship is unpacked before it starts booting the computer?** The reason this is not done is because of the following three things taken in combination:

> 1.  If the vessel is not the current active vessel, but it *IS* within 2.5 km of the active vessel, then it will be loaded but still packed, and stay packed until you get close to it with the active vessel. Waiting until ship:unpacked would mean the boot script on that vessel will never run at all until you bring the active vessel close enough to it to unpack it.
>
> 2.  There are still valid things a kOS script can accomplish while the vessel is in a packed state. It just can’t make the ship move.
>
> 3.  The ship also becomes packed when under time warp. You might still want a script to be running while in time warp, especially if what it’s doing is waiting for the right conditions where it will choose to stop the time warp.

More information on what “packed” and “loaded” actually mean can **be found here**, but be warned, it can be a complex topic.

### Booting when spawning to launchpad

When you first spawn a new vessel on the launchapd from the VAB (or when you spawn it to the runway from the SPH), kOS performs the following initial steps to get the boot file copied from archive to the ship:

> 1.  Creates a folder called `boot/` on the kOS computer’s local volume (`1:/`).
>
> 2.  Copies the boot file from the archive’s `boot/` folder to the local volume’s boot folder.
>
> 3.  **Important**: NOW is the point where Kerbal Space Program saves the game for the purpose of being able to “revert to launch”.
>
> 4.  kOS begins running that local copy of the boot file.

Please make note of when during those steps Kerbal Space Program saved the game for the sake of doing a *revert to launch*. If you edit the boot file on the archive, and then *revert to launch*, then your vessel will not have the newly edited boot file copied to it because it doesn’t go all the way back to do step 1 and 2 from the above list again. To force it to use the new version of the boot file you will either have to revert it all the way to the assembly building and re-launch it from there, or stop the boot file with ctrl-C and manually copy the new file and reboot.


## KOS Processor PartModule Configuration Fields

Note

(The most important part of this page is probably the section below on the EcPerInstruction setting.)

When using **ModuleManager** or directly editing the part.cfg files a mod ships with, it is useful to know what those settings mean. This page documents what some of the settings in the kOS part config files mean.

These are the settings typically found in the files named:

`GameData/kOS/Parts/` name_of_part_here `/part.cfg`

You can add kOS to any other part in the game by adding the kOS module to the part (although this may cause strange interactions that are not officially supported).

Here is an example of the kOS processor module : the one that is attached to the small disk shaped CPU part (KR-2402 b). Optional fields have been added in comments for clarity:

``` kerboscript
MODULE
{
    name = kOSProcessor
    diskSpace = 5000
    ECPerBytePerSecond = 0
    ECPerInstruction = 0.000004
    # Optional fields shown below with default value
    # baseDiskSpace = 0
    # diskSpaceCostFactor = 0.0244140625
    # baseModuleCost = 0
    # diskSpaceMassFactor = 0.0000048829
    # baseModuleMass = 0
}
```

If you add a section like that to the part.cfg, via directly editing it, or via a ModuleManager configuration, then you cause that part to contain a kOS computer.

When editing these values, the case is important. You must capitalize them and lowercase them exactly as shown here.

Here is a list of all the potential fields you could set in that section:

### diskSpace

> - **Type:** integer
>
> - **Default if omitted:** 1024
>
> - **Effect:** The disk space the part has by default if the adjustment slider in the VAB isn’t changed by the user.

### baseDiskSpace

> - **Type:** integer
>
> - **Default if omitted:** copied from initial **diskSpace** setting
>
> - **Effect:** The lowest disk space the part can have at the lowest end of the slider in the VAB.

The possible choices for disk space the user can select on the slider is always one of 1x, 2x, and 4x this amount.

### ECPerInstruction:

> - **Type:** float
>
> - **Default if omitted:** 0.000004
>
> - **Effect:** How much ElectricCharge resource is consumed per instruction the program executes.

This is a very small number so the electric charge can be payed in micro-amounts as the CPU executes. Remember that with default Unity settings (which can be changed on the KSP game’s main settings screen at the launch of the program), the game runs 25 physical updates per second. So if the setting is 0.000004, and program is executing 200 instructions per update, at 25 updates per second, then it’s consuming 0.02 Ec per second, or 1 Ec every 50 seconds.

This is the setting from which the value in the VAB/SPH info panel, 1 Electric Charge per N instructions, is derived (it’s the reciprocal of that display value).

More information about programs reducing power consumption can be found in the section of the CPU hardware description that **talks about electric drain**.

### ECPerBytePerSecond:

> - **Type:** float
>
> - **Default if omitted:** 0.0
>
> - **Effect:** How much ElectricCharge resource is consumed per byte of disk space avaialable (not just used).

It is possible to make the disk cost more electricity to run the bigger it is. By default this ships as zero, but it can be changed by a re-balancing mod by changing this value. This value is multiplied by how much available space there is total (used + free), not just how much is currently in use.

### diskSpaceCostFactor:

> - **Type:** float
>
> - **Default if omitted:** 0.0244140625
>
> - **Effect:** How much additional cost is incurred per byte of disk space added via the editor tweakable.

When using the editor tweakable to increase storage, cost is added to the module. That additional cost is found by multiplying the number of additional bytes by this factor. The default value is balanced for approximately 100 additional funds for 4096 Bytes.

### baseModuleCost:

> - **Type:** float
>
> - **Default if omitted:** 0.0
>
> - **Effect:** How much cost is added to the part cost by including this module.

While kOS only includes kOSProcessor in dedicated parts, users may choose to add it to existing parts by editing cfg files or using a ModuleManager patch. In cases where the cost of a part may depend on multiple PartModules this allows you to specify the cost for the kOSProcessor itself without changing the part’s cost directly.

### diskSpaceMassFactor:

> - **Type:** float
>
> - **Default if omitted:** 0.0000048829
>
> - **Effect:** How much additional cost is incurred per byte of disk space added via the editor tweakable.

When using the editor tweakable to increase storage, mass is added to the module. That additional mass is found by multiplying the number of additional bytes by this factor. The default value is balanced for approximately 0.02kg of additional mass for 4096 Bytes.

### baseModuleMass:

> - **Type:** float
>
> - **Default if omitted:** 0.0
>
> - **Effect:** How much mass is added to the part cost by including this module.

While kOS only includes kOSProcessor in dedicated parts, users may choose to add it to existing parts by editing cfg files or using a ModuleManager patch. In cases where the mass of a part may depend on multiple PartModules this allows you to specify the mass for the kOSProcessor itself without changing the part’s mass directly.


## kOS Settings Windows

### kOS Control Panel

This panel behaves like the other display panels the launcher creates, and operates mutually exclusively with them. (For example you can’t make the kOS App Control Panel appear at the same time as the stock Resource display panel. Opening one toggles the other one off, and visa versa.)

Here is an annotated image of the control panel and what it does:

**(image: ../\_images/controlPanelWindow.png)**

Key Notes:

1.  Contains every vessel and associated kOS processor that is currently fully loaded into the game. kOS processors that are not currently in “physics range” because they are far enough away to be unloaded will not appear in the list, as they are not loaded and thus cannot do anything.

2.  kOS version number.

3.  kOS processor part name and name tag.

4.  Power status display. This is not an interactable button so as not to bypass attempts to lock out control of events/actions.

5.  Toggle button to open or close the terminal window.

6.  Toolbar button, click to toggle the control panel window on and off.

7.  Toggle button to activate or deactivate telnet. See **Config:TELNET**.

8.  Displays or sets the port that the telnet server will listen on. See **Config:TPORT**.

9.  Toggle button to enable or disable forcing the telnet server to only listen on the local loopback address. See `Config:LOOPBACK`.

10. When you hover your cursor over a processor it will be highlighted purple.

### KSP Difficulty Settings Window

Note

New in version v1.0.2: Previous versions of kOS kept all settings accessible from the App Launcher Window. KSP version 1.2.0 introduced a new way to store settings within the save file itself, and most settings were migrated to this system/window.

This settings window is accessible when you first start a new game by clicking on “Difficulty Options”, or in an existing game by clicking on “Difficulty Options” from the in game settings menu (accessed by pressing the Escape key, and then clicking “Settings” from the pop up window).

Note

The only reason these settings are on the difficulty options screen is that it’s the only place KSP allows mods like kOS to add a new section of custom settings to the user interface. **Don’t think of it as “cheating” to change them mid-game** because they’re **not really difficulty options**, despite the name.

| New game difficulty button | In game difficulty button |
|----|----|
| (image: ../\_images/newGameDifficultyButton.png) | (image: ../\_images/inGameDifficultyButton.png) |

Difficulty Buttons {#id1 .docutils .align-default}

By selecting the kOS tab of the Difficulty Settings Menu, you will be presented with the following options. All settings displayed in this window are local to the current save game.

**(image: ../\_images/settingsWindow.png)**

Key Notes:

1.  All CPU’s run at a speed that executes up to this many kRISC opcodes per physics ‘tick’. See **Config:IPU**

2.  When storing local volumes’ data in the saved game, it will be compressed then base64 encoded. See **Config:UCP**

3.  After the outermost program is finished, you will see some profiling output describing how fast it ran. See **Config:STAT**

4.  When launching a new ship, or reloading a scene, the default volume will start as 0 instead of 1. See **Config:ARCH**

5.  When you press the “Hide UI” button (F2 in default bindings) kOS’s terminals will hide themselves too. See **Config:OBEYHIDEUI**

6.  kOS will throw an error if Infinity or Not-A-Number is the result of any expression. This ensures no such values can ever get passed in to KSP’s stock API, which doesn’t protect itself against their effects. See **Config:SAFE**

7.  When kOS throws an error, you hear a sound effect. See **Config:AUDIOERR**

8.  When kOS has an error, some error messages have alternative longer paragraph-length descriptions that this enables. See **Config:VERBOSE**

9.  If you have the “Blizzy Toolbar” mod installed, only put the kOS button on it instead of both it and the stock toolbar.

10. (For mod developers) Spams the Unity log file with a message for every time an opcode is executed in the virtual machine. Very laggy. See **Config:DEBUGEACHOPCODE**

11. **Connectivity manager** selector

12. List of all available **connectivity managers**.

13. Brightness of a kOS terminal when it appears for the first time in a scene. (You must reload the scene to see the effect of any changes to this slider.)


## Making GUIs in kOS

New in version 1.1.0.

Sometimes it is useful to create an in-game set of screen widgets to let you interact with the kOS program with mouseclicks. You can create GUI widgets in kOS for this purpose, making them as complex or as simple as you like. The widgets will live inside windows that pop up on screen as you invoke them.

Be aware that these widgets cannot be operated via the **telnet** feature. You need to manipulate them with the mouse on-screen in the game window.

The topic of how you actually make a GUI widget in kOS is on its **own separate page in these documents.**. The basic object type you start with is the **GUI** structure.


## The kOS Telnet Server

kOS now supports the ability to enable a **telnet server** inside Kerbal Space Program.

Warning

To use this feature you **must** make sure you have the main game option “Simulate in Background” turned **on**. It can be found in Kerbal Space Program’s main menu settings screen, under “General” settings.

More explanation can be found further down this page in the section titled “Simulate in Background”.

Telnet is an old network protocol designed in the early days of the Internet, long before World Wide Web. Its purpose was (is) to allow you to get access to the remote command line interfaces of distant server computers, acting as if the keyboard and computer screen in front of you was a terminal hooked up to a distant computer. kOS uses this protocol to let you **access the kOS terminal from a program outside of Kerbal Space Program**.

There are freely available programs you can use as the telnet client to behave like terminal windows outside of the KSP window. A list of them appears below in the section called **Telnet clients**.

There are some *security implications* of enabling the kOS telnet server, and the first time you turn it on you will see some warning messages to this effect. If you want to read further about these concerns before deciding to turn it on, see the section called “**Security**” at the bottom of this page.

- **Telnet clients**

- **Simulate in Background**

- **Using it**

- **Special Keys**

- **HOWTO: Putty client**

- **HOWTO: Command-line client**

- **HOWTO: Other client**

- **Security**

- **Homemade telnet clients**

**(image: ../\_images/telnet.png)**

### **Telnet clients**

The telnet server for kOS requires the use of a **telnet client program**. We recommend the following programs, although you can use others:

For Windows  
We recommend **Putty**, the free terminal emulator for Windows, although any good terminal emulator should do the job, provided it is capable of operating in an “XTERM - compatible” mode.

For Mac  
You shouldn’t have to install anything. There should be a telnet client already installed, which you can access by opening up your command terminal, and then running it as a command-line tool. To see how to use it, read below in the section titled “**HOWTO: Command-line client**”. The built-in Terminal.app for OSX understands the XTERM command sequences that kOS uses and in fact identifies itself as a type of XTERM when used with a telnet client.

For Linux  
You shouldn’t have to install anything. There should be a telnet client already installed, and an xterm program already installed in most any Linux distribution. Open an xterm window, and in that window type the telnet command, as described by the section titled “**HOWTO: Command-line client**”

### **Simulate in Background**

To use the kOS telnet feature, you must have the stock KSP game’s option called “Simulate in Background” turned on. This option is found on Kerbal Space Program’s “General” settings screen (Note, this is the settings screen you find on the *title screen* of the game, NOT the smaller subset of settings you find on the “escape” menu in-game.)

**Why?** Because when that option is turned off, the entire KSP game is paused any time you switch focus to a different program on your computer other than KSP. When the game is thusly paused, the kOS telnet server inside the game is frozen and can’t respond to anything the telnet client sends it. (If you are typing into a telnet client program on your computer, then *that* will be the the focussed window instead of the KSP game, so this issue will come up the majority of the time.)

### **Using it**

1.  Turn on the telnet server by going into the app control panel and clicking on the green circle next to the word “Telnet”. Alternatively, you can issue the command:

    ``` kerboscript
    SET CONFIG:TELNET TO TRUE.
    ```

    from any terminal window in kOS.

2.  The very first time you do this, you will get a warning message, as per **SQUAD’s rule number 5 about mods that run network services**. After accepting and clicking “yes”, the server will be running on loopback 127.0.0.1 (if you want to make it run on a non-loopback address, you will get a secondary warning message about that too.)

3.  Launch your telnet client (there is a list of telnet clients that are known to work listed below.

<!-- -->

4.  When you first log in to the server you should see the “Welcome menu”, which is a screen looking like this:

        Terminal: type = XTERM, size = 80x24
        ________________________________________________________________________________
                      Menu GUI   Other
                      Pick Open Telnets  Vessel Name (CPU tagname)
                      ---- ---- -------  --------------------------------
                       [1]   no    0     Randy Viewer (CX-4181())
                       [2]   no    0     Randy Viewer (CX-4181())
                       [3]   no    0     Randy Viewer (CX-4181())
                       [4]   no    0     Randy Viewer (CX-4181())
                       [5]   no    0     Randy Viewer (CX-4181())
                       [6]   no    0     Randy Viewer (CX-4181())
        --------------------------------------------------------------------------------
        Choose a CPU to attach to by typing a selection number and pressing
        return/enter. Or enter [Q] to quit terminal server.

        (After attaching, you can (D)etach and return to this menu by pressing Control-D
        as the first character on a new command line.)
        --------------------------------------------------------------------------------
        >_

    Or, if there are no CPU’s within range, it will look like this:

        Terminal: type = XTERM, size = 80x24
        ________________________________________________________________________________
                      Menu GUI   Other
                      Pick Open Telnets  Vessel Name (CPU tagname)
                      ---- ---- -------  --------------------------------
                                              <NONE>

    At any moment you can force a redraw of the menu by entering any gibberish non- numeric data and hitting enter.

    This menu should match 1:1 with the list of CPU’s you see on the kOS applauncher control panel.

**(image: ../\_images/telnet_welcomemenu.png)**

The welcome menu, shown here in a Mac OSX terminal.

5.  **Pick a CPU.** Pick one of the CPU’s listed by typing its number and hitting enter.

6.  Your telnet is now connected to the server and should behave as the terminal for that CPU. You can type commands and do what you like, the same as if you had been directly on its window.

7.  See the section labeled **Special Keys** to see how to use the keyboard from your telnet client.

8.  It is possible to have multiple terminals hooked up to the same in-game CPU. They will all behave as clones of each other, each being an equal “first citizen”. (For example a pair of people could execute the “stage.” command by having one of them type “st”, then the other types “age”, followed by the first person typing “.” and the return key.) All the keyboards and all the screens are slaved together to be equal. You can view the in-game gui terminal while somebody is typing on a telnet temrinal.

9.  In order to make the terminals act as clones of each other, the game will attempt to keep them all the same size. If you resize your telnet client window, it should cause the in-game window to change size to match. (If your terminal type is XTERM, then the same thing works in reverse. If it’s VT100 then it doesn’t.)

Warning

Certain implementations of the xterm terminal emulation and the telnet client have created a strange unending cascade of terminal resizes when you have two different telnet clients connected to the same GUI terminal and one of them is dragged to a new size. Because some implementations don’t wait until they’re done resizing to report their new size through telnet and instead report their intermediate sizes as they are being stretched, the attempt to keep them the same size causes them to effectively “argue” back and forth with each other, constantly changing each other’s size. If you experience this problem (your terminal window will be flipping back and forth between two different sizes, resizing itself over and over again in a neverending loop), you can try to get out of it by issuing a hardcoded command to set the terminal size, such as:

``` kerboscript
SET TERMINAL:WIDTH TO 50.
```

Doing this should force all the connected telnet XTERM windows to stop arguing with each other about what the size is, and get them synced up again.

10. At any time you may disconnect your telnet client from the terminal by hitting control-D as the first character of a new line. This will bring you back to the telnet welcome menu again.

### **Special Keys**

The following keys have special meaning in the telnet session:

Control-L  
**Force refresh** Pressing Control-L forces the kOS telnet server to redraw your whole screen for you from scratch. This is useful if you encounter strange line noise, interrupted messages, or for just any occasion where you suspect the screen isn’t being drawn correctly. Pressing control-L will ensure your display gets fully re-synced with what’s in the buffer in memory for the terminal.

Control-C  
**interrupt process** This is the same meaning as control-C in the normal GUI terminal - it breaks the program execution. The reason it gets a special mention here is that it also causes a flush of all the pending input you may have typed ahead in the queue. If you’ve been typing blindly ahead, and then hit Control-C, it will erase your typed-ahead keys as it sends the interrupt to the server. This is deliberate, and typical practice for an interrupt character sent over a remote shell setting.

Control-D  
**detach** If you hit control-D as the first character of a new line, it will detach your telnet session from the CPU and return you to the welcome menu.

Cursor Keys  
**should be mapped** If your terminal has identified itself as one of the known types that kOS supports, it should understand your arrow keys as arrow keys. If you see the text “\[A” when you type up-arrow, or “\[C” when you type right-arrow, this is a clue that kOS didn’t recognize your terminal type properly.

Other Keys  
**might be mapped** Some keys like the Del (to the right), Home, and End keys are often not mapped correctly in some terminal emulator programs. If you have trouble using HOME and END, you can try Control-A and Control-E as alternates for Home and End.

Control-A  
**home** This is an alternate way to press the “home” key, just in case your terminal emulation isn’t sending the officially understood terminal code for it.

Control-E  
**end** This is an alternate way to press the “end” key, just in case your terminal emulation isn’t sending the officially understood terminal code for it.

Control-H  
**backspace** This is an alternate way to press the “backspace” key, just in case your terminal emulation isn’t sending the officially understood terminal code for it.

Control-M  
**Return** This is an alternate way to press the “enter” or “return” key, just in case your terminal emulation isn’t sending the officially understood terminal code for it.

### **HOWTO: Putty client**

(These instructions assume you use the default kOS Telnet server settings, of the loopback address 127.0.0.1, and port number 5410. If you’ve changed those settings then alter the numbers you see here accordingly.)

1.  Run KSP, and get it into a scene where there exists a vessel with at least one kOS CPU loaded into it.

2.  Run Putty.

3.  On the first dialog you see, click the *Telnet* radio-button selection.

4.  Type in the number 127.0.0.1 in the large blank above the radio buttons that is labeled *“Host Name (or IP address)”*.

5.  Type in the number 5410 in the smaller blank to the right of it that is labeled *“Port”*.

6.  At the bottom of the screen, select the radio button labeled *“Never”* under *“Close window on exit”*.

7.  Click the *Open* button to connect to the server.

(You can also save these settings under a name for later re-use.)

Step 6 is important. Without it, Putty would just make the window disappear any time there’s a problem, making it very hard to diagnose because you can’t see what message the server was sending back to you just before the window went away.

### **HOWTO: Command-line client**

**(image: ../\_images/telnet_xterm.png)**

Showing the use of telnet in an x-term window.

**(image: ../\_images/telnet_macterminal.png)**

Showing the use of telnet in a Mac OSX terminal.

(These instructions assume you use the default kOS Telnet server settings, of the loopback address 127.0.0.1, and port number 5410. If you’ve changed those settings then alter the numbers you see here accordingly.)

1.  Run KSP, and get it into a scene where there exists a vessel with at least one kOS CPU loaded into it.

2.  Open a command shell window that either *IS* xterm, or emulates xterm. For OSX, the default command shell should work fine. For Linux, you should actually have the xterm program itself installed that you can use.

3.  At the shell prompt in that window, enter the command:

        telnet 127.0.0.1 5410

### **HOWTO: Other client**

1.  Set the IP address to 127.0.0.1 using whatever means the program has for it.

2.  Set the port number to 5410 using whatever means the program has for it.

3.  Set the terminal to XTERM emulation mode if it has it, or VT100 mode as a less good, but still perhaps workable option.

4.  Run the terminal.

### **Security**

The telnet protocol performs no encryption of its data, and as such any attempt at securing the system using a name/password combination would have been utterly pointless. Rather than provide a false sense of security that’s not really there, we decided to make it obvious that there’s no security by not even implementing a name and password for connecting to the kOS telnet server.

The purpose is to make it clear that if you want to open up your kOS telnet server, you need to be careful about how you do it.

The default settings that kOS ships with sets your kOS telnet server to operate on the loopback address (127.0.0.1) so that you won’t accidentally open anything up to the public without thinking about it and making a conscious decision to do so. If you don’t know what that means, it means this: Any server that runs on the magic special address 127.0.0.1, known as “loopback”, is incapable of taking connections from other computers besides itself.

In order to allow your kOS telnet server to take connections from other computers, you will typically need to do one of two things:

Either set the CONFIG:IPADDRESS option to the address of your computer and then restart your telnet server (turn it off and on again using the button on the control panel), or (much better), set up a remote ssh tunnel that will map from your current machine’s loopback address on the port number of your server to some remote other computer you want to connect from, to a port on it. The ssh tunnel is the preferred method, but describing how to set one up is beyond the scope of this document. You can read more **For windows** or **For UNIX (both Mac and Linux)**.

Example: Let’s say you have a remote Unix machine you’d like to enable logins from, from there and nowhere else. You can forward from your own machine’s 127.0.0.1, port 5410, to the remote machine’s, oh let’s say 127.0.0.1, port 54100. Then anyone on the remote machine could telnet to ITS 127.0.0.1, port 54100 and end up talking to your machine’s port 5410 on its loopback address.

**Port forwarding**

If you opt to use a non-loopback address on your kOS telnet server, then you will probably also, if you have a typical home network setup, need to enable port forwarding on your router if you want people from outside your house to connect to it. (Again, think about the implications of doing so before you do it). This is a topic beyond the scope of this document, but help can be found out on the web for it. Search for “port forward home router”. (It is probably also a good idea to include the make & model number of your router device in your search terms, to get a nicely narrowed result that’s exactly what you need.)

**Why not ssh?**

The original plan for kOS was to include an ssh server instead of a telnet server. However this proved problematic as open source solutions in C# for the server-side of ssh were hard to come by (there’s several for the client side only, and plenty of server-side code that’s not in C#), and implementing the entire server side of the ssh protocol from scratch is a daunting task that would have taken too much time away from other development of kOS. (While implementing from scratch the server side of the older, simpler telnet protocol, while still work, was more doable).

### **Homemade telnet clients**

This section is only of interest to hobbyists making Kerbal console hardware rigs and software developers trying to make interface mods that pretend to be kOS terminals. If you are neither of those two, then don’t worry if this section looks like gibberish to you. It can be skipped.

**TELNET PROTOCOL**

If you wish to make your own homemade telnet client and connect it up to the kOS telnet server, the following is the required subset of the telnet protocol that your telnet client must speak, and the terminal requirements it must fulfill:

1.  It must suppress local character echoing, and enter character-at-a-time mode, by implementing both the ECHO negotiation **described by RFC857**, and the SUPPRESS GO AHEAD negotiation **described by RFC858**. These are used in the following way: Your client must NOT ECHo (letting the server do it), and your client must suppress go-ahead messages (allowing real-time back-and-forth).

2.  It must implement the underlying DO/DONT and WILL/WONT, and SB/SE infrastructure of the main **telnet RFC854**. It must send break (ctrl-C) as the IP interrupt process command (byte 255 followed by 244). kOS does not use much of the negotiations of the protocol mentioned on RFC854, other than those that are necessary to enable the other ones mentioned here.

3.  It must implement the Terminal-Type option **described by RFC1091**. Furthermore, as of this writing, kOS only knows how to understand two terminal types, “XTERM”, and “VT100”. If your terminal type is identified as anything else, kOS may deny your connection, or at the very least just not work right. Even terminals that are capable of emulating XTERM or VT100 commands won’t work right if they don’t identify themselves as XTERM or VT100. kOS does not know how to guess what emulation mode to enter if it doesn’t recognize your terminal type string.

4.  It must implement the NAWS, Negotiate About Terminal Size option, as **described by RFC1073**. kOS uses this to decide how to size its mental image of your terminal to match your terminal’s real size. Note that this negotiation is one-way. Your client can use it to tell the server about its size, but the server can’t use it to tell your client to change its size. Instead if your client can respond to changing sizes at the behest of the server, it must do so through terminal escape code characters sent back to it on the stream, above the telnet protocol layer itself. (For example, if you identify as XTERM, you will be sent the XTERM escape code pattern ESC \[ 8 ; *height* ; *width* t, which is the XTERM escape code for setting the terminal size.) This is because the telnet protocol was never written to accommodate the concept of server-initiated resizes.

Making a telnet client from scratch that actually follows protocol may be a complex enough task that the smarter solution is to just use an existing telnet program, if you are trying to create some sort of hardware rig. These days a small cheap mini-hardware implementation of Linux should be doable, and could include the telnet client installed in it for very little storage cost.

**TERMINAL EMULATION**

As of right now, the terminal emulation of kOS only really supports XTERM or VT100 well, however the infrastructure is in place to support modifications to map to other terminal types. If you want to try a hand at adding the terminal emulation for a currently unsupported terminal, you’d do it by subclassing the kOS.UserIO.TerminalUnicodeMapper class. You can look at kOS.UserIO.TerminalXtermMapper as a sample to see what you need to do.

If you have a project where you want to just work with the terminal codes already supported, then these are the subset you need to support:

*ASCII*  
The following terms should have their normal ASCII meaning:

0x08 (control-H)  
backspace key

0x0d (control-M)  
Return key. On output it means go to left edge but don’t go down a line. A typical eoln needs to occur using its ASCII standard of both a return character 0x0d AND a linefeed character 0x0a

0x0a (control-J)  
On output it means go to go down a line but don’t go to the left edge A typical eoln needs to occur using its ASCII standard of both a return character 0x0d AND a linefeed character 0x0a

**Terminal codes:** *The following terms should have their VT100/XTERM meaning*

Left-Arrow  
ESC \[ D *– both on input and on output*

Right-Arrow  
ESC \[ C *– both on input and on output*

Up-Arrow  
ESC \[ A *– both on input and on output*

Down-Arrow  
ESC \[ B *– both on input and on output*

Home-key  
ESC \[ 1 ~ *– input only*

End-key  
ESC \[ 4 ~ *– input only*

Delete-to-the-right-key  
ESC \[ 3 ~ *– input only*

PageUp-key  
ESC \[ 5 ~ *– input only*

PageDown-key  
ESC \[ 6 ~ *– input only*

Move-to-home-of-screen-upper-left  
ESC \[ H *– output only*

Move-to-end-of-line  
ESC \[ F *– output only*

Teleport-cursor-to-coordinate  
ESC \[ *row* ; *col* H *– output only: rows and cols start counting at 1, not 0*

Clearscreen  
ESC \[ 2 J *– output only*

Scroll-screen-up-one-line-keeping-cursor-where-it-is  
ESC \[ S *– output only*

Scroll-screen-down-one-line-keeping-cursor-where-it-is  
ESC \[ T *– output only*

Delete-to-the-left-of-cursor-ie-backspace  
ESC \[ K *– output only*

Delete-at-the-cursor-toward-the-right  
ESC \[ 1 K *– output only*

**XTERM codes:** *The following codes are for the XTERM emulation only*

Server-telling-client-to-resize-screen  
ESC \[ 8 ; *newheight* ; *newwidth* t *– The height/width are in chars*

Server-telling-client-to-change-window-title  
ESC \] 2 ; *title string* BEL *– where BEL is the character normally used to mean beep: control-G or 0x07. But in this context it just marks the end of the title and shouldn’t cause a beep.* Note this is NOT a typo that it uses a right-square-bracket (“\]”) here where all the other codes used a left-square-bracket (“\[“). That’s actually how the xterm control sequence for this really looks.

Any value not mentioned in the list above might still get sent, but you should be able to capture and ignore it.


## Files and Volumes

Using the COPYPATH, SWITCH, DELETEPATH, and RENAMEPATH commands, you can manipulate the archive and the volumes as described in the **File I/O page**. But before you do that, it’s useful to know how kOS manages the archive and the volumes, and what they mean.

- **Script Files**

- **File Storage Behind the Scenes**

- **You can get more space by paying extra cost in money and mass**

- **Multiple Volumes on One Vessel**

- **Naming Volumes**

- **Volume Name inherits from Tag Name**

- **Archive**

- **Special handling of files in the “boot” directory**

### **Script Files**

There is one file per program. You can use the words “file” and “program” interchangeably in your thinking for the most part. Files are stored in volumes and there can be more than one file in a volume provided there’s enough room. Volumes have small storage and there’s no way to span a file across two volumes, so the limit to the size of a volume is also effectively a limit to the size of a program.

### **File Storage Behind the Scenes**

In the Archive:

- If a file is stored on the volume called “Archive” (or volume number zero to put it another way), then behind the scenes it’s really stored as an actual file, with the extension `.ks`, on your computer (As of right now it’s located in `Ships/Script` but that location is likely to change to somewhere in GameData in a future version.) Each program is a simple text file you can edit with any text editor, and your edits will be seen immediately by KOS the next time it tries running that program from the archive volume.

- Historical note: older versions of kOS (0.14 and earlier) used the directory `Plugins/PluginData/Archive` for the archive.

In any other volume besides Archive:

- If a file is stored on any volume other than archive, then behind the scenes it’s stored actually inside the saved game’s persistence file in the section for the KOS part on the vessel. What’s a Volume

A Volume is a small unit of disk storage that contains a single hard drive with very limited storage capacity. It can store more than one program on it. To simulate the sense that this game takes place at the dawn of the space race with 1960’s and 1970’s technology, the storage capacity of a volume is very limited.

For example, the CX-4181 Scriptable Control System part defaults to only allowing 1000 bytes of storage.

The byte count of a program is just the count of the characters in the source code text. Writing programs with short cryptic variable names instead of long descriptive ones does save space, although you can also save space by compiling your programs to KSM files where the variable names are only stored once in the file, but that’s another topic for another page.

Each of the computer parts that kOS supports have their own different default storage capacity limits for their local volume. As you get better parts higher up the tech tree, they come with bigger default size limits.

### **You can get more space by paying extra cost in money and mass**

(image: ../\_images/disk_space_slider.png)

If you wish to have more disk space on your local volume, and are willing to pay a little extra cost in money and in mass, you can use the disk space slider in the vehicle assembly building to increase the limit.

Every part comes with 3 different multiplier options:

> - 1x default size,
>
> - 2x default size,
>
> - 4x default size

The higher the multiplier the more mass it will cost you, to represent that you’re using old storage technology, so it costs a lot of mass to have more storage.

The disk size is only settable like this in the assembly building. Once you launch a vessel, its volume size is stuck the way it was when you launched it.

### **Multiple Volumes on One Vessel**

Each kOS CX-4181 Scriptable Control System part contains ‘’’one’’’ such volume inside it.

If you have multiple CX-4181 parts on the same craft, they are assumed to be networked together on the same system, and capable of reading each other’s hard drives. Their disk drives each have a different Volume, and by default they are simply numbered 1,2,3, … unless you rename them.

For example, if you have two CX-4181’s on the same craft, called 1 and 2, with volumes on them called 1 and 2, respectively, it is possible for CPU 1 to run code stored on volume 2 by just having CPU number 1 issue the command ‘’SWITCH TO 2.’’

### **Naming Volumes**

It’s important to note that if you have multiple volumes on the same vessel, the numbering conventions for the volumes will differ on different CPUs. The same volume which was called ‘2’ when one CPU was looking at it might instead be called ‘1’ when a different CPU is looking at it. Each CPU thinks of its OWN volume as number ‘1’.

Therefore using the SET command on the volumes is useful when dealing with multiple CX-4181’s on the same vessel, so they all will refer to the volumes using the same names:

``` kerboscript
SET VOLUME("0"):NAME TO "newname".
```

### **Volume Name inherits from Tag Name**

If the part that contains the Volume (a kOS processor core part typically) has a kOS nametag set, then the Volume will have its name initially set to the value of the name tag.

When doing this, if the tag contains characters that are not allowed in a volume name, the volume name will have those characters deleted, except for spaces which get replaced with underscores rather than being deleted.

### **Archive**

The “archive” is a special volume that behaves much like any other volume but with the following exceptions:

- It is globally the same even across save games.

- The archive represents the large bank of disk storage back at mission control’s mainframe, rather than the storage on an indivdual craft. While “Volume 1” on one vessel might be a different disk than “Volume 1” on another vessel, there is only one volume called “archive” in the entire solar system. Also, there’s only one “archive” across all saved universes. If you play a new campaign from scratch, your archive in that new game will still have all the files in it from your previous saved game. This is because behid the scenes it’s stored in the `Ships/Script` directory, not the save game directory.

- It is infinitely large.

- Unlike the other volumes, the archive volume does not have a byte limit. This is because the mainframe back at home base can store a lot more than the special drives sent on the vessels - so much so that it may as well be infinite by comparison.

- Files saved there do not revert when you “revert flight”.

- When you revert a flight, you are going back to a previous saved state of the game, and therefore any disk data on the vessels themselves also reverts to what it was at the time of the saved game. Because the archive is saved outside the normal game save, changes made there are retained even when reverting a flight.

- Files in Archive are editable with a text editor directly and they will have the `.ks` extension.

- Files in the Archive are stored on your computer in the subdirectory: `Ships/Script`. You can pull them up in a text editor of your choice and edit them directly, and the KOS Mod will see those changes in its archive immediately. Files stored in other volumes, on the other hand, are stored inside the vessel’s data in the persistence file of the saved game and are quite a bit harder to edit there. Editing the files in the Archive directory is allowed and in fact is an officially accepted way to use the plugin. Editing the section in a persistence file, on the other hand, is a bad idea and probably constitutes a form of cheating similar to any other edit of the persistence file.

### **Special handling of files in the “boot” directory**

For users requiring even more automation, the feature of custom boot scripts was introduced. If you have at least 1 file in the `boot` directory on your Archive volume, you will be presented with the option to choose one of those files as a boot script for your kOS CPU. (As with any other kerboscript file, the filename extension has to be `.ks` for text file scripts, or `.ksm` for compiled scripts.

(image: http://i.imgur.com/05kp7Sy.jpg)

The first time that you load kOS without a directory named `boot` in the archive root, kOS will prompt you for automatic migration.

Warning

New in version v1.0.0: Older versions of kOS used file names starting with the word “boot” to determine which files should be considered as boot files. When support was added for directories, it made sense to instead use a directory named `boot`. Care was taken to maximize backwards compatibility: if an existing craft file is opened in the editor, kOS will first look for the saved boot file name in the boot directory, then it will check the archive root, and finally it will check the boot directory again after stripping `boot` or `boot_` from the beginning of the name. Vessels in flight will continue to work with the existing structure, so long as **CONFIG:ARCH** is set to false. If **CONFIG:ARCH** is set to true, you will need to leave copies of the originally named boot files in your archive root for ships already in flight to access.

As soon as you vessel leaves VAB/SPH and is being initialised on the launchpad (e.g. its status is PRELAUNCH) the assigned script will be copied to CPU’s local hard disk with the same name. If kOS is configured to start on the archive, the file will not be copied locally automatically. This script will be run as soon as CPU boots, e.g. as soon as you bring your CPU in physics range or power on your CPU if it was turned off. You may get or set the name of the boot file using the **kOSProcessor:BOOTFILENAME** suffix.

Important things to consider:

> - kOS CPU hard disk space is limited, avoid using complex boot scripts or increase disk space using MM config.
>
> - Boot script runs immediately on initialisation, it should avoid interaction with parts/modules until physics fully load. It is best to wait for couple seconds or until certain trigger.

Possible uses for boot scripts:

> - Automatically activate sleeper/background scripts which will run on CPU until triggered by certain condition.
>
> - Create basic station-keeping scripts - you will only have to focus your probes once in a while and let the boot script do the orbit adjustment automatically.
>
> - Create multi-CPU vessels with certain cores dedicated to specific tasks, triggered by user input or external events (Robotic-heavy Vessels)
>
> - Anything else you can come up with


## KerboScript Machine Code

- **Compiling to a KSM File**

- **How to Use KSM Files**

- **Default File Naming Conventions**

- **Downsides to Using KSM Files**

- **More Reading and Fiddling with Your Bits**

### **Compiling to a KSM File**

When you run your Kerboscript programs, behind the scenes they get compiled into a form in memory that runs much smoother but at the same time is quite hard for a Kerbal to read and understand. The actual computer hardware built by your friends at Compotronix incorporated actually run the program using these tiny instructions called “opcodes”. In the early days of room-sized computers before we were able to get them down to the compact size of just a meter or so across, all programmers had to use this difficult system, referred to as “machine language”. Ah, those were heady days, but they were hard.

The commands you actually write when you say something like `SET X TO 1.0.` are really a euphemism for these “machine language” opcodes under the surface.

When you try to run your script, the first thing that kOS does is transform your script into this ancient and arcane “machine language” form, storing it in its memory, and from then on it runs using that.

This process of transforming your script into Machine Language, or “ML” is called “Compiling”.

The **RUN** and **RUNPATH** commands do this silently, without telling you. The **COMPILE** command explicitly compiles the file and saves it for future use.

Note

Compiling scripts takes time, and while the compiler is working it pauses execution much like the **wait command**. As such compiling from mainline code will pause mainline code but allow triggers to continue to execute. Compiling from within a trigger will pause both the mainline code and all trigger code. Also be aware that the universe will continue to move during the compilation, so you should not assume that any values for mass, position, velocity, or similar physical properties will remain constant through compilation.

Changed in version 1.1.0: The universe continues to update during compilation. Previous versions would freeze the universe while scripts were compiled, effectively making them instantaneous in the universe.

#### The Compile Keyword

COMPILE sourcePath \[TO destinationPath\]  
Parameters  
- **sourcePath** – Path information pointing to the source script file

- **destinationPath** – Path information pointing to the destination compiled machine language file

Parametertype sourcePath  
**String** or bare word string

Parametertype destinationPath  
*Optional* **String** or bare word string

This command will compile the source script file, transforming it from raw text into machine language opcodes. These opcodes are then encoded, compressed, and saved in the destination file.

#### Why Do I Care?

Warning

This is an experimental feature.

The reason it matters is this: Although once it’s loaded into memory and running, these opcodes actually have a lot of baggage and take up a lot of space, when they’re stored passively on the disk not doing anything, they can be smaller than your script programs are. For one thing, they don’t care about your comments (only other Kerbals reading your script do), and they don’t care about your indenting (only other Kerbals reading your script do).

So, given that the compiled “ML” codes are the only thing your program really needs to be run, why not just store THAT instead of storing the entire script, and then you can put the ML files on your remote probes instead of putting the larger script files on them.

And THAT is the purpose of the **COMPILE** command.

It does some, but not all, of the compiling work that the RUN (or RUNPATH) command does, and then stores the results in a file that you can run instead of running the original script.

The output of the **COMPILE** command is a file in what we call KSM format.

KSM stands for “KerboScript Machine code”, and it has nearly the same information the program will have when it’s loaded and running, minus a few extra steps about relocating it in memory.

### **How to Use KSM Files**

Let’s say that you have 3 programs your probe needs, called:

- myprog1.ks

- myprog2.ks

- myprog3.ks

And that myprog1 calls myprog2 and myprog3, and you normally would call the progam this way:

``` kerboscript
SWITCH TO 1.
COPYPATH( "0:/myprog1", "" ).
COPYPATH( "0:/myprog2", "" ).
COPYPATH( "0:/myprog3", "" ).
RUNPATH("myprog1", 1, 2, "hello").
```

Then you can put just the compiled KSM versions of them on your vessel and run it this way:

``` kerboscript
SWITCH TO ARCHIVE.

COMPILE "myprog1.ks" to "myprog1.ksm".
COPYPATH( "0:/myprog1.ksm", "1:/" ).

COMPILE "myprog2". // If you leave the arguments off, it assumes you are going from .ks to .ksm
COPYPATH( "0:/myprog2.ksm", "1:/" ).

COMPILE "myprog3". // If you leave the arguments off, it assumes you are going from .ks to .ksm
COPYPATH( "0:/myprog2.ksm", "1:/" ).

SWITCH TO 1.
RUNPATH("myprog1", 1, 2, "hello").
```

### **Default File Naming Conventions**

When you have both a .ks and a .ksm file, the RUN (or RUNPATH) command allows you to specify which one you meant explicitly, like so:

``` kerboscript
RUNPATH("myprog1.ks").
// or this alternate way to say it:
RUN myprog1.ks.

RUNPATH("myprog1.ksm").
// or this alternate way to say it:
RUM myprog1.ksm.
```

But if you just leave the file extension off, and do this:

``` kerboscript
RUNPATH("myprog1").
// or this alternate way to say it:
RUN myprog1.
```

Then the **RUN** command will first try to run a file called “myprog1.ksm” and if it cannot find such a file, then it will try to run one called “myprog1.ks”.

In this way, if you decide to take the plunge and attempt the use of KSM files, you shouldn’t have to change the way any of your scripts call each other, provided you just used versions of the filenames without mentioning the file extensions.

### **Downsides to Using KSM Files**

1.  Be aware that if you use this feature, you do lose the ability to have the line of code printed out for you when the kOS computer finds an error in your program. It will still tell you what line number the error happened on, but it cannot show you the line of code. Just the number.

2.  Know that you cannot view the program inside the in-game editor anymore when you do this. A KSM file will not appear right in the editor. It requires a magic tool called a “hex editor” to properly see what’s happening inside the file.

3.  **The file isn’t always smaller**. There’s a threshold at which the KSM file is actually bigger than the source KS file. For large KS files, the KSM file will be smaller, but for short KS files, the KSM file will be bigger, because there’s a small amount of overhead they have to store that is only efficient if the data was large enough.

### **More Reading and Fiddling with Your Bits**

So, if you are intrigued by all this and want to see how it all *REALLY* works under the hood, Computronix has deciced to make **internal document MLfile-zx1/a** on the basic plan of the ML file system open for public viewing, if you are one of those rare Kerbals that enjoys fiddling with your bits. No, not THOSE kind of bits, the computery kind!


## Using the Sound/Kerbal Interface Device (SKID)

A hidden feature shippped with all kOS CPU’s was uncovered recently. It turns out all kOS CPU’s come with a so-called SKID chip (Sound/Kerbal Interface Device). This little integrated chip can send audio data through the terminal lines and play the sounds on your terminal’s speaker. (Note, you can’t hear the sound over **telnet connections**.)

This page will explain what we have discovered about how to use this interesting little device.

- **Quick and dirty sound example:**

- **Hardware Capabilities of SKID**

  - **Voices**

  - **Frequency Range**

  - **Amplitude (volume) Control**

  - **Waveforms**

  - **ADSR “Envelope”**

  - **Letter Frequency Notation**

  - **The Note format**

  - **Tempo**

  - **Songs (Lists of Notes)**

  - **Looping**

  - **Chords**

- **Kerboscript Interface Synopsis**

  - **GetVoice()**

  - **Voice object**

  - **Note()**

  - **Voice:Play()**

### **Quick and dirty sound example:**

If you just want to hurry up and hear something, without understanding all the features of the SKID chip, type the lines below into a program file and run it:

``` kerboscript
SET V0 TO GETVOICE(0). // Gets a reference to the zero-th voice in the chip.
V0:PLAY( NOTE(400, 2.5) ).  // Starts a note at 400 Hz for 2.5 seconds.
                            // The note will play while the program continues.
PRINT "The note is still playing".
PRINT "when this prints out.".
```

If you wish to do something more complex than that, then read on:

### **Hardware Capabilities of SKID**

Below we describe, to the best of our knowledge, the sound capabilities of the SKID chip. Further below after this section, we’ll describe the programming interface we’ve added to Kerboscript to let you access these abilities. For now, don’t think about how to access these abilities, just look at what they are.

#### **Voices**

The SKID chip contains up to 10 simultaneous “voices” that can emit sounds together. (The voices are numbered 0 through 9). Each of these so-called “voices” can be set up with a particular set of sound settings, which is like defining the properties of its “instrument” . Then it can be told to play one or more notes using that set of settings.

Please don’t be fooled into thinking these actually sound like Kerbals speaking just because we called them “voices”. They’re just electronic bloopity-blopity sounds.

#### **Frequency Range**

The SKID chip appears to be capable of producing sounds in the range of as low as 1 Hertz (not like you’d ever hear that) and as high as up to 14000 Hertz. Most people can hear higher notes than that, but the chip’s notes start to get a little distorted at those frequencies. At any rate, this range is plenty high enough to hear the entire range of a piano’s 88 notes, and then some.

#### **Amplitude (volume) Control**

The SKID chip can put out any range of volume levels between 0.0 and 1.0, within the accuracy of floating point numbers. It is noted that it can also amplify the volume to levels higher than 1.0, to boost the signal when needed, although this feature is not well understood.

#### **Waveforms**

Each voice can be set to one of several possible sound waveform patterns. As of this writing, our engineers have uncovered 5 such wave forms, displayed here.

These each produce a slightly different sound.

(image: Image of a square sound wave.)

`"SQUARE"`: When this `:WAVE` setting is used, the sound is very electronic, and “beep”-like. This is also the **default** wave a voice starts off with if you never changed the setting.

(image: Image of a triangle sound wave.)

`"TRIANGLE"`: When this `:WAVE` setting is used, the sound is sort of halfway between sounding electronic and sounding mellow.

(image: Image of a sawtooth sound wave.)

`"SAWTOOTH"`: When this `:WAVE` setting is used, the sound is a little bit like a rasping wasp.

(image: Image of a sine sound wave.)

`"SINE"`: When this `:WAVE` setting is used, the sound is a mellow and smooth tone, which also ends up seeming a bit quieter because of the smoother edges.

(image: Image of a noise sound wave.)

`"NOISE"`: When this `:WAVE` setting is used, the sound is like random static on a walkie-talkie.

#### **ADSR “Envelope”**

The SKID chip will play a note in the background unattended while the CPU continues with its work. Thus you don’t have to have the main program pause while it plays a note.

When controlling the note, the SKID chip also can vary the amplitude (volume) of the note over time, to simulate the effects of several types of analog instruments. It does this using its “ADSR Envelope”, (ADSR is shorthand for “Attack, Decay, Sustain, and Release”.)

(image: Image of the ADSR Envelope)

The ADSR envelope shown graphically.

When a natural analog instrument plays a note, there is often a sharp “spike” of volume right at the start of the note, followed by a slightly quieter volume while the note is being sustained, followed by the volume fading down to zero when the note is released. The ADSR envelope lets you define this behavior by adjusting these settings differently for each of the 10 voices of the SKID chip.

Attack (a time setting)  
The Attack setting is a time, expressed in seconds (usually a fraction of a second), for how long a note takes to achieve its full volume in its initial first spike when it is played. Note that the volume achieved at the top of this spike is the voice’s default volume level. This time setting is not modified by **tempo**, because it represents the instrument’s physical properties that don’t change when the song goes faster.

Decay (a time setting)  
The Decay setting is a time, expressed in seconds (usually a fraction of a second), for how long a note takes to drop from its initial spike in volume down to its sustaining volume level. This time setting is not modified by **tempo**, because it represents the instrument’s physical properties that don’t change when the song goes faster.

Sustain (a volume setting)  
The Sustain setting is not a time, but a volume multiplier ( usually some amount less than 1.0 but higher than 0.0). It is the lesser volume level that the note drops to after the spike of volume defined by the Attack and Decay settings is over. The note will stay held here at this level until it is released. The reason this value isn’t a time setting is because the duration of this period of the note varies depending on the note being played.

Release (a time setting)  
The Release setting is a time, expressed in seconds (usually a fraction of a second), for how long a note takes to fade from its Sustain volume level back down to zero again at the end of the note when the sustained duration of the note is over. This time setting is not modified by **tempo**, because it represents the instrument’s physical properties that don’t change when the song goes faster.

Default settings for the ADSR envelopes for all voices in the SKID chip are:

- Attack = 0.0s

- Decay = 0.0s

- Sustain = 1.0

- Release = 0.1s

This produces a sound that will suddenly start but ever so slightly fade at the end rather than dropping off immediately. There is just enough of a Release time to make the listener hear the sound as slightly less harsh than a fast cutoff would sound.

It is possible to make the chip describe different shaped envelopes by using degenerate values for some of these settings. For some examples:

Below are settings you might use for a “staccato” type of instrument, such as a drum, that is incapable of holding a sustained note and instead just fades right away whenever you hit a note:

- Attack = 0.0s

- Decay = 0.2s (Note decays immediatly on being struck)

- Sustain = 0.0 (and it decays to zero, so you can’t “hold” the note).

- Release = 0.0s (Because Sustain is zero, this setting doesn’t matter).

Below are settings you might use for an instrument with a strong “wow wow” effect, where it takes time to reach full volume and you have to hold a note in for a half second or so before you really hear it:

- Attack = 0.5s (takes a whole half second to reach full volume)

- Decay = 0s (stays at full volume once it’s there)

- Sustain = 1.0 (stays at full volume once it’s there)

- Release = 0.2 (and fades fairly fast when released, but not *immediately*).

#### **Letter Frequency Notation**

The SKID chip contains an interior lookup system that makes it possible, anywhere the chip expects you to give a frequency in Hertz, to instead specify its frequency using the more familiar **“letter notes”.**

To do this, you use a string in the following format:

1.  Mandatory: First character is the note letter, one of “C”,”D”,”E”,”F”,”G”,”A”, “B”, or “R”(to mean “rest”).

2.  Optional: Followed by an optional character, “#” or “b” for “sharp” or “flat”. Note the ASCII characters hash (“#”) and lower-case “B” (‘b’) are used for “sharp” and “flat” in place of the Unicode characters U+266F and U+266D (which are the more proper “sharp” and “flat” characters, but they are cumbersome to type on most keyboards.)

3.  Mandatory: The last character is a digit indicating which octave number (0 through 7) this note is in. (4 is the “middle” octave that starts with “middle C” on a piano keyboard.)

Examples: `"C4"` is middle C. `"C#4"` is the C-sharp just one half step above middle C. `"Db4"` is the D-flat that is in fact the same thing as `"C#4"`. `"B3"` is the B that is just to the left of middle C (Note the octave numbering starts with C at the bottom of the octave, not A, thus why B3 is adjacent to C4.)

Note that in all cases where you communicate a frequency to the SKID chip using one of these “letter notes”, the SKID chip merely converts these values into their equivalent Hertz value, and forgets the letter string you used after that. Thus if you set a Note’s frequency to “A4”, and then immediately query its Frequency, you’ll get 440 back, not “A4”.

Note that if you form a string indicating an unknown note in this notation scheme (for example `"E#5"`, when there is no such thing as an E-sharp), the resulting frequency will just be zero Hertz, the same as for a rest note.

#### **The Note format**

When telling the SKID chip to begin a note, the following data is passed into it, to let it know the parameters of that one note:

Frequency (In Hertz)  
Defines which note you mean, i.e. which of the keys on a synthesizer keyboard. Be aware that if you set the frequency to zero, you end up with a note that is, essentially, a “rest”, and makes no sound. The frequency can also be expressed using **musical letter notation**. If you define both a Frequency and an EndFrequency, then the Frequency is merely the initial frequency the note starts at.

EndFrequency (In Hertz)  
The SKID chip can emit “slide” notes where the note’s frequency changes smoothly between a start and end frequency over the duration of the note without further intervention from the CPU’s program. To communicate to the chip that this is your intent, you can give it a note which has an EndFrequency value that differs from its Frequency value. When you do this, the note’s normal frequency value is merely its “start” frequency. The SKID chip will change the note’s frequency either upward or downward as needed depending on whether the EndFrequency is higher or lower than the initial frequency of the note. It will also change the frequency as quickly or slowly as needed to make the frequency reach EndFrequency at exactly the moment the note’s Duration runs out. (So giving it a shorter Duration makes it change frequencies faster).

Duration (Seconds, modified by **tempo**)  
Defines how long this entire note lasts from the start of its Attack until the end when the next note can start. Note that by default, unless you choose to set the KeyDownLength (see next item below) to something other than the default, the note won’t quite fill the entire Duration, instead reserving a small sliver of the end of the Duration to represent the gap between this note and the next.

KeyDownLength (Seconds, modified by **tempo**)  
Defines how long you imagine the “key” on a synthesizer keyboard is being held down for to produce this note. In terms of the ADSR Envelope, this is the time span that includes the Attack, Decay, and Sustain portion of the note, but not the Release portion of the note. The KeyDownLength must be less than or equal to the Duration (see above). If you try to set a KeyDownLength that exceeds the Duration, it will be shortened to match the Duration. Essentially the Difference between Duration and KeyDownLength is that Duration is how much time the note fills up of the song, and KeyDownLength is how much of that time is spent with the finger holding the “synthesizer key” down. The time between the end of the KeyDownLength and the end of the Duration is the gap of time from when one key is let go and the next key is begun. If there is no such gap, then two adjacent notes of the same frequency would just bleed together into sounding like one continuous note.

By default, the KeyDownLength is slightly shorter than the Duration if you don’t specify it explicitly.

The Release portion of the ADSR Envelope occurs entirely within the gap between the end of KeyDownLength and Duration. If you define the KeyDownLength to last the entire Duration, then you won’t hear the Release portion of the note’s envelope, because the note will cut off before it has a chance to start the release.

Volume (between 0.0 and 1.0, although it can go higher than 1.0)  
A multiplier for the volume of this one note relative to the overall volume of the voice on which it is playing. By setting it differently per note, it’s possible to play a song in which some notes are quieter than others. This can go above 1.0 if the main volume is less than 1.0. But it is probably a good idea to make sure that this volume times the voice’s main volume doesn’t exceed 1.0 or you might get some “audio compression” effects that slightly distort the sound.

#### **Tempo**

The SKID chip allows you to set a tempo multiplier (a coefficient multiplier that can be a fractional number like 0.5, 2.0, 1.1, etc). This tempo multiplier causes all sound durations mentioned in specific notes to be sped up or slowed down by multiplying them by this number. It can be thought of as “how long is one second’s worth of sheet music going to last when played on this chip?” If you set it to 0.5, then each second’s worth of time in a Note’s Duration or KeyDownLength fields only lasts half a second for real, thus causing the notes to play twice as fast. Conversely, if you set this to 2.0, it makes notes take twice as long to play, thus slowing down the tempo.

It should be possible to transcribe sheet music into the note format the SKID chip uses, by simply using a note Duration of 0.25 for “quarter note”, 0.5 for “half note”, 1.0 for “whole note”, and so on, and then setting the chip’s Tempo to set how long you mean for a whole note to last.

#### **Songs (Lists of Notes)**

It is possible to point the SKID chip at an array of these **notes** to make it play several notes back to back without further intervention of the main CPU. When the chip is given such a list of notes, it is a bit like feeding “sheet music” to the chip, and letting it play the song itself.

This is where the settings such as **tempo** become quite relevant. The SKID chip will simply play the notes it sees in the order they’re listed, waiting for one note to finish its Duration before the next note is started. By changing the Tempo setting, you can speed up the song that is in the current note list without changing the definitions of the individual notes in the song.

Note that any note with a frequency set to zero counts as a “rest”, which is useful to know when encoding a song into a list of notes.

It is unknown if there is a limit to how long a list of notes can be. In our testing, the engineers haven’t discovered an upper limit yet.

#### **Looping**

The SKID chip contains a flag that can be used to set whether or not it should start again with the first note in a list when it reaches the last note in the list. If this flag is true, then it will continue playing the song list forever and ever until made to stop.

Note that even a single note counts as a “song” for the purpose of this looping flag. Yes, the SKID chip can play the same note over and over if that’s what you really want.

#### **Chords**

Each of the 10 voices of a SKID chip can only play a single note at a time. But you may wish to transcribe some music into a song (list of notes) in which the notes of the sheet music contained chords - that is to say, cases where more than one note is supposed to be played simultaneously. The SKID chip can support this, but the way to do it is a little bit messy.

In order to play something that has chords, you need to imagine that each of the SKID chip’s voices can be a different finger of a synthesizer keyboard player. Let’s say you want to play a song that has some 3-note chords in it. At minimum, a keyboard player would need 3 fingers to accomplish this. To do this with SKID, you’d need to dedicate 3 of the voices to the job, and make sure all 3 voices are given the same settings (Waveform, ADSR Envelope, Tempo, Volume, etc). With one of these voices, you play all the time, all the notes. (You give it a **song** that consists of all the notes in the sheet music). With the other two voices, you’d give them songs (note lists) that contain rests in all the places where there is only a singleton note being played, but then have them join in with with the extra notes to add to the main voice’s note in the places where a chord should be played.

### **Kerboscript Interface Synopsis**

In order that you don’t need to send individual bits and bytes to the SKID chip, we’ve added a user interface in the Kerboscript language that interfaces with all these features for you. Keep the above technical specs in mind so you know what the settings you’re changing do.

The documentation below is just a quick synopsis of how to use the kerboscript interface to SKID. To really fully exploit it, you need to follow the links below and read the detailed documentation on the **Note** structure and the **Voice** structure.

#### **GetVoice()**

The basic starting point of any Kerboscript program that works with the SKID chip is the **GetVoice()** built-in function. `GetVoice(n)`, given any N within the range of 0 through 9 for the 10 voices in the SKID chip, returns a handle you can use to send commands to that voice of the SKID chip.

For simple easy examples, you can just use voice 0 for most of your needs:

``` kerboscript
SET V0 to GetVoice(0).
```

`GetVoice()` returns an object of type **Voice**, that can be used to do everything else you need after that.

#### **Voice object**

If you take a moment to look at the documentation for **Voice**, you can see that almost everything it lets you do has a one-to-one correspondence to the hardware features mentioned above in this document.

All the features of the SKID chip can be set this way, and have a suffix that corresponds to them, as given in the example below:

``` kerboscript
SET V0:VOLUME TO 0.9.
SET V0:WAVE to "sawtooth".
SET V0:ATTACK to 0.1.
SET V0:DECAY to 0.2.
SET V0:SUSTAIN to 0.7. // 70% volume while sustaining.
SET V0:RELEASE to 0.5. // takes half a second to fade out.
```

#### **Note()**

When asking one of SKID’s voices to play a note, you have to specify which note you meant, and you do so by constructing a **Note** object using the **Note()** built-in function, or the **SlideNote()** built-in function:

``` kerboscript
// N1 is a note (also at 440 Hz because that's what "A4" means)
// that lasts 1 second overall, but only 0.8 seconds of it
// are "key down" time (i.e. the A,D,S part of the ADSR Envelope).
SET N1 to NOTE("A4", 0.8, 1).

// N2 is a note that slides from the A note in one octave to the A note
// in the next octave up, over a time span of 0.3 seconds.
// (The last 0.05 seconds of which are "release" time you won't hear
// if you have the voice's RELEASE value set to zero.):
SET N2 to SLIDENOTE("A4", "A5", 0.25, 0.3).
```

Once a note has been constructed, it’s components are not changable. The only way to change the note is to make a new note and use it to overwrite the previous note.

For that reason, it’s typical not to bother storing the result of a Note() or SlideNote() constructor in a variable as shown above, and instead just pass it right into the Play() method, or to make it part of a **List** of notes for making a song.

#### **Voice:Play()**

The heart of the Kerboscript interface to the SKID chip is the Play() suffix method of the **Voice** object.

You either construct a single **Note** and tell Play() to play it, or you construct a **List** of **Note**’s and tell Play() to play them.

Examples:

``` kerboscript
SET V0 TO GetVoice(0).
V0:PLAY( NOTE( 440, 1) ).  // Play one note at 440 Hz for 1 second.

// Play a 'song' consisting of note, note, rest, sliding note, rest:
V0:PLAY(
    LIST(
        NOTE("A#4", 0.2,  0.25), // quarter note, of which the last 0.05s is 'release'.
        NOTE("A4",  0.2,  0.25), // quarter note, of which the last 0.05s is 'release'.
        NOTE("R",   0.2,  0.25), // rest
        SLIDENOTE("C5", "F5", 0.45, 0.5), // half note that slides from C5 to F5 as it goes.
        NOTE("R",   0.2,  0.25)  // rest.
    )
).
```


## The Name Tag System

(image: ../\_images/nametag.png)

One useful thing to do is to be able to give parts on a craft your own chosen names that you can use to get a reference to the parts, utterly bypassing the naming schemes used by KSP, and ignoring the complex part tree system. The Name Tag system was designed to make it possible for you to just give any part on a craft whatever arbitrary name you feel like.

- **Giving a Part a Name**

- **Cloning with Symmetry**

- **Where is it saved?**

- **Examples of Using the Name**

### **Giving a Part a Name**

1.  Right click on any part. \*\*You can do this in either the editor VAB/SPH, or during flight.\*\* It is more useful to do beforehand when making the craft, but you can do it in the midst of a flight, which is useful for experimenting and testing.

2.  Click the “change name tag” button. A small text pop-up will appear with the ability to type a name for the part. Type any value you like. In the example picture here, the value “the big tank” was typed in.

3.  From now on this part can be retrieved using either the :PARTSDUBBED or the :PARTSTAGGED methods of the vessel, as described **on the Vessel Page**

### **Cloning with Symmetry**

If you name a part in the editor *first*, and then remove it from the vessel and place it again with symmetry, all the symmetry copies of the part will get the same nametag cloned to them. This is not an error. It is allowed to give the same nametag to more than one part. If you do this, it just means that the :PARTSTAGGED or :PARTSDUBBED methods will return lists containing more than one part.

If you want each part in a symmetrical group to get a unique nametag, you can change their names one at a time after you’ve placed the parts.

### **Where is it saved?**

If you add a nametag to a part in the editor (VAB or SPH), then that nametag will get saved inside the craft file for that vessel design. All new instances of that craft design that you launch will get the same nametag configuration on them.

On the other hand, if you added a nametag to a part after the vessel was launched, during flight or on the launchpad, then that nametag will only be attached to that part on *that one instance* of the vessel. Other copies of the same design won’t have the name. In this case the name is saved inside the saved game’s persistence file, but not in the editor’s craft design file.

### **Examples of Using the Name**

``` kerboscript
// Only if you expected to get
// exactly 1 such part, no more, no less.
SET myPart TO SHIP:PARTSDUBBED("my nametag here")[0].

// OR

// Only if you expected to get
// exactly 1 such part, no more, no less.
SET myPart TO SHIP:PARTSTAGGED("my nametag here")[0].

// Handling the case of more than
// one part with the same nametag,
// or the case of zero parts with
// the name:
SET allSuchParts TO SHIP:PARTSDUBBED("my nametag here").

// OR

SET allSuchParts TO SHIP:PARTSTAGGED("my nametag here").

// Followed by using the list returned:
FOR onePart IN allSuchParts {
  // do something with onePart here.
}
```

For more details on how this system works see the **Parts and PartModules Section**.


## Ship Parts and PartModules

kOS has the ability to access the functionality of Parts’ actions, and right-click context menus. However, to understand how to use them it is necessary to first understand a little bit about the structure of parts in a vessel in Kerbal Space Program.

In Kerbal Space Program, a Vessel is a collection of Parts arranged in a tree Structure. In kOS, you can access the parts one of two ways:

### Tutorial

If you prefer the tutorial approach to learning, the following links will walk you through a specific pair of tasks to introduce you to this system. If you prefer a methodical reference approach, skip the tutorials and read on, then come back to the tutorials afterward.

TODO: PUT LINKS POINTING TO A TUTORIAL WALKING THROUGH WHAT THIS IS TEACHING.

THERE NEEDS TO BE TWO TUTORIALS MINIMUM:

1.  A Tuturial made on an ONLY STOCK (other than kOS of course) install, using only STOCK parts to do something interesting.

2.  A Tutorial more complex showing that this can be used with mods too, probably the Leg Leveller example from the teaser video, but with the code updated to use the newer part query methods.

### Parts

Note

**The short and quick thing to remember**

If you only remember one technique, it should be using the **Part:PARTSDUBBED** method described down below. It’s the most useful one that covers all the other cases.

#### Accessing the parts by various naming systems

Any time you have a vessel variable, you can use these suffixes to get lists of parts on it by their names using several different naming schemes:

**Part Tag**: A part’s *tag* is whatever custom name you have given it using the **nametag system described here**. This is probably the best naming convention to use because it lets you make up whatever name you like for the part and use it to pick the parts you want to deal with in your script.

**Part Title**: A part’s *title* is the name it has inside the GUI interface on the screen that you see as the user.

**Part Name**: A part’s *name* is the name it is given behind the scenes in KSP. It never appears in the normal GUI for the user to see, but it is used in places like Part.cfg files, the saved game persistence file, the ModuleManager mod, and so on.

Assuming you’ve done one of these:

``` kerboscript
SET somevessel to SHIP.
//    Or this:
SET somevessel to VESSEL("some vessel's name").
//    Or this:
SET somevessel to TARGET. // assuming TARGET is a vessel and not a body or docking port.
```

Then you can do one of these to query based on any of the above schemes:

``` kerboscript
// --------- :PARTSTAGGED -----------
// Finds all parts that have a nametag (Part:Tag suffix) matching the value given:
SET partlist to somevessel:PARTSTAGGED(nametag_of_part)

// --------- :PARTSTITLED -----------
// Finds all parts that have a title (Part:Title suffix) matching the value given:
SET partlist to somevessel:PARTSTITLED(title_of_part)

// --------- :PARTSNAMED -----------
// Finds all parts that have a name (Part:Name suffix) matching the value given:
SET partlist to somevessel:PARTSNAMED(name_of_part)

// --------- :PARTSDUBBED -----------
// Finds all parts matching the string in any naming scheme, without caring what kind of naming scheme it is
// This is essentially the combination of all the above three searches.
SET partlist to somevessel:PARTSDUBBED(any_of_the_above)
```

In all cases the checks are performed case-insensitively.

These are different styles of naming parts, all slightly different, and you can use any of them you like to get access to the part or parts you’re interested in.

They all return a **List** of **Parts** rather than just one single part. This is because any name could have more than one hit. If you expect to get just one single hit, you can just look at the zero-th value of the list, like so:

``` kerboscript
SET onePart TO somevessel:PARTSDUBBED("my favorite engine")[0].
```

If the name does not exist, you can tell by seeing if the list returned has a length of zero:

``` kerboscript
IF somevessel:PARTSDUBBED("my favorite engine"):LENGTH = 0 {
  PRINT "There is no part named 'my favorite engine'.".
}.
```

Examples:

``` kerboscript
// Change the altitude at which all the drouge chutes will deploy:
FOR somechute IN somevessel:PARTSNAMED("parachuteDrogue") {
  somechute:GETMODULE("ModuleParachute"):SETFIELD("DEPLOYALTITUDE", 1500).
}.
```

##### Pattern matching

For even more advanced part selection you can use the `*PATTERN` variants of the suffixes mentioned above (see **Vessel:PARTSTAGGEDPATTERN**, **Vessel:PARTSTITLEDPATTERN**, **Vessel:PARTSNAMEDPATTERN** and **Vessel:PARTSDUBBEDPATTERN**). They enable you to select parts based on regular expression matching, giving you ultimate power over your parts.

(image: ../\_images/ship_parts_tree.png)

#### Accessing the parts list as a tree

Starting from the root part, Vessel:ROOTPART (SHIP:ROOTPART, TARGET:ROOTPART, or Vessel(“some ship name”):ROOTPART). You can get all its children parts with the Part:CHILDREN suffix. Given any Part, you can access its Parent part with Part:PARENT, and detect if it doesn’t have a parent with Part:HASPARENT. By walking this tree you can see how the parts are connected together.

The diagram here shows an example of a small vessel and how it might get represented as a tree of parts in KSP.

#### Accessing the parts list as a list

You can get a list of all the parts on a vessel using the suffix :PARTS, or by using the LIST PARTS IN command. When you do this, the resulting list is a “flattening” of the tree of parts, created by use of a depth-first search starting from the root part. In the diagram shown here, the red numbers indicate one possible way the parts might be represented in LIST indeces if you used SHIP:PARTS on such a vessel. Note there is no guarantee it would look exactly like this, as it depends on exactly what order the parts were attached in the VAB.

#### Shortcuts to smaller lists of parts

If you know some of the properties of the parts you’re interested in, you can ask kOS to give you a shorter list of parts that just includes those parts, using the following suffixes:

Return a List of just the parts who’s name is “someNameHere”:

``` kerboscript
SET ves TO SHIP. // or Target or Vessel("ship name").
SET PLIST TO ves:PARTSNAMED("someNameHere").
```

Return a List of just the parts that have had some sort of activity attached to action group 1:

``` kerboscript
SET ves TO SHIP. // or Target or Vessel("ship name").
SET PLIST TO ves:PARTSINGROUP(AG1).
```

### PartModules and the right-click menu:

Each Part, in turn has a list of what are called **PartModules** on it. A PartModule is a collection of variables and executable program hooks that gives the part some of its behaviors and properties. Without a PartModule, a part is really nothing more than a passive bit of structure that has nothing more than a shape, a look, and a strength to it. Some of the parts in the “structure” tab of the parts bin, like pure I-beams and girders, are like this - they have no PartModules on them. But all of the *interesting* parts you might want to do something with will have a PartModule on them. Through PartModules, \*\*kOS will now allow you to manipulate or query anything that any KSP programmer, stock or mod, has added to the rightclick menu\*\*, or action group actions, for a part.

#### PartModules, Stock vs Mods:

It should be noted that even if you play an entirely stock installation of KSP (well, stock other than for kOS, obviously, otherwise you wouldn’t be reading this), you will still have PartModules on your Parts. Some people have muddied the terminology difference between “Mod” meaning “modification” and “Mod” meaning “module”. It should be made absolutely clear that PartModules are a feature of stock KSP, and BOTH stock KSP parts and Modded KSP Parts use them. Even if all you want to do is affect the stock behavior of stock parts in a completely unmodded way, you’ll still want to know about PartModules in order to do so.

#### PartModules and ModuleManager-like behavior:

Some Mods (meaning “modifications” here) operate by adding a new PartModule to every single part in the game. One example of such a mod is the Deadly Reentry mod. In order to track how fragile each part is and how well it withstands re-entry heat, the Deadly Re-entry mod adds a small module to each part in the game, even the stock parts that would normally have no mods at all on them.

Other Mods allow the user to add PartModule’s to any part they feel like, through the use of the ModuleManager mod.

Because of these, it’s impossible in this explanatory document to make blanket statements about which PartModules will exist on which Parts. Everything that is said here needs to be taken with a grain of salt, as depending on the mods you’ve installed on your game, you may find PartModules on your parts that are not normally on those parts for most other players.

### What a PartModule means to a kOS script

There are 3 ways that a kOS script may interface with a PartModule.

TODO - TAKE SOME SCREENSHOTS TO PUT ALONGSIDE THIS TEXT, SHOWING EXAMPLES OF THESE THINGS IN THE USER INTERFACE. WE NEED A SCREENSHOT THAT SHOWS BOTH A KSPFIELD AND A KSPEVENT IN A PART’S RMB CONTEXT MENU, A SCREENSHOT THAT SHOWS FIELDS COMING FROM MULTIPLE PARTMODULES, AND A SCREENSHOT SHOWING THE KSPACTIONS IN THE VAB ACTION EDITOR.

#### KSPFields

A KSPField is a single variable that a PartModule attaches to a part. Some of the KSPFields are also displayed in the RMB context menu of a part. It has a current value, and if the field has had a “tweakable” GUI interface attached to it, then it’s also a settable field by the user manipulating the field in the context menu. In kOS, you can only access those KSPFields that are currently visible on the RMB context menu. We, the developers of kOS, instituted this rule out of respect for the developers of other mods and the stock KSP game. If they didn’t allow the user to see or manipulate the variable directly in the GUI, then we shouldn’t allow it to be manipulated or seen by a kOS script either.

KSPFields are read or manipulated by **PartModule:GetField** and **Partmodule:SetField**.

- :GETFIELD(“name of field”).

- :SETFIELD(“name of field”, new_value_for_field).

Note, that these are suffixes of the partmodule and NOT suffixes of the Part itself. This is because two different PartModule’s on the same Part might have used the same field name as each other, and it’s important to keep them separate.

#### KSPEvents

A KSPEvent, just like a KSPField, is a thing that a PartModule can put on the RMB context menu for a part. The difference is that a KSPEvent does not actually HAVE a value. It’s not a variable. Rather it’s just a button with a label next to it. When you press the button, it causes some sort of software inside the PartModule to run. An example of this is the “undock node” button you see on many of the docking ports.

**Difference between a KSPEvent and a boolean KSPField**: If you see a label next to a button in the RMB context menu, it might be a KSPEvent, OR it might be a boolean KSPField variable which is editable with a tweakable GUI. They look exactly the same in the user interface. To tell the difference, you need to look at what happens when you click the button. If clicking the button causes the button to depress inward and stay pressed in until you click it again, then this is a boolean value KSPField. If clicking the button pops the button in and then it pops out again right away, then this is a KSPEvent instead.

KSPEvents are manipulated by the following suffix of PartModule, called **PartModule:DoEvent**.

- :DOEVENT(“name of event”).

This causes the event to execute once.

#### KSPActions:

A KSPAction is a bit different from a KSPField or KSPEvent. A KSPAction is like a KSPEvent in that it causes some software inside the PartModule to be run. But it doesn’t work via the RMB context menu for the part. Instead KSPAction’s are those things you see being made avaiable to you as options you can assign into an Action Group in the VAB or SPH. When you have the action group editor tab enabled in the VAB or SPH, and then click on a part, that part asks all of its PartModules if they have any KSPActions they’d like to provide access to, and gathers all those answers and lists them in the user interface for you to select from and assign to the action group.

kOS now allows you to access any of those actions without necessarily having had to assign them to any action groups if you didn’t want to.

KSPActions are manipulated by the following suffix of PartModule, called **PartModule:DoAction**.

- :DOACTION(“name of action”, new_boolan_value).

The name of the action is the name you see in the action group editor interface, and the new boolean value is either True or False. Unlike KSPEvents, a KSPAction has two states, true and false. When you toggle the brakes, for example, they go from on to off, or from off to on. When you call :DOACTION, you are specifying if the KSPAction should behave as if you have just toggled the group on, or just toggled the group off. But instead of actually toggling an action group - you are just telling the single PartModule on a single Part to perform the same behavior it would have performed had that action been assigned to an action group. You don’t *actually* have to assign the action to an action group for this to work.

### Exploring what’s there to find Field/Event/Action Names:

Okay, so you understand all that, but you’re still thinking “but how do I KNOW what the names of part modules are, or what the names of the fields on them are? I didn’t write all that C# source code for all the modules.”

There are some additional suffixes that are designed to help you explore what’s available so you can learn the answers to these questions. Also, some of the questions can be answered by other means:

#### What PartModules are there on a part?

To answer this question you can do one of two things:

A: **Use the part.cfg file** All parts in KSP come with a part.cfg file defining them, both for modded parts and stock parts. If you look at this file, it will contain sections looking something like this:

``` kerboscript
// Example snippet from a Part.cfg file:
MODULE
{
    name = ModuleCommand
```

That would tell you that this part has a PartModule on it called ModuleCommand. there can be multiple such modules per part. But it doesn’t let you know about PartModules that get added afterward during runtime, by such things as the ModuleManager mod.

B: **Use the :MODULES suffix of Part:** If you have a handle on any part in kOS, you can print out the value of :MODULES and it will tell you the string names of all the modules on the part. For example:

``` kerboscript
FOR P IN SHIP:PARTS {
  LOG ("MODULES FOR PART NAMED " + P:NAME) TO MODLIST.
  LOG P:MODULES TO MODLIST.
}.
```

Do that, and the file MODLIST should now contain a verbose dump of all the module names of all the parts on your ship. You can get any of the modules now by using Part:GETMODULE(“module name”).

#### What are the names of the stuff that a PartModule can do?

These three suffixes tell you everything a part module can do:

``` kerboscript
SET MOD TO P:GETMODULE("some name here").
LOG ("These are all the things that I can currently USE GETFIELD AND SETFIELD ON IN " + MOD:NAME + ":") TO NAMELIST.
LOG MOD:ALLFIELDS TO NAMELIST.
LOG ("These are all the things that I can currently USE DOEVENT ON IN " +  MOD:NAME + ":") TO NAMELIST.
LOG MOD:ALLEVENTS TO NAMELIST.
LOG ("These are all the things that I can currently USE DOACTION ON IN " +  MOD:NAME + ":") TO NAMELIST.
LOG MOD:ALLACTIONS TO NAMELIST.
```

After that, the file NAMELIST would contain a dump of all the fields on this part module that you can use.

#### BE WARNED! Names are able to dynamically change!

Some PartModules are written to change the name of a field when something happens in the game. For example, you might find that after you’ve done this:

``` kerboscript
SomeModule:DOEVENT("Activate").
```

That this doesn’t work anymore after that, and the “Activate” event now causes an error.

And the reason is that the PartModule chose to change the label on the event. It changed to the word “Deactivate” now. kOS can no longer trigger an event called “Activate” because that’s no longer its name.

Be on the lookout for cases like this. Experiment with how the context menu is being manipulated and keep in mind that the list of strings you got the last time you exectued :ALLFIELDS a few minutes ago might not be the same list you’d get if you ran it now, because the PartModule has changed what is being shown on the menu.


## Career Limits

The theme of KSP’s “career mode” is that some features of your space program don’t work until after you’ve made some upgrades. kOS now supports enforcing these checks, as described below.

- **The rules being enforced**

- **Structure**

### **The rules being enforced**

These are rules inherited from the stock KSP game that kOS is simply adhering to:

- If your tracking center is not upgraded far enough, then you cannot see future orbit patches.

- If your mission control center AND tracking center are not upgraded enough, then you cannot add manuever nodes.

The following are rules invented by kOS that are thematically very similar to stock KSP, intended to be as close to the meaning of the stock game’s rules as possible:

- In order to be allowed to execute the **PartModule** :DOACTION method, either your VAB or your SPH must be upgraded to the point where it will allow access to custom action groups. This is because otherwise the :DOACTION method would be a backdoor “cheat” past the restricted access to the action group feaures of various PartModules that the game is meant to have.

- In order to be allowed to add a `nametag` to parts inside the editor so they get saved to the craft file, you must have upgraded your current editor building (VAB or SPH, depending) to the point where it allows at least stock action groups. This is because name tags are a sort of semi-advanced feature.

You can see some of these settings by reading the values of the Career() global object, for example:

``` kerboscript
print Career():PATCHLIMIT.
print Career():CANDOACTIONS.
```

### **Structure**

*structure* Career  
| Suffix              | Type        | Get | Set |
|---------------------|-------------|-----|-----|
| **CANTRACKOBJECTS** | **Boolean** | yes | no  |
| **PATCHLIMIT**      | **scalar**  | yes | no  |
| **CANMAKENODES**    | **Boolean** | yes | no  |
| **CANDOACTIONS**    | **Boolean** | yes | no  |

**Members** {#id2 .colwidths-given .docutils .align-default}

<!-- -->

Career:CANTRACKOBJECTS  
Type  
**Boolean**

Access  
Get

If your tracking center allows the tracking of unnamed objects (asteroids, mainly) then this will return true.

<!-- -->

Career:PATCHLIMIT  
Type  
**scalar**

Access  
Get

If your tracking center allows some patched conics predictions, then this number will be greater than zero. The number represents how many patches beyond the current one that you are allowed to see. It influences attempts to call SHIP:PATCHES and SHIP:OBT:NEXTPATCH.

<!-- -->

Career:CANMAKENODES  
Type  
**Boolean**

Access  
Get

If your tracking center and mission control buildings are both upgraded enough, then the game allows you to make manuever nodes (which the game calls “flight planning”). This will return true if you can make maneuver nodes.

<!-- -->

Career:CANDOACTIONS  
Type  
**Boolean**

Access  
Get

If your VAB or SPH are upgraded enough to allow custom action groups, then you will also be allowed to execute the :DOACTION method of PartModules. Otherwise you can’t. This will return a boolean letting you know if the condition has been met.
