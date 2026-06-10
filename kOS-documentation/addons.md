# Addons

## Addon Reference

> This section is for ways in which kOS has special case exceptions to its normal generic behaviours, in order to accommodate other KSP mods. If you don’t use any of KSP mods mentioned, you don’t need to read this section.

- **Action Groups Extended**
- **RemoteTech**
  - **Quick example**
  - **Connectivity Manager**
  - **Interaction with kOS**
    - **Remote Tech and the kOS GUI widgets**
    - **Antennas**
    - **Communication**
    - **RTAddon**
- **Kerbal Alarm Clock**
  - **Available Functions**
- **Infernal Robotics**
- **DMagic Orbital Science**
- **Trajectories**
  - **Trajectories Version Compatibility**

To help KOS scripts identify whether or not certain mod is installed and available following suffixed functions were introduced in version 0.17

### `ADDONS:AVAILABLE("AGX")`

Returns True if mod Action Group Extended is installed and available to KOS.

### `ADDONS:AVAILABLE("RT")`

Returns True if mod RemoteTech is installed and available to KOS. See more RemoteTech functions **here**.

### `ADDONS:AVAILABLE("KAC")`

Returns True if mod Kerbal Alarm Clock is installed and available to KOS.

### `ADDONS:AVAILABLE("IR")`

Returns True if mod Infernal Robotics is installed, available to KOS and applicable to current craft. See more **here**.

### `ADDONS:TR:AVAILABLE`

Returns True if a compatible version of the mod Trajectories is installed. See more **here**.


## Action Groups Extended

- Download: **https://github.com/SirDiazo/AGExt/releases**

- Forum thread, including full instructions: **http://forum.kerbalspaceprogram.com/threads/74195**

Increase the action groups available to kOS from 10 to 250. Also adds the ability to edit actions in flight as well as the ability to name action groups so you can describe what a group does.

Includes a Script Trigger action that can be used to control a running program and visual feedback if an action group is currently activated.

**Usage:** Adds action groups AG11 through AG250 to kOS that are interacted with the same way as the AG1 through AG10 bindings in base kOS are.

Anywhere you use `AG1`, you can use `AG15` in the same way. (AG11 through AG250 explicitly behave the same as the 10 stock groups. Please file a bug report if they do not.)

**Script Trigger action:** Installing AGX adds the “Script Trigger” action to all kOS computer parts. This action is a null action that does not activate anything but serves as a placeholder to enhance action groups in kOS.

When an action group has the Script Trigger action assigned, on that action group you can now:

- Name the action group so you remember what that action group does in your code when you trigger it.

- Activate the action group with a mouse click on-screen, no more tying up your entire keyboard with various script trigger keys.

- Enable group state feedback so you can have your script change the groups state as feedback as to what the script is doing. Green being On and Red being Off. (Toggle option in AGX.)

**Basic Quick Start:**

(image: ../\_images/AGExtQuickStart1.jpg) (image: ../\_images/AGExtQuickStart2.jpg)

Note that this mod only adds action groups 11 through 250, it does not change how action groups 1 through 10 behave in any way and groups 11 through 250 should behave the same way.

**Known limitations (Action groups 11 through 250 only):**

- On a nearby vessel that is not your current focus, an action group with no actions assigned will always return a state of False and can not be set to a state of true via the “AG15 on.” command. Assign the Script Trigger action as a work-around for this.

- At this point, AG11 through AG250 do not officially support RemoteTech through kOS. (Support will happen once all three mods involved have made any internal changes necessary.) All three mods can be installed at the same time without issue, just be aware there may be unexpected behaviour when using action groups 11 through 250 from a kOS script in terms of RemoteTech signal delay and connection state.

**Action state monitoring**

Note that the state of action groups is tracked on a per-action basis, rather then on a per-group basis. This results in the group state being handled differently.

- The Script Trigger action found on the kOS computer module is not subject to the below considerations and is the recommended action to use when interacting with a running kOS script.

- The state of actions are monitored on the part and updated automatically. A closed solar panel will return a state of false for all it’s actions. (Extend Panels, Retract Panels, Toggle Panels) When you extend the solar panel with either the Extend Panels or Toggle Panels action, all three actions will change to a state of True. Retract the panels and the state of all three actions will become False. Note that this state will update in any action group that contains that action, not just the action group that was activated.

- This can result in an action group have actions in a mixed state where some actions are on and some are off. In this case querying the group state will result in a state of False. For the purposes of the group state being True or False, if *all* actions in the action group are true, the group state will return true. If *any* actions in the group are false,the group state with return False.

- When an action triggers an animation, the state of the action will be uncertain until the animation finishes playing. Some parts will report True during the animation and some will report False. It depends on how the part creator set things up and not something AGX can control.

- For clarity, visual feedback can be provided of the current state of an action group. When editing action groups, find the “Toggle Grp.” button just below the text entry field for the group name in the main AGX window and enable it. (It is enabled/disabled for the current action group when you click the button.) Once you do this, the text displaying that group will change from gray to colored. Green: Group is activated (state True). Red: Group is deactivated (state False). Yellow: Group is in a mixed state, will return a state False when queried.

- It is okay to activate an already activated group and deactivate a non-activated group. Actions in the group will still try to execute as normal. Exact behaviour of a specific action will depend on how the action’s creator set things up.

**Example code:**

Print to the terminal any time you activate action group 15. Use this to change variables within a running kOS script and the “Script Trigger” action found on the kOS computer part:

``` kerboscript
AG15 on. // Activate action group 15.
print AG15. // Print action group 15's state to the terminal. (True/False)

on AG15 { //Prints "Action group 15 clicked!" to the console when AG15 is toggled, either via "AG15 on." or in-game with an assigned key.
  print "Action group 15 clicked!".
  preserve.
}
```

**Animation Delay:**

- Using the above code on a stock solar panel’s Toggle Panels action, the player activates AG15, AG15’s state goes from false to true and the actions are triggered. `AG15 False -> True` and prints to the terminal.

- On it’s next update pass (100ms to 250ms later), AGX checks AG15’s state and sees the solar panel is still deploying which means that AG15’s state is false and so sets it that way. `AG15 True -> False` and prints to the terminal.

- A few seconds later, the solar panel finishes it’s deployment animation. On it’s next update pass AGX checks AG15’s state and sees the solar panel is now deployed which means that AG15’s state is now true and so sets it that way. `AG15 False -> True` and prints to the terminal a third time.

As a workaround, you need to add a cooldown:

``` kerboscript
declare cooldownTimeAG15 to 0.
on AG15 {
  if cooldownTimeAG15 + 10 < time:seconds {
    print "Solar Panel Toggled!".
    set cooldownTimeAG15 to time.
  }
  preserve.
}
```

Note the 10 in the second line, that is your cooldown time in seconds. Set this to a number of seconds that is longer then your animation time and the above code will limit whatever is inside the IF statement so it can only activate after 10 seconds have passed since the previous activation and will not try to activate a second time while the solar panel animation is still playing.


## RemoteTech

RemoteTech is a modification for Squad’s “Kerbal Space Program” (KSP) which overhauls the unmanned space program. It does this by requiring unmanned vessels have a connection to Kerbal Space Center (KSC) to be able to be controlled. This adds a new layer of difficulty that compensates for the lack of live crew members.

- Download: **http://spacedock.info/mod/520/RemoteTech**

- Sources: **https://github.com/RemoteTechnologiesGroup/RemoteTech**

- Documentation: **http://remotetechnologiesgroup.github.io/RemoteTech/**

You can find out if the RemoteTech addon is available in the current game installation by usng the boolean expression:

``` kerboscript
addons:available("RT")
```

Then you can access the Remote Tech addon with:

``` kerboscript
set myRemoteTech to addons:RT.
```

### Quick example

A quick example of usage:

``` kerboscript
if addons:available("RT") {
  local myRT is addons:RT.
  print "The delay from KSC to Myself is:".
  print myRT:KSCDELAY(ship) + " seconds.".
}
```

### Connectivity Manager

Note, that some of the methods in here can be handled more generically regardless of whether RT is installed or not, by using the methods **in the Connectivity Manager**. The ConnectivityManager can abstract away the differences between communication mods.

### Interaction with kOS

Note

New in version v1.0.2: kOS now supports access to connection informaion from a unified location. See **Connectivity Managers** for more information. All of the previous implementation as detailed on this page remains supported.

When you have RemoteTech installed you can only interact with the core’s terminal when you have a connection to KSC on any unmanned craft. Scripts launched when you still had a connection will continue to execute even if your unmanned craft loses connection to KSC. But you should note, that when there is no connection to KSC the archive volume is inaccessible. This will require you to plan ahead and copy necessary scripts for your mission to probe hard disk, if your kerbals and/or other scripts need to use them while not connected.

If you launch a manned craft while using RemoteTech, you are still able to input commands from the terminal even if you do not have a connection to the KSC. The archive will still be inaccessible without a connection to the KSC. Under the current implementation, there is no delay when accessing the archive with a local terminal. This implementation may change in the future to account for delays in reading and writing data over the connection.

#### Remote Tech and the kOS GUI widgets

New in version v1.1.0.

The kOS **GUI widget** system tries to **obey the signal delay** imposed by RemoteTech, when Remote Tech is installed. A user’s interaction with GUI widgets on the screen will be subject to the same signal delay rules as the interactive flying controls of the ship.

#### Antennas

It is possible to activate/deactivate RT antennas, as well as set their targets using kOS:

``` kerboscript
SET P TO SHIP:PARTSNAMED("mediumDishAntenna")[0].
SET M to p:GETMODULE("ModuleRTAntenna").
M:DOEVENT("activate").
M:SETFIELD("target", "Mission Control").
M:SETFIELD("target", mun).
M:SETFIELD("target", somevessel).
M:SETFIELD("target", "minmus").
```

Acceptable values for “target” are:

- “no-target”

- “active-vessel”

- a **Body**

- a **Vessel**

- a string containing the name of a body or vessel

- a string containing the name of a ground station (case-sensitive)

You can use **RTADDON:GROUNDSTATIONS** to get a list of all ground stations. The default ground station is called “Mission Control”.

#### Communication

When installed RemoteTech will influence **communication** between vessels. In order to send a message to another vessel a valid RemoteTech connection will have to exist between them and of course messages will arrive to their destination with a proper delay. Documentation of **Connection** class contains further information on how RemoteTech will change the behaviour of some of its suffixes.

#### RTAddon

This is obtained with `Addons:RT`.

*structure* RTAddon  
| Suffix | Type | Description |
|----|----|----|
| **AVAILABLE** | **Boolean** (readonly) | True if RT is installed and RT integration enabled. It is better to use `addons:available("IR")` for this. |
| **DELAY(vessel)** | **Scalar** | Get shortest possible delay to given **Vessel** |
| **KSCDELAY(vessel)** | **Boolean** | Get delay from KSC to given **Vessel** |
| **ANTENNAHASCONNECTION(part)** | **Boolean** | True if given **Part** has any connection |
| **HASCONNECTION(vessel)** | **Boolean** | True if given **Vessel** has any connection |
| **HASKSCCONNECTION(vessel)** | **Boolean** | True if given **Vessel** has connection to KSC |
| **HASLOCALCONTROL(vessel)** | **Boolean** | True if given **Vessel** has local control |
| **GROUNDSTATIONS()** | **List** of **String** | Get names of all ground stations |

<!-- -->

RTADDON:AVAILABLE  
Type  
**Boolean**

Access  
Get only

True if RT is installed and RT integration enabled.

It is better to use `ADDONS:AVAILABLE("RT")` first to discover if RemoteTech is installed.

<!-- -->

RTAddon:DELAY(vessel)  
Parameters  
- **vessel** – **Vessel**

Returns  
(**Scalar**) seconds

Returns shortest possible delay for vessel (Will be less than KSC delay if you have a local command post).

<!-- -->

RTAddon:KSCDELAY(vessel)  
Parameters  
- **vessel** – **Vessel**

Returns  
(**Scalar**) seconds

Returns delay in seconds from KSC to vessel.

<!-- -->

RTAddon:ANTENNAHASCONNECTION(part)  
Parameters  
- **part** – **Part**

Returns  
**Boolean**

Returns True if part has any connection (including to local command posts).

<!-- -->

RTAddon:HASCONNECTION(vessel)  
Parameters  
- **vessel** – **Vessel**

Returns  
**Boolean**

Returns True if vessel has any connection (including to local command posts).

<!-- -->

RTAddon:HASKSCCONNECTION(vessel)  
Parameters  
- **vessel** – **Vessel**

Returns  
**Boolean**

Returns True if vessel has connection to KSC.

<!-- -->

RTAddon:HASLOCALCONTROL(vessel)  
Parameters  
- **vessel** – **Vessel**

Returns  
**Boolean**

Returns True if vessel has local control (and thus not requiring a RemoteTech connection).

<!-- -->

RTAddon:GROUNDSTATIONS()  
Returns  
**List** of **String**

Returns names of all RT ground stations


## Kerbal Alarm Clock

- Download: **https://github.com/TriggerAu/KerbalAlarmClock/releases**

- Alternative download **https://kerbalstuff.com/mod/231/Kerbal%20Alarm%20Clock**

- Forum thread, including full instructions: **http://forum.kerbalspaceprogram.com/threads/24786**

You can find out if Kerbal Alarm Clock addon is available in the current game installation by usng the boolean expression `addons:available("KAC")`.

Note that due to changes in Kerbal Alarm Clock, kOS can no longer support versions of KAC that are older than 3.0.0.2. The API that Kerbal Alarm Clock publishes for other mods to use changed such that kOS can ether support newer Kerbal Alarm Clock, or older Kerbal Alarm Clock, but not both.

The Kerbal Alarm Clock is a plugin that allows you to create reminder alarms at future periods to help you manage your flights and not warp past important times.

(image: http://triggerau.github.io/KerbalAlarmClock/images/KACForumPic.png)

Creator of the KAC provides API for integration with other mods. In KOS we provide limited access to KAC alarms via following structure and functions.

Access structure KACAddon via `ADDONS:KAC`.

*structure* KACAddon  
| Suffix | Type | Description |
|----|----|----|
| **AVAILABLE** | bool(readonly) | True if KAC is installed and KAC integration enabled. It is better to use `addons:available("KAC")` for this purpose. |
| **ALARMS()** | List | List all alarms |

<!-- -->

KACAddon:AVAILABLE  
Type  
bool

Access  
Get only

It is better to use `ADDONS:AVAILABLE("KAC")` first to discover if KAC is installed.

True if KAC is installed and KAC integration enabled. Example of use:

``` kerboscript
if ADDONS:KAC:AVAILABLE
{
    //some KAC dependent code
}
```

<!-- -->

KACAddon:ALARMS()  
Returns  
List of **KACAlarm** objects

List **all** the alarms set up in Kerbal Alarm Clock. Example of use:

``` kerboscript
for i in ADDONS:KAC:ALARMS
{
        print i:NAME + " - " + i:REMAINING + " - " + i:TYPE+ " - " + i:ACTION.
}
```

<!-- -->

*structure* KACAlarm  
| Suffix | Type | Description |
|----|----|----|
| **ID** | **string** (readonly) | Unique identifier |
| **NAME** | **string** | Name of the alarm |
| **ACTION** | **string** | What should the Alarm Clock do when the alarm fires |
| **TYPE** | **string** (readonly) | What type of Alarm is this - affects icon displayed and some calc options |
| **NOTES** | **string** | Long description of the alarm (optional) |
| **REMAINING** | **scalar** (s) | Time remaining until alarm is triggered |
| **REPEAT** | **boolean** | Should the alarm be repeated once it fires |
| **REPEATPERIOD** | **scalar** (s) | How long after the alarm fires should the next alarm be set up |
| **ORIGINBODY** | **string** | Name of the body the vessel is departing from |
| **TARGETBODY** | **string** | Name of the body the vessel is arriving at |

<!-- -->

KACAlarm:ID  
Type  
**string**

Access  
Get only

Unique identifier of the alarm.

<!-- -->

KACAlarm:NAME  
Type  
**string**

Access  
Get/Set

Name of the alarm. Displayed in main KAC window.

<!-- -->

KACAlarm:ACTION  
Type  
**string**

Access  
Get/Set

Should be one of the following

> - MessageOnly - Message Only-No Affect on warp
>
> - KillWarpOnly - Kill Warp Only-No Message
>
> - KillWarp - Kill Warp and Message
>
> - PauseGame - Pause Game and Message

If set incorrectly will log a warning in Debug log and revert to previous or default value.

<!-- -->

KACAlarm:TYPE  
Type  
**string**

Access  
Get only

Can only be set at Alarm creation. Could be one of the following as per API

> - Raw (default)
>
> - Maneuver
>
> - ManeuverAuto
>
> - Apoapsis
>
> - Periapsis
>
> - AscendingNode
>
> - DescendingNode
>
> - LaunchRendevous
>
> - Closest
>
> - SOIChange
>
> - SOIChangeAuto
>
> - Transfer
>
> - TransferModelled
>
> - Distance
>
> - Crew
>
> - EarthTime

**Warning**: Unless you are 100% certain you know what you’re doing, create only “Raw” AlarmTypes to avoid unnecessary complications.

<!-- -->

KACAlarm:NOTES  
Type  
**string**

Access  
Get/Set

Long description of the alarm. Can be seen when alarm pops or by double-clicking alarm in UI.

**Warning**: This field may be reserved in the future version of KAC-KOS integration for automated script execution upon triggering of the alarm.

<!-- -->

KACAlarm:REMAINING  
Type  
**scalar**

Access  
Get only

Time remaining until alarm is triggered.

<!-- -->

KACAlarm:REPEAT  
Type  
**boolean**

Access  
Get/Set

Should the alarm be repeated once it fires.

<!-- -->

KACAlarm:REPEATPERIOD  
Type  
**scalar**

Access  
Get/Set

How long after the alarm fires should the next alarm be set up.

<!-- -->

KACAlarm:ORIGINBODY  
Type  
**string**

Access  
Get/Set

Name of the body the vessel is departing from.

<!-- -->

KACAlarm:TARGETBODY  
Type  
**string**

Access  
Get/Set

Name of the body the vessel is arriving to.

### Available Functions

| Function | Description |
|----|----|
| **ADDALARM(AlarmType, UT, Name, Notes)** | Create new alarm of AlarmType at UT |
| **LISTALARMS(alarmType)** | List alarms with type alarmType. |
| **DELETEALARM(alarmID)** | Delete alarm with ID = alarmID |

ADDALARM(AlarmType, UT, Name, Notes)  
Creates alarm of type KACAlarm:ALARMTYPE at UT with Name and Notes attributes set. Attaches alarm to current **CPU Vessel**. Returns **KACAlarm** object if creation was successful and empty string otherwise:

``` kerboscript
set na to addAlarm("Raw",time:seconds+300, "Test", "Notes").
print na:NAME. //prints 'Test'
set na:NOTES to "New Description".
print na:NOTES. //prints 'New Description'
```

<!-- -->

LISTALARMS(alarmType)  
If alarmType equals “All”, returns **List** of *all* **KACAlarm** objects attached to current vessel or have no vessel attached. Otherwise returns **List** of all **KACAlarm** objects with KACAlarm:TYPE equeal to alarmType and attached to current vessel or have no vessel attached.:

``` kerboscript
set al to listAlarms("All").
for i in al
{
    print i:ID + " - " + i:name.
}
```

<!-- -->

DELETEALARM(alarmID)  
Deletes alarm with ID equal to alarmID. Returns True if successful, false otherwise:

``` kerboscript
set na to addAlarm("Raw",time:seconds+300, "Test", "Notes").
if (DELETEALARM(na:ID))
{
    print "Alarm Deleted".
}
```


## Infernal Robotics

Warning

The Infernal Robotics mod has been migrating to Infernal Robotics Next. kOS includes support for IR Next only, and no longer supports re-compiled versions of the original IR. The links to the original mod forum thread and downloads remain in this file for historical context and reference.

- Infernal Robotics Next download: **https://github.com/meirumeiru/InfernalRobotics/releases**

- Infernal Robotics Next forum thread: **https://forum.kerbalspaceprogram.com/index.php?/topic/170898–/**

- Historical download: **http://kerbal.curseforge.com/ksp-mods/220267**

- Historical alternative download: **https://github.com/MagicSmokeIndustries/InfernalRobotics/releases**

- Historical Forum thread, including full instructions: **http://forum.kerbalspaceprogram.com/index.php?/topic/104535–/**

Infernal Robotics might not be installed on your copy of the game. Your script can test whether or not it’s installed by using the boolean expression `addons:available("ir")`.

Warning

At the time of this writing, IR Next officially supports KSP 1.3.1 and 1.4.2 with the beta 3 patch 7 “pre-release”. The addon has been tested using this 1.4.2 zip file running on KSP 1.6.1 with no errors reported. While using this addon, please keep in mind that IR Next may have underlying issues due to KSP version mismatch, and that newer releases to IR Next may cause this addon to break in unexpected ways.

Infernal Robotics introduces robotics parts to the game, letting you create moving or spinning contraptions that just aren’t possible under stock KSP.

(image: http://i.imgur.com/O94LBvF.png)

Access structure IRAddon via `ADDONS:IR`.

*structure* IRAddon  
| Suffix | Type | Description |
|----|----|----|
| **AVAILABLE** | **boolean** (readonly) | Returns True if mod Infernal Robotics is installed, available to KOS and applicable to current craft. It is better to use `addons:available("rt")`. |
| **GROUPS** | List of **IRControlGroup** | Lists all Servo Groups for the Vessel on which CPU runs this command (see details below). |
| **ALLSERVOS** | List of **IRServo** | Lists all Servos for the Vessel on which CPU runs this command (see details below). |
| **PARTSERVOS(Part)** | List of **IRServo** | Lists all Servos for the provided part |

<!-- -->

IRAddon:AVAILABLE  
Type  
**Boolean**

Access  
Get only

It is better to first call `ADDONS:AVAILABLE("IR")` to find out if the plugin exists.

Returns True if mod Infernal Robotics is installed, available to KOS and applicable to current craft. Example of use:

``` kerboscript
if ADDONS:IR:AVAILABLE
{
    //some IR dependent code
}
```

<!-- -->

IRAddon:GROUPS  
Type  
**List** of **IRControlGroup** objects

Access  
Get only

Lists all Servo Groups for the Vessel on which the script is being executed. Example of use:

``` kerboscript
for g in ADDONS:IR:GROUPS
{
    Print g:NAME + " contains " + g:SERVOS:LENGTH + " servos".
}
```

<!-- -->

IRAddon:ALLSERVOS  
Type  
**List** of **IRServo** objects

Access  
Get only

Lists all Servos for the Vessel on which the script is being executed. Example of use:

``` kerboscript
for s in ADDONS:IR:ALLSERVOS
{
    print "Name: " + s:NAME + ", position: " + s:POSITION.
}
```

<!-- -->

IRAddon:PARTSERVOS(part)  
Parameters  
- **part** – **Part** for which to return servos

Return type  
**List** of **IRServo** objects

Lists all Servos found on the given **Part**.

<!-- -->

*structure* IRControlGroup  
| Suffix | Type | Description |
|----|----|----|
| **NAME** | **string** | Name of the Control Group |
| **SPEED** | **scalar** | Speed multiplier set in the IR UI |
| **EXPANDED** | **Boolean** | True if Group is expanded in IR UI |
| **FORWARDKEY** | **string** | Key assigned to forward movement |
| **REVERSEKEY** | **string** | Key assigned to reverse movement |
| **SERVOS** | List (readonly) | List of servos in the group |
| **VESSEL** | **Vessel** | Vessel object, owning this servo group. Readonly. |
| **MOVERIGHT()** | void | Commands servos in the group to move in positive direction |
| **MOVELEFT()** | void | Commands servos in the group to move in negative direction |
| **MOVECENTER()** | void | Commands servos in the group to move to default position |
| **MOVENEXTPRESET()** | void | Commands servos in the group to move to next preset |
| **MOVEPREVPRESET()** | void | Commands servos in the group to move to previous preset |
| **STOP()** | void | Commands servos in the group to stop |

<!-- -->

IRControlGroup:NAME  
Type  
**string**

Access  
Get/Set

Name of the Control Group (cannot be empty).

<!-- -->

IRControlGroup:SPEED  
Type  
**scalar**

Access  
Get/Set

Speed multiplier as set in the IR user interface. Avoid setting it to 0.

<!-- -->

IRControlGroup:EXPANDED  
Type  
**Boolean**

Access  
Get/Set

True if Group is expanded in IR UI

<!-- -->

IRControlGroup:FORWARDKEY  
Type  
**string**

Access  
Get/Set

Key assigned to forward movement. Can be empty.

<!-- -->

IRControlGroup:REVERSEKEY  
Type  
**string**

Access  
Get/Set

Key assigned to reverse movement. Can be empty.

<!-- -->

IRControlGroup:SERVOS  
Type  
List of **IRServo** objects

Access  
Get only

Lists Servos in the Group. Example of use:

``` kerboscript
for g in ADDONS:IR:GROUPS
{
    Print g:NAME + " contains " + g:SERVOS:LENGTH + " servos:".
    for s in g:servos
    {
        print "    " + s:NAME + ", position: " + s:POSITION.
    }
}
```

<!-- -->

IRControlGroup:VESSEL  
Type  
**Vessel**

Access  
Get only

Returns a Vessel that owns this ServoGroup

<!-- -->

IRControlGroup:MOVERIGHT()  
Returns  
void

Commands servos in the group to move in positive direction.

<!-- -->

IRControlGroup:MOVELEFT()  
Returns  
void

Commands servos in the group to move in negative direction.

<!-- -->

IRControlGroup:MOVECENTER()  
Returns  
void

Commands servos in the group to move to default position.

<!-- -->

IRControlGroup:MOVENEXTPRESET()  
Returns  
void

Commands servos in the group to move to next preset

<!-- -->

IRControlGroup:MOVEPREVPRESET()  
Returns  
void

Commands servos in the group to move to previous preset

<!-- -->

IRControlGroup:STOP()  
Returns  
void

Commands servos in the group to stop

<!-- -->

*structure* IRServo  
| Suffix | Type | Description |
|----|----|----|
| **NAME** | **string** | Name of the Servo |
| **UID** | **scalar** (int) | Unique ID of the servo part (part.flightID). |
| **HIGHLIGHT** | **Boolean** (set-only) | Set Hightlight status of the part. |
| **POSITION** | **scalar** (readonly) | Current position of the servo. |
| **MINCFGPOSITION** | **scalar** (readonly) | Minimum position for servo as defined by part creator in part.cfg |
| **MAXCFGPOSITION** | **scalar** (readonly) | Maximum position for servo as defined by part creator in part.cfg |
| **MINPOSITION** | **scalar** | Minimum position for servo, from tweakable. |
| **MAXPOSITION** | **scalar** | Maximum position for servo, from tweakable. |
| **CONFIGSPEED** | **scalar** (readonly) | Servo movement speed as defined by part creator in part.cfg |
| **SPEED** | **scalar** | Servo speed multiplier, from tweakable. |
| **CURRENTSPEED** | **scalar** (readonly) | Current Servo speed. |
| **ACCELERATION** | **scalar** | Servo acceleration multiplier, from tweakable. |
| **ISMOVING** | **Boolean** (readonly) | True if Servo is moving |
| **ISFREEMOVING** | **Boolean** (readonly) | True if Servo is uncontrollable (ex. docking washer) |
| **LOCKED** | **Boolean** | Servo’s locked status, set true to lock servo. |
| **INVERTED** | **Boolean** | Servo’s inverted status, set true to invert servo’s axis. |
| **PART** | **Part** | A reference to a Part containing servo module. |
| **MOVERIGHT()** | void | Commands servo to move in positive direction |
| **MOVELEFT()** | void | Commands servo to move in negative direction |
| **MOVECENTER()** | void | Commands servo to move to default position |
| **MOVENEXTPRESET()** | void | Commands servo to move to next preset |
| **MOVEPREVPRESET()** | void | Commands servo to move to previous preset |
| **STOP()** | void | Commands servo to stop |
| **MOVETO(position, speedMult)** | void | Commands servo to move to position with speedMult multiplier |

<!-- -->

IRServo:NAME  
Type  
**string**

Access  
Get/Set

Name of the Control Group (cannot be empty).

<!-- -->

IRServo:UID  
Type  
**scalar**

Access  
Get

Unique ID of the servo part (part.flightID).

<!-- -->

IRServo:HIGHLIGHT  
Type  
**Boolean**

Access  
Set

Set Hightlight status of the part.

<!-- -->

IRServo:POSITION  
Type  
**scalar**

Access  
Get

Current position of the servo.

<!-- -->

IRServo:MINCFGPOSITION  
Type  
**scalar**

Access  
Get

Minimum position for servo as defined by part creator in part.cfg

<!-- -->

IRServo:MAXCFGPOSITION  
Type  
**scalar**

Access  
Get

Maximum position for servo as defined by part creator in part.cfg

<!-- -->

IRServo:MINPOSITION  
Type  
**scalar**

Access  
Get/Set

Minimum position for servo, from tweakable.

<!-- -->

IRServo:MAXPOSITION  
Type  
**scalar**

Access  
Get/Set

Maximum position for servo, from tweakable.

<!-- -->

IRServo:CONFIGSPEED  
Type  
**scalar**

Access  
Get

Servo movement speed as defined by part creator in part.cfg

<!-- -->

IRServo:SPEED  
Type  
**scalar**

Access  
Get/Set

Servo speed multiplier, from tweakable.

<!-- -->

IRServo:CURRENTSPEED  
Type  
**scalar**

Access  
Get

Current Servo speed.

<!-- -->

IRServo:ACCELERATION  
Type  
**scalar**

Access  
Get/Set

Servo acceleration multiplier, from tweakable.

<!-- -->

IRServo:ISMOVING  
Type  
**Boolean**

Access  
Get

True if Servo is moving

<!-- -->

IRServo:ISFREEMOVING  
Type  
**Boolean**

Access  
Get

True if Servo is uncontrollable (ex. docking washer)

<!-- -->

IRServo:LOCKED  
Type  
**Boolean**

Access  
Get/Set

Servo’s locked status, set true to lock servo.

<!-- -->

IRServo:INVERTED  
Type  
**Boolean**

Access  
Get/Set

Servo’s inverted status, set true to invert servo’s axis.

<!-- -->

IRServo:PART  
Type  
**Part**

Access  
Get

Returns reference to the **Part** containing servo module. Please note that Part:UID does not equal IRServo:UID.

<!-- -->

IRServo:MOVERIGHT()  
Returns  
void

Commands servo to move in positive direction

<!-- -->

IRServo:MOVELEFT()  
Returns  
void

Commands servo to move in negative direction

<!-- -->

IRServo:MOVECENTER()  
Returns  
void

Commands servo to move to default position

<!-- -->

IRServo:MOVENEXTPRESET()  
Returns  
void

Commands servo to move to next preset

<!-- -->

IRServo:MOVEPREVPRESET()  
Returns  
void

Commands servo to move to previous preset

<!-- -->

IRServo:STOP()  
Returns  
void

Commands servo to stop

<!-- -->

IRServo:MOVETO(position, speedMult)  
Parameters  
- **position** – (float) Position to move to

- **speedMult** – (float) Speed multiplier

Returns  
void

Commands servo to move to position with speedMult multiplier.

Example code:

``` kerboscript
print "IR Iavailable: " + ADDONS:IR:AVAILABLE.

Print "Groups:".

for g in ADDONS:IR:GROUPS
{
    Print g:NAME + " contains " + g:SERVOS:LENGTH + " servos:".
    for s in g:servos
    {
        print "    " + s:NAME + ", position: " + s:POSITION.
        if (g:NAME = "Hinges" and s:POSITION = 0)
        {
            s:MOVETO(30, 2).
        }
        else if (g:NAME = "Hinges" and s:POSITION > 0)
        {
            s:MOVETO(0, 1).
        }
    }
}
```


## DMagic Orbital Science

DMagic Orbital Science is a modification for Squad’s “Kerbal Space Program” (KSP) which adds extra science experiments to the game. Those experiments under the hood work differently than stock ones and require dedicated support (see **ScienceExperimentModule**).

- Download: **http://spacedock.info/mod/128/DMagic%20Orbital%20Science** or **https://github.com/DMagic1/Orbital-Science/releases**

- Sources: **https://github.com/DMagic1/Orbital-Science**

Most of the time Orbital Science experiments should work exactly like stock ones, they inherit all suffixes from **ScienceExperimentModule**:

``` kerboscript
SET P TO SHIP:PARTSTAGGED("")[0].
SET M TO P:GETMODULE("dmmodulescienceanimate").

PRINT M:RERUNNABLE.
PRINT M:INOPERABLE.
M:DEPLOY.
WAIT UNTIL M:HASDATA.
M:TRANSMIT.
```

All Orbital Science experiments do get an extra `TOGGLE` suffix that activates and deactivates them:

``` kerboscript
SET P TO SHIP:PARTSTAGGED("collector")[0].
SET M TO P:GETMODULE("dmsolarcollector").

M:TOGGLE.
```

Submersible Oceanography and Bathymetry has two extra suffixes that turn the experiment’s lights on and off:

``` kerboscript
SET P TO SHIP:PARTSTAGGED("bathymetry")[0].
SET M TO P:GETMODULE("dmbathymetry").

M:LIGHTSON.
WAIT 3.
M:LIGHTSOFF.
```


## Trajectories

- Download: **https://github.com/neuoy/KSPTrajectories/releases**

- Forum thread: **https://forum.kerbalspaceprogram.com/index.php?/topic/162324-131-110/**

Trajectories is a mod that displays trajectory predictions, accounting for atmospheric drag, lift, etc.. See the forum thread for more details.

This addon is not associated with and not supported by the creator of Trajectories.

The Trajectories API is accessed through C# reflection, and is designed for the current version. This means that future Trajectories updates may break this addon, in which case `ADDONS:TR:AVAILABLE` will return false. It is also possible for future versions of Trajectories to remain fully compatible.

Note

Trajectories only predicts the trajectory of the “Active Vessel,” which is the vessel with the camera focused on it. **IMPACTPOS**, **PLANNEDVEC**, **SETTARGET**, and **CORRECTEDVEC** will throw exceptions if you try to call them from an inactive vessel or if Trajectories has not calculated an impact position. You should always check if **HASIMPACT** is true before accessing these suffixes.

For example:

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

Trajectories does its calculation based on the vessel’s current orientation. Any tiny change in orientation will change the prediction.

Accuracy is not guaranteed.

See this repository for an example of this addon being used to land a rocket on the launch pad: **https://github.com/CalebJ2/kOS-landing-script**

### Trajectories Version Compatibility

The Trajectories mod went through some changes between Trajectories 1.x and Trajectories 2.x. These changes alter the way that the kOS Trajectories AddOn has to communicate with the Trajectories mod, and added new suffixes that kOS could use. However, for backward compatibility kOS will try to support an older version of Trajectories if that’s what’s installed. Places where a suffix only works with newer versions of Trajectories are noted below in the suffix table.

Access structure TRAddon via `ADDONS:TR`.

*structure* TRAddon  
| Suffix | Type | Description |
|----|----|----|
| **AVAILABLE** | **Boolean** (readonly) | True if a compatible Trajectories version is installed. |
| **GETVERSION** | **String** (readonly) | Trajectories version string. |
| **GETVERSIONMAJOR** | `ScalarValue` (readonly) | Trajectories version Major. |
| **GETVERSIONMINOR** | `ScalarValue` (readonly) | Trajectories version Minor. |
| **GETVERSIONPATCH** | `ScalarValue` (readonly) | Trajectories version Patch. |
| **ISVERTWO** | **Boolean** (readonly) | True if Trajectories version is 2.0.0 or above. |
| **ISVERTWOTWO** | **Boolean** (readonly) | True if Trajectories version is 2.2.0 or above. |
| **ISVERTWOFOUR** | **Boolean** (readonly) | True if Trajectories version is 2.4.0 or above. |
| **HASIMPACT** | **Boolean** (readonly) | True if Trajectories has calculated an impact position for the current vessel. |
| **IMPACTPOS** | **GeoCoordinates** (readonly) | Returns a **GeoCoordinates** with the predicted impact position. |
| **TIMETILLIMPACT** | `ScalarValue` (readonly) | **(only TR 2.2.0 and up)** Seconds until impact. |
| **RESETDESCENTPROFILE(AoA)** | None | **(only TR 2.4.0 and up)** Reset all the Descent profile nodes. |
| **DESCENTANGLES** | `List` | **(only TR 2.4.0 and up)** Descent profile angles. |
| **DESCENTGRADES** | **List** | **(only TR 2.4.0 and up)** Descent profile grades (Retro or Pro). |
| **DESCENTMODES** | **List** | **(only TR 2.4.0 and up)** Descent profile modes (AoA or Horizon). |
| **PROGRADE** | **Boolean** | **(only TR 2.2.0 and up** Descent profile all prograde. |
| **RETROGRADE** | **Boolean** | **(only TR 2.2.0 and up** Descent profile all retrograde. |
| **PLANNEDVEC** | **Vector** (readonly) | Vector at which to point to follow predicted trajectory. |
| **PLANNEDVECTOR** | **Vector** (readonly) | Alias for **PLANNEDVEC** |
| **SETTARGET(position)** | None | Set Trajectories target. |
| **HASTARGET** | **Boolean** (readonly) | **(only TR 2.0.0 and up)** True if Trajectories target position has been set. |
| **GETTARGET** | **GeoCoordinates** (readonly) | **(only TR 2.4.0 and up)** Returns a **GeoCoordinates** with the Trajectories target position. |
| **CLEARTARGET()** | None | **(only TR 2.4.0 and up)** Clear Trajectories target. |
| **CORRECTEDVEC** | **Vector** (readonly) | Offset plus **PLANNEDVEC** to correct path for targeted impact. |
| **CORRECTEDVECTOR** | **Vector** (readonly) | Alias for **CORRECTEDVEC** |

<!-- -->

TRAddon:AVAILABLE  
Type  
**Boolean**

Access  
Get

True if a compatible Trajectories version is installed. If this is not true, then none of the other suffixes listed here are safe to call (they can cause error and program crash).

<!-- -->

TRAddon:GETVERSION  
Type  
**String**

Access  
Get

**Only gives the correct answer for Trajectries version \>= 2.2.0**

*For earlier versions, it gives a hardcoded fixed answer, as follows:*

- For any Trajectories version earlier than 2.0.0, this returns the empty string “”.

- For any Trajectories version at least 2.0.0 but below 2.2.0, this returns the ‘rounded off’ answer “2.0.0” regardless of the precise version number within that range.

- If your Trajectories version is at least 2.2.0 or above, this returns the specific version string correctly.

For cases where you need to check for a known minimum Trajectories version, it is probably better to use the specific boolean suffix for that version (for example, **TRAddon:ISVERTWO**, or **TRAddon:ISVERTWOTWO** etc.)

<!-- -->

TRAddon:GETVERSIONMAJOR  
Type  
**Scalar**

Access  
Get

**Only gives the correct answer for Trajectries version \>= 2.0.0**

*For earlier versions, it gives a hardcoded fixed answer, as follows:*

- For any Trajectories version earlier than 2.0.0, this returns “0”.

- If your Trajectories version is at least 2.0.0 or above, this returns the specific version major value correctly.

For cases where you need to check for a known minimum Trajectories version, it is probably better to use the specific boolean suffix for that version (for example, **TRAddon:ISVERTWO**, or **TRAddon:ISVERTWOTWO** etc.)

<!-- -->

TRAddon:GETVERSIONMINOR  
Type  
**Scalar**

Access  
Get

**Only gives the correct answer for Trajectries version \>= 2.2.0**

*For earlier versions, it gives a hardcoded fixed answer, as follows:*

- For any Trajectories version below 2.2.0, this returns “0” regardless of the precise version number within that range.

- If your Trajectories version is at least 2.2.0 or above, this returns the specific version minor value correctly.

For cases where you need to check for a known minimum Trajectories version, it is probably better to use the specific boolean suffix for that version (for example, **TRAddon:ISVERTWO**, or **TRAddon:ISVERTWOTWO** etc.)

<!-- -->

TRAddon:GETVERSIONPATCH  
Type  
**Scalar**

Access  
Get

**Only gives the correct answer for Trajectries version \>= 2.2.0**

*For earlier versions, it gives a hardcoded fixed answer, as follows:*

- For any Trajectories version below 2.2.0, this returns “0” regardless of the precise version number within that range.

- If your Trajectories version is at least 2.2.0 or above, this returns the specific version patch value correctly.

For cases where you need to check for a known minimum Trajectories version, it is probably better to use the specific boolean suffix for that version (for example, **TRAddon:ISVERTWO**, or **TRAddon:ISVERTWOTWO** etc.)

<!-- -->

TRAddon:ISVERTWO  
Type  
**Boolean**

Access  
Get

True if the Trajectories mod is at least version 2.0.0 or above.

<!-- -->

TRAddon:ISVERTWOTWO  
Type  
**Boolean**

Access  
Get

True if the Trajectories mod is at least version 2.2.0 or above.

<!-- -->

TRAddon:ISVERTWOFOUR  
Type  
**Boolean**

Access  
Get

True if the Trajectories mod is at least version 2.4.0 or above.

<!-- -->

TRAddon:HASIMPACT  
Type  
**Boolean**

Access  
Get

True if Trajectories has calculated an impact position for the current **Vessel**. You should always check this before using **impactPos**, **plannedVect**, **setTarget**, or **correctedVect** to avoid exceptions.

<!-- -->

TRAddon:IMPACTPOS  
Type  
**GeoCoordinates**

Access  
Get

Estimated impact position.

<!-- -->

TRAddon:TIMETILLIMPACT  
Type  
**Scalar**

Access  
Get

**Did Not Exist in Trajectories before 2.2.0!**

*If :attr:\`TRAddons:ISVERTWOTWO\` is false, using this suffix will cause a runtime error.*

Gives you Trajectories prediction of how many seconds until impact on ground or water.

<!-- -->

TRAddon:RESETDESCENTPROFILE(AoA)  
Parameters  
- **AoA** – **Scalar**

Returns  
None

**Did Not Exist in Trajectories before 2.4.0!**

*If :attr:\`TRAddons:ISVERTWOFOUR\` is false, using this suffix will cause a runtime error.*

Resets all the Trajectories descent profile nodes to the passed AoA value (in Degrees), also sets Retrograde if AoA value is greater than 90 degrees (PI/2 radians) otherwise sets to Prograde.

<!-- -->

TRAddon:DESCENTANGLES  
Type  
**List**

Access  
Get/Set

**Did Not Exist in Trajectories before 2.4.0!**

*If :attr:\`TRAddons:ISVERTWOFOUR\` is false, using this suffix will cause a runtime error.*

Returns or sets all the Trajectories descent profile AoA values (in Degrees), also sets a node to Retrograde if it’s passed AoA is greater than 90 degrees (PI/2 radians) Note. also use with `TRAddons:DESCENTGRADES` to set a nodes grade if needed and passing AoA values as displayed in the gui with max 90 degrees (PI/2 radians).

List\<Scalar\>(atmospheric entry, high altitude, low altitude, final approach).

<!-- -->

TRAddon:DESCENTGRADES  
Type  
**List**

Access  
Get/Set

**Did Not Exist in Trajectories before 2.4.0!**

*If :attr:\`TRAddons:ISVERTWOFOUR\` is false, using this suffix will cause a runtime error.*

Returns or sets all the Trajectories descent profile grades, True = Retrograde, False = Prograde.

List\<Boolean\>(atmospheric entry, high altitude, low altitude, final approach).

<!-- -->

TRAddon:DESCENTMODES  
Type  
**List**

Access  
Get/Set

**Did Not Exist in Trajectories before 2.4.0!**

*If :attr:\`TRAddons:ISVERTWOFOUR\` is false, using this suffix will cause a runtime error.*

Returns or sets all the Trajectories descent profile modes, True = AoA, False = Horizon.

List\<Boolean\>(atmospheric entry, high altitude, low altitude, final approach).

<!-- -->

TRAddon:PROGRADE  
Type  
**Boolean**

Access  
Get/Set

**Did Not Exist in Trajectories before 2.2.0!**

*If :attr:\`TRAddons:ISVERTWOTWO\` is false, using this suffix will cause a runtime error.*

For Trajectories 2.2.0 True if all the descent profile AoA values are 0. For Trajectories 2.4.0 True if all the descent profile nodes are ‘prograde’

You can set this to have the same effect as clicking on prograde mode in the trajectories GUI. Setting this value to true causes **TRAddon:RETROGRADE** to become false. (They cannot both be true at the same time.)

Setting this causes all Trajectories descent profile nodes to be set to ‘prograde’ mode if True or ‘retrograde’ mode if False. Also resets all AoA values to 0.

<!-- -->

TRAddon:RETROGRADE  
Type  
**Boolean**

Access  
Get/Set

**Did Not Exist in Trajectories before 2.2.0!**

*If :attr:\`TRAddons:ISVERTWOTWO\` is false, using this suffix will cause a runtime error.*

For Trajectories 2.2.0 True if all the descent profile AoA values are 180. For Trajectories 2.4.0 True if all the descent profile nodes are ‘retrograde’

You can set this to have the same effect as clicking on retrograde mode in the trajectories GUI. Setting this value to true causes **TRAddon:PROGRADE** to become false. (They cannot both be true at the same time.)

Setting this causes all Trajectories descent profile nodes to be set to ‘retrograde’ mode if True or ‘prograde’ mode if False. Also resets all AoA values to 0.

<!-- -->

TRAddon:PLANNEDVEC  
Type  
**Vector**

Access  
Get

Vector pointing the direction your vessel should face to follow the predicted trajectory, based on the angle of attack selected in the Trajectories descent profile.

<!-- -->

TRAddon:PLANNEDVECTOR  
Type  
**Vector**

Access  
Get

Alias for **PLANNEDVEC**

<!-- -->

TRAddon:SETTARGET(position)  
Parameters  
- **position** – **GeoCoordinates**

Returns  
None

Sets the Trajectories target landing position to the given position.

<!-- -->

TRAddon:HASTARGET  
Type  
**Boolean**

Access  
Get

**Did Not Exist in Trajectories before 2.0.0!**

*If :attr:\`TRAddons:ISVERTWO\` is false, using this suffix will cause a runtime error.*

The Trajectories Addon can be given a target position. This is true if such a position is set, or false if it is not.

<!-- -->

TRAddon:GETTARGET  
Type  
**GeoCoordinates**

Access  
Get

**Did Not Exist in Trajectories before 2.4.0!**

*If :attr:\`TRAddons:ISVERTWOFOUR\` is false, using this suffix will cause a runtime error.*

Returns the Trajectories target position if one is set.

<!-- -->

TRAddon:CLEARTARGET()  
:parameter None :return: None

**Did Not Exist in Trajectories before 2.4.0!**

*If :attr:\`TRAddons:ISVERTWOFOUR\` is false, using this suffix will cause a runtime error.*

Clears the Trajectories target position.

<!-- -->

TRAddon:CORRECTEDVEC  
Type  
**Vector**

Access  
Get

A vector that applies an offset to **PLANNEDVEC** intended to correct the predicted trajectory to impact at the selected target position. This vector does not use any aerodynamic prediction and is a very simplistic representation. It is also just a unit vector. It contains no magnitude information about how far off the selected target is from the predicted impact - just the way the offset points. Accuracy is not guaranteed, but it should at least help determine if you need to pitch the nose up or down.

<!-- -->

TRAddon:CORRECTEDVECTOR  
Type  
**Vector**

Access  
Get

Alias for **CORRECTEDVEC**
