// Ready-to-load example programs. Each example is authored as readable
// KerboScript and converted to a Blockly workspace by the importer at load time,
// so what you see here is exactly what the blocks round-trip to. Grouped by
// category for the example picker.

import { parseKerboscript } from './parser.js';

const rawExamples = [
  // ---- Basics ------------------------------------------------------------
  {
    id: 'launch',
    name: 'Launch to space',
    category: 'Basics',
    src: `CLEARSCREEN.
PRINT "Launching!".
LOCK THROTTLE TO 1.
LOCK STEERING TO HEADING(90, 90).
STAGE.
WAIT UNTIL SHIP:ALTITUDE > 70000.
UNLOCK STEERING.
UNLOCK THROTTLE.
PRINT "Reached space!".`,
  },
  {
    id: 'gravity-turn',
    name: 'Gravity turn to orbit',
    category: 'Basics',
    src: `CLEARSCREEN.
PRINT "Gravity turn launch".
LOCK THROTTLE TO 1.
LOCK STEERING TO HEADING(90, 90).
STAGE.
WAIT UNTIL SHIP:ALTITUDE > 1000.
LOCK STEERING TO HEADING(90, 60).
WAIT UNTIL SHIP:ALTITUDE > 10000.
LOCK STEERING TO HEADING(90, 30).
WAIT UNTIL SHIP:APOAPSIS > 80000.
LOCK THROTTLE TO 0.
UNLOCK STEERING.
PRINT "Coasting to apoapsis".`,
  },
  {
    id: 'countdown',
    name: 'Countdown & stage',
    category: 'Basics',
    src: `CLEARSCREEN.
PRINT "T-minus 3...".
WAIT 1.
PRINT "2...".
WAIT 1.
PRINT "1...".
WAIT 1.
PRINT "Liftoff!".
LOCK THROTTLE TO 1.
STAGE.`,
  },

  // ---- Practical (PID & full programs) -----------------------------------
  {
    id: 'pid-hover',
    name: 'PID altitude hover',
    category: 'Practical (PID & full programs)',
    src: `// Hold a target altitude by driving throttle with a PID loop.
CLEARSCREEN.
LOCAL targetAlt TO 100.
LOCAL altPID TO PIDLOOP(0.05, 0.01, 0.1).
SET altPID:SETPOINT TO targetAlt.
SET altPID:MAXOUTPUT TO 1.
SET altPID:MINOUTPUT TO 0.
STAGE.
LOCK STEERING TO UP.
LOCK THROTTLE TO altPID:UPDATE(TIME:SECONDS, SHIP:ALTITUDE).
UNTIL FALSE {
  PRINT "Altitude: " + ROUND(SHIP:ALTITUDE, 1) + " m   " AT (2, 3).
  PRINT "Throttle: " + ROUND(altPID:OUTPUT, 2) + "   " AT (2, 4).
  WAIT 0.1.
}`,
  },
  {
    id: 'pid-landing',
    name: 'PID soft landing',
    category: 'Practical (PID & full programs)',
    src: `// Soft landing: a PID loop holds a constant descent rate, then cuts throttle.
CLEARSCREEN.
LOCAL descentPID TO PIDLOOP(0.2, 0.0, 0.05).
SET descentPID:SETPOINT TO -5.
SET descentPID:MAXOUTPUT TO 1.
SET descentPID:MINOUTPUT TO 0.
LOCK STEERING TO UP.
LOCK THROTTLE TO descentPID:UPDATE(TIME:SECONDS, SHIP:VERTICALSPEED).
UNTIL ALT:RADAR < 5 {
  PRINT "Radar alt: " + ROUND(ALT:RADAR, 1) + " m   " AT (2, 3).
  PRINT "V-speed:   " + ROUND(SHIP:VERTICALSPEED, 2) + "   " AT (2, 4).
  WAIT 0.05.
}
LOCK THROTTLE TO 0.
UNLOCK STEERING.
PRINT "Touchdown!".`,
  },
  {
    id: 'auto-launch',
    name: 'Auto-staging launch to orbit',
    category: 'Practical (PID & full programs)',
    src: `// Full ascent: auto-stage on flameout + altitude-driven gravity turn.
CLEARSCREEN.
LOCAL targetApo TO 80000.
LOCK THROTTLE TO 1.
LOCK STEERING TO HEADING(90, 90).
STAGE.

// Drop a spent stage automatically whenever thrust disappears.
WHEN SHIP:MAXTHRUST < 0.1 THEN {
  PRINT "Staging!".
  STAGE.
  PRESERVE.
}

// Pitch over smoothly as we climb until apoapsis is high enough.
FROM { LOCAL pitch TO 90. } UNTIL SHIP:APOAPSIS > targetApo STEP { SET pitch TO 90 - 60 * (SHIP:ALTITUDE / 45000). } DO {
  LOCK STEERING TO HEADING(90, MAX(pitch, 30)).
  PRINT "Apoapsis: " + ROUND(SHIP:APOAPSIS, 0) + " m   " AT (2, 3).
  WAIT 0.2.
}
LOCK THROTTLE TO 0.
UNLOCK STEERING.
PRINT "Target apoapsis reached - coasting.".`,
  },
  {
    id: 'engine-readout',
    name: 'Engine list readout',
    category: 'Practical (PID & full programs)',
    src: `// Iterate over the active engines and print their thrust.
CLEARSCREEN.
LOCAL engs TO LIST().
LIST ENGINES IN engs.
PRINT "Active engines: " + engs:LENGTH.
FOR e IN engs {
  PRINT e:NAME + ": " + ROUND(e:THRUST, 1) + " kN".
}
PRINT "Total thrust: " + ROUND(SHIP:AVAILABLETHRUST, 1) + " kN".`,
  },
];

// Convert each example's source to a Blockly workspace state via the importer.
export const examples = rawExamples.map((ex) => ({
  id: ex.id,
  name: ex.name,
  category: ex.category,
  state: parseKerboscript(ex.src).state,
}));

// Backwards-compatible default used on first load.
export const exampleWorkspace = examples[0].state;
