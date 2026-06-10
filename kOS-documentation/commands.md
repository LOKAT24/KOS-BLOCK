# Commands

## Command Reference

- **Running Programs**
  - **Run Functions**
  - **Run Keyword**
  - **Details Of Running Programs**
- **Flight Control**
  - **Cooked Control**
  - **Raw Control**
  - **Pilot Input**
  - **Ship Systems**
- **Prediction**
- **Listing Data**
  - **FOR Loop**
  - **Available Listable Keywords**
- **Parts Information**
- **File I/O**
  - **Understanding directories**
  - **Paths**
  - **Volumes**
  - **Files and directories**
  - **JSON**
  - **Miscellaneous**
- **Terminal and GUI**
  - **GUI display tools**
- **Serialization**
- **Communication**
  - **Limitations**
  - **Messages**
  - **Message queues**
  - **Connections**
  - **Inter-vessel communication**
  - **Inter-processor communication**
  - **Connectivity Managers**
- **Resource Transfer**
  - **Resource**
  - **Source and Destination**
  - **Examples**


## Running Programs

Contents

- **Run Functions**

- **Run Keyword**

- **Details Of Running Programs**

  - **Running a program “ONCE”**

  - **Automatic guessing of full filename**

  - **Arguments**

KerboScript supports running executing code saved in files on the local or archive disks. The terms “program” and “script” are generally used interchangably when describing this behavior. Programs can either be run using one of the **Run Functions** or the **Run Keyword**. Supported file types are:

> Raw Text KerboScript files  
> These files contain KerboScript text commands, as if you had typed them directly into the terminal. They are easily read, written, and edited by humans. These files traditionally have a `".ks"` extension, however it is not required.
>
> Compiled Machine Language Files  
> These files contain encoded and compressed machine language opcodes. They are not formatted to allow humans to read, write, or edit the files. These files traditionally have a `".ksm"` extension, however it is not required.

See also

**KerboScript Machine Code**  
An explaination of how scripts are compiled, as well as an explaination of how **COMPILE** stores opcodes.

**Filename Warning**  
Warning detailing issues with case sensitive host file systems.

Note

If you attempt to run the same program twice from within another script, the previously compiled version will be executed without attempting to recompile even if the original source script has been modified. However once the program has finished executing and returns to the main terminal input, the memory containing the programs is released. This means that every time that a script file is run from the terminal it is recompiled, even if the script file has not changed.

### **Run Functions**

Note

Changed in version 1.0.0: The **RUNPATH** and **RUNONCEPATH** functions were added in version 1.0.0. Previously, only the more limited **RUN** command existed.

RUNPATH(path)  

<!-- -->

RUNPATH(path, commaSeperatedArgs...)  

<!-- -->

RUNONCEPATH(path)  

<!-- -->

RUNONCEPATH(path, commaSeperatedArgs...)  
Parameters  
- **path** (**String** or **Path**) – Path information pointing to the script file. May be an **Absolute** or **Relative** path.

- **commaSeperatedArgs...** (*Optional*) – A comma seperated list of arguments to pass to the program

Note

The **RUNPATH** or **RUNONCEPATH** functions are nearly identical to each other except for what is described below under the heading **Running a program “ONCE”**.

`RUNPATH` or `RUNONCEPATH` take a list of arguments, the first of which is the filename of the program to run, and must evaluate to a string. Any additional arguments after that are optional, and are passed in to the program as its parameters it can read:

``` kerboscript
RUNPATH( "myfile.ks" ). // Run a program called myfile.ks.
RUNPATH( "myfile" ). // Run a program called myfile, where kOS will guess
                     // the filename extension you meant, and probably
                     // pick ".ks" for you.
RUNPATH( "myfile.ks", 1, 2 ). // Run a program called myfile.ks, and
                              // pass in the values 1 and 2 as its first
                              // two parameters.
```

`RUNPATH` or `RUNONCEPATH` can also work with any expression for the filename as long as it results in a string:

``` kerboscript
SET file_base to "prog_num_".
SET file_num to 3.
SET file_ending to ".ks".
RUNPATH( file_base + file_num + file_ending, 1, 2 ).
    // The above has the same effect as if you had done:
    RUNPATH("prog_num_3.ks", 1, 2).
```

### **Run Keyword**

Note

**You should prefer RUNPATH over RUN**

The `RUN` command is older, and less powerful than the newer **Run Functions**, and is kept around mostly for backward compatibility. You can’t use a variable or expression to refer to the file name. The following examples will throw exceptions (but are compatible with the **Run Functions**):

``` kerboscript
SET filename_variable TO "myfile.ks".
RUN filename_variable. // Error: a file called "filename_variable" not found.

RUN "my" + "file" + ".ks".  // Syntax error - a single literal string expected,
                            // not an expression that returns a string.
```

Due to a parsing ambiguity issue, it was impossible to make `RUN` work with any arbitrary expression as the filename without changing its syntax a little in a way that would break every old kOS script. Therefore it was deemed better to just add a new function that uses the new syntax instead of changing the syntax of `RUN`.

RUN \[ONCE\] path \[(commaSeperatedArgs...)\]  
Parameters  
- **once** – By using the optional `ONCE` keyword parameter you can modify the behavior of the `RUN` keyword to obey the **run once logic**

- **path** (**String** or bare word literal) – The string (i.e. `"filename.ks"`) describing the path pointing to the script file. May be an **Absolute** or **Relative** path.

- **commaSeperatedArgs...** (*Optional*) – A comma seperated list of arguments to pass to the program, surrounded by parenthesis (i.e. `(arg1, arg2)`)

The `RUN` keyword is only capable of using hard-coded program names that were known at the time you wrote the script, and expressed as a simple bare word or literal string in quotes. For example, you can do this:

``` kerboscript
RUN "myfile.ks".
RUN myfile.ks. // using a bare word literal string
```

If you wish to pass arguments to the program, you may optionally add a set of parentheses with an argument list to the end of the syntax, like so:

``` kerboscript
// All 3 of these work:
RUN myfile(1,2,3).
RUN myfile.ks(1,2,3).
RUM "myfile.ks"(1,2,3).
```

### **Details Of Running Programs**

#### **Running a program “ONCE”**

If the `RUNONCEPATH` function is used instead of the `RUNPATH` function, or the optional `ONCE` keyword is added to the `RUN` command, it means the run will not actually occur if the program has already been run once during the current program context. This is intended mostly for loading library program files that may have mainline code in them for initialization purposes that you don’t want to get run a second time just because you use the library in two different subprograms.

`RUN ONCE` and `RUNONCEPATH` mean “Run unless it’s already been run, in which case skip it.”

Warning

The “ONCE” component has no effect on how frequently a given program is compiled. Every unique program is compiled exactly once per program context execution, and remains in memory until the program finishes and returns control to the terminal.

#### **Automatic guessing of full filename**

For all 3 types of run command (`RUN`, `RUNPATH`, and `RUNONCEPATH`), the following filename “guess” rules are used when the filename given is incomplete:

- 1: If no path information was present in the filename, then assume the file is in the current directory (that’s pretty much standard for all filename commands).

- 2: Assume if no filename extension such as `".ks"` or `".ksm"` was given, and there is no file found that lacks an extension in the way the filename was given, then first try to find a file with the “.ksm” extension appended to it, and if that file is not found then try to find a file with the “.ks” extension appended to it.

#### **Arguments**

Although the syntax is a bit different for `RUN` versus `RUNPATH` (and `RUNONCEPATH`), all 3 techniques allow you to pass arguments into the program that it sees as its main script **parameter** values.

The following commands do equivalent things:

``` kerboscript
RUN "AutoLaunch.ks"( 75000, true, "hello" ).
RUNPATH("AutoLaunch.ksm", 75000, true, "hello" ).
```

In both of the above examples, had the program “AutoLaunch.ks” started with these lines:

``` kerboscript
// AutoLaunch.ks program file:
parameter final_alt, do_countdown, message.
//
// rest of program not shown...
//
```

Then inside AutoLaunch.ks, `final_alt` would be `75000`, and `do_countdown` would be `true`, and `message` would be `"hello"`.


## Flight Control

- **Cooked Control**
- **Raw Control**
- **Pilot Input**
- **Ship Systems**

Unless otherwise stated, all controls that a **kOS** CPU attempts will be done on the **CPU Vessel**. There are three styles of control:

**Cooked**  
Give a goal direction to seek, and let **kOS** find the way to maneuver toward it.

**Raw**  
Control the craft just like a manual pilot would do from a keyboard or joystick.

**Pilot**  
This is the stock way of controlling craft, the state of which can be read in **KerboScript**.

Warning

**SAS OVERRIDES kOS**

However, SAS will tend to fight and/or override kOS’s attempts to steer. In order for **kOS** to be able to turn the ship, you need to set `SAS OFF`. You should take care in your scripts to manage the use of `SAS` appropriately. It is common for people writing **kOS** scripts to explicitly start them with a use of the `SAS OFF` command just in case you forgot to turn it off before running the script. You could also store the current state in a temporary variable, and re-set it at the conclusion of your script.


## Cooked Control

Contents

- **CONFIG:SUPPRESSAUTOPILOT**

- **The special LOCK variables for cooked steering**

- **Don’t ‘WAIT’ or run slow script code during cooked control calculation**

- **Unlocking controls**

- **Tuning cooked steering**

- **Advantages/Disadvantages**

Note

It is possible for more than one processor part to control the cooked steering methods at any given time. Whichever processor is the last to update the value of the given control will take priority.

Changed in version v1.1.3: kOS no longer throws an error if multiple parts attempt to set the value of the same control.

For more information, check out the documentation for the **SteeringManager** structure.

In this style of controlling the craft, you do not steer the craft directly, but instead select a goal direction and let kOS pick the way to steer toward that goal. This method of controlling the craft consists primarily of the following two commands:

### **CONFIG:SUPPRESSAUTOPILOT**

If **Config:SUPPRESSAUTOPILOT** is true, then none of the controls on this page will have an effect. That setting is there to provide the player with an emergency way to quickly click a toggle on the toolbar window to force kOS to stop taking control, letting the player move the controls manually.

### **The special LOCK variables for cooked steering**

LOCK THROTTLE TO expression. // value range \[0.0 .. 1.0\]  
This sets the main throttle of the ship to *expression*. Where *expression* is a floating point number between 0.0 and 1.0. A value of 0.0 means the throttle is idle, and a value of 1.0 means the throttle is at maximum. A value of 0.5 means the throttle is at the halfway point, and so on.

The expression used in this statement can be any formula and can call your own user functions. Just make sure it returns a value in the range \[0..1\].

Warning

Do not use both `SAS` and `lock steering` at the same time. See the **warning below**.

Warning

It’s a very bad idea to\`\`WAIT\`\` during the execution of the expression in a LOCK THROTTLE. See the note in the next section below.

Warning

IF you have the *Breaking Ground DLC* for Kerbal Space Program, please be aware that even though you can set up control groups to make parts such as propellors and engines react to the throttle, they will not react to `lock throttle`. This is because the DLC ignores the autopilot API in using this feature. It only pays attention to the actual pilot controls, not the autopilot controls overriding them. To affect a part that is defined to react to the throttle axis, you will have to use `set ship:control:pilotmainthrottle` as described by the **section on pilot controls**.

LOCK STEERING TO expression.  
This sets the direction **kOS** should point the ship where *expression* is a **Vector** or a **Direction** created from a **Rotation** or **Heading**:

> A Rotation expressed as `R(pitch,yaw,roll)`. Note that pitch, yaw and roll are not based on the horizon, but based on an internal coordinate system used by **KSP** that is hard to use. Thankfully, you can force the rotation into a sensible frame of reference by adding a rotation to a known direction first.
>
> To select a direction that is 20 degrees off from straight up:
>
> ``` kerboscript
> LOCK STEERING TO Up + R(20,0,0).
> ```
>
> To select a direction that is due east, aimed at the horizon:
>
> ``` kerboscript
> LOCK STEERING TO North + R(0,90,0).
> ```
>
> `UP` and `NORTH` are the only two predefined rotations.

**Heading**

> A heading expressed as `HEADING(compass, pitch)`. This will aim 30 degrees above the horizon, due south:
>
> ``` kerboscript
> LOCK STEERING TO HEADING(180, 30).
> ```

**Vector**

> Any vector can also be used to lock steering:
>
> ``` kerboscript
> LOCK STEERING TO V(100,50,10).
> ```
>
> Note that the internal coordinate system for `(X,Y,Z)` is quite complex to explain. To aim in the opposite of the surface velocity direction:
>
> ``` kerboscript
> LOCK STEERING TO (-1) * SHIP:VELOCITY:SURFACE.
> ```
>
> The following aims at a vector which is the cross product of velocity and direction down to the SOI planet - in other words, it aims at the “normal” direction to the orbit:
>
> ``` kerboscript
> LOCK STEERING TO VCRS(SHIP:VELOCITY:ORBIT, BODY:POSITION).
> ```

`"kill"` string

> Steering may also be locked to the special string value of `"kill"` which tells the steering manager to attempt to stop any vessel rotation, much like the stock SAS’s stability assist mode.

Like all `LOCK` expressions, the steering and throttle continually update on their own when using this style of control. If you lock your steering to velocity, then as your velocity changes, your steering will change to match it. Unlike with other `LOCK` expressions, the steering and throttle are special in that the lock expression gets executed automatically all the time in the background, while other `LOCK` expressions only get executed when you try to read the value of the variable. The reason is that the **kOS** computer is constantly querying the lock expression multiple times per second as it adjusts the steering and throttle in the background.

Warning

**About** `lock steering` **and** `SAS` **:** While kOS had previously supported enabling SAS at the same time as locking steering, this functionality broke when the underlying KSP method was changed in a version upgrade. It is our hope to evenentually restore this functionality. Please check github issue **\#2117** for updates.

LOCK WHEELTHROTTLE TO expression. // value range \[-1.0 .. 1.0\]  
**(For Rovers)** This is used to control the throttle that is used when driving a wheeled vehicle on the ground. It is an entirely independent control from the flight throttle used with `LOCK THROTTLE` above. It is analogous to holding the ‘W’ (value of +1) or ‘S’ (value of -1) key when driving a rover manually under default keybindings.

`WHEELTHROTTLE` allows you to set a negative value, up to -1.0, while `THROTTLE` can’t go below zero. A negative value means you are trying to accelerate in reverse.

Unlike trying to drive manually, using `WHEELTHROTTLE` in kOS does not cause the torque wheels to engage as well. In stock KSP using the ‘W’ or ‘S’ keys on a rover engages both the wheel driving AND the torque wheel rotational power. In kOS those two features are done independently.

The expression used in this statement can be any formula and can call your own user functions. Just make sure it returns a value in the range \[0..1\].

Warning

It’s a very bad idea to `WAIT` during the execution of the expression in a LOCK WHEELTHROTTLE. See the note in the next section below.

LOCK WHEELSTEERING TO expression.  
**(For Rovers)** This is used to tell the rover’s cooked steering where to go. The rover’s cooked steering doesn’t use nearly as sophisticated a PID control system as the flight cooked steering does, but it does usually get the job done, as driving has more physical effects that help dampen the steering down automatically.

There are 3 kinds of value understood by WHEELSTEERING:

- **GeoCoordinates** - If you lock wheelsteering to a `GetCoordinates`, that will mean the rover will try to steer in whichever compass direction will aim at that location.

- **Vessel** - If you try to lock wheelsteering to a vessel, that will mean the rover will try to steer in whichever compass direction will aim at that vessel. The vessel being aimed at does not need to be landed. If it is in the sky, the rover will attempt to aim at a location directly underneath it on the ground.

- *Scalar Number* - If you try to lock wheelsteering to just a plain scalar number, that will mean the rover will try to aim at that compass heading. For example `lock wheelsteering to 45.` will try to drive the rover northeast.

For more precise control over steering, you can use raw steering to just directly tell the rover to yaw left and right as it drives and that will translate into wheel steering provided the vessel is landed and you have a probe core aiming the right way.

**A warning about WHEELSTEERING and vertically mounted probe cores**:

If you built your rover in such a way that the probe core controlling it is stack-mounted facing up at the sky when the rover is driving, that will confuse the `lock WHEELSTEERING` cooked control mechanism. This is a common building pattern for KSP players and it seems to work okay when driving manually, but when driving by a kOS script, the fact that the vessel’s facing is officially pointing up at the sky causes it to get confused. If you notice that your rover tends to drive in the correct direction only when on a flat or slight downslope, but then turns around and around in circles when driving toward the target requires going up a slope, then this may be exactly what’s happening. When it tilted back, the ‘forward’ vector aiming up at the sky started pointing behind it, and the cooked steering thought the rover was aimed in the opposite direction to the way it was really going. To fix this problem, either mount your rover probe core facing the front of the rover, or perform a “control from here” on some forward facing docking port or something like that to get it to stop thinking of the sky as “forward”.

Warning

It’s a very bad idea to `WAIT` during the execution of the expression in a LOCK WHEELSTEERING. See the note in the next section below.

### **Don’t ‘WAIT’ or run slow script code during cooked control calculation**

Be aware that because LOCK THROTTLE, LOCK STEERING, LOCK WHEELTHROTTLE, and LOCK WHEELSTEERING are actually the highest priority types of **triggers** that exist in kOS, they cause your expression to be calculated every single physics update tick behind the scenes. So you should not execute a `WAIT` command in the code that performs the evaluation of the value used in them, as that will effectively cheat the entire script out of the full execution speed it deserves.

For example, if you attempt this:

``` kerboscript
function get_throttle {
    wait 0.001.  // this line is a bad idea.
    return 0.5.
}
lock throttle to get_throttle().
```

Then kOS will attempt to call the `WAIT` command *every single* update, as the kOS system keeps trying to re-run the `lock throttle` expression to learn what you want the new throttle value to be. This will starve your script of the CPU time it deserves, having the effect of running the lock function every-other-tick, and the rest of your code every-other-tick on the ticks in-between. (When the system hits the wait inside the throttle expression, it will stop there, not resuming until the next update, effectively meaning it doesn’t get around to running any of your main-line code until the next tick.)

Again, note that the cooked steering LOCKS mentioned here are the *highest* priority triggers there are in kOS. That means they can even interrupt other triggers like WHEN/THEN or GUI callbacks. Do not make them call complex functions that take a lot of instructions to return a value, or else you might find that there’s not enough instructions per update left to run the rest of your program effectively.

Normally when you use a LOCK command, the expression is only evaluated when it needs to be by some other part of the script that is trying to read the value. But with these special cooked control locks, remember that the kOS system *itself* will query the value repeatedly in the background so it knows how to adjust the piloting. Unlike normal LOCKs, these LOCKs will be executed again and again even when you’re not explicitly trying to get their values.

### **Unlocking controls**

If you `LOCK` the `THROTTLE` or `STEERING`, be aware that this prevents the user from manually controlling them. Until they unlock, the manual controls are prevented from working. You can free up the controls by issuing these two commands:

``` kerboscript
UNLOCK STEERING.
UNLOCK THROTTLE.
```

When the program ends, these automatically unlock as well, which means that to control a craft you must make sure the program doesn’t end. The moment it ends it lets go of the controls.

### **Tuning cooked steering**

While cooked steering tries to come balanced to perform decently without user interaction, there are some instances where you may need to help tune the behavior. There are a number of settings you can adjust to tweak the behavior of the cooked steering if it’s not performing exactly as you’d like. It may be the case that making your own control mechanism from scratch, while entirely possible with kOS, might be unnecessary if all you really want to do is just make the cooked steering behave slightly differently.

The adjustments described below all come from the **SteeringManager** structure, which has its own detailed documentation page.

#### Some simple suggestions to try fixing common problems

If you don’t want to understand the intricate details of the cooked steering system, here’s some quick suggestions for changes to the settings that might help solve some problems, in the list below:

- **problem**: When rotating toward the target direction, `lock steering` is wiggling the controls back and forth trying to keep the exact rotation rate even though it doesn’t matter. This is wasting RCS fuel. (NOTE: This problem is different from the problem where it wiggles the controls *after* it arrives at the destination orientation. This is specifically for when it wiggles the controls *during* its rotation to the destination orientation.)

  - **solution**: Increase `STEERINGMANAGER:TORQUEPSILONMAX` to make it “not care” about the exact rotation rate until it gets closer to the target orientation. Increasing `STEERINGMANAGER:TORQUEPSILONMIN` can help also, but making it too high could prevent the steering from holding the nose on target once it does reach the desired direction.

- **problem**: On a vessel with very very slow rotational acceleration capabilities, kOS appears to be making no attempt at all to rotate the vessel. (Note, not just slowly, but literally never moving the controls at all).

  - **solution**: You might have to either decrease **STEERINGMANAGER:TORQUEEPSILONMAX** or increase **STEERINGMANAGER:MAXSTOPPINGTIME**.

  - **explanation**: The problem may be that your vessel is so slow at rotating that the rotation rate the SteeringManager is attempting to achieve falls within its epsilon (null zone) that it ignores. Refer to **this formula** to see if this is the problem. kOS’s has default values that attempt to be good enough for most designs, but it’s impossible to guess every design that every player might try. If you design a vessel that takes quite a few minutes to rotate around, it might fall outside the range of possibilities the default settings were made for.

- **problem**: A large vessel with low torque doesn’t seem to be even trying to rotate very quickly. It *does* turn, but very slowly. Once it starts turning, the controls may be fluctuating around the zero point, letting it rotate slowly with momentum without trying to push its rotation any faster.

  - **solution**: Increase STEERINGMANAGER:MAXSTOPPINGTIME to about 5 or 10 seconds or so. Also, slightly increase STEERINGMANAGER:PITCHPID:KD and STEERINGMANAGER:YAWPID:KD to about 1 or 2 as well to go with it.

  - **explanation**: Once the steering manager gets such a ship rotating at a tiny rate, it stops trying to make it rotate any faster than that because it’s designed to optimize for less expended thrust rather than for faster turning. Every bit of angular momentum it builds up it’s just going to have to stop again later. The setting it uses to make this decision is **STEERINGMANAGER:MAXSTOPPINGTIME**. It tries not to build up an angular velocity that would take it more than `MAXSTOPPINGTIME` seconds to stop again later. Increasing this setting tells it you’d rather err on the side of faster rotations rather than err on the side of less expenditure of torque/RCS fuel. The reason for increasing the Kd terms as well is to help it deal with the need to be more proactive about the slowing down at the end of the turn.

- **problem**: A vessel seems to reasonably come to the desired direction sensibly, but once it’s there the ship vibrates back and forth by about 1 degree or less excessively around the setpoint.

  - **solution 1**: Increase STEERINGMANAGER:PITCHTS and STEERINGMANAGER:YAWTS to several seconds.

  - **solution 2**: If you don’t care about the exact precision to point the correct direction to tiny fractions of a degree, then increase **SteeringManager:TORQUEEPSILONMIN** by a little bit.

  - **explanation**: Once it’s at the desired orientation and it has mostly zeroed the rotational velocity, it’s trying to hold it there with microadjustments to the controls, and those microadjustments are “too tight”.

- **problem**: The vessel is having a hard time holding on to its `lock steering` direction during a burn when you have physics warp on. It keeps veering off and having to correct the steering back again. It may even show the rocket bending.

  - **solution:** If this is happening specifically under physics warp, and specifically during burns, chances are this is KSP’s fault, not kOS, and it can be fixed by turning on KSP’s “Advanced Tweakables” and autostrutting a few parts on the ship to root.

  - **explanation:** This happens because your vessel has some of those springy joints in it that go haywire under physics warp. (You know the kind, where when you thrust the vessel visibly compresses like a spring?) When you have a springy joint on the ship, not only does it compress and stretch but it also flexes side to side. This flexing side to side can cause kOS to get false information about which way the vessel is pointed. Because the vessel’s official orientation is the orientation of the ‘control from here’ part, which is getting wiggled around by the physics warp, the official orientation information is always a few degrees off. kOS is believing that false information about which way the vessel is pointed and trying to “correct” it.)

- **problem**: The vessel’s nose seems to be waving slowly back and forth across the set direction, taking too long to center on it, and you notice the control indicators are pushing all the way to the extremes as it does so.

  - **solution**: Increase STEERINGMANAGER:PITCHPID:KD and STEERINGMANGER:YAWPID:KD.

  - **explanation**: The ship is *trying* to push its rotation rate too high when almost at the setpoint. It needs to anticipate the fact that it is going to reach the desired direction and start slowing down BEFORE it gets there.

- **problem**: The vessel’s nose seems to be waving slowly back and forth across the set direction, taking too long to center on it, but you notice that the control indicators are NOT pushing all the way to the extremes as it does so. Instead they seem to be staying low in magnitude, wavering around zero and may be getting smaller over time.

  - **solution**: Decrease STEERINGMANAGER:PITCHTS and/or STEERINGMANAGER:YAWTS

  - **explanation**: While larger values for the settling time on the Torque PID controller will help to smooth out spikes in the controls, it also results in a longer time period before the steering comes to a rest at the setpoint (also knows as settling). If you had previously increased the settling time to reduce oscillations, try picking a value half way between the default and the new value you previously selected.

But to understand how to tune the cooked steering in a more complex way than just with that simple list, you first have to understand what a PID controller is, at least a little bit, so you know what the settings you can tweak actually do.

If you don’t know what a PID controller is and want to learn more, you can read numerous descriptions of the concept on the internet that can be found in moments by a web search. If you just want to know a two minute explanation for the sake of tuning the cooked steering a bit, read on.

#### Quick and Dirty description of a PID controller

You can think of a PID controller as a magic mathematical black box that can learn where to set a control lever in order to achieve a given goal. A good example of this is cruise control on a car. You tell the cruise control what speed you’d like it to maintain, and it attempts to move the accelerator pedal to the necessary position that will maintain that constant speed.

That, in a nutshell is the goal of a PID controller - to perform tasks like that. You have control over a lever or dial of some sort, and it indirectly affects a phenomenon you can measure, and you feed the mathematical black box of the PID controller the measurement of the phenomenon, and obey its instructions of where to set the control lever. Over time, the PID controller, under the assumption that you are obeying its instructions of where to set the control lever, learns how to fine tune its commands about how to set the lever to get the measurement to settle on the value you asked for.

A more complex discussion of PID controllers than that is outside the scope of this document, but you can check out **the PID Loop tutorial.**

#### Cooked Steering’s use of PID controllers

kOS’s cooked steering uses two nested PID controllers per axis of rotation:

    Seek direction   Current Direction Measurement
        |                |
        |                |
       \|/              \|/
    +-seek me---------cur val---+
    |                           |
    |  Rotational Velocity PID  |
    |                           |
    +-output--------------------+
      desired
      rotational
      velocity
      (i.e. "I'd like to be rotating at 3 degrees per second downward")
        |
        |
        |           Current Rotational Velocity measurement
        |                |
        |                |
       \|/              \|/
    +-seek me---------cur val---+
    |                           |
    |       Torque PID          |
    |                           |
    +-output--------------------+
      desired
      control
      setting
      (i.e. "ship:control:pitch should be -0.2")
        |
        |
        |
        |
       \|/
    Feed this control value to KSP.  (This is the value you can see
    on the control indicator meters in the lower-left of the screen).

##### The Rotational Velocity PID

The first PID controller looks at the current direction the ship is pointed, versus the direction the ship is meant to be pointed, and uses the offset between the two to decide how to set the desired rotational velocity (rate at which the angle is changing).

The suffixes to **SteeringManager** allow direct manipulation of the rotational velocity’s PID tuning parameters.

##### The Torque PID

But there is no such thing as a lever that directly controls the rotational velocity. What there is, is a lever that directly controls the rotational *acceleration*. When you pull on the yoke (i.e. hold down the “S” key), you are telling the ship to either rotate *faster* or *slower* than it already is.

So given a result from the Rotational Velocity PID, with a desired rotational velocity to seek, the second PID controller takes over, the Torque PID, which uses that information to choose how to set the actual controls themselves (i.e. the WASDQE controls) to accelerate toward that goal rotational velocity.

The suffixes to **SteeringManager** don’t quite allow direct manipulation of the torque PID tuning parameters Kp, Ki, and Kd, because they are calculated indirectly from the ship’s own attributes. However, there are several suffixes to **SteeringManager** that allow you to make indirect adjustments to them that are used in calculating the values it uses for Kp, Ki, and Kd.

------------------------------------------------------------------------

This technique of using two different PID controllers, the first one telling the second one which seek value to use, and the second one actually being connected to the control “lever”, is one of many ways of dealing with a phenomenon with two levels of indirection from the control.

Keeping the above two things separate, the rotational velocity PID versus the Torque PID, is important in knowing which setting you need to tweak in order to achieve the desired effect.

##### One pair of PID’s per axis of rotation

The above pair of controllers is replicated per each of the 3 axes of rotation, for a total of 6 altogether. Some of the settings you can adjust affect all 3 axes together, while others are specific to just one. See the descriptions of each setting carefully to know which is which.

##### Corrects 2 axes first, then the 3rd

The cooked steering tries to correct first the pitch and yaw, to aim the rocket at the desired pointing vector, then only after it’s very close to finishing that task does it allow the 3rd axis, the roll axis, to correct itself. This is because if you try correcting all three at the same time, it causes the cooked steering to describe a curved arc toward its destination orientation, rather than rotating straight towards it.

This behavior is correct for rockets with radial symmetry, but is probably a bit wrong for trying to steer an airplane to a new heading while in atmosphere. For flying an airplane to a new heading, it’s still best to make your own control scheme from scratch with raw steering.

##### The settings to change

First, you can modify how kOS decides how fast the ship should turn:

``` kerboscript
// MAXSTOPPINGTIME tells kOS how to calculate the maximum allowable
// angular velocity the Rotational Velocity PID is allowed to output.
// Increasing the value will result in the ship turning
// faster, but it may introduce more overshoot.
// Adjust this setting if you have a small amount of torque on a large mass,
// or if your ship appears to oscillate back and forth rapidly without
// moving towards the target direction.
SET STEERINGMANAGER:MAXSTOPPINGTIME TO 10.

// You can also modify the PID constants that calculate desired angular
// velocity based on angular error, in the angular velocity PID controller.
// Note that changes made directly to the PIDLoop's MINIMUM and MAXIMUM
// suffixes will be overwritten based on the value MAXSTOPPINGTIME, the
// ship's torque and moment of inertia.
// These values will require precision and testing to ensure consistent
// performance.
// Beware of large KD values: Due to the way angular velocity and part
// facing directions are calculated in KSP, it is normal to have small rapid
// fluctuations which may introduce instability in the derivative component.
SET STEERINGMANAGER:PITCHPID:KP TO 0.85.
SET STEERINGMANAGER:PITCHPID:KI TO 0.5.
SET STEERINGMANAGER:PITCHPID:KD TO 0.1.
```

Second, you can change how the controls are manipulated to achieve the desired angular velocity. This is for the Torque PID mentioned above. Internally, kOS uses the ship’s available torque and moment of inertial to dynamically calculate the PID constants. Then the desired torque is calculated based on the desired angular velocity. The steering controls are then set based on the the percentage the desired torque is of the available torque. You can change the settling time for the torque calculation along each axis:

``` kerboscript
// Increase the settling time to slow down control reaction time and
// reduce control spikes.  This is helpful in vessels that wobble enough to
// cause fluctuations in the measured angular velocity.
// This is recommended if your ship turns towards the target direction well
// but then oscillates when close to the target direction.
SET STEERINGMANAGER:PITCHTS TO 10.
SET STEERINGMANAGER:ROLLTS TO 5.
```

If you find that kOS is regularly miscalculating the available torque, you can also define an adjust bias, or factor. Check out these **SteeringManager** suffixes for more details: PITCHTORQUEADJUST, YAWTORQUEADJUST, ROLLTORQUEADJUST, PITCHTORQUEFACTOR, YAWTORQUEFACTOR, ROLLTORQUEFACTOR

### **Advantages/Disadvantages**

The advantage of “Cooked” control is that it is simpler to write scripts for, but the disadvantage is that you have only partial control over the details of the motion.

Cooked controls perform best on ships that do not rely heavily on control surfaces, have medium levels of torque, and are structurally stable. You can improve the control by placing the ship’s root part or control part close to the center of mass (preferably both). Adding struts to critical joints (like decouplers) or installing a mod like Kerbal Joint Reinforcement will also help.

But because of the impossibility of finding one setting that is universally correct for all possible vessels, sometimes the only way to make cooked steering work well for you is to adjust the parameters as described above, or to make your own steering control from scratch using raw steering.


## Raw Control

If you wish to have your kOS script manipulate a vessel’s flight controls directly in a raw way, rather than relying on kOS to handle the flying for you, then this is the type of structure you will need to use to do it. This is offered as an alternative to using the combination of `LOCK STEERING` and `LOCK THROTTLE` commands. To obtain the CONTROL variable for a vessel, use its :CONTROL suffix:

``` kerboscript
SET controlStick to SHIP:CONTROL.
SET controlStick:PITCH to 0.2.
```

Unlike with so-called “Cooked” steering, “raw” steering uses the `SET` command, not the `LOCK` command. Using `LOCK` with these controls won’t work. When controlling the ship in a raw way, you must decide how to move the controls in detail. Here is another example:

``` kerboscript
SET SHIP:CONTROL:YAW to 0.2.
```

This will start pushing the ship to rotate a bit faster to the right, like pushing the `D` key gently. All the following values are set between \\-1\\ and \\+1\\. Zero means the control is neutral. You can set to values smaller in magnitude than \\-1\\ and \\+1\\ for gentler control, (but be aware of the 5% **null zone mentioned below**):

``` kerboscript
print "Gently pushing forward for 3 seconds.".
SET SHIP:CONTROL:FORE TO 0.2.
SET now to time:seconds.
WAIT until time:seconds > now + 3.
SET SHIP:CONTROL:FORE to 0.0.

print "Gently Pushing leftward for 3 seconds.".
SET SHIP:CONTROL:STARBOARD TO -0.2.
SET now to time:seconds.
WAIT until time:seconds > now + 3.
SET SHIP:CONTROL:STARBOARD to 0.0.

print "Starting an upward rotation.".
SET SHIP:CONTROL:PITCH TO 0.2.
SET now to time:seconds.
WAIT until time:seconds > now + 0.5.
SET SHIP:CONTROL:PITCH to 0.0.

print "Giving control back to the player now.".
SET SHIP:CONTROL:NEUTRALIZE to True.
```

One can use **SHIP:CONTROL:ROTATION** and **SHIP:CONTROL:TRANSLATION** to see the ship’s current situation.

### CONFIG:SUPPRESSAUTOPILOT

If **Config:SUPPRESSAUTOPILOT** is true, then none of the controls on this page will have an effect. That setting is there to provide the player with an emergency way to quickly click a toggle on the toolbar window to force kOS to stop taking control, letting the player move the controls manually.

### Breaking Ground DLC

Please note that the *Breaking Ground DLC* parts that can be configured to respond to the control axes, such as electric motors and propellor pitches, will only respond to the settings described on the **pilot controls page** and NOT the settings described here on this **raw control** page, nor will it respond to the settings in `lock throttle` or `lock steering`. SQUAD designed the *Breaking Ground* DLC parts to only pay attention to the player’s controls, not autopilot controls.

### 5% null zone

Warning

KSP imposes a built-in 5% null zone on RCS thrusters that makes it impossible for small raw inputs to have any effect in situations where RCS thrusters are the only source of control. However, kOS allows you to override KSP’s stock RCS null zone for RCS parts with a bit of trickery under the hood, using the `RCS:DEADZONE` suffix of RCS parts.

### Raw Flight Controls Reference

These “Raw” controls allow you the direct control of flight parameters while the current program is running.

Note

The `MAINTHROTTLE` requires active engines and, of course, sufficient and appropriate fuel. The rotational controls `YAW`, `PITCH` and `ROW` require one of the following: active reaction wheels with sufficient energy, *RCS* to be ON with properly placed thrusters and appropriate fuel, or control surfaces with an atmosphere in which to operate. The translational controls `FORE`, `STARBOARD` and `TOP` only work with *RCS*, and require RCS to be ON with properly placed thrusters and appropriate fuel.

| Suffix | Type, Range | Equivalent Key |
|----|----|----|
| **MAINTHROTTLE** | **scalar** \[0,1\] | `LEFT-CTRL`, `LEFT-SHIFT` |
| **YAW** | **scalar** \[-1,1\] | `D`, `A` |
| **PITCH** | **scalar** \[-1,1\] | `W`, `S` |
| **ROLL** | **scalar** \[-1,1\] | `Q`, `E` |
| **ROTATION** | **Vector** | `(YAW,PITCH,ROLL)` |
| **YAWTRIM** | **scalar** \[-1,1\] | (No real effect, see below) `ALT+D`, `ALT+A` |
| **PITCHTRIM** | **scalar** \[-1,1\] | (No real effect, see below) `ALT+W`, `ALT+S` |
| **ROLLTRIM** | **scalar** \[-1,1\] | (No real effect, see below) `ALT+Q`, `ALT+E` |
| **FORE** | **scalar** \[-1,1\] | `N`, `H` |
| **STARBOARD** | **scalar** \[-1,1\] | `L`, `J` |
| **TOP** | **scalar** \[-1,1\] | `I`, `K` |
| **TRANSLATION** | **Vector** | `(STARBOARD,TOP,FORE)` |
| **WHEELSTEER** | **scalar** \[-1,1\] | `A`, `D` |
| **WHEELTHROTTLE** | **scalar** \[-1,1\] | `W`, `S` |
| **WHEELSTEERTRIM** | **scalar** \[-1,1\] | (No real effect, see below) `ALT+A`, `ALT+D` |
| **WHEELTHROTTLETRIM** | **scalar** \[-1,1\] | (No real effect, see below) `ALT+W`, `ALT+S` |
| **NEUTRAL** | **Boolean** | True if ship:control is doing nothing. |
| **NEUTRALIZE** | **Boolean** | Releases Control |

SHIP:CONTROL:MAINTHROTTLE  
Set between 0 and 1 much like the cooked flying `LOCK THROTTLE` command.

<!-- -->

SHIP:CONTROL:YAW  
This is the rotation about the “up” vector as the pilot faces forward. Essentially left \\(-1)\\ or right \\(+1)\\.

<!-- -->

SHIP:CONTROL:PITCH  
Rotation about the starboard vector up \\(+1)\\ or down \\(-1)\\.

<!-- -->

SHIP:CONTROL:ROLL  
Rotation about the longitudinal axis of the ship left-wing-down \\(-1)\\ or left-wing-up \\(+1)\\.

<!-- -->

SHIP:CONTROL:ROTATION  
This is a **Vector** object containing `(YAW, PITCH, ROLL)` in that order.

<!-- -->

SHIP:CONTROL:YAWTRIM  
*This has no real effect and is just here for completeness.*

IF you *really* want to control TRIM, use `SHIP:CONTROL:PILOTYAWTRIM` from the suffixes in the **Pilot control section** instead.

The reason why this trim does nothing and you have to use the pilot trim instead is because KSP only looks at the trim when its part of the *pilot’s* own control structure, not an autpilot’s control structure.

*Warning*: Setting this value can cause **:NEUTRAL** to return false negatives by confusing the system about where the “at rest” point of the controls are.

<!-- -->

SHIP:CONTROL:PITCHTRIM  
*This has no real effect and is just here for completeness.*

IF you *really* want to control TRIM, use `SHIP:CONTROL:PILOTPITCHTRIM` from the suffixes in the **Pilot control section** instead.

The reason why this trim does nothing and you have to use the pilot trim instead is because KSP only looks at the trim when its part of the *pilot’s* own control structure, not an autpilot’s control structure.

*Warning*: Setting this value can cause **NEUTRAL** to return false negatives by confusing the system about where the “at rest” point of the controls are.

<!-- -->

SHIP:CONTROL:ROLLTRIM  
*This has no real effect and is just here for completeness.*

IF you *really* want to control TRIM, use `SHIP:CONTROL:PILOTROLLTRIM` from the suffixes in the **Pilot control section** instead.

The reason why this trim does nothing here is because KSP only looks at the trim when its part of the *pilot’s* own control structure, not an autpilot’s control structure.

*Warning*: Setting this value can cause **NEUTRAL** to return false negatives by confusing the system about where the “at rest” point of the controls are.

<!-- -->

SHIP:CONTROL:FORE  
Controls the translation of the ship forward \\(+1)\\ or backward \\(-1)\\. Note that this control has a **game-enforced 5% null zone** that kOS doesn’t seem to be able to change.

<!-- -->

SHIP:CONTROL:STARBOARD  
Controls the translation of the ship to the right \\(+1)\\ or left \\(-1)\\ from the pilot’s perspective. Note that this control has a **game-enforced 5% null zone** that kOS doesn’t seem to be able to change.

<!-- -->

SHIP:CONTROL:TOP  
Controls the translation of the ship up \\(+1)\\ or down \\(-1)\\ from the pilot’s perspective. Note that this control has a **game-enforced 5% null zone** that kOS doesn’t seem to be able to change.

<!-- -->

SHIP:CONTROL:TRANSLATION  
Controls the translation as a **Vector** `(STARBOARD, TOP, FORE)`. Note that each axis of this this control vector has a **game-enforced 5% null zone** that kOS doesn’t seem to be able to change.

<!-- -->

SHIP:CONTROL:WHEELSTEER  
Turns the wheels left \\(-1)\\ or right \\(+1)\\.

<!-- -->

SHIP:CONTROL:WHEELTHROTTLE  
Controls the wheels to move the ship forward \\(+1)\\ or backward \\(-1)\\ while on the ground.

<!-- -->

SHIP:CONTROL:WHEELSTEERTRIM  
*This has no real effect and is just here for completeness.*

IF you *really* want to control TRIM, use `SHIP:CONTROL:PILOTYAWTRIM` from the suffixes in the **Pilot control section** instead.

The reason why this trim does nothing here is because KSP only looks at the trim when its part of the *pilot’s* own control structure, not an autpilot’s control structure.

*Warning*: Setting this value can cause **NEUTRAL** to return false negatives by confusing the system about where the “at rest” point of the controls are.

<!-- -->

SHIP:CONTROL:WHEELTHROTTLETRIM  
*This has no real effect and is just here for completeness.*

IF you *really* want to control TRIM, use `SHIP:CONTROL:PILOTYAWTRIM` from the suffixes in the **Pilot control section** instead.

The reason why this trim does nothing here is because KSP only looks at the trim when its part of the *pilot’s* own control structure, not an autpilot’s control structure.

*Warning*: Setting this value can cause **NEUTRAL** to return false negatives by confusing the system about where the “at rest” point of the controls are.

<!-- -->

SHIP:CONTROL:NEUTRAL  

<!-- -->

SHIP:CONTROL:NEUTRALIZE  
These used to be two suffixes but they are now synonyms who’s meaning changes depending on if you set or get them.

*Getting*:

`if (SHIP:CONTROL:NEUTRAL)` is true when the raw controls are at rest.

*Setting*:

`set SHIP:CONTROL:NEUTRALIZE TO TRUE.` causes the raw controls to let go. Setting it to false has no effect.

*Warnings*:

Although it has no effect, setting a raw control TRIM value CAN cause `NEUTRAL` to return false when the control is at rest. For example, if you do ``` SET SHIP:CONTROL:YAWTRIM to 0.1.` then when the controls are at rest, ``SHIP:CONTROL:NEUTRAL ``` will return false because the yaw position of 0 is differing from its trim position of 0.1.

The two terms `NEUTRAL` and `NEUTRALIZE` are synonyms. (They used to be two separate suffixes, one for getting and one for setting, but that made no sense so they were combined but both spellings were retained for backward compantiblity with old scripts.)

### Unlocking controls

Setting any one of `SHIP:CONTROL` values will prevent player from manipulating that specific control manually. Other controls will not be locked. To free any single control, set it back to zero. To give all controls back to the player you must execute:

``` kerboscript
SET SHIP:CONTROL:NEUTRALIZE to TRUE.
```

### Advantages/Disadvantages

The control over *RCS* translation requires the use of Raw control. Also, with raw control you can choose how gentle to be with the controls and it can be possible to control wobbly craft better with raw control than with cooked control.


## Pilot Input

These are suffixes of `ship:control`.

They are similar to the suffixes on the **Raw control** page, except that these suffixes refer to the player’s actual input controls, rather than kOS’s own controls that are layered on top of them, overriding them.

Please note that the *Breaking Ground DLC* parts that can be configured to respond to the throttle, such as electric motors and propellor pitches will only respond to the settings described here on this page, and NOT the settings described in the **raw control** page, or the settings in `lock throttle` or `lock steering`. SQUAD designed these to only pay attention to the player’s controls, not autopilot controls.

### Most are read-only

**Most** of these controls are get-only because trying to change them has no effect anyway (If kOS did let you set them, KSP would just reset them back to match the player’s actual input axis device immediately anyway.) The controls can be read to find out what the player is *trying* to do, if you’d like to write a script that tries to respond to that information.

### But some are set-able

There are exceptions - **some** controls here can be set. The only controls that might be settable in here are the ones that are for settings that “stay put” and don’t reset to center when the pilot lets go of the stick. For example, while `PILOTPITCH` matches whatever temporary position the pilot’s stick is in, `PILOTPITCHTRIM` stays where it was last set. Thus `PILOTPITCHTRIM` is settable here, while `PILOTPITCH` is not. The docmentation below marks which suffixes are indeed set-able. Through the use of these trim-able settings, it is possible to control the ship in a way that still lets the pilot temporarily grab the controls for a second to override what kOS is doing.

*structure* Control  

| Suffix | Get/Set | Type, Range | Equivalent Key |
|----|----|----|----|
| **PILOTMAINTHROTTLE** | Get and **Set** | **scalar** \[0,1\] | `LEFT-CTRL`, `LEFT-SHIFT` |
| **PILOTYAW** | Get-only | **scalar** \[-1,1\] | `D`, `A` |
| **PILOTPITCH** | Get-only | **scalar** \[-1,1\] | `W`, `S` |
| **PILOTROLL** | Get-only | **scalar** \[-1,1\] | `Q`, `E` |
| **PILOTROTATION** | Get-only | **Vector** | `(YAW,PITCH,ROLL)` |
| **PILOTYAWTRIM** | Get and **Set** | **scalar** \[-1,1\] | `ALT+D`, `ALT+A` |
| **PILOTPITCHTRIM** | Get and **Set** | **scalar** \[-1,1\] | `ALT+W`, `ALT+S` |
| **PILOTROLLTRIM** | Get and **Set** | **scalar** \[-1,1\] | `ALT+Q`, `ALT+E` |
| **PILOTFORE** | Get-only | **scalar** \[-1,1\] | `N`, `H` |
| **PILOTSTARBOARD** | Get-only | **scalar** \[-1,1\] | `L`, `J` |
| **PILOTTOP** | Get-only | **scalar** \[-1,1\] | `I`, `K` |
| **PILOTTRANSLATION** | Get-only | **Vector** | `(STARBOARD,TOP,FORE)` |
| **PILOTWHEELSTEER** | Get-only | **scalar** \[-1,1\] | `A`, `D` |
| **PILOTWHEELTHROTTLE** | Get and **Set** | **scalar** \[-1,1\] | `W`, `S` |
| **PILOTWHEELSTEERTRIM** | Get and **Set** | **scalar** \[-1,1\] | `ALT+A`, `ALT+D` |
| **PILOTWHEELTHROTTLETRIM** | Get and **Set** | **scalar** \[-1,1\] | `ALT+W`, `ALT+S` |
| **PILOTNEUTRAL** | Get-only | **Boolean** | Are the pilot’s controls zeroed, including trim? |

SHIP:CONTROL:PILOTMAINTHROTTLE  
Get and **Set**

Returns the pilot’s input for the throttle. If this is set, and a `lock throttle` is in effect, the `lock throttle` will override this, BUT it still affects where the throttle returns to when kOS lets go of the controls.

RP-1 Special Case: If using the RP-1 mod, and flying a “sounding rocket” where the avionics controls are insuficcient to steer but are good enough to ignite engines, then `lock throttle` does not work to activate those engines, but this suffix can do it. RP-1 actively suppresses the normal ability for an autopilot to control the throttle in this case and only pays attention to the pilot’s own manual control.

<!-- -->

SHIP:CONTROL:PILOTYAW  
Get-only.

Returns the pilot’s rotation input about the “up” vector as the pilot faces forward. Essentially left \\(-1)\\ or right \\(+1)\\.

<!-- -->

SHIP:CONTROL:PILOTPITCH  
Get-only.

Returns the pilot’s rotation input about the starboard vector up \\(+1)\\ or down \\(-1)\\.

<!-- -->

SHIP:CONTROL:PILOTROLL  
Get-only.

Returns the pilot’s rotation input about the logintudinal axis of the ship left-wing-down \\(-1)\\ or left-wing-up \\(+1)\\.

<!-- -->

SHIP:CONTROL:PILOTROTATION  
Get-only.

Returns the pilot’s rotation input as a **Vector** object containing `(YAW, PITCH, ROLL)` in that order.

<!-- -->

SHIP:CONTROL:PILOTYAWTRIM  
Get and **Set**

The pilot’s input for the `YAW` of the rotational trim. Note that this CAN be set, unlike `PILOTYAW`, making it possible to use it for an autopilot control program. The player can also adjust it too, though, overriding what you set it to.

<!-- -->

SHIP:CONTROL:PILOTPITCHTRIM  
Get and **Set**

The pilot’s input for the `PITCH` of the rotational trim. Note that this CAN be set, unlike `PILOTPITCH`, making it possible to use it for an autopilot control program. The player can also adjust it too, though, overriding what you set it to.

<!-- -->

SHIP:CONTROL:PILOTROLLTRIM  
Get and **Set**

The pilot’s input for the `ROLL` of the rotational trim. Note that this CAN be set, unlike `PILOTROLL`, making it possible to use it for an autopilot control program. The player can also adjust it too, though, overriding what you set it to.

<!-- -->

SHIP:CONTROL:PILOTFORE  
Get-only.

Returns the the pilot’s input for the translation of the ship forward \\(+1)\\ or backward \\(-1)\\.

<!-- -->

SHIP:CONTROL:PILOTSTARBOARD  
Get-only.

Returns the the pilot’s input for the translation of the ship to the right \\(+1)\\ or left \\(-1)\\ from the pilot’s perspective.

<!-- -->

SHIP:CONTROL:PILOTTOP  
Get-only.

Returns the the pilot’s input for the translation of the ship up \\(+1)\\ or down \\(-1)\\ from the pilot’s perspective.

<!-- -->

SHIP:CONTROL:PILOTTRANSLATION  
Get-only.

Returns the the pilot’s input for translation as a **Vector** `(STARBOARD, TOP, FORE)`.

<!-- -->

SHIP:CONTROL:PILOTWHEELSTEER  
Get-only.

Returns the the pilot’s input for wheel steering left \\(-1)\\ or right \\(+1)\\.

<!-- -->

SHIP:CONTROL:PILOTWHEELTHROTTLE  
Get and **Set**

The the pilot’s input for the wheels to move the ship forward \\(+1)\\ or backward \\(-1)\\ while on the ground.

Because this is not an axis that resets, it can be set by a script although it may get suppressed when a `lock throttle` is in effect.

<!-- -->

SHIP:CONTROL:PILOTWHEELSTEERTRIM  
Get and **Set**

Returns the the pilot’s input for the trim of the wheel steering.

Because this is a trim, it can be set by a kOS script.

<!-- -->

SHIP:CONTROL:PILOTWHEELTHROTTLETRIM  
Get and **Set**

Returns the the pilot’s input for the trim of the wheel throttle.

Because this is a trim, it can be set by a kOS script.

<!-- -->

SHIP:CONTROL:PILOTNEUTRAL  
Get-only.

Returns true or false if the pilot is active or not.

Be aware that **kOS** can’t control a control at the same time that a player controls it. If **kOS** is taking control of the yoke, then the player can’t manually control it. Remember to run:

``` kerboscript
SET SHIP:CONTROL:NEUTRALIZE TO TRUE.
```

after the script is done using the controls, or the player will be locked out of control.


## Ship Systems

### CONTROL REFERENCE

> The axes for ship control and ship-relative coordinate system are determined in relation to a “control from” part (more specifically a transform belonging to the part) on the ship. All vessels must have at least one “control from” part on them somewhere, which is why there’s no mechanism for un-setting the “control from” part. You must instead pick another part and set it as the “control from” source using the **Part:CONTROLFROM** method. You may retrieve the current control part using the **Vessel:CONTROLPART** suffix.

### RCS and SAS

RCS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Turns the RCS **on** or **off**, like using `R` at the keyboard:

``` kerboscript
RCS ON. // same as SET RCS TO TRUE.
RCS OFF. // same as SET RCS TO FALSE.
PRINT RCS.  // prints either "True" or "False".
```

<!-- -->

SAS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Turns the SAS **on** or **off**, like using `T` at the keybaord:

``` kerboscript
SAS ON. // same as SET SAS TO TRUE.
SAS OFF. // same as SET SAS TO FALSE.
PRINT SAS.  // prints either "True" or "False".
```

Warning

Be aware that having KSP’s `SAS` turned on *will* conflict with using “cooked control” (the `lock steering` command). You should not use these two modes of steering control at the same time. For further information see the **warning in lock steering documentation**.

<!-- -->

SASMODE  
Access  
Get/Set

Type  
**String**

Getting this variable will return the currently selected SAS mode. Where `value` is one of the valid strings listed below, this will set the stock SAS mode for the cpu vessel:

``` kerboscript
SET SASMODE TO value.
```

It is the equivalent to clicking on the buttons next to the nav ball while manually piloting the craft, and will respect the current mode of the nav ball (orbital, surface, or target velocity - use NAVMODE to read or set it). Valid strings for `value` are `"PROGRADE"`, `"RETROGRADE"`, `"NORMAL"`, `"ANTINORMAL"`, `"RADIALOUT"`, `"RADIALIN"`, `"TARGET"`, `"ANTITARGET"`, `"MANEUVER"`, `"STABILITYASSIST"`, and `"STABILITY"`. A null or empty string will default to stability assist mode, however any other invalid string will throw an exception. This feature will respect career mode limitations, and will throw an exception if the current vessel is not able to use the mode passed to the command. An exception is also thrown if `"TARGET"` or `"ANTITARGET"` are used when no target is set.

Note

SAS mode is reset to stability assist when toggling SAS on, however it doesn’t happen immediately. Therefore, after activating SAS, you’ll have to skip a frame before setting the SAS mode. Velocity-related modes also reset back to stability assist when the velocity gets too low.

Warning

SASMODE does not work with RemoteTech

Due to the way that RemoteTech disables flight control input, the built in SAS modes do not function properly when there is no connection to the KSC or a Command Center. If you are writing scripts for use with RemoteTech, make sure to take this into account.

Warning

SASMODE should not be used with LOCK STEERING

Be aware that having KSP’s `SAS` turned on *will* conflict with using “cooked control” (the `lock steering` command). You should not use these two modes of steering control at the same time. For further information see the **warning in lock steering documentation**.

<!-- -->

NAVMODE  
Access  
Get/Set

Type  
**String**

Getting this variable will return the currently selected nav ball speed display mode. Where `value` is one of the valid strings listed below, this will set the nav ball mode for the cpu vessel:

``` kerboscript
SET NAVMODE TO value.
```

It is the equivalent to changing the nav ball mode by clicking on speed display on the nav ball while manually piloting the craft, and will change the current mode of the nav ball, affecting behavior of most SAS modes. Valid strings for `value` are `"ORBIT"`, `"SURFACE"` and `"TARGET"`. A null or empty string will default to orbit mode, however any other invalid string will throw an exception. This feature is accessible only for the active vessel, and will throw an exception if the current vessel is not active. An exception is also thrown if `"TARGET"` is used, but no target is selected.

### STOCK ACTION GROUPS

> These action groups (including abovementioned **SAS** and **RCS**) are stored as **Boolean** values which can be read to determine their current state. Reading their value can be used by kOS as a form of user input:
>
> ``` kerboscript
> IF RCS PRINT "RCS is on".
> ON ABORT {
>     PRINT "Aborting!".
> }
> ```
>
> Using the `TOGGLE` command will simply set the value to the opposite of the current value. These two are essentially the same:
>
> ``` kerboscript
> TOGGLE AG1.
> SET AG1 TO NOT AG1.
> ```
>
> The action groups can be set both by giving `ON` or `OFF` command and by setting the **Boolean** value. The following commands will have the same effect:
>
> ``` kerboscript
> SAS ON.
> SET SAS TO TRUE.
> ```
>
> However, using the `SET` command allows the use of any **Boolean** variable or expression, for example:
>
> ``` kerboscript
> SET GEAR TO ALT:RADAR<1000.
> SET LIGHTS TO GEAR.
> SET BRAKES TO NOT BRAKES.
> ```
>
> Some parts automatically add their actions to basic action groups or otherwise react to them. More actions can be added to the groups in the editor, if VAB or SPH is advanced enough.
>
> Note
>
> Pressing an action group’s associated key will toggle it’s value from `TRUE` TO `FALSE` or from `FALSE` to `TRUE`. If you are attempting to use action groups as user input, make sure to compare it to a stored “last value” or use the **ON Trigger**
>
> Note
>
> Assigned actions only react to changes in action group state, therefore calling `GEAR ON.` when it’s already on will have no effect even on undeployed landing gear. The value will first need to be set to `False` before setting it back to `True`.
>
> Note
>
> Some actions react differently to toggling the group on and off, other will give the same response to both. For example, landing gear will not deploy if they are currently retracted and you set `GEAR OFF.`. However, if an engine is off and the “Toggle Engine” action is linked to `AG1` which is currently `True`, calling `AG1 OFF.` will turn on the engine.

LIGHTS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Turns the lights **on** or **off**, like using the `U` key at the keyboard:

``` kerboscript
LIGHTS ON.
```

<!-- -->

BRAKES  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Turns the brakes **on** or **off**, like clicking the brakes button, though *not* like using the `B` key, because they stay on:

``` kerboscript
BRAKES ON.
```

<!-- -->

GEAR  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Deploys or retracts the landing gear, like using the `G` key at the keyboard:

``` kerboscript
GEAR ON.
```

<!-- -->

ABORT  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Abort action group (no actions are automatically assigned, configurable in the editor), like using the `Backspace` key at the keyboard:

``` kerboscript
ABORT ON.
```

<!-- -->

AG1 ... AG10  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

10 custom action groups (no actions are automatically assigned, configurable in the editor), like using the numeric keys at the keyboard:

``` kerboscript
AG1 ON.
AG4 OFF.
SET AG10 to AG3.
```

### kOS PSEUDO ACTION GROUPS

> kOS adds several **Boolean** flags (bound variable fields) that can be used by scripts in the same way the stock action groups are used:
>
> ``` kerboscript
> PANELS ON.
> IF BAYS PRINT "Payload/service bays are ajar!".
> SET RADIATORS TO LEGS.
> ```
>
> However, unlike the stock action groups, you can’t manually assign actions to these fields in the VAB. They automatically affect all parts of the corresponding type. The biggest difference is that the values for these groups are not stored, instead, the value is directly dependent on the state of the associated parts. Another difference from stock groups is that both `ON` and `OFF` commands work independently of the initial state of the field. For example, if some of the payload bays are closed and some are open (`BAYS` would return true), `BAYS ON` will still open any bays that are currently closed, and `BAYS OFF` will close the ones that are opened.
>
> Note
>
> Because these fields return their value based on the actual status of the associated parts, it is not guaranteed that the return value will match the value you set immediately. Some parts may not report the new state until an animation has finished, or the part may not be able to perform the selected action at this time.

LEGS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Deploys or retracts all the landing legs (but not wheeled landing gear):

``` kerboscript
LEGS ON.
```

Returns true if all the legs are deployed.

<!-- -->

CHUTES  
Access  
Toggle ON; get/set

Type  
Action Group, **Boolean**

Deploys all the parachutes (only ON command has effect):

``` kerboscript
CHUTES ON.
```

Returns true if all the chutes are deployed.

<!-- -->

CHUTESSAFE  
Access  
Toggle ON; get/set

Type  
Action Group, **Boolean**

Deploys all the parachutes than can be safely deployed in the current conditions (only ON command has effect):

``` kerboscript
CHUTESSAFE ON.
```

Returns false only if there are disarmed parachutes chutes which may be safely deployed, and true if all safe parachutes are already deployed including any time where there are no safe parachutes.

The following code will gradually deploy all the chutes as the speed drops:

``` kerboscript
WHEN (NOT CHUTESSAFE) THEN {
    CHUTESSAFE ON.
    RETURN (NOT CHUTES).
}
```

<!-- -->

PANELS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Extends or retracts all the deployable solar panels:

``` kerboscript
PANELS ON.
```

Returns true if all the panels are extended, including those inside of fairings or cargo bays.

Note

Some solar panels can’t be retracted once deployed. Consult the part’s description for details.

<!-- -->

RADIATORS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Extends or retracts all the deployable radiators and activates or deactivates all the fixed ones:

``` kerboscript
RADIATORS ON.
```

Returns true if all the radiators are extended (if deployable) and active.

<!-- -->

LADDERS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Extends or retracts all the extendable ladders:

``` kerboscript
LADDERS ON.
```

Returns true if all the ladders are extended.

<!-- -->

BAYS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Opens or closes all the payload and service bays (including the cargo ramp):

``` kerboscript
BAYS ON.
```

Returns true if at least one bay is open.

<!-- -->

DEPLOYDRILLS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Deploys or retracts all the mining drills:

``` kerboscript
DEPLOYDRILLS ON.
```

Returns true if all the drills are deployed.

<!-- -->

DRILLS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Activates (has effect only on drills that are deployed and in contact with minable surface) or stops all the mining drills:

``` kerboscript
DRILLS ON.
```

Returns true if at least one drill is actually mining.

<!-- -->

FUELCELLS  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Activates or deactivates all the fuel cells (distingushed from other conveters by converter/action names):

``` kerboscript
FUELCELLS ON.
```

Returns true if at least one fuel cell is activated.

<!-- -->

ISRU  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Activates or deactivates all the ISRU converters (distingushed from other conveters by converter/action names):

``` kerboscript
ISRU ON.
```

Returns true if at least one ISRU converter is activated.

<!-- -->

INTAKES  
Access  
Toggle ON/OFF; get/set

Type  
Action Group, **Boolean**

Opens or closes all the air intakes:

``` kerboscript
INTAKES ON.
```

Returns true if all the intakes are open.

### TARGET

TARGET  
Access  
Get/Set

Type  
**String** (set); **Vessel** or **Body** or **Part** (get/set)

Where `name` is the name of a target vessel or planet, this will set the current target:

``` kerboscript
SET TARGET TO name.
```

For more information see **Catalog of Bound Variable Names**.

NOTE, the way to de-select the target is to set it to an empty string like this:

``` kerboscript
SET TARGET TO "". // de-selects the target, setting it to nothing.
```

(Trying to use **UNSET TARGET.** will have no effect because `UNSET` means “get rid of the variable itself” which you’re not allowed to do with built-in bound variables like `TARGET`.)

Note that the above options also can refer to a different vessel besides the current ship, for example, `TARGET:THROTTLE` to read the target’s throttle. But not all “set” or “lock” options will work with a different vessel other than the current one, because there’s no authority to control a craft the current program is not attached to.


## Predictions of Flight Path

Note

**Manipulating the maneuver nodes**

To alter the maneuver nodes on a vessel’s flight plan, use the ADD and REMOVE commands as described on the **maneuver node manipulation page**.

Using the Add and Remove commands as described on that page, you may alter the flight plan of the CPU_vessel, however kOS does not automatically execute the nodes. You still have to write the code to decide how to successfully execute a planned maneuver node.

Warning

Be aware that a limitation of KSP makes it so that some vessels’ maneuver node systems cannot be accessed. KSP appears to limit the maneuver node system to only functioning on the current PLAYER vessel, under the presumption that its the only vessel that needs them, as ever other vessel cannot be maneuvered. kOS can maneuver a vessel that is not the player vessel, but it cannot overcome this limitation of the base game that unloads the maneuver node system for other vessels.

Be aware that the effect this has is that when you try to predict another vessel’s position, it will sometimes give you answers that presume that other vessel will be purely drifting, and not following its maneuver nodes.

The following prediction functions do take into account the future maneuver nodes planned, and operate under the assumption that they will be executed as planned.

These return predicted information about the future position and velocity of an object.

POSITIONAT(orbitable,time)  
Parameters  
- **orbitable** – A **Vessel**, **Body** or other **Orbitable** object

- **time** – Time of prediction

Type orbitable  
**Orbitable**

Type time  
**TimeStamp** or **Scalar** universal seconds

Returns  
A position **Vector** expressed as the coordinates in the **ship-center-raw-rotation** frame

Returns a prediction of where the **Orbitable** will be at some **universal Time**. If the **Orbitable** is a **Vessel**, and the **Vessel** has planned **maneuver nodes**, the prediction assumes they will be executed exactly as planned.

*Refrence Frame:* The reference frame that the future position gets returned in is the same reference frame as the current position vectors use. In other words it’s in ship:raw coords where the origin is the current `SHIP`’s center of mass.

*Prerequisite:* If you are in a career mode game rather than a sandbox mode game, This function requires that you have your space center’s buildings advanced to the point where you can make maneuver nodes on the map view, as described in `Career:CANMAKENODES`.

<!-- -->

VELOCITYAT(orbitable,time)  
Parameters  
- **orbitable** – A **Vessel**, **Body** or other **Orbitable** object

- **time** – Time of prediction

Type orbitable  
**Orbitable**

Type time  
**TimeStamp** or **Scalar** universal seconds

Returns  
An **ObitalVelocity** structure.

Returns a prediction of what the **Orbitable’s** velocity will be at some **universal Time**. If the **Orbitable** is a **Vessel**, and the **Vessel** has planned `maneuver nodes`, the prediction assumes they will be executed exactly as planned.

*Prerequisite:* If you are in a career mode game rather than a sandbox mode game, This function requires that you have your space center’s buildings advanced to the point where you can make manuever nodes on the map view, as described in `Career:CANMAKENODES`.

*Refrence Frame:* The reference frame that the future velocity gets returned in is the same reference frame as the current velocity vectors use. In other words it’s relative to the ship’s CURRENT body it’s orbiting just like `ship:velocity` is. For example, if the ship is currently in orbit of Kerbin, but will be in the Mun’s SOI in the future, then the `VELOCITYAT` that future time will return is still returned relative to Kerbin, not the Mun, because that’s the current reference for current velocities. Here is an example illustrating that:

``` kerboscript
// This example imagines you are on an orbit that is leaving
// the current body and on the way to transfer to another orbit:

// Later_time is 1 minute into the Mun orbit patch:
local later_time is time:seconds + ship:obt:NEXTPATCHETA + 60.
local later_ship_vel is VELOCITYAT(ship, later_time):ORBIT.
local later_body_vel is VELOCITYAT(ship:obt:NEXTPATCH:body, later_time):ORBIT.

local later_ship_vel_rel_to_later_body is later_ship_vel - later_body_vel.

print "My later velocity relative to this body is: " + later_ship_vel.
print "My later velocity relative to the body I will be around then is: " +
  later_ship_vel_rel_to_later_body.
```

<!-- -->

ORBITAT(orbitable,time)  
Parameters  
- **orbitable** – A **Vessel**, **Body** or other **Orbitable** object

- **time** – Time of prediction

Type orbitable  
**Orbitable**

Type time  
**TimeStamp** or **Scalar** universal seconds

Returns  
An **Orbit** structure.

Returns the **Orbit patch** where the **Orbitable** object is predicted to be at some **universal Time**. If the **Orbitable** is a **Vessel**, and the **Vessel** has planned **maneuver nodes**, the prediction assumes they will be executed exactly as planned.

*Prerequisite:* If you are in a career mode game rather than a sandbox mode game, This function requires that you have your space center’s buildings advanced to the point where you can make maneuver nodes on the map view, as described in `Career:CANMAKENODES`.

Examples:

``` kerboscript
//kOS
// test the future position and velocity prediction.
// Draws a position and velocity vector at a future predicted time.

declare parameter item. // thing to predict for, i.e. SHIP.
declare parameter offset. // how much time into the future to predict.
declare parameter velScale. // how big to draw the velocity vectors.
              // If they're far from the camera you should draw them bigger.


set predictUT to time + offset.
set stopProg to false.

set futurePos to positionat( item, predictUT ).
set futureVel to velocityat( item, predictUT ).

set drawPos to vecdrawargs( v(0,0,0), futurePos, green, "future position", 1, true ).
set drawVel to vecdrawargs( futurePos, velScale*futureVel:orbit, yellow, "future velocity", 1, true ).
```

Example Screenshot:


## `LIST` Command

A **List** is a type of **Structure** that stores a list of variables in it. The `LIST` command either prints or crates a **List** object containing items queried from the game. For more information, see the **page about the List structure**.

### `FOR` Loop

Lists need to be iterated over sometimes, to help with this we have the **FOR loop, explained on the flow control page**. The `LIST` Command comes in 3 forms:

1.  `LIST.`  
    When no parameters are given, the LIST command is exactly equivalent to the command:

    ``` kerboscript
    LIST FILES.
    ```

2.  `LIST ListKeyword.`  
    This variant prints items to the termianl sceen. Depending on the *ListKeyword* used (see below), different values are printed.

3.  `LIST ListKeyword IN YourVariable.`  
    This variant takes the items that would otherwise have been printed to the terminal screen, and instead makes a **List** of them in `YourVariable`, that you can then iterate over with a **FOR loop** if you like.

### Available Listable Keywords

The *ListKeyword* in the above command variants can be any of the following:

#### Universal Lists

These generate **lists** that are not dependent on which **Vessel**:

`Bodies`  
**List** of **Celestial Bodies**

`Targets`  
**List** of possible target **Vessels**

<!-- -->

`Fonts`  
**List** of available font names for use with either **Style:FONT** or **Skin:FONT**. This list includes everything that has been loaded into the game engine by either KSP itself or by one of the KSP mods you have installed.

#### Vessel Lists

These generate **lists** of items on the **Vessel**:

`Processors`  
**List** of **Processors**

`Resources`  
**List** of **AggregateResources**

`Parts`  
**List** of **Parts**

`Engines`  
**List** of **Engines**

`RCS`  
**List** of **RCS**

`Sensors`  
**List** of **Sensors**

`Elements`  
**List** of **Elements** that comprise the current vessel.

`DockingPorts`  
list of DockingPorts \<DockingPort\>

#### File System Lists

These generate **lists** about the files in the system:

`Files`  
**List** the items, both files and subdirectories, on the current Volume at the current directory (you have to use the `cd("dir")` command to change directories first if you want to get a list of files under some other location.) (note below) The list contains items of type **VolumeItem**

`Volumes`  
**List** all the **volumes** that exist.

Note

`LIST FILES.` is the default if you give the `LIST` command no parameters.

Examples:

``` kerboscript
LIST.  // Prints the list of files (and subdirectories) on current volume.
LIST FILES.  // Does the same exact thing, but more explicitly.
LIST VOLUMES. // which volumes can be seen by this CPU?
LIST FILES IN fileList. // fileList is now a LIST() containing :struct:`VolumeItem` structures.
```

The file structures returned by `LIST FILES IN fileList.` are documented **on a separate page**. The file list contains both actual files and subdirectories under the current directory level. You can use the **VolumeItem:IsFile** suffix on each element to find out if it’s a file or a subdirectory. If it is a file rather than a subdirectory, then it will also have all the suffixes of **VolumeFile** on it.

Here are some more examples:

``` kerboscript
// Prints the list of all
// Celestial bodies in the system.
LIST BODIES.

// Puts the list of bodies into a variable.
LIST BODIES IN bodList.
// Iterate over everything in the list:
SET totMass to 0.
FOR bod in bodList {
    SET totMass to totMass + bod:MASS.
}.
PRINT "The mass of the whole solar system is " + totMass.

// Adds variable foo that contains a list of
// resources for my current vessel
LIST RESOURCES IN foo.
FOR res IN foo {
    PRINT res:NAME. // Will print the name of every
                    // resource in the vessel
}.
```


## Querying a vessel’s parts

This is a quick list to get the idea across fast. The actual details of the meaning of these things is complex enough to warrant **its own topic**.

To get the parts of a vessel (such as your current vessel, called SHIP), you can do the following things:

These are equivalent. They get the full list of all the parts:

``` kerboscript
LIST PARTS IN MyPartList.
SET MyPartlist TO SHIP:PARTS.
```

This gets all the parts that have the name given, as either a nametag (Part:TAG), a title (Part:TITLE), or a name, (Part:NAME):

``` kerboscript
SET MyPartList to SHIP:PARTSDUBBED("something").
```

These are other ways to get parts that are more specific about what exact nomenclature system is being used:

``` kerboscript
SET MyPartList to SHIP:PARTSTAGGED("something"). // only gets parts with Part:TAG = "something".
SET MyPartList to SHIP:PARTSTITLED("something"). // only gets parts with Part:TITLE = "something".
SET MyPartList to SHIP:PARTSNAMED("something"). // only gets parts with Part:NAME = "something".
```

This gets all the PartModules on a ship that have the same module name:

``` kerboscript
SET MyModList to SHIP:MODULESNAMED("something").
```

This gets all the parts that have been defined to have some sort of activity occur from a particular action group:

``` kerboscript
SET MyPartList to SHIP:PARTSINGROUP( AG1 ). // all the parts in action group 1.
```

This gets all the modules that have been defined to have some sort of activity occur from a particular action group:

``` kerboscript
SET MyModList to SHIP:MODULESINGROUP( AG1 ). // all the parts in action group 1.
```

This gets the primary root part of a vessel (the command core that you placed FIRST when building the ship in the VAB or SPH):

``` kerboscript
SET firstPart to SHIP:ROOTPART.
```

This lets you query all the parts that are immediate children of the current part in the tree:

``` kerboscript
SET firstPart to SHIP:ROOTPART.
FOR P IN firstPart:CHILDREN {
  print "The root part as an immediately attached part called " + P:NAME.
}.
```

You could keep walking down the tree this way, or go upward with PARENT and HASPARENT:

TODO - **NEED TO MAKE A GOOD EXAMPLE OF WALKING THE PARTS TREE HERE WITH RECURSION ONCE THE SYNTAX IS NAILED DOWN FOR THAT.**

``` kerboscript
IF thisPart:HASPARENT {
  print "This part's parent part is "+ thisPart:PARENT:NAME.
}.
```


## File I/O

For information about where files are kept and how to deal with volumes see the **Volumes** page in the general topics section of this documentation.

- **Understanding directories**

- **Paths**

  - **Absolute paths**

  - **Current directory**

  - **Relative paths**

  - **Paths and bareword arguments**

  - **Other data types as paths**

  - **path(pathString)**

  - **scriptpath()**

- **Volumes**

  - **volume(volumeIdOrName)**

  - **SWITCH TO Volume\|volumeId\|volumeName.**

- **Files and directories**

  - **LIST**

  - **CD(PATH)**

  - **COPYPATH(FROMPATH, TOPATH)**

  - **MOVEPATH(FROMPATH, TOPATH)**

  - **DELETEPATH(PATH)**

  - **EXISTS(PATH)**

  - **CREATE(PATH)**

  - **CREATEDIR(PATH)**

  - **OPEN(PATH)**

- **JSON**

  - **WRITEJSON(OBJECT, PATH)**

  - **READJSON(PATH)**

- **Miscellaneous**

  - **Running Scripts**

  - **LOG TEXT TO PATH**

  - **COMPILE PROGRAM (TO COMPILEDPROGRAM)**

  - **EDIT PATH**

### **Understanding directories**

kOS, just as real life filesystems, has the ability to group files into directories. Directories can contain other directories, which can result in a tree-like structure.

Directories, contrary to files, do not take up space on the volume. That means you can have as many directories on your volume as you want.

### **Paths**

kOS uses strings of a specific format as a way of describing the location of files and directories. We will call them path strings or simply - paths. They will look familiar to users of most real operating systems. On Windows for example you might have seen something like this:

``` kerboscript
C:\Program Files\Some Directory\SomeFile.exe
```

Linux users are probably more familiar with paths that look like this:

``` kerboscript
/home/user/somefile
```

kOS’s paths are quite similar, this is how a full path string might look like:

``` kerboscript
0:/lib/launch/base.ks
```

There are two types of paths in kOS. Absolute paths explicitly state all data needed to locate an item. Relative paths describe the location of an item relative to the current directory or current volume.

Warning

**Limitations on file names**

On case-sensitive filesystems typically found on Linux and Mac, you should name entirely with lowercase-only filenames or the system may fail to find them when you try to access the path.

#### **Absolute paths**

Absolute paths have the following format:

``` kerboscript
volumeIdOrName:[/directory/subdirectory/...]/filename
```

The first slash immediately after the colon is optional.

Examples of valid absolute paths:

``` kerboscript
0:flight_data/data.json
secondcpu: // refers to the root directory of a volume
1:/boot.ks
```

You can use a special two-dot directory name - .. - to denote the parent of a given directory. In the following example the two paths refer to the same file:

``` kerboscript
0:/directory/subdirectory/../file
0:/directory/file
```

A path that points to the parent of the root directory of a volume is considered invalid. Those paths are all invalid:

``` kerboscript
0:..
0:/../..
0:/directory/../..
```

#### **Current directory**

To facilitate the way you interact with volumes, directories and files kOS has a concept of current directory. That means you can make a certain directory a default one and kOS will look for files you pass on to kOS commands in that directory. Let’s say for example that you’re testing a script located on the Archive volume in the launch_scripts directory. Normally every time you’d like to do something with it (edit it, run it, copy it etc) you’d have to tell kOS exactly where that file is. That could be troublesome, especially when it would have to be done multiple times.

Instead you can change your current directory using `cd(path)` (as in change directory) command and then refer to all the files and directories you need by using their relative paths (read more below).

You can always print out the current directory’s path like this:

``` kerboscript
PRINT PATH().
```

Remember that you can print the contents of the current directory using the `LIST` command (which is a shortcut for `LIST FILES`).

#### **Relative paths**

Relative paths are the second way you can create paths. Those paths are transformed by kOS into absolute paths by adding them to the current directory.

Let’s say that you’ve changed your current directory to `0:/scripts`. If you pass `launch.ks` path to any command kOS will add it to current directory and create an absolute path this way:

``` kerboscript
CD("0:/scripts").
DELETEPATH("launch.ks"). // this will remove 0:/scripts/launch.ks
COPYPATH("../launch.ks", ""). // this will copy 0:/launch.ks to 0:/scripts/launch.ks
```

As you can see above an empty relative path results in a path pointing to the current directory.

If a relative path starts with `/` kOS will only take the current directory’s volume and add it to the relative path:

``` kerboscript
CD("0:/scripts").
COPYPATH("/launch.ks", "launch_scripts"). // will copy 0:/launch.ks to 0:/scripts/launch_scripts
```

#### **Paths and bareword arguments**

Warning

kOS has historically always allowed you to omit quotes for file names in certain cases. Although it is still possible (explanation below) we recommend against it now. kOS 1.0 has introduced directory support and as a result the number of cases in which omitting quotes would be fine is less than before. Paths like `../file` make things very confusing to the kOS parser because kerboscript uses a dot to denote the end of an expression. If you’re used to skipping quotes you might find that now you will often have to add them to make the path understandable to kOS. The only case in which you can reliably omit quotes is when you want to use simple, relative paths: `RUN script.`, `CD(dir.ext)`.

Any of the commands below which use path arguments follow these rules:

- A path may be an expression which evaluates to a string.

- A path may also be an undefined identifier which does not match a variable name, in which case the bare word name of the identifier will be used as the path. If the identifier does match a variable name, then it will be evaluated as an expression and the variable’s contents will be used as the path.

- A bareword path may contain file extensions with dots, provided it does not end in a dot.

- Bareword filenames containing any characters other than A-Z, 0-9, underscore, and the period extension separator (‘.’), can only be referred to using a string expression (with quotes), and cannot be used as a bareword expression (without quotes). This makes it impossible to construct valid kOS paths that contain slashes using bareword paths - you will need to use quotes.

- If your filesystem is case-sensitive (Linux and sometimes Mac OSX, or even Windows if using some kinds of remote network drives), then bareword filenames will only work properly on filenames that are all lowercase. If you try to use a file with capital letters in the name on these systems, you will only be able to do so by quoting it.

Putting the above rules together, you can create paths in any of the following ways:

``` kerboscript
COPYPATH(myfilename, "1:"). // This is an example of a bareword filename.
COPYPATH("myfilename", "1:"). // This is an example of an EXPRESSION filename.
COPYPATH(myfilename.ks, "1:"). // This is an example of a bareword filename.
COPYPATH(myfilename.txt, "1:"). // This is an example of a bareword filename.
COPYPATH("myfilename.ks", "1:"). // This is an example of an EXPRESSION filename
SET str TO "myfile" + "name" + ".ks".
COPYPATH(str, "1:"). // This is an example of an EXPRESSION filename
COPYPATH("myfile" + "name" + ".ks", "1:"). // This is an example of an EXPRESSION filename
```

#### **Other data types as paths**

Whenever kOS expects a path string as an argument you can actually pass one of the following data types instead:

- **Path**

- **Volume** - will use volume’s root path

- **VolumeFile** - will use file’s path

- **VolumeDirectory** - will use directory’s path

#### **path(pathString)**

Will create a **Path** structure representing the given path string. You can omit the argument to create a **Path** for the current directory.

#### **scriptpath()**

Will return a **Path** structure representing the path to the currently running script.

### **Volumes**

#### **volume(volumeIdOrName)**

Will return a **Volume** structure representing the volume with a given id or name. You can omit the argument to create a **Volume** for the current volume.

#### **SWITCH TO Volume\|volumeId\|volumeName.**

Changes the current directory to the root directory of the specified volume. Volumes can be referenced by instances of **Volume**, their ID numbers or their names if they’ve been given one. Understanding how **volumes work** is important to understanding this command.

Example:

``` kerboscript
SWITCH TO 0.                          // Switch to volume 0.
SET VOLUME(1):NAME TO "AwesomeDisk".  // Name volume 1 as AwesomeDisk.
SWITCH TO "AwesomeDisk".              // Switch to volume 1.
PRINT VOLUME(1):NAME.                 // Prints "AwesomeDisk".
```

### **Files and directories**

Warning

Changed in version 1.0.0: **COPY, RENAME and DELETE are now deprecated**

Previously you could use the aforementioned commands to manipulate files. Currently using them will result in a deprecation message being shown. After subdirectories were introduced in kOS 1.0 it was necessary to add more flexible commands that could deal with both files and directories. The old syntax was not designed with directories in mind. It would also make it difficult for the kOS parser to properly handle paths.

Please update your scripts to use the new commands: **movepath(frompath, topath)**, **copypath(frompath, topath)** and **deletepath(path)**. **runpath(path)**.

#### **LIST**

Shows a printed list of the files and subdirectories in the current working directory.

This is actually a shorthand for the longer `LIST FILES` command.

To get the files into a **LIST** structure you can read in a script (rather than just printed to the screen), use the **list files in …** command.

#### **CD(PATH)**

Changes the current directory to the one pointed to by the `PATH` argument. This command will fail if the path is invalid or does not point to an existing directory.

#### **COPYPATH(FROMPATH, TOPATH)**

Copies the file or directory pointed to by `FROMPATH` to the location pointed to `TOPATH`. Depending on what kind of items both paths point to the exact behaviour of this command will differ:

1.  `FROMPATH` points to a file

    - `TOPATH` points to a directory

      The file from `FROMPATH` will be copied to the directory.

    - `TOPATH` points to a file

      Contents of the file pointed to by `FROMPATH` will overwrite the contents of the file pointed to by `TOPATH`.

    - `TOPATH` points to a non-existing path

      New file will be created at `TOPATH`, along with any parent directories if necessary. Its contents will be set to the contents of the file pointed to by `FROMPATH`.

2.  `FROMPATH` points to a directory

    If `FROMPATH` points to a directory kOS will copy recursively all contents of that directory to the target location.

    - `TOPATH` points to a directory

      The directory from `FROMPATH` will be copied inside the directory pointed to by `TOPATH`.

    - `TOPATH` points to a file

      The command will fail.

    - `TOPATH` points to a non-existing path

      New directory will be created at `TOPATH`, along with any parent directories if necessary. Its contents will be set to the contents of the directory pointed to by `FROMPATH`.

3.  `FROMPATH` points to a non-existing path

    The command will fail.

#### **MOVEPATH(FROMPATH, TOPATH)**

Moves the file or directory pointed to by `FROMPATH` to the location pointed to `TOPATH`. Depending on what kind of items both paths point to the exact behaviour of this command will differ, see `COPYPATH` above.

#### **DELETEPATH(PATH)**

Deleted the file or directory pointed to by `FROMPATH`. Directories are removed along with all the items they contain.

#### **EXISTS(PATH)**

Returns true if there exists a file or a directory under the given path, otherwise returns false. Also see **Volume:EXISTS**.

#### **CREATE(PATH)**

Creates a file under the given path. Will create parent directories if needed. It will fail if a file or a directory already exists under the given path. Also see **Volume:CREATE**.

#### **CREATEDIR(PATH)**

Creates a directory under the given path. Will create parent directories if needed. It will fail if a file or a directory already exists under the given path. Also see **Volume:CREATEDIR**.

#### **OPEN(PATH)**

Will return a **VolumeFile** or **VolumeDirectory** representing the item pointed to by `PATH`. It will return a **Boolean** false if there’s nothing present under the given path. Also see **Volume:OPEN**.

### **JSON**

#### **WRITEJSON(OBJECT, PATH)**

Serializes the given object to JSON format and saves it under the given path.

Go to **Serialization page** to read more about serialization.

Usage example:

``` kerboscript
SET L TO LEXICON().
SET NESTED TO QUEUE().

L:ADD("key1", "value1").
L:ADD("key2", NESTED).

NESTED:PUSH("nestedvalue").

WRITEJSON(L, "output.json").
```

#### **READJSON(PATH)**

Reads the contents of a file previously created using `WRITEJSON` and deserializes them.

Go to **Serialization page** to read more about serialization.

Example:

``` kerboscript
SET L TO READJSON("output.json").
PRINT L["key1"].
```

### **Miscellaneous**

#### **Running Scripts**

You may run saved script files using the various **Run Command**.

Examples:

``` kerboscript
RUNPATH("filename", arg1, arg2).
RUN filename(arg1, arg2).
```

The topic of the `RUNPATH` and `RUN` commands is complex enough to warrant its own separate **Run Command Page**. Consult that page for the full details of how these commands work.

#### **LOG TEXT TO PATH**

Logs the selected text to a file. Can print strings, or the result of an expression.

##### Arguments

- argument 1: Value you would like to log.

- argument 2: Path pointing to the file to log into.

Example:

``` kerboscript
LOG "Hello" to mylog.txt.    // logs to "mylog.txt".
LOG 4+1 to "mylog" .         // logs to "mylog.ks" because .ks is the default extension.
LOG "4 times 8 is: " + (4*8) to mylog.   // logs to mylog.ks because .ks is the default extension.
```

#### **COMPILE PROGRAM (TO COMPILEDPROGRAM)**

**(experimental)**

Arguments:

> argument 1  
> Path to the source file.
>
> argument 2  
> Path to the destination file. If the optional argument 2 is missing, it will assume it’s the same as argument 1, but with a file extension changed to `*.ksm`.

Pre-compiles a script into an **Kerboscript ML Executable image** that can be used instead of executing the program script directly.

The RUN, RUNPATH, or RUNONCEPATH commands (mentioned elsewhere on this page) can work with either \*.ks script files or \*.ksm compiled files.

The full details of this process are long and complex enough to be placed on a separate page.

Please see **the details of the Kerboscript ML Executable**.

#### **EDIT PATH**

Arguments:

> argument 1  
> Path of the file for editing.

Edits or creates a program file described by filename `PATH`. If the file referred to by `PATH` already exists, then it will open that file in the built-in editor. If the file referred to by `PATH` does not already exist, then this command will create it from scratch and let you start editing it.

It is important to type the command using the filename’s `.ks` extension when using this command to create a new file. (Don’t omit it like you sometimes can in other places in kOS). The logic to automatically assume the `.ks` extension when the filename has no extension only works when kOS can find an existing file by doing so. If you are creating a brand new file from scratch with the `EDIT` command, and leave off the `.ks` extension, you will get a file created just like you described it (without the extension).

Note

The Edit feature was lost in version 0.11 but is back again after version 0.12.2 under a new guise. The best way to edit code is still to use a text editor external to KSP. The on-the-fly editor that this command invokes is still useful however for exploratory test editing and playing around, or for editing a file on a remote probe’s local volume (which isn’t stored as a normal file on your hard drive like files in the archive are, so it can’t be edited with an external text editor program).

Example:

``` kerboscript
EDIT filename.       // edits filename.ks
EDIT filename.ks.    // edits filename.ks
EDIT "filename.ks".  // edits filename.ks
EDIT "filename".     // edits filename.ks
EDIT "filename.txt". // edits filename.txt
```


## Terminal and game environment

CLEARSCREEN  
Clears the screen and places the cursor at the top left:

``` kerboscript
CLEARSCREEN.
```

<!-- -->

PRINT  
Prints the selected text to the screen. Can print strings, or the result of an expression:

``` kerboscript
PRINT "Hello".
PRINT 4+1.
PRINT "4 times 8 is: " + (4*8).
```

<!-- -->

SET TERMINAL:WIDTH. GET TERMINAL:WIDTH  
Gets or sets the terminal’s width in characters. For more information see **terminal struct**.

<!-- -->

SET TERMINAL:HEIGHT. GET TERMINAL:HEIGHT  
Gets or sets the terminal’s height in characters. For more information see **terminal struct**.

<!-- -->

AT(col,line)  
Parameters  
- **col** – (integer) column starting with zero (left)

- **line** – (integer) line starting with zero (top)

Used in combination with **PRINT**. Prints the selected text to the screen at specified location. Can print strings, or the result of an expression:

``` kerboscript
PRINT "Hello" AT(0,10).
PRINT 4+1 AT(0,10).
PRINT "4 times 8 is: " + (4*8) AT(0,10).
```

<!-- -->

MAPVIEW  
Access  
Get/Set

Type  
boolean

A variable that controls or queries whether or not the game is in map view:

``` kerboscript
IF MAPVIEW {
    PRINT "You are looking at the map.".
} ELSE {
    PRINT "You are looking at the flight view.".
}.
```

You can switch between map and flight views by setting this variable:

``` kerboscript
SET MAPVIEW TO TRUE.  // to map view
SET MAPVIEW TO FALSE. // to flight view
```

<!-- -->

REBOOT  
Stops the script here, and reboots the kOS module.

<!-- -->

SHUTDOWN  
Stops the script here, and causes kOS module to turn the power off.

### GUI display tools

VECDRAW  
See VECDRAWARGS, below

<!-- -->

VECDRAWARGS  
You can **draw visual vectors on the screen** in kOS to help debugging or to help show the player information. The full description can be found on the **Vecdraw Page**.

Note: Very large Vecdraws (for example if you try to draw a vector pointing from your ship to another planet) might not get drawn at all in the flight view, and only show up in the map view. A longer explanation as to why is on the **Vecdraw Page**.

<!-- -->

HUDTEXT  
You can make text messages appear on the heads-up display, in the same way that the in-game stock messages appear, by calling the HUDTEXT function, as follows:

``` kerboscript
HUDTEXT( string Message,
         integer delaySeconds,
         integer style,
         integer size,
         RGBA colour,
         boolean doEcho).
```

Message  
The message to show to the user on screen

delaySeconds  
How long to make the message remain onscreen before it goes away. If another message is drawn while an old message is still displaying, both messages remain, the new message scrolls up the old message.

style  
Where to show the message on the screen: - 1 = upper left - 2 = upper center - 3 = upper right - 4 = lower center Note that all these locations have their own defined slightly different fonts and default sizes, enforced by the stock KSP game.

size  
A number describing the font point size: NOTE that the actual size varies depending on which of the above styles you’re using. Some of the locations have a magnifying factor attached to their fonts.

colour  
The colour to show the text in, using **one of the built-in colour names or the RGB constructor to make one up**

doEcho  
If true, then the message is also echoed to the terminal as “HUD: message”.

Examples:

``` kerboscript
HUDTEXT("Warning: Vertical Speed too High", 5, 2, 15, red, false).
HUDTEXT("docking mode begun", 8, 1, 12, rgb(1,1,0.5), false).
```


## Serialization

kOS has the ability to transform certain data structures into a format that can be stored in a file or in memory and later reconstruct those objects without any data loss. In computer science this is usually called *serialization*.

Take for example a slightly complicated data structure - a list that contains other lists. In kOS it would be created like so: LIST(LIST(1,2,3), LIST(4,5)). This is a complex structure that isn’t easy for a kOS developer to store in a file. This is where kOS’s serialization comes in.

There’s no need for you to understand how it works internally. This pages exist primarily to explain two most important things about serialization:

1.  **Only certain types of objects can be serialized.** If a type is serializable then that fact is explicitly mentioned in the type’s documentation with a note like this one:

Note

This type is serializable.

All collection types (**List**, **Lexicon** etc.) are serializable. They can contain other serializable types or primitives (numbers, string, booleans) and still be serializable.

2\. Currently there are 2 functionalities within kOS that use serialization. The first are **WRITEJSON AND READJSON** commands. They allow to transform data structures into JSON objects and store them in a file. The other functionality is **Communication**. It serializes messages currently stored on message queues to ConfigNode (KSP data format) and adds them to KSP save files.

It is **important** to remember that any data that you supply to **WRITEJSON(OBJECT, PATH)** and **Connection:SENDMESSAGE** must be serializable.


## Communication

kOS allows you to write scripts that communicate with scripts running on other processors within the same vessel (inter-processor communication) or on other vessels (inter-vessel communication).

### Limitations

While you are able to send messages to vessels that are unloaded, the receiving vessel must be loaded in order to use and reply to the message. This is because kOS is unable to run on an unloaded vessel. The loaded status of a vessel depends on proximity to the active vessel (usually a sphere a couple of kilometers in radius) as well as current situation (landed, orbit, suborbit, etc). For more information about how vessels are loaded, check the **loaddistance** documentation page. In order to have the receiving vessel reply when unloaded, it will need to be set to the **KUNIVERSE:ACTIVEVESSEL** or the load distance needs to be adjusted.

### Messages

The basic unit of data that is sent between two entities (CPUs or vessels) is called a **Message**. Messages can contain any primitive (scalars, strings, booleans) data types as well as any **serializable** types. This allows for a lot of flexibility. It is up to you as a script author to decide what those messages will need to contain in order to achieve a specific task.

kOS will automatically add 3 values to every message that is sent: **Message:SENTAT**, **Message:RECEIVEDAT** and **Message:SENDER**. The original data that the sender has sent can be accessed using **Message:CONTENT**.

### Message queues

Whenever a message is received by a CPU or a vessel it is added to its **MessageQueue**. Message queues store messages in order they were received in and allow the recipient to read them in the same order.

**It is important to understand that every CPU has its own message queue, but also every vessel as a whole has its own queue**. A vessel that has 2 processors has 3 message queues in total: one for each of the CPUs and one for the vessel. Why does the vessel has its own, separate queue? Well, if it hadn’t then you as a sender would have to know the names of processors on board the target vessel in order to send the message to a specific CPU. That would complicate the whole process - you would have to store those names for every vessel you plan on contacting in the future. When every vessel has a separate queue the sender doesn’t have to worry about how that message will be handled by the recipient. It also allows you to easily differentiate between messages coming from other CPUs on board the same vessel and messages coming from other vessels. The downside is of course that in certain complex cases it might be necessary for a CPU to operate on two message queues - its own and vessel’s.

There is one major difference in how CPU and vessel queues are handled. **Messages on vessel queues are persisted when changing scenes in KSP while messages on CPU queues are not**. This difference stems from the fact that when you’re switching from one vessel to another that is further than 2.5km away KSP actually saves the game, constructs a new scene and loads the game from that previously created save file. If messages hadn’t been added to the save file they would be lost and any kind of long distance inter-vessel communication would be impossible. Obviously in the case of inter-processor communication all processors are part of the same vessel. No scene changes are required and hence no need to persist messages.

### Connections

**Connection** structure represents your ability to communicate with a processor or a vessel. Whenever you want to send a message you need to obtain a connection first.

### Inter-vessel communication

First we’ll have a look at the scenario where we want to send messages between two processors on different vessels. As the first step we must obtain the **Vessel** structure associated with the target vessel. We can do that using:

``` kerboscript
SET V TO VESSEL("vesselname").
```

#### Sending messages

Once we have a **Vessel** structure associated with the vessel we want to send the message to we can easily obtain a **Connection** to that vessel using **Vessel:CONNECTION**. Next we’re going to send a message using **Connection:SENDMESSAGE**. This is an example of how the whole thing could look:

``` kerboscript
SET MESSAGE TO "HELLO". // can be any serializable value or a primitive
SET C TO VESSEL("probe"):CONNECTION.
PRINT "Delay is " + C:DELAY + " seconds".
IF C:SENDMESSAGE(MESSAGE) {
  PRINT "Message sent!".
}
```

#### Receiving messages

We now switch to the second vessel (in the example above it was named “probe.”). It should have a message in its message queue. To access the queue from the current processor we use the **SHIP:MESSAGES** suffix:

``` kerboscript
WHEN NOT SHIP:MESSAGES:EMPTY {
  SET RECEIVED TO SHIP:MESSAGES:POP.
  PRINT "Sent by " + RECEIVED:SENDER:NAME + " at " + RECEIVED:SENTAT.
  PRINT RECEIVED:CONTENT.
}
```

### Inter-processor communication

This will be very similar to how inter-vessel communication was done. As the first step we must obtain the **kOSProcessor** structure associated with the target CPU.

#### Accessing processors

The easiest way of accessing the processor’s **kOSProcessor** structure (as long as your CPUs have their **name tags** set) is to use the following function:

PROCESSOR(volumeOrNameTag)  
Parameters  
- **volumeOrNameTag** – (**Volume** \| String) can be either an instance of **Volume** or a string

Depending on the type of the parameter value will either return the processor associated with the given **Volume** or the processor with the given name tag.

A list of all processors can be obtained using the **List** command:

``` kerboscript
LIST PROCESSORS IN ALL_PROCESSORS.
PRINT ALL_PROCESSORS[0]:NAME.
```

Finally, processors can be accessed directly, like other **parts and modules**:

``` kerboscript
PRINT SHIP:MODULESNAMED("kOSProcessor")[0]:VOLUME:NAME.
```

#### Sending and receiving messages

Then we can use **kOSProcessor:CONNECTION** to get the connection to that processor. This is how sender’s code could look like:

``` kerboscript
SET MESSAGE TO "undock". // can be any serializable value or a primitive
SET P TO PROCESSOR("probe").
IF P:CONNECTION:SENDMESSAGE(MESSAGE) {
  PRINT "Message sent!".
}
```

The receiving CPU will use **CORE:MESSAGES** to access its message queue:

``` kerboscript
WAIT UNTIL NOT CORE:MESSAGES:EMPTY. // make sure we've received something
SET RECEIVED TO CORE:MESSAGES:POP.
IF RECEIVED:CONTENT = "undock" {
  PRINT "Undocking!!!".
  UNDOCK().
} ELSE {
  PRINT "Unexpected message: " + RECEIVED:CONTENT.
}
```

### Connectivity Managers

Note

New in version v1.0.2: The concept of selectable connectivity managers was added after KSP introduced a stock communications system (CommNet). kOS was updated to support both CommNet and RemoteTech. Other mods may be supported or provide their own support in the future.

kOS can implement communications over a variaty of connectivity configurations. We refer to these options as “Connectivity Managers.” You can slect the active manager from the **kOS section of KSP’s Difficulty Settings**. If the currently selected manager no longer is available, or if a new manager becomes available, you will be prompted with a dialog box to select the manager you want to use.

Connectivity Managers  
By default kOS supports the following list of managers. If a manager is not currently available (because the required mod isn’t installed, or the system is disabled in the settings) it will not be shown in lists of available managers.

PermitAllConnectivityManager  
This manager will permit all connectivity at all times. Connections between vessels, home, and control always show as being connected. This is the equivalent of setting `CONFIG:RT` to `False` under the former system. It is possible kOS will be unable to use all features if this manager is selected while communication limitations are enforced by another mod or a setting.

CommNetConnectivityManager  
This manager will use KSP’s stock CommNet implementation to monitor connections. It will only be available if CommNet is enabled in the KSP difficulty settings.

Note

**Active Vessel**: CommNet has limitations on updating connections for vessels which are not the active vessel. The best way to ensure that a connection is updated is to include one of the kinds of antenna that can act as a relay on one or both of the vessels.

Note

**Debris Vessel**: To save on computer load, CommNet cuts all “debris” vessels out of the system when loading the scene and does not track them. Therefore any vessel that was of type “debris” when the scene was first loaded will be unable to have a connection, regardless of what antennas it may have on it, and regardless of whether you change its vessel type to something other than “debris” during the scene. The vessel type has to be something other than “debris” *at the moment the scene is first loaded* in order for it to be able to have CommNet connections. If you have a “debris” vessel that has no communication connections, you can change the vessel type from “debris” to something else, *and then go to the tracking station and come back*, then *that* can cause the vessel to have a connection again.

RemoteTechConnectivityManager  
This manager will use the RemoteTech mod to monitor connections. It will only be available if RemoteTech is installed. You can access more detailed information and methods using the **RemoteTech Addon**

Warning

Take care when configuring your game for connectivity. Enabling multiple systems at the same time may result in unexpected behaviors both for the game connectivity itself, and for kOS’s connectivity manager. kOS only supports selecting one connectivity manager at a time and you should ensure that only the corresponding in game connectivity system is enabled.

You can check communication status between vessels by checking the **Vessel:CONNECTION**. To monitor the status for home and control connections the following bound variables are available. This allows you to monitor the basic network status using a single unified system, regardless of which connectivity manager is selected.

HOMECONNECTION  
Returns a **Connection** representing the **CPU Vessel’s** communication line to a network “home” node. This home node may be the KSC ground station, or other ground stations added by the CommNet settings or RemoteTech. Functionally, this connection may be used to determine if the archive volume is accessible.

Warning

Attempting to send a message to the “home” connection will result in an error message. While this connection uses the same structure as when sending inter-vessel and inter-processor messages, message support is not included.

<!-- -->

CONTROLCONNECTION  
Returns a **Connection** representing the **CPU Vessel’s** communication line to a control source. This may be the same as the **HOMECONNECTION**, or it may represent a local crewed command pod, or it may represent a connection to a control station. When using the `CommNetConnectivityManager` this should show as connected whenever a vessel has partial manned control, or full control. Functionally this may be used to determine if terminal input is available, and what the potential signal delay may be for this input.

Warning

Attempting to send a message to the “control” connection will result in an error message. While this connection uses the same structure as when sending inter-vessel and inter-processor messages, message support is not included.


## Transferring resources

Resource transfer is an important part of many missions in Kerbal Space Program, whether you are gassing up a lander or refuelling a station. Because of this, we need a way to describe a resource transfer in script and monitor that transfer to be sure it was successful.

To accomplish all of this we have two new functions

``` kerboscript
SET transferFoo TO TRANSFER(resourceName, fromParts, toParts, amount).
SET transferBar TO TRANSFERALL(resourceName, fromParts, toParts).
```

TRANSFER will move the specified amount of a resource, where TRANSFERALL will move the resource until the source is empty or the destination is full. Both functions return a new **ResourceTransfer**.

### Resource

in all transfers, you must specify a resource by name (eg “oxidizer”, “LIQUIDFUEL”, etc). this term is not case sensitive.

### Source and Destination

In all transfers, you must specify a source and a destination, both of these need to be one of these three types:

- **Part**

- **List** of **Part**

- **Element**

### Examples

Building a list of **Element**, then transferring all of the oxidizer from one element to another:

``` kerboscript
LIST ELEMENTS IN elist.
SET foo TO TRANSFERALL("OXIDIZER", elist[0], elist[1]).
SET foo:ACTIVE to TRUE.
```

Finding two parts by index, then transferring all of the oxidizer from part 1 to part 2:

``` kerboscript
SET foo TO TRANSFERALL("OXIDIZER", SHIP:PARTS[0], SHIP:PARTS[1]).
SET foo:ACTIVE to TRUE.
```

Finding two lists of parts by tag, then transferring 100 units of liquidfuel:

``` kerboscript
SET sourceParts to SHIP:PARTSDUBBED("fooPart").
SET destinationParts to SHIP:PARTSDUBBED("barPart").
SET foo TO TRANSFER("liquidfuel", sourceParts, destinationParts, 100).
SET foo:ACTIVE to TRUE.
```
