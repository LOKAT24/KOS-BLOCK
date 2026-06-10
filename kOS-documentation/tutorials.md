# Tutorials

## Tutorials

If you prefer the tutorial style of explanation, please see the following examples that walk you through examples:

### Introductory

**Quick Start Tutorial**  
Walks you through the beginnings of making a beginner’s ship launcher script.

**Basic Explanation Tutorial**  
Covers basic commands of KOS.

### Intermediate

**Design Patterns Tutorial**  
Discusses some general aspects of kOS flow control and optimizations.

**PID Loop Tutorial**  
Starts with a basic proportional feedback loop and develops, in stages, a complete PID-loop to control the throttle of a simple rocket design.

**Execute Node script**  
ZiwKerman describes a generic “execute manuever node” script to be a one-size-fits-all solution to many situations in KSP. If you can make a manuever node for something, exenode will execute it.

**Display Bounds script**  
An example program showing how to read vessel and part bounding boxes to learn what the shape of the ship is. It also contains some rotation transformation of vectors, and some examples of drawing lines and vectors with VECDRAW.

**Creating Reusable GUI Elements**  
Creating and using a “TabWidget” to put a lot of functionality in a small amount of screenspace.

### External tutorials

Tutorials written by others, outside the main kOS docs.

**General tutorials**


## Quick Start Tutorial

This is a quick start guide for the **Kerbal Operating System** (**kOS**). It is intended for those who are just starting with using **kOS**. It does presume you have played **Kerbal Space Program** before and know the basics of how to fly a rocket under manual control. It does *NOT* assume you know a lot about computer programming, and it will walk you through some basic first steps.

Contents

- **First example: Hello World**

  - **Step 1: Start a new sandbox-mode game**

  - **Step 2: Make a vessel in the Vehicle Assembly Bay**

  - **Step 3: Put the vessel on the launchpad**

  - **Step 4: Invoke the terminal**

  - **Step 5: See what an interactive command is like**

  - **Step 6: Okay that’s great, but how can you make that happen in a program script instead?**

  - **Step 7: Okay, but where is this program?**

  - **Step 8: I don’t like the idea that the program is stored only on this vessel. Can’t I save it somewhere better? More permanent?**

- **Second Example: Doing something real**

  - **Step 1: Make a vessel**

  - **Step 2: Make the start of the script**

  - **Step 3: Make the script actually do something**

  - **Step 4: Make the script actually control steering**

  - **Step 5: Add staging logic**

  - **Step 6: Now to make it turn**

  - **Step 7: Putting it all together**

### **First example: Hello World**

In the grand tradition of programming tutorials, the first example will be how to make a script that does nothing more than print the words “Hello World” on the screen. The purpose of this example is to show where you should put the files, how to move them about, and how to get one to run on the vessel.

#### **Step 1: Start a new sandbox-mode game**

(You can use **kOS** in a career mode game, but it requires a part that you have to research which isn’t available at the start of the tech tree, so this example will just use sandbox mode to keep it simple.)

#### **Step 2: Make a vessel in the Vehicle Assembly Bay**

Make the vessel contain any unmanned command core, a few hundred units of battery power, a means of recharging the battery such as a solar panel array, and the “Comptronix CX-4181 Scriptable Control System”. (From this point onward the CX-4181 Scriptable Control System part will be referred to by the acronym “SCS”.) The SCS part is located in the parts bin under the “Control” tab (the same place where RCS thrusters and Torque Wheels are found.)

(image: ../\_images/SCS_parts_bin.png)

#### **Step 3: Put the vessel on the launchpad**

Put the vessel on the launchpad. For this first example it doesn’t matter if the vessel can actually liftoff or even has engines at all.

#### **Step 4: Invoke the terminal**

Right click for the SCS part on the vessel and then click the button that says “Open Terminal”.

Note that if the terminal is semi-transparent, this means it’s not currently selected. If you click on the terminal, then your keyboard input is directed to the terminal INSTEAD of to piloting. In other words if you type `W` `A` `S` `D`, you’ll actually get the word “wasd” to appear on the terminal, rather than the `W` `A` `S` `D` keys steering the ship. To switch back to manual control of the game instead of typing into the terminal, click outside the terminal window anywhere on the background of the screen.

#### **Step 5: See what an interactive command is like**

You should now see an old-school looking text terminal like the one shown below. Type the line:

``` kerboscript
CLEARSCREEN. PRINT "==HELLO WORLD==".
```

into the terminal (make sure to actually type the periods (“.”) as shown) and hit `ENTER`. Note that you can type it in uppercase or lowercase. **kOS** doesn’t care.

**(image: ../\_images/terminal_open_1.png)**

The terminal will respond by showing you this:

(image: ../\_images/terminal_open_2.png)

#### **Step 6: Okay that’s great, but how can you make that happen in a program script instead?**

Like so: Enter this command:

``` kerboscript
EDIT HELLO.
```

(Don’t forget the period (“.”). All commands in **kOS** are ended with a period. Again, you can type it in uppercase or lowercase. **kOS** doesn’t care.)

You should see an editor window appear, looking something like this (without the text inside because you’re starting a blank new file):

(image: ../\_images/editor.png)

Type this text into the window:

``` kerboscript
PRINT "=========================================".
PRINT "      HELLO WORLD".
PRINT "THIS IS THE FIRST SCRIPT I WROTE IN kOS.".
PRINT "=========================================".
```

Click “Save” then “Exit” in the editor pop-up window.

- *Side Note: The editor font* - Experienced programmers may have noticed that the editor’s font is proportional width rather than monospaced and that this is not ideal for programming work. You are right, but there is little that can be done about it for a variety of technical reasons that are too complex to go into right now.

Then on the main text terminal Enter:

``` kerboscript
RUN HELLO.
```

And you will see the program run, showing the text on the screen like so.

(image: ../\_images/hello_world1.png)

Note

You can also type `RUNPATH("hello")` instead of `RUN HELLO`. The commands are slightly different but should have the same effect. You can learn about the specific difference between them later **here**.

#### **Step 7: Okay, but where is this program?**

To see where the “HELLO” program has been saved, Issue the command `LIST FILES` like this:

``` kerboscript
LIST FILES.
```

(Note, that the default for the `LIST` command is to list `FILES`, so you can leave the word “FILES” off if you like.)

It should look like this, showing you the HELLO program you just wrote:

(image: ../\_images/hello_list.png)

This is a list of all the files on the currently selected VOLUME. By default, when you launch a new vessel, the currently selected VOLUME is called “1” and it’s the volume that’s stored on THAT SCS part that you are running all these commands in.

This is the local volume of that SCS part. Local volumes such at this tend to have very small limited storage, as you can see when you look at the space remaining in the list printout.

If you’re wondering where the file is stored *physically* on your computer, it’s represented by a section inside the persistence file for your saved game, as a piece of data associated with the SCS part. This is important because it means you can’t access the program from another vessel, and if this vessel ever crashes and the SCS part explodes, then you’ve lost the program.

#### **Step 8: I don’t like the idea that the program is stored only on this vessel. Can’t I save it somewhere better? More permanent?**

Yes. Yes you can.

There is another VOLUME that always exists called the *Archive*, which is also referred to as volume 0. (either name can be used in commands). The archive is conceptually stored somewhere back at Kerbin home base in the Space Center rather than on your vessel. It has infinite storage space, and does not disappear when your vessel is gone. ALSO, it actually exists across saved games - if you launch one saved game, put a new file in the Archive, and then later launch a different saved game, that file will be there in that game too.

To use the Archive, first we’ll have to introduce you to a new command, called `SWITCH TO`. The `SWITCH TO` command changes which VOLUME is the one that you are doing your work with.

To work with the archive, and create a second “hello world” file there, you issue these commands and see what they do:

``` kerboscript
SWITCH TO 0.
EDIT HELLO2. // Make a new file here that just says: PRINT "hi again".
LIST FILES.
RUN HELLO2.
SWITCH TO 1.
LIST FILES.
RUN HELLO.
```

*But where is it stored behind the scenes?* The archive is currently slightly violating the design of **KSP** mods that puts everything in the GameData folder. The kSP Archive is actually stored in the `Ships/Script` folder of your MAIN **KSP** home, not inside GameData.

If a file is stored inside the archive, it can actually be edited *by an external text editor of your choice* instead of using **kOS**’s in-game editor. This is usually a much better practice once you start doing more complex things with **kOS**. You can also make new files in the archive folder. Just make sure that all the files end with a `.ks` file name suffix or **kOS** won’t use them.

Further reading about files and volumes:

- **Volumes**

- **File Control**

- **VolumeFile structure**

##### Step 9: But can I make it boot automatically when I launch the vessel?

Yes. It is possible to create a boot file and have kOS automatically copy it to the vessel, then run it, when the vessel is first put on the launchpad. You don’t have to do so right now to follow this tutorial, but be aware that this feature exists and it’s one you will probably want to make use of eventually. It’s described in **more detail here**.

### **Second Example: Doing something real**

Okay that’s all basic setup stuff but you’re probably clamoring for a real example that actually does something nifty.

This example will show the crudest, most basic use of **kOS** just to get started. In this example we’ll make a program that will launch a vessel using progressively more and more complex checks. **kOS** can be used at any stage of a vessel’s flight - launching, circularizing, docking, landing,… and in fact launching is one of the simpler piloting tasks that you can do without much need of automation. Where **kOS** really shines is for writing scripts to do touchy sensitive tasks like landing or docking or hovering. These are the areas that can benefit from the faster reaction speed that a computer script can handle.

But in order to give you an example that you can start with from scratch, that’s easy to reload and retry from an initial point, we’ll use an example of launching.

#### **Step 1: Make a vessel**

This tutorial is designed to work with a very specific rocket design. You need to make the vessel you see here:

**(image: ../\_images/example_2_0.png)**

If you prefer, you can instead download the **.craft file here**

#### **Step 2: Make the start of the script**

Okay, so type the lines below in an external *text editor of your choice* (i.e. Notepad on Windows, or TextEdit on Mac, or whatever you fancy):

``` kerboscript
//hellolaunch

//First, we'll clear the terminal screen to make it look nice
CLEARSCREEN.

//This is our countdown loop, which cycles from 10 to 0
PRINT "Counting down:".
FROM {local countdown is 10.} UNTIL countdown = 0 STEP {SET countdown to countdown - 1.} DO {
    PRINT "..." + countdown.
    WAIT 1. // pauses the script here for 1 second.
}
```

See those things with the two slashes (“//”)? Those are comments in the Kerboscript language and they’re just ways to write things in the program that don’t do anything - they’re there for humans like you to read so you understand what’s going on. In these examples you never actually have to type in the things you see after the slashes. They’re there for your benefit when reading this document but you can leave them out if you wish.

Save the file in your `Ships/Script` folder of your **KSP** installation under the filename “hellolaunch.ks”. DO NOT save it anywhere under `GameData/kOS/`. Do NOT. According to the **KSP** standard, normally **KSP** mods should put their files in `GameData/[mod name]`, but **kOS** puts the archive outside the `GameData` folder because it represents content owned by you, the player, not content owned by the **kOS** mod.

By saving the file in `Ships/Script`, you have actually put it in your archive volume of **kOS**. **kOS** will see it there immediately without delay. You do not need to restart the game. If you do:

``` kerboscript
SWITCH TO 0.
LIST FILES.
```

after saving the file from your external text editor program, you will see a listing of your file “hellolaunch” right away. Okay, now copy it to your local drive and give it a try running it from there:

``` kerboscript
SWITCH TO 1.
COPYPATH("0:/HELLOLAUNCH", ""). // copies from 0 (archive) to current default location (local drive (1)).
RUN HELLOLAUNCH.
```

**(image: ../\_images/example_2_1.png)**

Okay so the program doesn’t actually DO anything yet other than just countdown from 10 to 0. A bit of a disappointment, but we haven’t written the rest of the program yet.

You’ll note that what you’ve done is switch to the local volume (1) and then copy the program from the archive (0) to the local volume (1) and then run it from the local volume. Technically you didn’t need to do this. You could have just run it directly from the archive. For those looking at the **KSP** game as a bit of a role-play experience, it makes sense to never run programs directly from the archive, and instead live with the limitation that software should be copied to the craft for it to be able to run it.

#### **Step 3: Make the script actually do something**

Okay now go back into your *text editor of choice* and append a few more lines to the hellolaunch.ks file so it now looks like this:

``` kerboscript
//hellolaunch

//First, we'll clear the terminal screen to make it look nice
CLEARSCREEN.

//Next, we'll lock our throttle to 100%.
LOCK THROTTLE TO 1.0.   // 1.0 is the max, 0.0 is idle.

//This is our countdown loop, which cycles from 10 to 0
PRINT "Counting down:".
FROM {local countdown is 10.} UNTIL countdown = 0 STEP {SET countdown to countdown - 1.} DO {
    PRINT "..." + countdown.
    WAIT 1. // pauses the script here for 1 second.
}

UNTIL SHIP:MAXTHRUST > 0 {
    WAIT 0.5. // pause half a second between stage attempts.
    PRINT "Stage activated.".
    STAGE. // same as hitting the spacebar.
}

WAIT UNTIL SHIP:ALTITUDE > 70000.

// NOTE that it is vital to not just let the script end right away
// here.  Once a kOS script just ends, it releases all the controls
// back to manual piloting so that you can fly the ship by hand again.
// If the program just ended here, then that would cause the throttle
// to turn back off again right away and nothing would happen.
```

Save this file to hellolaunch.ks again, and re-copy it to your vessel that should still be sitting on the launchpad, then run it, like so:

``` kerboscript
COPYPATH("0:/HELLOLAUNCH", "").
RUN HELLOLAUNCH. // You could also say RUNPATH("hellolaunch") here.
```

**(image: ../\_images/example_2_2.png)**

Hey! It does something now! It fires the first stage engine and launches!

But.. but wait… It doesn’t control the steering and it just lets it go where ever it will.

Most likely you had a crash with this script because it didn’t do anything to affect the steering at all, so it probably allowed the rocket to tilt over.

#### **Step 4: Make the script actually control steering**

So to fix that problem, let’s add steering control to the script.

The easy way to control steering is to use the `LOCK STEERING` command.

Once you have mastered the basics of **kOS**, you should go and read **the documentation on ship steering techniques**, but that’s a more advanced topic for later.

The way to use the `LOCK STEERING` command is to set it to a thing called a **Vector** or a **Direction**. There are several Directions built-in to **kOS**, one of which is called “UP”. “UP” is a Direction that always aims directly toward the sky (the center of the blue part of the navball).

So to steer always UP, just do this:

``` kerboscript
LOCK STEERING TO UP.
```

So if you just add this one line to your script, you’ll get something that should keep the craft aimed straight up and not let it tip over. Add the line just after the line that sets the THROTTLE, like so:

``` kerboscript
//hellolaunch

//First, we'll clear the terminal screen to make it look nice
CLEARSCREEN.

//Next, we'll lock our throttle to 100%.
LOCK THROTTLE TO 1.0.   // 1.0 is the max, 0.0 is idle.

//This is our countdown loop, which cycles from 10 to 0
PRINT "Counting down:".
FROM {local countdown is 10.} UNTIL countdown = 0 STEP {SET countdown to countdown - 1.} DO {
    PRINT "..." + countdown.
    WAIT 1. // pauses the script here for 1 second.
}

//This is the line we added
LOCK STEERING TO UP.

UNTIL SHIP:MAXTHRUST > 0 {
    WAIT 0.5. // pause half a second between stage attempts.
    PRINT "Stage activated.".
    STAGE. // same as hitting the spacebar.
}

WAIT UNTIL SHIP:ALTITUDE > 70000.

// NOTE that it is vital to not just let the script end right away
// here.  Once a kOS script just ends, it releases all the controls
// back to manual piloting so that you can fly the ship by hand again.
// If the program just ended here, then that would cause the throttle
// to turn back off again right away and nothing would happen.
```

Again, copy this and run it, like before. If your craft crashed in the previous step, which it probably did, then revert to the VAB and re-launch it.:

``` kerboscript
SWITCH TO 1. // should be the default already, but just in case.
COPYPATH("0:/HELLOLAUNCH", "").
RUN HELLOLAUNCH. // You could also say RUNPATH("hellolaunch") here.
```

**(image: ../\_images/example_2_3.png)**

Now you should see the same thing as before, but now your craft will stay pointed up.

*But wait - it only does the first stage and then it stops without doing the next stage? how do I fix that?*

#### **Step 5: Add staging logic**

The logic for how and when to stage can be an interesting and fun thing to write yourself. This example will keep it very simple, and this is the part where it’s important that you are using a vessel that only contains liquidfuel engines. If your vessel has some booster engines, then it would require a more sophisticated script to launch it correctly than this tutorial gives you.

To add the logic to check when to stage, we introduce a new concept called the WHEN trigger. To see full documentation on it when you finish the tutorial, look for it on the **Flow Control page**

The quick and dirty explanation is that a WHEN section is a short section of code that you set up to run LATER rather than right now. It creates a check in the background that will constantly look for some condition to occur, and when it happens, it interrupts whatever else the code is doing, and it will run the body of the WHEN code before continuing from where it left off in the main script.

There are some complex dangers with writing WHEN triggers that can cause **KSP** itself to hang or stutter if you are not careful, but explaining them is beyond the scope of this tutorial. But when you want to start using WHEN triggers yourself, you really should read the section on WHEN in the **Flow Control page** before you do so.

The WHEN trigger we are going to add to the launch script looks like this:

``` kerboscript
WHEN MAXTHRUST = 0 THEN {
    PRINT "Staging".
    STAGE.
    PRESERVE.
}.
```

It says, “Whenever the maximum thrust of our vehicle is zero, then activate the next stage.” The PRESERVE keyword says, “don’t stop checking this condition just because it’s been triggered once. It should still keep checking for it again in the future.” If this block of code is inserted into the script, then it will set up a constant background check that will always hit the next stage as soon as the current stage has no thrust. UNLIKE with all the previous edits this tutorial has asked you to make to the script, this time you’re going to be asked to delete something and replace it. The new WHEN section above should actually **REPLACE** the existing “UNTIL SHIP:MAXTHRUST \> 0” loop that you had before.

Now your script should look like this:

``` kerboscript
//hellolaunch

//First, we'll clear the terminal screen to make it look nice
CLEARSCREEN.

//Next, we'll lock our throttle to 100%.
LOCK THROTTLE TO 1.0.   // 1.0 is the max, 0.0 is idle.

//This is our countdown loop, which cycles from 10 to 0
PRINT "Counting down:".
FROM {local countdown is 10.} UNTIL countdown = 0 STEP {SET countdown to countdown - 1.} DO {
    PRINT "..." + countdown.
    WAIT 1. // pauses the script here for 1 second.
}

//This is a trigger that constantly checks to see if our thrust is zero.
//If it is, it will attempt to stage and then return to where the script
//left off. The PRESERVE keyword keeps the trigger active even after it
//has been triggered.
WHEN MAXTHRUST = 0 THEN {
    PRINT "Staging".
    STAGE.
    PRESERVE.
}.

LOCK STEERING TO UP.

WAIT UNTIL ALTITUDE > 70000.

// NOTE that it is vital to not just let the script end right away
// here.  Once a kOS script just ends, it releases all the controls
// back to manual piloting so that you can fly the ship by hand again.
// If the program just ended here, then that would cause the throttle
// to turn back off again right away and nothing would happen.
```

Again, relaunch the ship, copy the script as before, and run it again. This time you should see it activate your later upper stages correctly.

**(image: ../\_images/example_2_4.png)**

#### **Step 6: Now to make it turn**

*Okay that’s fine but it still just goes straight up! What about a gravity turn?*

Well, a true and proper gravity turn is a very complex bit of math that is best left as an exercise for the reader, given that the goal of **kOS** is to let you write your OWN autopilot, not to write it for you. But to give some basic examples of commands, lets just make a crude gravity turn approximation that simply flies the ship like a lot of new **KSP** pilots learn to do it for the first time:

- Fly straight up until your velocity is 100m/s.

- Pitch ten degrees towards the East.

- Continue to pitch 10 degrees down for each 100m/s of velocity.

To make this work, we introduce a new way to make a Direction, called the HEADING function. Whenever you call the function HEADING(a,b), it makes a Direction oriented as follows on the navball:

- Point at the compass heading A.

- Pitch up a number of degrees from the horizon = to B.

So for example, HEADING(45,10) would aim northeast, 10 degrees above the horizon. We can use this to easily set our orientation. For example:

``` kerboscript
//This locks our steering to due east, pitched 45 degrees above the horizon.
LOCK STEERING TO HEADING(90,45).
```

Instead of using WAIT UNTIL to pause the script and keep it from exiting, we can use an UNTIL loop to constantly perform actions until a certain condition is met. For example:

``` kerboscript
SET MYSTEER TO HEADING(90,90). //90 degrees east and pitched up 90 degrees (straight up)
LOCK STEERING TO MYSTEER. // from now on we'll be able to change steering by just assigning a new value to MYSTEER
UNTIL APOAPSIS > 100000 {
    SET MYSTEER TO HEADING(90,90). //90 degrees east and pitched up 90 degrees (straight up)
    PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16). // prints new number, rounded to the nearest integer.
    //We use the PRINT AT() command here to keep from printing the same thing over and
    //over on a new line every time the loop iterates. Instead, this will always print
    //the apoapsis at the same point on the screen.
}.
```

This loop will continue to execute all of its instructions until the apoapsis reaches 100km. Once the apoapsis is past 100km, the loop exits and the rest of the code continues.

We can combine this with IF statements in order to have one main loop that only executes certain chunks of its code under certain conditions. For example:

``` kerboscript
SET MYSTEER TO HEADING(90,90).
LOCK STEERING TO MYSTEER.
UNTIL SHIP:APOAPSIS > 100000 { //Remember, all altitudes will be in meters, not kilometers

    //For the initial ascent, we want our steering to be straight
    //up and rolled due east
    IF SHIP:VELOCITY:SURFACE:MAG < 100 {
        //This sets our steering 90 degrees up and yawed to the compass
        //heading of 90 degrees (east)
        SET MYSTEER TO HEADING(90,90).

    //Once we pass 100m/s, we want to pitch down ten degrees
    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 100 AND SHIP:VELOCITY:SURFACE:MAG < 200 {
        SET MYSTEER TO HEADING(90,80).
        PRINT "Pitching to 80 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).
    }.
}.
```

Each time this loop iterates, it will check the surface velocity. If the velocity is below 100m/s, it will continuously execute the first block of instructions. Once the velocity reaches 100m/s, it will stop executing the first block and start executing the second block, which will pitch the nose down to 80 degrees above the horizon.

Putting this into your script, it should look like this:

``` kerboscript
//hellolaunch

//First, we'll clear the terminal screen to make it look nice
CLEARSCREEN.

//Next, we'll lock our throttle to 100%.
LOCK THROTTLE TO 1.0.   // 1.0 is the max, 0.0 is idle.

//This is our countdown loop, which cycles from 10 to 0
PRINT "Counting down:".
FROM {local countdown is 10.} UNTIL countdown = 0 STEP {SET countdown to countdown - 1.} DO {
    PRINT "..." + countdown.
    WAIT 1. // pauses the script here for 1 second.
}

//This is a trigger that constantly checks to see if our thrust is zero.
//If it is, it will attempt to stage and then return to where the script
//left off. The PRESERVE keyword keeps the trigger active even after it
//has been triggered.
WHEN MAXTHRUST = 0 THEN {
    PRINT "Staging".
    STAGE.
    PRESERVE.
}.

//This will be our main control loop for the ascent. It will
//cycle through continuously until our apoapsis is greater
//than 100km. Each cycle, it will check each of the IF
//statements inside and perform them if their conditions
//are met
SET MYSTEER TO HEADING(90,90).
LOCK STEERING TO MYSTEER. // from now on we'll be able to change steering by just assigning a new value to MYSTEER
UNTIL SHIP:APOAPSIS > 100000 { //Remember, all altitudes will be in meters, not kilometers

    //For the initial ascent, we want our steering to be straight
    //up and rolled due east
    IF SHIP:VELOCITY:SURFACE:MAG < 100 {
        //This sets our steering 90 degrees up and yawed to the compass
        //heading of 90 degrees (east)
        SET MYSTEER TO HEADING(90,90).

    //Once we pass 100m/s, we want to pitch down ten degrees
    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 100 {
        SET MYSTEER TO HEADING(90,80).
        PRINT "Pitching to 80 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).
    }.
}.
```

Again, copy this into your script and run it. You should see your countdown occur, then it will launch. Once the ship passes 100m/s surface velocity, it will pitch down to 80 degrees and continuously print the apoapsis until the apoapsis reaches 100km, staging if necessary. The script will then end.

**(image: ../\_images/example_2_5.png)**

#### **Step 7: Putting it all together**

We now have every element of the script necessary to do a proper (albeit simple) gravity turn. We just need to extend it all the way through the ascent.

Adding additional IF statements inside our main loop will allow us to perform further actions based on our velocity. Each IF statement you see in the script below covers a 100m/s block of velocity, and will adjust the pitch 10 degrees farther down than the previous block.

You can see that with the AND statement, we can check multiple conditions and only execute that block when all of those conditions are true. We can carefully set up the conditions for each IF statement to allow a block of code to be executed no matter what our surface velocity is.

Copy this into your script and run it. It should take you nearly to orbit:

``` kerboscript
//hellolaunch

//First, we'll clear the terminal screen to make it look nice
CLEARSCREEN.

//Next, we'll lock our throttle to 100%.
LOCK THROTTLE TO 1.0.   // 1.0 is the max, 0.0 is idle.

//This is our countdown loop, which cycles from 10 to 0
PRINT "Counting down:".
FROM {local countdown is 10.} UNTIL countdown = 0 STEP {SET countdown to countdown - 1.} DO {
    PRINT "..." + countdown.
    WAIT 1. // pauses the script here for 1 second.
}

//This is a trigger that constantly checks to see if our thrust is zero.
//If it is, it will attempt to stage and then return to where the script
//left off. The PRESERVE keyword keeps the trigger active even after it
//has been triggered.
WHEN MAXTHRUST = 0 THEN {
    PRINT "Staging".
    STAGE.
    PRESERVE.
}.

//This will be our main control loop for the ascent. It will
//cycle through continuously until our apoapsis is greater
//than 100km. Each cycle, it will check each of the IF
//statements inside and perform them if their conditions
//are met
SET MYSTEER TO HEADING(90,90).
LOCK STEERING TO MYSTEER. // from now on we'll be able to change steering by just assigning a new value to MYSTEER
UNTIL SHIP:APOAPSIS > 100000 { //Remember, all altitudes will be in meters, not kilometers

    //For the initial ascent, we want our steering to be straight
    //up and rolled due east
    IF SHIP:VELOCITY:SURFACE:MAG < 100 {
        //This sets our steering 90 degrees up and yawed to the compass
        //heading of 90 degrees (east)
        SET MYSTEER TO HEADING(90,90).

    //Once we pass 100m/s, we want to pitch down ten degrees
    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 100 AND SHIP:VELOCITY:SURFACE:MAG < 200 {
        SET MYSTEER TO HEADING(90,80).
        PRINT "Pitching to 80 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    //Each successive IF statement checks to see if our velocity
    //is within a 100m/s block and adjusts our heading down another
    //ten degrees if so
    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 200 AND SHIP:VELOCITY:SURFACE:MAG < 300 {
        SET MYSTEER TO HEADING(90,70).
        PRINT "Pitching to 70 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 300 AND SHIP:VELOCITY:SURFACE:MAG < 400 {
        SET MYSTEER TO HEADING(90,60).
        PRINT "Pitching to 60 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 400 AND SHIP:VELOCITY:SURFACE:MAG < 500 {
        SET MYSTEER TO HEADING(90,50).
        PRINT "Pitching to 50 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 500 AND SHIP:VELOCITY:SURFACE:MAG < 600 {
        SET MYSTEER TO HEADING(90,40).
        PRINT "Pitching to 40 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 600 AND SHIP:VELOCITY:SURFACE:MAG < 700 {
        SET MYSTEER TO HEADING(90,30).
        PRINT "Pitching to 30 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 700 AND SHIP:VELOCITY:SURFACE:MAG < 800 {
        SET MYSTEER TO HEADING(90,11).
        PRINT "Pitching to 20 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    //Beyond 800m/s, we can keep facing towards 10 degrees above the horizon and wait
    //for the main loop to recognize that our apoapsis is above 100km
    } ELSE IF SHIP:VELOCITY:SURFACE:MAG >= 800 {
        SET MYSTEER TO HEADING(90,10).
        PRINT "Pitching to 10 degrees" AT(0,15).
        PRINT ROUND(SHIP:APOAPSIS,0) AT (0,16).

    }.

}.

PRINT "100km apoapsis reached, cutting throttle".

//At this point, our apoapsis is above 100km and our main loop has ended. Next
//we'll make sure our throttle is zero and that we're pointed prograde
LOCK THROTTLE TO 0.

//This sets the user's throttle setting to zero to prevent the throttle
//from returning to the position it was at before the script was run.
SET SHIP:CONTROL:PILOTMAINTHROTTLE TO 0.
```

And here is it in action:

**(image: ../\_images/example_2_6.png)**

And toward the end:

**(image: ../\_images/example_2_7.png)**

This script should, in principle, work to get you to the point of leaving the atmosphere. It will probably still fall back down, because this script makes no attempt to ensure that the craft is going fast enough to maintain the orbit.

As you can probably see, it would still have a long way to go before it would become a really GOOD launching autopilot. Think about the following features you could add yourself as you become more familiar with **kOS**:

- You could change the steering logic to make a more smooth gravity turn by constantly adjusting the pitch in the HEADING according to some math formula. The example shown here tends to create a “too high” launch that’s a bit inefficient. In addition, this method relies on velocity to determine pitch angle, which could result in some very firey launches for other ships with a higher TWR profile.

- This script just stupidly leaves the throttle at max the whole way. You could make it more sophisticated by adjusting the throttle as necessary to avoid velocities that result in high atmospheric heating.

- This script does not attempt to circularize. With some simple checks of the time to apoapsis and the orbital velocity, you can execute a burn that circularizes your orbit.

- With even more sophisticated checks, the script could be made to work with fancy staging methods like asparagus.

- Using the PRINT AT command, you can make fancier status readouts in the terminal window as the script runs.


## KOS and programming introduction

This tutorial is for people who are new to programming and want to start programming using KOS.

Contents

- **Accessing the KOS terminal**

  - **Making scripts in-game**

  - **Making scrips with an editor**

- **Print and set**

- **If statements**

- **if vs else if**

  - **Example 1, using else if**

  - **Example 2, only using if**

- **Until, lock and wait**

  - **Using until, lock and wait in an example**

  - **Wait until**

- **Lists and lexicons**

  - **Lexicons**

- **Functions**

  - **A working example of a function**

  - **A more complex function**

### **Accessing the KOS terminal**

To use KOS you need to have a KOS processor on your vessel, they can be found under the ‘control’ tab in the editor and are under the same tab as the RCS thrusters and the reaction wheels. Right clicking the KOS processor in the editor after adding it to your vessel shows a screen where you can tweak settings of the KOS processor.

There are two ways you can create KOS scripts: either you make them in game and edit them in game or you use a text editor.

#### **Making scripts in-game**

First we’ll look at making and editing scripts in-game. Put your vessel with KOS processor on the launchpad and right click the processor. Press the button that says ‘open terminal’ and click on the window that just popped up.

typing the following will create a file called ‘hello’, to enter the command press `ENTER` (don’t forget the period at the end):

``` kerboscript
edit hello.
```

you can now edit the file and make your script for the processor to execute, the other tutorials will show how you can make a working script. Keep in mind that files made in game dissapear after the vessel is gone. This happens because you locally made a file on the ship’s processor.

To run the file, type:

``` kerboscript
run hello.
```

#### **Making scrips with an editor**

To use a text editor instead go to your KSP folder and go to `Ships/Script/` and create an empty file and name it whatever you want (be cautious using spaces in filenames because this might mess stuff up, also, avoid using capital letters in .ks files if you are running Linux). Not sure where your KSP folder is? If you used steam to install KSP, go to your steam library and right click Kerbal Space Program in the list of games. Next click on `properties` and go to the `local files` tab. Finally, press on the `browse local files` button. (KSP doesn’t require you to use steam, you can copy the KSP folder from the Steam folder to your desktop so you can play without using Steam).

All KOS script files should end with `.ks`. An example of a valid KOS script file name would be:

`hello.ks`

Running files you made using text editors is a bit more complex than if you’d make a file in game. This is because when you make a script in game the script is locally stored on the ship. Files you made with a text editor are saved in the archive, can be accessed from different saved games and won’t be lost after the vessel is gone. You could compare it with ground control, which has infinite data storage and a spaceship which has limited space for data.

To access the archive type:

``` kerboscript
switch to 0.
```

To run `hello.ks` type the same as above:

``` kerboscript
run hello.
```

### **Print and set**

Before we can send ships to space we first need to know the basic features of KOS. Let’s begin with the `print` command. Type the following in your terminal and press `ENTER` to enter the piece of code. Keep in mind that **ALL** lines of code require a period at the end of the line, there are some exceptions but more about that later.

``` kerboscript
print "hello world".  // shows: hello world
```

See those two forward slashes? That means that a comment has been made, anything after the double slashes won’t be read by the script so you don’t have to worry about what it says. Here’s an example of what happens if you make something a comment:

``` kerboscript
// print "hello world 1".
print "hello world 2".
```

If you’d run these two lines of code you’d **ONLY** see: `hello world 2`

You’d might be wondering why you’d want to use the forward slashes if the script doesn’t read them. The computer ignores them, but they’re there to help leave explanations for the humans to see who might have to read your program.

To clear the screen type:

``` kerboscript
clearscreen.
```

Now say that we really like to use our hello world command but don’t want to type the entire sentence every time, we could use the set command.

``` kerboscript
set x to "hello world".
```

The set command ‘sets’ a certain value to the given variable. Everytime we refer to `x` we will actually refer to `"hello world"`.

``` kerboscript
set x to "hello world".
print x. // shows: hello world
```

Of course we can choose other things to print other than `hello world`. Keep in mind that ‘normal’ text requires `""` and variables you made using the set command, numbers and booleans (true or false) don’t need `""`.

``` kerboscript
set x to "hello world".
set y to true.
set z to 123.

print x.   // shows: hello world
print "x". // shows: x
print y.   // shows: true
print "y". // shows: y
print z.   // shows: 123
print "z". // shows: z
```

You can also replace a variable you’ve made:

``` kerboscript
set x to "hello world".
set x to "updated text".
print x. // shows: updated text

set x to "hello world".
print x. // shows: hello world
set x to "updated text".
print x. // shows: updated text
```

As you can see `hello world` doesn’t exist anymore. If you’d want to print both you could do:

``` kerboscript
set x to "hello world".
set y to x.
set x to "updated text".

print y. // shows: hello world
print x. // shows: updated text
```

Variables don’t just have to be one letter you could also use a word as a variable, don’t use spaces when naming variables.

``` kerboscript
set WhateverThisVariableIs to false.
print WhateverThisVariableIs. // shows: false
```

### **If statements**

Now we know how to set certain text to a variable we can explore more stuff. For instance `if`, this checks if a certain value matches the given value.

``` kerboscript
set x to 1.

if x = 1 {
  print "x is one".
}
```

This will show: `x is one`.

You’ve probably noticed the curly brackets `{ }` after an `if` statement. You don’t need a period at the end of an `if` statement but you need these brackets if you have more than one statement in the body, otherwise they’re optional.

This is valid:

``` kerboscript
if x = 1
  print "x is one".
```

You could cover the piece the code within the curly brackets with your hand and say: if `x` is equal to `1`, then do whatever I covered with my hand. `If` statements can also be used for booleans:

``` kerboscript
set SomeBoolean to true.

if SomeBoolean = true {
  print "this is a true".
}
```

This will show: `this is true`.

Ofcourse the equals sign isn’t the only symbol you can use, other symbols are:

Equals to or bigger than:

`1 >= 1`

`2 >= 1`

Equals to or smaller than

`1 <= 1`

`1 <= 2`

Is not equal to:

`1 <> 2`

So as you have seen, we created some commands that will only happen if a condition is true, otherwise nothing happens and we move on. But what if you want to do some commands when the condition is true and instead of doing nothing when it’s false, you’d give it commands to do instead. The `else` statement also requires curly brackets `{ }`.

``` kerboscript
set SomeAnimal to "Dog".

if SomeAnimal = "Cat" {
  print "this is a cat".
} else {
  print "this is not a cat".
}
```

Since `SomeAnimal` isn’t `Cat`, it skips whatever would happen if `SomeAnimal` would be `Cat`. Then it checks what else to do, which is to print `this is not a cat`. You could expand this by using `else if`, which means that if the first `if` statement isn’t true then check the following `if` statement.

``` kerboscript
set SomeAnimal to "Dog".

if SomeAnimal = "Cat" {
  print "this is a cat".
} else if SomeAnimal = "Dog" {
  print "this is a dog".
} else {
  print "this is neither a cat nor a dog".
}
```

This would print `this is a dog`.

### **if vs else if**

Hopefully you now know the basics of how `if` works. You might be wondering why use `else if` if it’s the same as `if`.

#### **Example 1, using else if**

``` kerboscript
if distance <= 1 {
  print "Distance is within a meter.".
} else if distance <= 100 {
  print "Distance is within 100 meters.".
} else {
  print "Distance is farther than 100 m.".
}
```

#### **Example 2, only using if**

``` kerboscript
if distance <= 1 {
  print "Distance is within a meter.".
}
if distance <= 100 {
  print "Distance is within 100 meters.".
}
if distance > 1000 {
  print "Distance is farther than 1 kilometer.".
}
```

Using example 1, if your distance is less than a meter you’ll get the following message:

``` kerboscript
Distance is within a meter.
```

Using example 2, if your distance is less than a meter you’ll get the following messages:

``` kerboscript
Distance is within a meter.
Distance is within 100 meters.
```

As you can imagine the second example isn’t good. If we’re at less than a meter away from something and the messages for if we would be farther than 100 meters show up we have a big problem. This could be fixed by doing the following, but **THIS IS UNNECESSARILY COMPLEX**:

``` kerboscript
set Done to false.

if Done = false {
  if distance <= 1 {
    print "Distance is within a meter.".
    set Done to true.
  }
}

if Done = false {
  if distance <= 100 {
    print "Distance is within 100 meters.".
    set Done to true.
  }
}

if Done = false {
  if distance > 1000 {
    print "Distance is farther than 1 kilometer.".
    set Done to true.
  }
}
```

Now this essentially does the same as the `else if` script but it’s way more confusing and complicating.

### **Until, lock and wait**

The `wait` command is pretty straight forward:

``` kerboscript
wait 10.
print "done waiting".
```

It will take 10 seconds before `done waiting` shows up. Using `wait 0` will let the script wait for one physics tick (a physics tick is the time it takes for KSP to update its physics), this can be handy for when you’re doing stuff with maneuvers. Maneuvers don’t show up instantly but show up after one physics tick. More about maneuvers in a future tutorial.

The `until` command will keep looping a piece of code until the given value has been met. Here’s a simple example of what you can do with an `until` command:

``` kerboscript
set x to 0.
until x > 100 {
  print x.
  set x to x + 1.
}
```

This first sets `x` to 0 and until `x` is bigger than 100 it does whatever happens within the brackets. In this case it prints `x` and then it increases `x` by 1. This loop repeats itself until `x` is bigger than 100. Before we can talk about more complex until loops let’s first talk about `time:seconds` and the `lock` command.

``` kerboscript
print time:seconds.
```

Will print the current time in seconds. Let’s say the in-game time is 1 minute. It would print `60`. You can also set the current in-game time as a variable:

``` kerboscript
set CurrentTime to time:seconds.
```

The variable `CurrentTime` will stay 60 seconds. Eventhough the in-game time changes:

``` kerboscript
set CurrentTime to time:seconds.
print CurrentTime. // shows: 60
wait 10.
print CurrentTime. // shows: 60
```

As you can see, eventhough the in-game time has changed the variable `CurrentTime` is still 60. The `set` command does **NOT** constantly update the variable. If you want a constantly updating variable you have to use the `lock` command. Here’s an example of what the `lock` command can do:

``` kerboscript
lock TimeSecondsPlusTen to time:seconds + 10.
```

If you print `TimeSecondsPlusTen` at 60 seconds it will show 70, if you print `TimeSecondsPlusTen` at 4000 seconds it will show 4010.

#### **Using until, lock and wait in an example**

If we now combine all the command we can make the following piece of code:

``` kerboscript
set Adder to 0.
lock Multiplier to Adder * 2.
set TimePlusFive to time:seconds + 5.

until time:seconds > TimePlusFive {
  print Multiplier.
  set Adder to Adder + 1.
  wait 1.
}
```

So an easy way to read the until loop is to cover what ever is inside of the curly brackets and say: until `time:seconds` is bigger than our current time plus 5 seconds, repeat whatever I covered with my hand. In this case that’d be: print `Multiplier`, increase the value of `Adder` and wait 1 second.

The outcome of this piece of code is:

``` kerboscript
0
2
4
6
8
10
```

#### **Wait until**

You can also use the `wait until` command, this pauses the current script until the conditions have been met.

``` kerboscript
set TimePlusFive to time:seconds + 5.
wait until time:seconds > TimePlusFive.
print "done waiting".
```

It will take 5 seconds for `done waiting` to show up. Note: the `wait until` command only checks the condition once per physics tick. Using `wait until` for a fraction of a physics tick will round up to the start of a new physics tick.

### **Lists and lexicons**

``` kerboscript
set Value1 to 0.
set Value2 to 5.
set Value3 to 10.
set Value4 to 15.
set Value5 to 20.
```

Let’s say we want to put these values in a list we want to edit later we can put them into a list by typing the following:

``` kerboscript
set ValueList to list(Value1, Value2, Value3, Value4, Value5).
print ValueList.
```

This will show:

``` kerboscript
[0] = 0
[1] = 5
[2] = 10
[3] = 15
[4] = 20
```

As you can see the list goes from 0-4 instead of 1-5. So if you’d want to access `Value3` you’d need to look for `[2]`. This can be done as follows:

``` kerboscript
print ValueList[2]. // shows 10
```

But let’s say you want to print every item in the list you could do:

``` kerboscript
print ValueList[0]. // shows 0
print ValueList[1]. // shows 5
print ValueList[2]. // shows 10
print ValueList[3]. // shows 15
print ValueList[4]. // shows 20
```

But the problem with this is that you have to know how big the list is and it’d take up a lot space when dealing with big lists.

``` kerboscript
for Whatever in ValueList {
  print Whatever.
}

for Value in ValueList {
  print Value.
}
```

Both pieces of code do **EXACTLY** the same. This checks each item in a given list (now called `Whatever`) and does what the curly brackets contains. (For each item in the list called `ValueList`, which we call `Whatever`, do whatever is inside of the brackets).

In this case it prints:

``` kerboscript
0
5
10
15
20
```

You can also use variables to check an item in a list:

``` kerboscript
set x to 3.
print ValueList[x]. // shows 15
```

Does the same as:

``` kerboscript
print ValueList[3]. // also shows 15
```

#### **Lexicons**

Lexicons are in a way the same as lists but they have some crucial differences. Lexicons can store a pair of information, for example:

``` kerboscript
set MyLexicon to lexicon("MyValue1", 100, "MyValue2", 200, "MyValue3", 300).
```

The following piece of code acts **EXACTLY** the same as the piece of code above but is easier to read:

``` kerboscript
set MyLexicon to lexicon(
  "MyValue1", 100,
  "MyValue2", 200,
  "MyValue3", 300
).
```

``` kerboscript
print MyLexicon["MyValue1"]. // shows 100
print MyLexicon["MyValue2"]. // shows 200
print MyLexicon["MyValue3"]. // shows 300
```

NOTE: print `MyLexicon[100]`. will NOT work.

### **Functions**

Imagine you’re driving in a manual shift car for with an instructor for the first time. He helps you getting into first gear and tells you the following when you want to accelerate:

``` kerboscript
Let go of the gas pedal.
Press in the clutch pedal.
Shift the gear stick from first to second.
Let go of the clutch pedal.
Press in the gas pedal.
```

After a while he tells you:

``` kerboscript
Let go of the gas pedal.
Press in the clutch pedal.
Shift the gear stick from second to third.
Let go of the clutch pedal.
Press in the gas pedal.
```

Not long after that he tells you:

``` kerboscript
Let go of the gas pedal.
Press in the clutch pedal.
Shift the gear stick from third to fourth.
Let go of the clutch pedal.
Press in the gas pedal.
```

Wouldn’t it be easier if instead of telling you the entire procedure he’d tell you the following:

``` kerboscript
Shift from first to second.
And after a after he tells you:
Shift from second to third.
And not long after that he tells you:
Shift from third to fourth.
```

As you can see you only need to know how to shift once (if you’re a quick learner) and after that telling the whole process is repetitive. The same goes for code in KOS, you might want to use a piece of code more than once without typing it out everytime. This is called a `function` and functions often have `parameters` (similar to starting conditions).

Keep in mind that the following piece of code is pseudo-code and is not actual working code but an example of what functions are like:

``` kerboscript
Function ShiftGearFirstToSecond {
  Let go of the gas pedal.
  Press in the clutch pedal.
  Shift the gear stick from first gear to second gear.
  Let go of the clutch pedal.
  Press in the gas pedal.
}
```

Your instructor could now say `ShiftGearFirstToSecond()` and you’d know how to go from the first gear to the second. But this is only about going from the first gear to the second and not from the second gear to the third. To do that you’d need to have blank spaces for you to fill in with your desired gears.

``` kerboscript
Function ShiftGear {
  Let go of the gas pedal.
  Press in the clutch pedal.
  Shift the gear stick from ____ to ____.
  Let go of the clutch pedal.
  Press in the gas pedal.
}
```

On paper this sounds like a great idea but if your instructor tells you `ShiftGear()` `first gear`, `second gear`. But you’re not sure where to put `first gear` and where to put `second gear`. Wouldn’t it be handy if you made rule that the first word your instructor says is the gear you start in and the second word he says is the gear you end in? Well luckily there’s a way to apply that rule. This is were `parameters` come into play, all functions get called using `()` after the function name and inside of the brackets you put the parameters.

``` kerboscript
Function ShiftGear {
  Parameter StartGear.
  Parameter EndGear.

  Let go of the gas pedal.
  Press in the clutch pedal.
  Shift the gear stick from StartGear to EndGear.
  Let go of the clutch pedal.
  Press in the gas pedal.
}
```

As you can see we replaced the blank spaces with variables (parameters are also variables). So to go from first gear to second gear you’d use: `ShiftGear(first, second)`. To go from second to third you’d use: `ShiftGear(second, third)`. To go from third to second you’d use: `ShiftGear(third, second)`.

#### **A working example of a function**

Here’s an example of a simple function which works in KOS:

``` kerboscript
Function OneThroughFivePrint {
  print 1.
  print 2.
  print 3.
  print 4.
  print 5.
  }
```

Functions can have any name but avoid making functions and variables the same name as this will very likely cause problems. A function will do anything that’s inside of the curly brackets. To use this function type the following:

``` kerboscript
OneThroughFivePrint().
```

This will show:

``` kerboscript
1
2
3
4
5
```

#### **A more complex function**

Here’s an example of a more complex function which has a parameter and will also work in KOS:

Let’s say we’re in a perfectly circular orbit around kerbin, we can use the following formula: `velocity = (2 * pi * radius) / orbital period` (**https://en.wikipedia.org/wiki/Circular_motion#Formulas**)

Ignore how `ship:orbit:period` works for now, that will be discussed in the next chapter.

``` kerboscript
Function VelocityCalculator {
  Parameter OrbitHeight.

  set KerbinRadius to 600000.
  set TotalRadius to OrbitHeight + KerbinRadius.
  set OrbitalPeriod to ship:orbit:period.
  print (2 * 3.1416 * TotalRadius) / OrbitalPeriod.
}
```

If you’re in a 400 km circular orbit and type:

``` kerboscript
VelocityCalculator(400000).
```

Will show your orbital velocity.

Now what if you want to use the velocity for other calculations, is that possible? Yes of course that’s possible! The `return` command is very helpful is these situations. The `return` function returns a value, piece of text, boolean etc and ends the function it is in.

``` kerboscript
Function VelocityCalculator {
  Parameter OrbitHeight.

  set KerbinRadius to 600000.
  set TotalRadius to OrbitHeight + KerbinRadius.
  set OrbitalPeriod to ship:orbit:period.
  return (2 * 3.1416 * TotalRadius) / OrbitalPeriod.
  // everything after the return command will be skipped because a return command ends a function.
  print "this will be skipped".
}

set CurrentVelocity to VelocityCalculator(400000).
print CurrentVelocity.
```

Will show your orbital velocity for a circular orbit at 400 kilometers.

##### Suffixes

In KOS you can access information about orbits using special structures. Let’s start with things we can check about our ship’s orbit.

``` kerboscript
print ship:orbit:apoapsis. // shows the ship's apoapsis
print kerbin:orbit:apoapsis. // shows kerbin's apoapsis
print ship:body:orbit:apoapsis. // shows kerbin's apoapsis if you're currently orbiting kerbin
```

You could compare these structures to a fill in the blanks story:

``` kerboscript
print ___:orbit:apoapsis. // shows the apoapsis of whatever you fill in the blank
```

There are also other things you can get instead of just apoapsis, for example:

``` kerboscript
print ship:orbit:periapsis. // shows the ship's periapsis
print ship:orbit:period. // shows the ship's period
print ship:orbit:inclination. // shows the ship's inclination
print ship:orbit:eccentricity. // shows the ship's eccentricity
print ship:orbit:semimajoraxis. // shows the ship's semimajoraxis
```

The full list of things you can add after :orbit can be found here: **https://ksp-kos.github.io/KOS/structures/orbits/orbit.html**

Taking a step back, you can also look up values of planets

``` kerboscript
print kerbin:name. // shows kerbin
print kerbin:mass. // shows kerbin's mass
print kerbin:radius // shows kerbin's radius
print kerbin:mu // shows kerbin's gravitational parameter
```

If you’re currently orbiting kerbin, the following is true:

``` kerboscript
print ship:body:name. // shows kerbin
print ship:body:mass. // shows kerbin's mass
print ship:body:radius // shows kerbin's radius
print ship:body:mu // shows kerbin's gravitational parameter
```

More information about that here: **https://ksp-kos.github.io/KOS/structures/orbits/orbitable.html**


## Design Patterns and Considerations with kOS

There are many ways one can write a control program for a given scenario. The goal of this section is to help a novice kOS programmer, after having finished the **Quick Start Tutorial**, to develop a sense of elegance and capability when writing his or her own kOS scripts. All of the examples in this tutorial may be tested by the reader using a rocket design similar to the following. Notice it carries an **accelerometer** and the **negative gravioli detector** which are used in the second section. Don’t forget the kOS module as well!

(image: ../\_images/designpatterns_rocket.png)

Contents

- **The Major Design Patterns of kOS Control Programs**

  - **1. Sequential Programs**

  - **2. Loops with Condition Checking**

  - **3. Loops with Triggers**

  - **Bringing It All Together**

- **General Guidelines for kOS Scripts**

  - **1. Minimize Time Spent in WHEN/THEN Blocks**

  - **2. Minimize Trigger Conditions**

### **The Major Design Patterns of kOS Control Programs**

The design of a program is usually determined by the flow-control statements used. I.e., the WHEN/THEN, ON, WAIT, UNTIL, IF and FOR constructs. Here is a list of the major styles of control programs that can be written in kOS:

1.  Sequential

2.  Loops with Condition Checking

3.  Loops with Triggers

Of course, one style does not fit all scenarios and the programmer will typically want to use a combination of these all at once. Also, there may be other design patterns not listed here which can be perfectly valid, but this is a start.

#### **1. Sequential Programs**

These are programs that rely almost exclusively on WAIT UNTIL statements to go from one phase to the next.

``` kerboscript
LOCK STEERING TO HEADING(0,90).
LOCK THROTTLE TO 1.
STAGE.
WAIT UNTIL SHIP:ALTITUDE > 10000.
LOCK STEERING TO HEADING(0,90) + R(0,-45,0).
WAIT UNTIL STAGE:LIQUIDFUEL < 0.1.
STAGE.
WAIT UNTIL SHIP:ALTITUDE > 20000.
LOCK THROTTLE TO 0.
WAIT UNTIL FALSE. // CTRL+C to break out
```

This example will take a two stage rocket up to 20km. The immediate thing to notice is that the programmer must have known that the first stage would cutoff between 10km and 20km. This is fine for a specific rocket but not too general and could end in disaster if the first stage cutoff occurs at say 5km. Certainly, one can write a program using this technique to take a specific rocket, put it into orbit and even perform a lot of fancy maneuvers, but adapting the code to different rockets may get complicated quickly.

#### **2. Loops with Condition Checking**

Here, we introduce IF/ELSE logic into UNTIL loops:

``` kerboscript
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
LOCK THROTTLE TO 1.
STAGE.
UNTIL SHIP:ALTITUDE > 20000 {
    IF SHIP:ALTITUDE > 10000 {
        LOCK STEERING TO R(0,0,-90) + HEADING(90,45).
    }
    IF STAGE:LIQUIDFUEL < 0.1 {
        STAGE.
    }
}
LOCK THROTTLE TO 0.
WAIT UNTIL FALSE.
```

This does the same thing as the previous example, but now it’s checking for a staging condition from the launch pad all the way to 20km. More than that, it will stage as many times as needed.

One can imagine that these types of UNTIL loops can become very complex with many layers of IF/ELSE blocks. Once this happens it is usually good to reduce the frequency of the loop by adding a WAIT statement at the end of the loop. This wait could be anywhere from 0.001 (every physics tick), to 60 (every minute) or even longer for inter-planetary transfers if desired.

#### **3. Loops with Triggers**

In the above example, once the rocket reaches 10km, the steering is constantly being re-locked to HEADING(90,45). This works, but it only needs to be locked once. A possible improvement is to set up a trigger using a WHEN/THEN statement:

``` kerboscript
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
LOCK THROTTLE TO 1.
STAGE.
WHEN SHIP:ALTITUDE > 10000 THEN {
    LOCK STEERING TO R(0,0,-90) + HEADING(90,45).
}
UNTIL SHIP:ALTITUDE > 20000 {
    IF STAGE:LIQUIDFUEL < 0.1 {
        STAGE.
    }
}
LOCK THROTTLE TO 0.
WAIT UNTIL FALSE.
```

Now, when the rocket reaches 10km, the steering is set once and the trigger is removed from the active list of triggers. The staging condition can also be promoted to a trigger, keeping the trigger active after every stage using the PRESERVE keyword:

``` kerboscript
WHEN STAGE:LIQUIDFUEL < 0.1 THEN {
    STAGE.
    PRESERVE.
}
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
LOCK THROTTLE TO 1.
STAGE.
WHEN SHIP:ALTITUDE > 10000 THEN {
    LOCK STEERING TO R(0,0,-90) + HEADING(90,45).
}
WAIT UNTIL SHIP:ALTITUDE > 20000.
LOCK THROTTLE TO 0.
WAIT UNTIL FALSE.
```

Notice that the UNTIL loop was changed to a WAIT UNTIL statement since the program is small and all the logic of the triggers can be handled in a reasonable amount of time - there will be more on this topic later.

#### **Bringing It All Together**

Typically, the programmer will find all of these constructs are useful at the same time and kOS scripts will naturally contain some sequential parts in combination with long-term and short-term triggers which can modify states in complex loops of varying frequency. If you didn’t follow that bit of gobbledygook, don’t worry. The next section will discuss a few recommendations for beginning kOS programmers to follow when setting up any program.

### **General Guidelines for kOS Scripts**

This section discusses two general guidelines to follow when starting out with more complicated kOS scripts. These are not meant to be absolute and there will certainly be cases when they can be stretched, though one should never totally ignore them.

#### **1. Minimize Time Spent in WHEN/THEN Blocks**

Remember that WAIT statements are ignored when inside WHEN/THEN blocks. It is OK to loop over small lists (engines for example), but don’t let it get out of hand. The WHEN/THEN construct was designed to accommodate quick bits of code. Consider this bit of (non-working) code which tries to adjust the throttle based on the g-force as measured by a combination of the accelerometer and the negative gravioli detector:

``` kerboscript
SET thrott TO 1.
LOCK THROTTLE TO thrott.
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
STAGE.
WHEN SHIP:ALTITUDE > 1000 THEN {
    SET g TO KERBIN:MU / KERBIN:RADIUS^2.
    LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
    LOCK gforce TO accvec:MAG / g.
    LOCK dthrott TO 0.05 * (1.2 - gforce).

    UNTIL SHIP:ALTITUDE > 40000 {
        WHEN STAGE:LIQUIDFUEL < 0.1 THEN {
            STAGE.
            PRESERVE.
        }
        SET thrott to thrott + dthrott.
        WAIT 0.1.
    }
}
```

This looks reasonable. The throttle is set to maximum until 1km is reached at which point the throttle is adjusted every 0.1 seconds. If the gforce is off from the value of 1.2, then the throttle is either increased or decreased by a small amount. Running this on a test rocket merely produce the message “Program ended.”

Understanding why this does not work is important. Everything in a WHEN/THEN block is expected to complete in the current physics tick, but here we have a loop that is supposed to last until the ship reaches 40km. This example can be reworked by separating the triggers from the loop. The staging trigger was separated from the UNTIL loop as well - not strictly necessary, but recommended form:

``` kerboscript
WHEN STAGE:LIQUIDFUEL < 0.1 THEN {
    STAGE.
    PRESERVE.
}
SET thrott TO 1.
SET dthrott TO 0.
LOCK THROTTLE TO thrott.
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
STAGE.
WHEN SHIP:ALTITUDE > 1000 THEN {
    SET g TO KERBIN:MU / KERBIN:RADIUS^2.
    LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
    LOCK gforce TO accvec:MAG / g.
    LOCK dthrott TO 0.05 * (1.2 - gforce).
}
UNTIL SHIP:ALTITUDE > 40000 {
    SET thrott to thrott + dthrott.
    WAIT 0.1.
}
```

Now this program should work. The variable dthrott had to be set to 0 in the beginning so that the throttle is kept at maximum until 1km, the UNTIL loop operates every 0.1 seconds, and the WHEN/THEN triggers are run only once when the condition is met. The take-away from this example is to keep WHEN/THEN blocks separate from UNTIL loops. Specifically, never put an UNTIL loop inside a WHEN/THEN block and it should be extremely rare to put a WHEN/THEN statement inside an UNTIL loop.

Finally, as a bit of foreshadowing, this bit of code is actually a “**proportional feedback loop**.” From an altitude of 1km up to 40km, the total g-force exerted on the ship is kept near 1.2 by constantly adjusting the throttle. The value of 1.2 is called the “setpoint,” the measured g-force is called the “process variable,” and the mystical 0.05 is called the “proportional gain.” Please take a look at the **PID Loop Tutorial** which takes this script as a starting point and develops a full PID-loop in kOS.

#### **2. Minimize Trigger Conditions**

There is a lot of power in developing multi-level LOCK variables in combination with WHEN/THEN triggers. However, it can be easy to hit kOS’s hard limit in the number of operations allowed for trigger checking. This will happen when several WHEN/THEN triggers are dependent on the same complex LOCK variable. This results in the LOCK variable being calculated multiple times every update. If the LOCK is deep enough, the calculations become too expensive to do and kOS stops executing and complains.

With this in mind, consider an extension of the example script in the previous section. This time, the g-force setpoint changes as the rocket climbs through 10km, 20km and 30km:

``` kerboscript
WHEN STAGE:LIQUIDFUEL < 0.1 THEN {
    STAGE.
    PRESERVE.
}
SET thrott TO 1.
SET dthrott TO 0.
LOCK THROTTLE TO thrott.
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
STAGE.
WHEN SHIP:ALTITUDE > 1000 THEN {
    SET g TO KERBIN:MU / KERBIN:RADIUS^2.
    LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
    LOCK gforce TO accvec:MAG / g.
    LOCK dthrott TO 0.05 * (1.2 - gforce).
}
WHEN SHIP:ALTITUDE > 10000 THEN {
    LOCK dthrott TO 0.05 * (2.0 - gforce).
}
WHEN SHIP:ALTITUDE > 20000 THEN {
    LOCK dthrott TO 0.05 * (4.0 - gforce).
}
WHEN SHIP:ALTITUDE > 30000 THEN {
    LOCK dthrott TO 0.05 * (5.0 - gforce).
}
UNTIL SHIP:ALTITUDE > 40000 {
    SET thrott to thrott + dthrott.
    WAIT 0.1.
}
```

This example does what is expected of it without problems. But the ship’s altitude is being checked at least five times for every update, including the UNTIL loop check. Certainly, the kOS CPU can keep up with this, however, one can imagine a whole series of WHEN/THEN statements which make use of complicated calculations based on atmospheric data or orbital mechanics. One way to minimize the trigger condition checking is to take strictly-sequential triggers and nest them:

``` kerboscript
WHEN STAGE:LIQUIDFUEL < 0.1 THEN {
    STAGE.
    PRESERVE.
}
SET thrott TO 1.
SET dthrott TO 0.
LOCK THROTTLE TO thrott.
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
STAGE.
WHEN SHIP:ALTITUDE > 1000 THEN {
    SET g TO KERBIN:MU / KERBIN:RADIUS^2.
    LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
    LOCK gforce TO accvec:MAG / g.
    LOCK dthrott TO 0.05 * (1.2 - gforce).

    WHEN SHIP:ALTITUDE > 10000 THEN {
        LOCK dthrott TO 0.05 * (2.0 - gforce).

        WHEN SHIP:ALTITUDE > 20000 THEN {
            LOCK dthrott TO 0.05 * (4.0 - gforce).

            WHEN SHIP:ALTITUDE > 30000 THEN {
                LOCK dthrott TO 0.05 * (5.0 - gforce).
            }
        }
    }
}
UNTIL SHIP:ALTITUDE > 40000 {
    SET thrott to thrott + dthrott.
    WAIT 0.1.
}
```

Now this is quite elegant! The number of triggers have been reduced to two per update for the entire running of this script. The trigger at 1km sets up the next trigger which will happen at 10km which sets up then next at 20km and so on. This can save a lot of processing time for triggers that will happen sequentially. As a general rule, one should try to nest WHEN/THEN statements whenever possible. Again, both examples above will work, but when scripts start to have deep and complicated triggers, this nested construct can save it from the dreaded kOS trigger limit.


## PID Loops in kOS

New in version 0.18.1: Note, this is an older tutorial. As of kOS version 0.18.1 and up, a new **pidloop** feature was added to kOS to allow you to use a built-in PID controller that executes very quickly in the kOS “hardware” rather than in your script code. You can use it to perform the work described in detail on this page. However, this tutorial is still quite important because it walks you through how a PID controller works and what it’s really doing under the hood. It’s probably a good idea to use the built-in **pidloop** instead of the program shown here, once you understand the topic this page describes. However, it’s also a good idea to have a read through this page to get an understanding of what that built-in feature is really doing.

This tutorial covers how one can implement a **PID loop** using kOS. A P-loop, or “proportional feedback loop” was already introduced in the second section of the **Design Patterns Tutorial**, and that will serve as our starting point. After some code rearrangement, the integral and derivative terms will be added and discussed in turn. Next, a couple extra features will be added to the full PID-loop. Lastly, we’ll show a case-study in tuning a full PID loop using the Ziegler-Nichols method. We’ll use the LOG method to dump telemetry from KSP into a file and our favorite graphing software to visualize the data.

The code examples in this tutorial can be tested with a similar rocket design as shown. Do not forget the accelerometer, gravioli detector or the kOS CPU module. The engine is purposefully overpowered to demonstrate the feedback in action.

(image: ../\_images/pidtune_rocket_design_maxtwr8.png)

Those fuel-tank adapters are from the **Modular Rocket Systems (MRS) addon**, but stock tanks will work just fine. The design goal of this rocket is to have a TWR of 8 on the launchpad and enough fuel to make it past 30km when throttled for optimal atmospheric efficiency.

Contents

- **Proportional Feedback Loop (P-loop)**

- **Proportional-Integral Feedback Loop (PI-loop)**

- **Proportional-Integral-Derivative Feedback Loop (PID-loop)**

- **Using** **pidloop**

- **Final Touches**

- **Tuning a PID-loop**

- **Final Thoughts**

### **Proportional Feedback Loop (P-loop)**

The example code from the **Design Patterns Tutorial**, with some slight modifications looks like the following:

``` kerboscript
// staging, throttle, steering, go
WHEN STAGE:LIQUIDFUEL < 0.1 THEN {
    STAGE.
    PRESERVE.
}
LOCK THROTTLE TO 1.
LOCK STEERING TO R(0,0,-90) + HEADING(90,90).
STAGE.
WAIT UNTIL SHIP:ALTITUDE > 1000.

// P-loop setup
SET g TO KERBIN:MU / KERBIN:RADIUS^2.
LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
LOCK gforce TO accvec:MAG / g.
LOCK dthrott TO 0.05 * (1.2 - gforce).

SET thrott TO 1.
LOCK THROTTLE to thrott.

UNTIL SHIP:ALTITUDE > 40000 {
    SET thrott to thrott + dthrott.
    WAIT 0.1.
}
```

The first several lines sets up a simple staging condition, puts the throttle to maximum, steers the rocket straight up and launches. The rocket is assumed to use only liquid fuel engines. After the rocket hits 1km, the script sets up the LOCK used in the P-loop which is updated every 0.1 seconds in the UNTIL loop. The use of LOCK variables makes this code fairly clean. When the script comes up to the first line in the UNTIL loop, i.e. “SET thrott TO thrott + dthrott.”, the variable dthrott is evaluated which causes the LOCK on gforce to be evaluated which in-turn causes accvec to be evaluated.

The input to this feedback loop is the acceleration experienced by the ship (gforce) in terms of Kerbin’s gravitational acceleration at sea level (g). The variable accvec is the total acceleration vector and is obtained by the accelerometer and gravioli detectors, both of which must be on the ship for this to work. The variable dthrott is the change in throttle that should be applied in a single iteration of the feedback loop.

In terms of a PID loop, the factor 1.2 is called the setpoint, gforce is the process variable and 0.05 is called the proportional gain. The setpoint and gain factors can be promoted to their own variables with names. Also, the code up to and including the “WAIT UNTIL SHIP:ALTITUDE \> 1000.” will be implied for the next few examples of code:

``` kerboscript
// P-loop
SET g TO KERBIN:MU / KERBIN:RADIUS^2.
LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
LOCK gforce TO accvec:MAG / g.

SET gforce_setpoint TO 1.2.
SET Kp TO 0.05.
LOCK dthrott TO Kp * (gforce_setpoint - gforce).

SET thrott TO 1.
LOCK THROTTLE to thrott.

UNTIL SHIP:ALTITUDE > 40000 {
    SET thrott to thrott + dthrott.
    WAIT 0.1.
}
```

This is not a big change, but it will set us up to include the integral and derivative terms in the next section.

### **Proportional-Integral Feedback Loop (PI-loop)**

Adding the integral term requires us to keep track of time. This is done by introducing a variable (t0) to store the time of the last iteration. Now, the throttle is changed only on iterations where some time has elapsed so the WAIT time in the UNTIL can be brought to 0.001. The offset of the gforce has been set to the variable P, and the integral gain to Ki.

``` kerboscript
// PI-loop
SET g TO KERBIN:MU / KERBIN:RADIUS^2.
LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
LOCK gforce TO accvec:MAG / g.

SET gforce_setpoint TO 1.2.

LOCK P TO gforce_setpoint - gforce.
SET I TO 0.

SET Kp TO 0.01.
SET Ki TO 0.006.

LOCK dthrott TO Kp * P + Ki * I.

SET thrott TO 1.
LOCK THROTTLE to thrott.

SET t0 TO TIME:SECONDS.
UNTIL SHIP:ALTITUDE > 40000 {
    SET dt TO TIME:SECONDS - t0.
    IF dt > 0 {
        SET I TO I + P * dt.
        SET thrott to thrott + dthrott.
        SET t0 TO TIME:SECONDS.
    }
    WAIT 0.001.
}
```

Adding the integral term has the general effect of stabilizing the feedback loop, making it less prone to oscillating due to rapid changes in the process variable (gforce, in this case). This is usually at the expense of a longer settling time.

### **Proportional-Integral-Derivative Feedback Loop (PID-loop)**

Incorporating the derivative term (D) and derivative gain (Kd) requires an additional variable (P0) to keep track of the previous value of the proportional term (P).

``` kerboscript
// PID-loop
SET g TO KERBIN:MU / KERBIN:RADIUS^2.
LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
LOCK gforce TO accvec:MAG / g.

SET gforce_setpoint TO 1.2.

LOCK P TO gforce_setpoint - gforce.
SET I TO 0.
SET D TO 0.
SET P0 TO P.

SET Kp TO 0.01.
SET Ki TO 0.006.
SET Kd TO 0.006.

LOCK dthrott TO Kp * P + Ki * I + Kd * D.

SET thrott TO 1.
LOCK THROTTLE to thrott.

SET t0 TO TIME:SECONDS.
UNTIL SHIP:ALTITUDE > 40000 {
    SET dt TO TIME:SECONDS - t0.
    IF dt > 0 {
        SET I TO I + P * dt.
        SET D TO (P - P0) / dt.
        SET thrott to thrott + dthrott.
        SET P0 TO P.
        SET t0 TO TIME:SECONDS.
    }
    WAIT 0.001.
}
```

When tuned properly, the derivative term will cause the PID-loop to act quickly without causing problematic oscillations. Later in this tutorial, we will cover a way to tune a PID-loop using only the proportional term called the Zieger-Nichols method.

### **Using** **pidloop**

As mentioned earlier, kOS 0.18.1 introduced a new structure called **pidloop** that can take the place of much of the previous code. Here is the previous script, converted to use **pidloop**.

``` kerboscript
// pidloop
SET g TO KERBIN:MU / KERBIN:RADIUS^2.
LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
LOCK gforce TO accvec:MAG / g.

SET Kp TO 0.01.
SET Ki TO 0.006.
SET Kd TO 0.006.
SET PID TO PIDLOOP(Kp, Ki, Kd).
SET PID:SETPOINT TO 1.2.

SET thrott TO 1.
LOCK THROTTLE TO thrott.

UNTIL SHIP:ALTITUDE > 40000 {
    SET thrott TO thrott + PID:UPDATE(TIME:SECONDS, gforce).
    // pid:update() is given the input time and input and returns the output. gforce is the input.
    WAIT 0.001.
}
```

The primary advantage to using **pidloop** is the reduction in the number of instructions per update (see **Config:IPU**). For example, this **pidloop** script requires approximately one-third the number of instructions needed by the script shown in the previous section. Since the number of instructions executed has a direct bearing on **electrical drain** as of 0.19.0, this can be a great help with power conservation.

Note that **pidloop** offers a great deal more options than were presented here, but nevertheless, this should provide a decent introduction to using **pidloop**.

### **Final Touches**

There are a few modifications that can make PID loops very robust. The following code example adds three range limits:

1.  bounds on the Integral term which addresses possible **integral windup**

2.  bounds on the throttle since it must stay in the range 0 to 1

3.  a **deadband** to avoid changing the throttle due to small fluctuations

Of course, KSP is a simulator and small fluctuations are not observed in this particular loop. Indeed, the P-loop is sufficient in this example, but all these features are included here for illustration purposes and they could become useful for unstable aircraft or untested scenarios.

``` kerboscript
// PID-loop
SET g TO KERBIN:MU / KERBIN:RADIUS^2.
LOCK accvec TO SHIP:SENSORS:ACC - SHIP:SENSORS:GRAV.
LOCK gforce TO accvec:MAG / g.

SET gforce_setpoint TO 1.2.

LOCK P TO gforce_setpoint - gforce.
SET I TO 0.
SET D TO 0.
SET P0 TO P.

LOCK in_deadband TO ABS(P) < 0.01.

SET Kp TO 0.01.
SET Ki TO 0.006.
SET Kd TO 0.006.

LOCK dthrott TO Kp * P + Ki * I + Kd * D.

SET thrott TO 1.
LOCK THROTTLE to thrott.

SET t0 TO TIME:SECONDS.
UNTIL SHIP:ALTITUDE > 40000 {
    SET dt TO TIME:SECONDS - t0.
    IF dt > 0 {
        IF NOT in_deadband {
            SET I TO I + P * dt.
            SET D TO (P - P0) / dt.

            // If Ki is non-zero, then limit Ki*I to [-1,1]
            IF Ki > 0 {
                SET I TO MIN(1.0/Ki, MAX(-1.0/Ki, I)).
            }

            // set throttle but keep in range [0,1]
            SET thrott to MIN(1, MAX(0, thrott + dthrott)).

            SET P0 TO P.
            SET t0 TO TIME:SECONDS.
        }
    }
    WAIT 0.001.
}
```

### **Tuning a PID-loop**

Warning

**Obsolete Atmospheric Model Assumed Here.**

The following section was written prior to Kerbal Space Program 1.0, when the game’s atmospheric model was drastically different than it is today. Much of what it says is no longer applicable. Most importantly, it is built on the assumption that the most efficient speed for a rocket to travel at is exactly at the edge of terminal velocity. This isn’t true in the real world, and it’s no longer true in Kerbal Space Program either (although it was when this section was first written).

Please take that under advisement when reading this section. Although what it says is good for teaching PID loop tuning, the goal it is trying to seek, of holding the rocket at terminal velocity, is no longer a good goal to try to achieve. A new replacement for this section should be written, but has not been yet.

We are going to start with the same rocket design we have been using so far and actually tune the PID-loop using the Ziegler-Nichols method. This is where we turn off the integral and derivative terms in the loop and bring the proportional gain (Kp) up from zero to the point where the loop causes a steady oscillation with a measured period (Tu). At this point, the proportional gain is called the “ultimate gain” (Ku) and the actual gains (Kp, Ki and Kd) are set according to this table **taken from wikipedia**:

| Control Type         | Kp      | Ki          | Kd         |
|----------------------|---------|-------------|------------|
| P                    | 0.5 Ku  |             |            |
| PI                   | 0.45 Ku | 1.2 Kp / Tu |            |
| PD                   | 0.8 Ku  |             | Kp Tu / 8  |
| classic PID          | 0.6 Ku  | 2 Kp / Tu   | Kp Tu / 8  |
| Pessen Integral Rule | 0.7 Ku  | 0.4 Kp / Tu | 0.15 Kp Tu |
| some overshoot       | 0.33 Ku | 2 Kp / Tu   | Kp Tu / 3  |
| no overshoot         | 0.2 Ku  | 2 Kp / Tu   | Kp Tu / 3  |

An immediate problem to overcome with this method is that it assumes a steady state can be achieved. With rockets, there is never a steady state: fuel is being consumed, altitude and therefore gravity and atmosphere is changing, staging can cause major upsets in the feedback loop. So, this tuning method will be some approximation which should come as no surprise since it will come from experimental observation. All we need is enough of a steady state that we can measure the oscillations - both the change in amplitude and the period.

Obsolete, deprecated

This example assumes Kerbal Space Program’s old atmospheric model which has now been obsoleted, and this example won’t quite work as described if you try using it today.

Please note the warning at the start of this section.

The script we’ll use to tune the highly overpowered rocket shown will launch the rocket straight up (using SAS) and will log data to an output file until it reaches 30km at which point the log file will be copied to the archive and the program will terminate. Also, this time the feedback loop will be based on the more realistic “atmospheric efficiency.” The log file will contain three columns: time since launch, offset of atmospheric efficiency from the ideal (in this case, 1.0) and the ship’s maximum thrust. The maximum thrust will increase monotonically with time (this rocket has only one stage) and we’ll use both as the x-axis when plotting the offset on the y-axis.

Obsolete, deprecated

The example program here uses the suffix `SHIP:TERMVELOCITY`, which no longer exists in kOS because of changes to the base game’s atmospheric model.

Please note the warning at the start of this section.

``` kerboscript
DECLARE PARAMETER Kp.

SWITCH TO 1. // This is the default usually, but just to be sure.

LOCK g TO SHIP:BODY:MU / (SHIP:BODY:RADIUS + SHIP:ALTITUDE)^2.
LOCK maxtwr TO SHIP:MAXTHRUST / (g * SHIP:MASS).

// feedback based on atmospheric efficiency
LOCK surfspeed TO SHIP:VELOCITY:SURFACE:MAG.
LOCK atmoeff TO surfspeed / SHIP:TERMVELOCITY. // OBSOLETED EXAMPLE! SHIP:TERMVELOCITY No longer exists
LOCK P TO 1.0 - atmoeff.

SET t0 TO TIME:SECONDS.
LOCK dthrott TO Kp*P.
SET start_time TO t0.

LOG "# Throttle PID Tuning" TO throttle_log.
LOG "# Kp: " + Kp TO throttle_log.
LOG "# t P maxtwr" TO throttle_log.

LOCK logline TO (TIME:SECONDS - start_time)
        + " " + P
        + " " + maxtwr.

SET thrott TO 1.
LOCK THROTTLE TO thrott.
SAS ON.
STAGE.
WAIT 3.

UNTIL SHIP:ALTITUDE > 30000 {
    SET dt TO TIME:SECONDS - t0.
    IF dt > 0 {
        SET thrott TO MIN(1,MAX(0,thrott + dthrott)).
        SET t0 TO TIME:SECONDS.
        LOG logline TO throttle_log.
    }
    WAIT 0.001.
}
COPYPATH("throttle_log", "0:/").
```

Give this script a short name, something like “tune.txt” so that running is simple:

``` kerboscript
copypath("0:/tune", "").
run tune(0.5).
```

Obsolete, deprecated

These data values wouldn’t quite come out this way if you tried using this example today.

Please note the warning at the start of this section.

After every launch completes, you’ll have to go into the archive directory and rename the output logfile. Something like “throttle_log.txt” –\> “throttle.01.log” will help if you increment the index number each time. To analyze the data, plot the offset (P) as a function of time (t). Here, we show the results for three values of Kp: 0.002, 0.016 and 0.160, including the maximum TWR when Kp = 0.002 as the top x-axis. The maximum TWR dependence on time is different for the three values of Kp, but not by a lot.

(image: ../\_images/pidtune1.png)

The value of 0.002 is obviously too low. The settling time is well over 20 seconds and the loop can’t keep up with the increase in terminal velocity at the higher altitudes reached after one minute. When Kp = 0.016, the behavior is far more well behaved, and though some oscillation exists, it’s damped and slow with a period of about 10 seconds. At Kp = 0.160, the oscillations are prominent and we can start to measure the change in amplitude along with the period of the oscillations. This plot shows the data for Kp = 0.160 from 20 to 40 seconds after ignition. The peaks are found and are fit to a line.

Obsolete, deprecated

These data values wouldn’t quite come out this way if you tried using this example today.

Please note the warning at the start of this section.

This is done for each value of Kp and the slopes of the fitted lines are plotted as a function of Kp in the following plot:

(image: ../\_images/pidtune3.png)

Obsolete, deprecated

These data values wouldn’t quite come out this way if you tried using this example today.

Please note the warning at the start of this section.

The period of oscillation was averaged over the interval and plotted on top of the amplitude change over time. Notice the turn over that occurs when Kp reaches approximately 0.26. This will mark the “ultimate gain” and 3.1 seconds will be used as the associated period of oscillation. It is left as an exercise for the reader to implement a full PID-loop using the classic PID values (see table above): Kp = 0.156, Ki = 0.101, Kd = 0.060, producing this behavior:

(image: ../\_images/pidtune4.png)

As soon as the PID-loop was activated at 3 seconds after ignition, the throttle was cut. At approximately 7 seconds, the atmospheric efficiency dropped below 100% and the integral term started to climb back to zero. At 11 seconds, the engine was reignited and the feedback loop settled after about 20 seconds. The inset plot has the same axes as the parent and shows the long-term stability of the final PID-loop.

### **Final Thoughts**

The classic PID values used above are fairly aggressive and there is some overshoot at the beginning. This can be dealt with in many ways and is discussed on the **wikipedia page about PID controllers**. For example, one might consider trying to implement a switch to a PD-loop when the integral term hits some limit, switching back once P crosses zero. The PID behavior should look like the following:

(image: ../\_images/pidtune5.png)

Finally, Controlling the throttle of a rocket is perhaps the easiest thing to implement as a PID loop in KSP using kOS. The steering was largely ignored and the orientation was always up. When writing an autopilot for horizontal atmospheric flight, one will have to deal with the direction the ship is traveling using SHIP:HEADING as well as it’s orientation with SHIP:FACING. Additionally, there are the SHIP:ROTATION and SHIP:TRANSLATION vectors which can tell you the rate of change of the ship’s facing and heading respectively. The controls in this case are six-dimensional using SHIP:CONTROL with YAW, PITCH, ROLL, FORE, STARBOARD, TOP and MAINTHROTTLE.

The PID gain parameters are dependent on the characteristics of the ship being controlled. The size, shape, turning capability and maximum TWR should be considered when tuning a PID loop. Turning RCS on can also have an effect and you might consider changing the PID loop’s gain parameters every time to switch them on or off.


## Execute Node Script

Let’s try to automate one of the most common tasks in orbital maneuvering - execution of the maneuver node. In this tutorial I’ll try to show you how to write a script for somewhat precise maneuver node execution.

So to start our script we need to get the next available **maneuver node**:

``` kerboscript
set nd to nextnode.
```

Our next step is to calculate how much time our vessel needs to burn at full throttle to execute the node:

``` kerboscript
//print out node's basic parameters - ETA and deltaV
print "Node in: " + round(nd:eta) + ", DeltaV: " + round(nd:deltav:mag).

//calculate ship's max acceleration
set max_acc to ship:maxthrust/ship:mass.

// Now we just need to divide deltav:mag by our ship's max acceleration
// to get the estimated time of the burn.
//
// Please note, this is not exactly correct.  The real calculation
// needs to take into account the fact that the mass will decrease
// as you lose fuel during the burn.  In fact throwing the fuel out
// the back of the engine very fast is the entire reason you're able
// to thrust at all in space.  The proper calculation for this
// can be found easily enough online by searching for the phrase
//   "Tsiolkovsky rocket equation".
// This example here will keep it simple for demonstration purposes,
// but if you're going to build a serious node execution script, you
// need to look into the Tsiolkovsky rocket equation to account for
// the change in mass over time as you burn.
//
set burn_duration to nd:deltav:mag/max_acc.
print "Crude Estimated burn duration: " + round(burn_duration) + "s".
```

So now we have our node’s deltav vector, ETA to the node and we calculated our burn duration. All that is left for us to do is wait until we are close to node’s ETA less half of our burn duration. But we want to write a universal script, and some of our current and/or future ships can be quite slow to turn, so let’s give us some time, 60 seconds, to prepare for the maneuver burn:

``` kerboscript
wait until nd:eta <= (burn_duration/2 + 60).
```

This wait can be tedious and you’ll most likely end up warping some time, but we’ll leave kOS automation of warping for a given period of time to our readers.

The wait has finished, and now we need to start turning our ship in the direction of the burn:

``` kerboscript
set np to nd:deltav. //points to node, don't care about the roll direction.
lock steering to np.

//now we need to wait until the burn vector and ship's facing are aligned
wait until vang(np, ship:facing:vector) < 0.25.

//the ship is facing the right direction, let's wait for our burn time
wait until nd:eta <= (burn_duration/2).
```

Now we are ready to burn. It is usually done in the until loop, checking main parameters of the burn every iteration until the burn is complete:

``` kerboscript
//we only need to lock throttle once to a certain variable in the beginning of the loop, and adjust only the variable itself inside it
set tset to 0.
lock throttle to tset.

set done to False.
//initial deltav
set dv0 to nd:deltav.
until done
{
    //recalculate current max_acceleration, as it changes while we burn through fuel
    set max_acc to ship:maxthrust/ship:mass.

    //throttle is 100% until there is less than 1 second of time left to burn
    //when there is less than 1 second - decrease the throttle linearly
    set tset to min(nd:deltav:mag/max_acc, 1).

    //here's the tricky part, we need to cut the throttle as soon as our nd:deltav and initial deltav start facing opposite directions
    //this check is done via checking the dot product of those 2 vectors
    if vdot(dv0, nd:deltav) < 0
    {
        print "End burn, remain dv " + round(nd:deltav:mag,1) + "m/s, vdot: " + round(vdot(dv0, nd:deltav),1).
        lock throttle to 0.
        break.
    }

    //we have very little left to burn, less then 0.1m/s
    if nd:deltav:mag < 0.1
    {
        print "Finalizing burn, remain dv " + round(nd:deltav:mag,1) + "m/s, vdot: " + round(vdot(dv0, nd:deltav),1).
        //we burn slowly until our node vector starts to drift significantly from initial vector
        //this usually means we are on point
        wait until vdot(dv0, nd:deltav) < 0.5.

        lock throttle to 0.
        print "End burn, remain dv " + round(nd:deltav:mag,1) + "m/s, vdot: " + round(vdot(dv0, nd:deltav),1).
        set done to True.
    }
}
unlock steering.
unlock throttle.
wait 1.

//we no longer need the maneuver node
remove nd.

//set throttle to 0 just in case.
SET SHIP:CONTROL:PILOTMAINTHROTTLE TO 0.
```

That is all, this short script can execute any maneuver node with 0.1 m/s dv precision or even better.


## Testbounds

This is a working example that shows how you can use **Bounds** to see the information about a part or vessel’s shape.

To run this example, simply copy and paste the file below into a file in your archive folder called `display_bounds.ks`. Then put any vessel that has a kOS part on it on the launchpad, and just run “0:/display_bounds.ks”. The whole example is contained in this one script so you won’t need any other libraries.

The best test vessels to try this on will be vessels that have a variety of different types of parts.

Press “N” for next part or “P” for previous part, and it will go through the whole vessel showing you the bounds box for each part. (At the start it’s showing the bounds box for the whole vessel, which you may get back to by using “P” for “Previous” part, all the way to the start again.)

To help show what kind of information a BOUNDS can give you, this program prints a lot of the BOUNDS suffixes on the screen as you iterate over the parts.

This is not so much a “tutorial” as an “example” that shows a lot of different kOS topics, such as:

- Using VecDraw() to draw lines and arrows.

- Using Vector rotations by multiplying a bounds’ `:FACING` by a position vector, which converts that position vector from a part-relative orientation to the absolute ship-raw reference frame the rest of kOS uses.

- Using Delegates in the VecDraw() constructor to tell it how to continually update its START and VEC properties.

- Using `TERMINAL:INPUT:GETCHAR()` to read keyboard input in the terminal.

- Using `Vessel:BOUNDS` and `Part:BOUNDS` to get bounding box information about the ship.

``` kerboscript
@lazyglobal off.
//
//  display_bounds.ks
//  -----------------
//
// A small example program that will show you how to
// read the BOUNDS information of Vessels and Parts,
// and will display the box as a set of Vecdraws.
// You may iterate over the parts with the N and P
// keys. (The "-1 th" part is to show the whole
// vessel's box).
//

// Because this example uses lots of delegates
// in its VECDRAWs, it needs the time to keep running
// those delegates each update, or else it really
// bogs down:
if CONFIG:IPU < 500 {
  set CONFIG:IPU to 500.
  HUDTEXT("NOTICE: EXAMPLE SCRIPT INCREASED CONFIG:IPU TO " + CONFIG:IPU,
    20, 2, 22, magenta, true).
}

// =======================================
// These are some utility functions for this
// example program to help display things:
// =======================================

function vector_tostring_rounded {
  // Same thing that vector:tostring() normally
  // does, but with more rounding so the display
  // doesn't get so big:
  parameter vec.

  return "V(" +
    round(vec:x,2) + ", " +
    round(vec:y,2) + ", " +
    round(vec:z,2) + ")".
}

local arrows is LIST().
function draw_abs_to_box {
  // Draws the vectors from origin TO the 2 opposite corners of the box:

  parameter B.

  // Wipe any old arrow draws off the screen.
  for arrow in arrows { set arrow:show to false. }
  wait 0.

  arrows:CLEAR().
  arrows:ADD(Vecdraw(
    {return V(0,0,0).}, {return B:ABSMIN.}, RGB(1,0,0.75), "ABSMIN", 1, true)).
  arrows:ADD(Vecdraw(
    {return V(0,0,0).}, {return B:ABSMAX.}, RGB(1,0,0.75), "ABSMAX", 1, true)).
}

local edges is LIST().
function draw_box {
  // Draws a bounds box as a set of 12 non-pointy
  // vecdraws along the box edges:
  parameter B.

  // Wipe any old edge draws off the screen.
  for edge in edges { set edge:show to false. }
  wait 0.

  // These need to calculate using relative coords to find all the box edges:
  local rel_x_size is B:RELMAX:X - B:RELMIN:X.
  local rel_y_size is B:RELMAX:Y - B:RELMIN:Y.
  local rel_z_size is B:RELMAX:Z - B:RELMIN:Z.

  edges:CLEAR().

  // The 4 edges parallel to the relative X axis:
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMIN:Y, B:RELMIN:Z).},
    {return B:FACING * V(rel_x_size, 0, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMIN:Y, B:RELMAX:Z).},
    {return B:FACING * V(rel_x_size, 0, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMAX:Y, B:RELMAX:Z).},
    {return B:FACING * V(rel_x_size, 0, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMAX:Y, B:RELMIN:Z).},
    {return B:FACING * V(rel_x_size, 0, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).

  // The 4 edges parallel to the relative Y axis:
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMIN:Y, B:RELMIN:Z).},
    {return B:FACING * V(0, rel_y_size, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMIN:Y, B:RELMAX:Z).},
    {return B:FACING * V(0, rel_y_size, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMAX:X, B:RELMIN:Y, B:RELMAX:Z).},
    {return B:FACING * V(0, rel_y_size, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMAX:X, B:RELMIN:Y, B:RELMIN:Z).},
    {return B:FACING * V(0, rel_y_size, 0).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).

  // The 4 edges parallel to the relative Z axis:
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMIN:Y, B:RELMIN:Z).},
    {return B:FACING * V(0, 0, rel_z_size).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMIN:X, B:RELMAX:Y, B:RELMIN:Z).},
    {return B:FACING * V(0, 0, rel_z_size).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMAX:X, B:RELMAX:Y, B:RELMIN:Z).},
    {return B:FACING * V(0, 0, rel_z_size).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
  edges:ADD(Vecdraw(
    {return B:ABSORIGIN + B:FACING * V(B:RELMAX:X, B:RELMIN:Y, B:RELMIN:Z).},
    {return B:FACING * V(0, 0, rel_z_size).},
    RGBA(1,0,1,0.75), "", 1, true, 0.02, false, false)).
}

//
// ===============================
//        main program
// ===============================
//

local pNum is -1.
local keyPress is "".

until keyPress = "q" {

  local box is 0. // will get set to the bounds box in a moment.
  local description is "".

  clearscreen.

  if pNum = -1 {
    // PART NUMBER -1 will be a special flag this
    // example program uses to mean "entire vessel".
    set box to ship:bounds.
    set description to ship:TOSTRING().
  } else {
    local p is ship:parts[pNum].
    set box to p:bounds.
    set description to "Part[" + pNum + "]:" + p:TOSTRING().
  }

  // These two functions do the actual drawing, and are defined
  // below in this file.  When trying to learn how this works,
  // look at draw_abs_to_box() first - it's the simpler one to
  // understand that just uses absolute coordinates.  The other
  // one, draw_box(), is more complex as it has to use the
  // relative coords to get all the other corners of the box:
  draw_abs_to_box(box).
  draw_box(box).

  print "Showing bounds of: " + description.
  print "-----------------------------------------------------------".
  print "        ABSMIN: " + vector_tostring_rounded(box:ABSMIN).
  print "        ABSMAX: " + vector_tostring_rounded(box:ABSMAX).
  print "     ABSORIGIN: " + vector_tostring_rounded(box:ABSORIGIN).
  print "     ABSCENTER: " + vector_tostring_rounded(box:ABSCENTER).
  print "        RELMIN: " + vector_tostring_rounded(box:RELMIN).
  print "        RELMAX: " + vector_tostring_rounded(box:RELMAX).
  print "       EXTENTS: " + vector_tostring_rounded(box:EXTENTS).
  print "          SIZE: " + vector_tostring_rounded(box:SIZE).
  print "     RELCENTER: " + vector_tostring_rounded(box:RELCENTER).
  print "     BOTTOMALT: " + round(box:BOTTOMALT,2).
  print "BOTTOMALTRADAR: " + round(box:BOTTOMALTRADAR,2).
  print "-----------------------------------------------------------".
  print "Press N for next, P for previous, Q for quit.".
  set keyPress to terminal:input:getchar().
  if keyPress = "n" set pNum to min(ship:parts:length-1, pNum + 1).
  if keyPress = "p" set pNum to max(-1, pNum - 1).

  clearvecdraws().
}
```


## Creating Reusable GUI Elements

In this tutorial, we describe how to make a TabWidget that can be reused as a general-purpose widget.

Contents

- **The End Result**

  - **1. “Import” the functionality into our script**

  - **2. Create a GUI**

  - **3. Add tabs**

  - **4. Choose tab programmatically**

  - **5. Handling the widgets on the tabs**

- **The Implementation**

  - **1. Creating the TabWidget**

  - **2. Images for the Tabs and Panels**

  - **3. Adding a Tab**

  - **3. Adding a Tab**

  - **4. Running the TabWidget**

  - **5. Testing with Communication Delay**

### **The End Result**

Starting from the end - how the user would like to *use* the TabWidget - is a good way to drive good encapsulation and to avoid forcing implementation details upon the end user.

You should have an image of what the final result will look like, and a feel for how it would be used. If you’re reproducing concepts that already exist, you can use existing art as a guide. Here, we just cheat and show a picture of the end result:

**(image: ../\_images/TabWidget.png)**

Now, from the coding side, how would we like to *use* our TabWidget?

#### **1. “Import” the functionality into our script**

The implementation is all contained in the single “TabWidget” directory. This allows us to easily share the implementation with multiple KSP installs, and with others online:

``` kerboscript
RUNONCEPATH("TabWidget/tabwidget").
```

#### **2. Create a GUI**

Our TabWidget should be usable in any context, but in this example, we just create it at the top-level. The AddTabWidget function should however accept any VBOX as the parameter:

``` kerboscript
LOCAL my_gui IS GUI(500).
LOCAL tabwidget IS AddTabWidget(my_gui).
```

#### **3. Add tabs**

We will want a function that adds a tab with a title on it, and returns a box into which we can put whatever widgets we want:

``` kerboscript
LOCAL page IS AddTab(tabwidget,"One").
page:ADDLABEL("This is page 1").
page:ADDLABEL("Put stuff here!").

LOCAL page IS AddTab(tabwidget,"Two").
page:ADDLABEL("This is page 2").
page:ADDLABEL("Put more stuff here!").

LOCAL page IS AddTab(tabwidget,"Three").
page:ADDLABEL("This is page 3").
page:ADDLABEL("Put even stuff here!").
```

#### **4. Choose tab programmatically**

Sometimes we might want a tab other than the first to be the one shown. For example, the first tab might be for launching into orbit from the surface, but if the vessel reboots and finds itself in space, the tab for setting up Maneuver Nodes might be a better default:

``` kerboscript
ChooseTab(tabwidget,1).
```

#### **5. Handling the widgets on the tabs**

The rest here is just boilerplate - we add a Close button to the top level, then show and run the GUI until the user presses the Close button:

``` kerboscript
LOCAL close IS my_gui:ADDBUTTON("Close").
my_gui:SHOW().
UNTIL close:PRESSED {
    // Handle processing of all the widgets on all the tabs.
    WAIT(0).
}
my_gui:HIDE().
```

### **The Implementation**

We now move on to the implementation of this desired functionality. We put everything below in the “TabWidget/tabwidget.ks” file, as suggested in the RUNONCEPATH above.

#### **1. Creating the TabWidget**

First, we implement the required “AddTabWidget” function. This function takes any box as a parameter (eg. the top level GUI, or one created by GUI:ADDVLAYOUT, GUI:ADDSCROLLBOX, etc.:

``` kerboscript
DECLARE FUNCTION AddTabWidget
{
        // Any box is allowed
        DECLARE PARAMETER box.

        // See if styles for the TabWidget components (tabs and panels) has
        // already been defined elsewhere. If not, define each one

        IF NOT box:GUI:SKIN:HAS("TabWidgetTab") {

                // The style for tabs is like a button, but it should smoothly connect
                // to the panel below it, especially if it is the current selected tab.

                LOCAL style IS box:GUI:SKIN:ADD("TabWidgetTab",box:GUI:SKIN:BUTTON).

                // Images are stored alongside the code.
                SET style:BG TO "TabWidget/images/back".
                SET style:ON:BG to "TabWidget/images/front".
                // Tweak the style.
                SET style:TEXTCOLOR TO RGBA(0.7,0.75,0.7,1).
                SET style:HOVER:BG TO "".
                SET style:HOVER_ON:BG TO "".
                SET style:MARGIN:H TO 0.
                SET style:MARGIN:BOTTOM TO 0.
        }
        IF NOT box:GUI:SKIN:HAS("TabWidgetPanel") {
                LOCAL style IS box:GUI:SKIN:ADD("TabWidgetPanel",box:GUI:SKIN:WINDOW).
                SET style:BG TO "TabWidget/images/panel".
                SET style:PADDING:TOP to 0.
        }

        // Add a vlayout (in case the box is a HBOX, for example),
        // then add a hlayout for the tabs and a stack to hols all the panels.
        LOCAL vbox IS box:ADDVLAYOUT.
        LOCAL tabs IS vbox:ADDHLAYOUT.
        LOCAL panels IS vbox:ADDSTACK.

        // any other customization of tabs and panels goes here

        // Return the empty TabWidget.
        RETURN vbox.
}
```

#### **2. Images for the Tabs and Panels**

The images are based on other elements to make them suit the style.

|  |  |  |
|----|----|----|
| The tab when in front: | (image: fronttabimage) | Based on Button normal state |
| The tab when in the back | (image: backtabimage) | Based on Button normal_on state |
| The panel below the tabs: | (image: paneltabimage) | Based on the GUI window background |

Note that these images need to be in the “TabWidget/images” directory, as referred to in the code above.

#### **3. Adding a Tab**

Next, we implement the required “AddTab” function. This function takes a TabWidget created by the previous function and adds another tab to the end with a given name. It returns a VBOX into which widgets for that page of the TabWidget can be added.:

``` kerboscript
DECLARE FUNCTION AddTab
{
        DECLARE PARAMETER tabwidget. // (the vbox)
        DECLARE PARAMETER tabname. // title for the tab

        // Get back the two widgets we created in AddTabWidget
        LOCAL hboxes IS tabwidget:WIDGETS.
        LOCAL tabs IS hboxes[0]. // the HLAYOUT
        LOCAL panels IS hboxes[1]. // the STACK

        // Add another panel, style it correctly
        LOCAL panel IS panels:ADDVBOX.
        SET panel:STYLE TO panel:GUI:SKIN:GET("TabWidgetPanel").

        // Add another tab, style it correctly
        LOCAL tab IS tabs:ADDBUTTON(tabname).
        SET tab:STYLE TO tab:GUI:SKIN:GET("TabWidgetTab").

        // Set the tab button to be exclusive - when
        // one tab goes up, the others go down.
        SET tab:TOGGLE TO true.
        SET tab:EXCLUSIVE TO true.

        // If this is the first tab, make it start already shown (make the tab presssed)
        // Otherwise, we hide it (even though the STACK will only show the first anyway,
        // but by keeping everything "correct", we can be a little more efficient later.
        IF panels:WIDGETS:LENGTH = 1 {
                SET tab:PRESSED TO true.
                panels:SHOWONLY(panel).
        } else {
                panel:HIDE().
        }


        // Add the tab and its corresponding panel to global variables,
        // in order to handle interaction later.
        TabWidget_alltabs:ADD(tab).
        TabWidget_allpanels:ADD(panel).

        RETURN panel.
}

// Global variables to allow interaction to be done later.
GLOBAL TabWidget_alltabs TO LIST().
GLOBAL TabWidget_allpanels TO LIST().
```

#### **3. Adding a Tab**

We want to be able to choose a specific tab to be shown, so we add a simple function to encapsulate that:

``` kerboscript
DECLARE FUNCTION ChooseTab
{
        DECLARE PARAMETER tabwidget. // The tab
        DECLARE PARAMETER tabnum. // Which tab to choose (0 is first)
        // Find the tabs hlayout - is is the first of the two we added
        LOCAL hboxes IS tabwidget:WIDGETS.
        LOCAL tabs IS hboxes[0].
        // Find the tab, and set it to be pressed
        SET tabs:WIDGETS[tabnum]:PRESSED TO true.
}
```

#### **4. Running the TabWidget**

Rather than ask the user to repeatedly call a function to run the TabWidget (which would also be fine, but not in our original design), we instead use a “trick” to watch the tab buttons to see if they get pressed, and raise the corresponding tab if they are:

``` kerboscript
WHEN True THEN {
        FROM { LOCAL x IS 0.} UNTIL x >= TabWidget_alltabs:LENGTH STEP { SET x TO x+1.} DO
        {
                // Earlier, we were careful to hide the panels that were not the current
                // one when they were added, so we can test if the panel is VISIBLE
                // to avoid the more expensive call to SHOWONLY every frame.
                IF TabWidget_alltabs[x]:PRESSED AND NOT TabWidget_allpanels[x]:VISIBLE {
                        TabWidget_allpanels[x]:parent:showonly(TabWidget_allpanels[x]).
                }
        }
        PRESERVE.
}
```

By using “WHEN True” and “PRESERVE”, this code effectively runs once every frame. It looks at all the tabs that have been created (even in multiple TabWidgets), and calls SHOWONLY on the STACK, giving it the panel that corresponds to the tab that was pressed. Since this code is executed every frame (but only once, since RUNONCEPATH ensures this WHEN statement only starts once), we are careful to do the minimum amount of processing necessary.

#### **5. Testing with Communication Delay**

When playing with communication delay enabled (eg. with RemoteTech), you will want to ensure that the GUI is still usable with interaction delays, and ensure it does not cause continuous communication on the link. For example, if you constantly show a label with very high precision decimal, it will probably be updating the label continuously, which would mean the communication delay icon is constantly shown. We can test our GUI without flying to Jool by artificially adding extra delay, and testing on the launch pad:

``` kerboscript
...
SET my_gui:EXTRADELAY TO 2.
...
```

The widget continues to work perfectly. Even if the user rapidly changes tab, the pages change as expected, though of course delayed.
