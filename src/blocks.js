import * as Blockly from 'blockly';
import './field_suffix.js'; // registers the 'field_suffix' dropdown

// KerboScript is loosely typed (e.g. "text " + number is valid concatenation),
// so we relax value type-checking. Block shapes (statement vs value vs boolean)
// still apply; only the named type arrays (Number/String/Boolean) are ignored.
class KosConnectionChecker extends Blockly.ConnectionChecker {
  doTypeChecks() {
    return true;
  }
}
Blockly.registry.register(
  Blockly.registry.Type.CONNECTION_CHECKER,
  Blockly.registry.DEFAULT,
  KosConnectionChecker,
  true
);

// Color palette per category
const COLOR_FLIGHT = '#d9544d';   // flight control
const COLOR_SENSOR = '#3b8eea';   // telemetry / direction
const COLOR_FLOW = '#9b59b6';     // flow control
const COLOR_IO = '#27ae60';       // output

/**
 * Custom kOS blocks. Built-in Blockly blocks (logic, math, variables, text)
 * are reused as-is and handled by the KerboScript generator.
 */
Blockly.defineBlocksWithJsonArray([
  // ---- Flight control ----
  {
    type: 'kos_lock_throttle',
    message0: 'lock THROTTLE to %1',
    args0: [{ type: 'input_value', name: 'VALUE', check: 'Number' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Set engine throttle. Value range 0.0 (off) to 1.0 (full).',
    helpUrl: '',
  },
  {
    type: 'kos_unlock_throttle',
    message0: 'unlock THROTTLE',
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Release cooked control of the throttle.',
  },
  {
    type: 'kos_lock_steering',
    message0: 'lock STEERING to %1',
    args0: [{ type: 'input_value', name: 'VALUE' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Aim the vessel at a direction (e.g. a HEADING or PROGRADE).',
  },
  {
    type: 'kos_unlock_steering',
    message0: 'unlock STEERING',
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Release cooked control of steering.',
  },
  {
    type: 'kos_stage',
    message0: 'STAGE',
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Activate the next stage (like pressing spacebar).',
  },
  {
    type: 'kos_toggle',
    message0: '%1 %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SYSTEM',
        options: [
          ['SAS', 'SAS'],
          ['RCS', 'RCS'],
          ['GEAR', 'GEAR'],
          ['LIGHTS', 'LIGHTS'],
          ['BRAKES', 'BRAKES'],
        ],
      },
      {
        type: 'field_dropdown',
        name: 'STATE',
        options: [
          ['on', 'ON'],
          ['off', 'OFF'],
        ],
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Turn a ship system on or off.',
  },

  // ---- Telemetry / direction (value blocks) ----
  {
    type: 'kos_heading',
    message0: 'HEADING ( compass %1 , pitch %2 )',
    args0: [
      { type: 'input_value', name: 'COMPASS', check: 'Number' },
      { type: 'input_value', name: 'PITCH', check: 'Number' },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_SENSOR,
    tooltip: 'A steering direction: compass bearing (0=N, 90=E) and pitch above horizon.',
  },
  {
    type: 'kos_direction',
    message0: '%1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'DIR',
        options: [
          ['PROGRADE', 'PROGRADE'],
          ['RETROGRADE', 'RETROGRADE'],
          ['UP', 'UP'],
          ['NORTH', 'NORTH'],
        ],
      },
    ],
    output: null,
    colour: COLOR_SENSOR,
    tooltip: 'A built-in steering direction.',
  },
  {
    type: 'kos_ship_value',
    message0: 'SHIP : %1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SUFFIX',
        options: [
          ['ALTITUDE', 'ALTITUDE'],
          ['APOAPSIS', 'APOAPSIS'],
          ['PERIAPSIS', 'PERIAPSIS'],
          ['VELOCITY:SURFACE:MAG', 'VELOCITY:SURFACE:MAG'],
          ['VELOCITY:ORBIT:MAG', 'VELOCITY:ORBIT:MAG'],
          ['AIRSPEED', 'AIRSPEED'],
          ['GROUNDSPEED', 'GROUNDSPEED'],
          ['LATITUDE', 'LATITUDE'],
          ['LONGITUDE', 'LONGITUDE'],
          ['DYNAMICPRESSURE (Q)', 'DYNAMICPRESSURE'],
          ['MASS', 'MASS'],
          ['MAXTHRUST', 'MAXTHRUST'],
          ['AVAILABLETHRUST', 'AVAILABLETHRUST'],
        ],
      },
    ],
    output: 'Number',
    colour: COLOR_SENSOR,
    tooltip: 'Read live telemetry from the active vessel.',
  },

  // ---- Flow control ----
  {
    type: 'kos_wait',
    message0: 'wait %1 seconds',
    args0: [{ type: 'input_value', name: 'SECONDS', check: 'Number' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Pause the program for a number of seconds.',
  },
  {
    type: 'kos_wait_until',
    message0: 'wait until %1',
    args0: [{ type: 'input_value', name: 'CONDITION', check: 'Boolean' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Pause until the condition becomes true.',
  },
  {
    type: 'kos_until',
    message0: 'until %1',
    args0: [{ type: 'input_value', name: 'CONDITION', check: 'Boolean' }],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'DO' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Repeat the inner blocks until the condition is true.',
  },

  // ---- Output ----
  {
    type: 'kos_print',
    message0: 'print %1',
    args0: [{ type: 'input_value', name: 'VALUE' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_IO,
    tooltip: 'Print a value to the terminal.',
  },
  {
    type: 'kos_clearscreen',
    message0: 'clear screen',
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_IO,
    tooltip: 'Clear the terminal screen.',
  },
  {
    type: 'kos_print_at',
    message0: 'print %1 at column %2 row %3',
    args0: [
      { type: 'input_value', name: 'VALUE' },
      { type: 'input_value', name: 'COL', check: 'Number' },
      { type: 'input_value', name: 'ROW', check: 'Number' },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_IO,
    tooltip: 'Print a value at a fixed terminal column/row (good for live HUDs).',
  },
]);

const COLOR_MATH = '#5b80a5';

// ---- Second batch: flow, structures, flight, math ----
Blockly.defineBlocksWithJsonArray([
  // ---- Flight control ----
  {
    type: 'kos_action_group',
    message0: '%1 %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'AG',
        options: [
          ['AG1', 'AG1'], ['AG2', 'AG2'], ['AG3', 'AG3'], ['AG4', 'AG4'], ['AG5', 'AG5'],
          ['AG6', 'AG6'], ['AG7', 'AG7'], ['AG8', 'AG8'], ['AG9', 'AG9'], ['AG10', 'AG10'],
        ],
      },
      {
        type: 'field_dropdown',
        name: 'STATE',
        options: [['on', 'ON'], ['off', 'OFF'], ['toggle', 'TOGGLE']],
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Trigger one of the custom action groups (AG1..AG10).',
  },
  {
    type: 'kos_sas_mode',
    message0: 'set SAS mode to %1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'MODE',
        options: [
          ['stability assist', 'STABILITYASSIST'],
          ['prograde', 'PROGRADE'],
          ['retrograde', 'RETROGRADE'],
          ['normal', 'NORMAL'],
          ['anti-normal', 'ANTINORMAL'],
          ['radial out', 'RADIALOUT'],
          ['radial in', 'RADIALIN'],
          ['target', 'TARGET'],
          ['anti-target', 'ANTITARGET'],
          ['maneuver', 'MANEUVER'],
        ],
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Set the stock SAS mode. Do not combine with LOCK STEERING.',
  },
  {
    type: 'kos_set_target',
    message0: 'set TARGET to %1',
    args0: [{ type: 'field_input', name: 'NAME', text: 'Mun' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Set the navigation target by name (a body or vessel).',
  },

  // ---- Telemetry / structures (value blocks) ----
  {
    type: 'kos_alt_value',
    message0: 'ALT : %1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SUFFIX',
        options: [['RADAR', 'RADAR'], ['APOAPSIS', 'APOAPSIS'], ['PERIAPSIS', 'PERIAPSIS']],
      },
    ],
    output: 'Number',
    colour: COLOR_SENSOR,
    tooltip: 'Altitude readings. RADAR is height above the terrain directly below.',
  },
  {
    type: 'kos_body_value',
    message0: 'BODY %1 : %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'BODY',
        options: [
          ['Kerbin', 'Kerbin'], ['Mun', 'Mun'], ['Minmus', 'Minmus'],
          ['Duna', 'Duna'], ['Kerbol (Sun)', 'Sun'],
        ],
      },
      {
        type: 'field_dropdown',
        name: 'SUFFIX',
        options: [
          ['RADIUS', 'RADIUS'],
          ['MU (grav. param)', 'MU'],
          ['MASS', 'MASS'],
          ['ATM:HEIGHT', 'ATM:HEIGHT'],
        ],
      },
    ],
    inputsInline: true,
    output: 'Number',
    colour: COLOR_SENSOR,
    tooltip: 'Read a property of a celestial body.',
  },
  {
    type: 'kos_vector',
    message0: 'V ( %1 , %2 , %3 )',
    args0: [
      { type: 'input_value', name: 'X', check: 'Number' },
      { type: 'input_value', name: 'Y', check: 'Number' },
      { type: 'input_value', name: 'Z', check: 'Number' },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_SENSOR,
    tooltip: 'Build a 3D vector V(x, y, z).',
  },
  {
    type: 'kos_constant',
    message0: '%1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'C',
        options: [['π (PI)', 'PI'], ['e (Euler)', 'E']],
      },
    ],
    output: 'Number',
    colour: COLOR_MATH,
    tooltip: 'A fundamental constant from the CONSTANT structure.',
  },

  // ---- Flow control ----
  {
    type: 'kos_repeat',
    message0: 'repeat %1 times',
    args0: [{ type: 'input_value', name: 'TIMES', check: 'Number' }],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'DO' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Run the inner blocks a fixed number of times (uses a FROM loop).',
  },
  {
    type: 'kos_break',
    message0: 'break out of loop',
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Exit the innermost UNTIL/FROM loop immediately.',
  },
  {
    type: 'kos_when_then',
    message0: 'when %1',
    args0: [{ type: 'input_value', name: 'CONDITION', check: 'Boolean' }],
    message1: 'then %1',
    args1: [{ type: 'input_statement', name: 'DO' }],
    message2: 'keep watching afterwards (PRESERVE) %1',
    args2: [{ type: 'field_checkbox', name: 'PRESERVE', checked: false }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Register a background trigger: when the condition becomes true, run the blocks. ' +
      'With PRESERVE it stays active and fires again next time.',
  },

  // ---- Math (custom) ----
  {
    type: 'kos_minmax',
    message0: '%1 ( %2 , %3 )',
    args0: [
      {
        type: 'field_dropdown',
        name: 'OP',
        options: [['min', 'MIN'], ['max', 'MAX']],
      },
      { type: 'input_value', name: 'A', check: 'Number' },
      { type: 'input_value', name: 'B', check: 'Number' },
    ],
    inputsInline: true,
    output: 'Number',
    colour: COLOR_MATH,
    tooltip: 'The smaller (MIN) or larger (MAX) of two numbers.',
  },
]);

const COLOR_MANEUVER = '#e67e22';
const COLOR_RAW = '#7d8a99';

// ---- Raw passthrough blocks (manual use + import fallback) ----
Blockly.defineBlocksWithJsonArray([
  {
    type: 'kos_raw',
    message0: 'raw %1',
    args0: [{ type: 'field_input', name: 'CODE', text: '// raw kerboscript' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_RAW,
    tooltip: 'One line of literal KerboScript, emitted verbatim. Used for code that has no block yet.',
  },
  {
    type: 'kos_raw_value',
    message0: 'raw ( %1 )',
    args0: [{ type: 'field_input', name: 'CODE', text: 'expr' }],
    output: null,
    colour: COLOR_RAW,
    tooltip: 'A literal KerboScript expression with no dedicated block yet.',
  },
]);

// ---- Third batch: maneuver nodes, ORBIT / TARGET ----
Blockly.defineBlocksWithJsonArray([
  // ---- Orbit / target telemetry ----
  {
    type: 'kos_orbit_value',
    message0: '%1 : ORBIT : %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SRC',
        options: [['SHIP', 'SHIP'], ['TARGET', 'TARGET']],
      },
      {
        type: 'field_dropdown',
        name: 'SUFFIX',
        options: [
          ['APOAPSIS', 'APOAPSIS'],
          ['PERIAPSIS', 'PERIAPSIS'],
          ['ECCENTRICITY', 'ECCENTRICITY'],
          ['INCLINATION', 'INCLINATION'],
          ['PERIOD', 'PERIOD'],
          ['SEMIMAJORAXIS', 'SEMIMAJORAXIS'],
          ['LAN', 'LAN'],
          ['ARGUMENTOFPERIAPSIS', 'ARGUMENTOFPERIAPSIS'],
          ['TRUEANOMALY', 'TRUEANOMALY'],
        ],
      },
    ],
    inputsInline: true,
    output: 'Number',
    colour: COLOR_SENSOR,
    tooltip: 'Read an orbital element of the ship or the target.',
  },
  {
    type: 'kos_target_value',
    message0: 'TARGET : %1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SUFFIX',
        options: [
          ['DISTANCE (POSITION:MAG)', 'POSITION:MAG'],
          ['ALTITUDE', 'ALTITUDE'],
          ['APOAPSIS', 'APOAPSIS'],
          ['PERIAPSIS', 'PERIAPSIS'],
          ['VELOCITY:ORBIT:MAG', 'VELOCITY:ORBIT:MAG'],
        ],
      },
    ],
    output: 'Number',
    colour: COLOR_SENSOR,
    tooltip: 'Read data about the current TARGET. Requires a target to be set first.',
  },

  // ---- Maneuver nodes ----
  {
    type: 'kos_node',
    message0: 'node at T+ %1 s | radial %2 normal %3 prograde %4',
    args0: [
      { type: 'input_value', name: 'TIME', check: 'Number' },
      { type: 'input_value', name: 'RADIAL', check: 'Number' },
      { type: 'input_value', name: 'NORMAL', check: 'Number' },
      { type: 'input_value', name: 'PROGRADE', check: 'Number' },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_MANEUVER,
    tooltip: 'Create a maneuver node. Time is seconds from now (TIME:SECONDS + value).',
  },
  {
    type: 'kos_nextnode',
    message0: 'next node',
    output: null,
    colour: COLOR_MANEUVER,
    tooltip: 'The next maneuver node already on the flight plan (NEXTNODE).',
  },
  {
    type: 'kos_add_node',
    message0: 'add node %1',
    args0: [{ type: 'input_value', name: 'NODE' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_MANEUVER,
    tooltip: 'Add a maneuver node to the flight plan.',
  },
  {
    type: 'kos_remove_node',
    message0: 'remove node %1',
    args0: [{ type: 'input_value', name: 'NODE' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_MANEUVER,
    tooltip: 'Remove a maneuver node from the flight plan.',
  },
  {
    type: 'kos_node_suffix',
    message0: '%1 : %2',
    args0: [
      { type: 'input_value', name: 'NODE' },
      {
        type: 'field_dropdown',
        name: 'SUFFIX',
        options: [
          ['ETA', 'ETA'],
          ['PROGRADE', 'PROGRADE'],
          ['RADIALOUT', 'RADIALOUT'],
          ['NORMAL', 'NORMAL'],
          ['DELTAV:MAG', 'DELTAV:MAG'],
          ['BURNVECTOR', 'BURNVECTOR'],
        ],
      },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_MANEUVER,
    tooltip: 'Read a property of a maneuver node (e.g. next node : ETA).',
  },
]);

const COLOR_VAR = '#a55b80';

// ---- P1 batch: generic LOCK, general FROM loop, ROUND to places ----
Blockly.defineBlocksWithJsonArray([
  {
    type: 'kos_local_declare',
    message0: '%1 %2 to %3',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SCOPE',
        options: [
          ['local', 'LOCAL'],
          ['global', 'GLOBAL'],
        ],
      },
      { type: 'field_variable', name: 'VAR', variable: 'value' },
      { type: 'input_value', name: 'VALUE' },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_VAR,
    tooltip:
      'Declare a variable in the current scope: LOCAL is visible only inside the ' +
      'enclosing braces/function; GLOBAL is visible everywhere.',
  },
  {
    type: 'kos_lock_var',
    message0: 'lock %1 to %2',
    args0: [
      { type: 'field_variable', name: 'VAR', variable: 'value' },
      { type: 'input_value', name: 'VALUE' },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_VAR,
    tooltip: 'LOCK: continuously recompute a variable from an expression every time it is read.',
  },
  {
    type: 'kos_from_loop',
    message0: 'from %1',
    args0: [{ type: 'input_statement', name: 'INIT' }],
    message1: 'until %1',
    args1: [{ type: 'input_value', name: 'CONDITION', check: 'Boolean' }],
    message2: 'step %1',
    args2: [{ type: 'input_statement', name: 'STEP' }],
    message3: 'do %1',
    args3: [{ type: 'input_statement', name: 'DO' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'General FROM loop: run INIT once, then while CONDITION is true repeat DO followed by STEP.',
  },
  {
    type: 'kos_round_places',
    message0: 'round %1 to %2 places',
    args0: [
      { type: 'input_value', name: 'VALUE', check: 'Number' },
      { type: 'input_value', name: 'PLACES', check: 'Number' },
    ],
    inputsInline: true,
    output: 'Number',
    colour: COLOR_MATH,
    tooltip: 'Round a number to a given number of decimal places: ROUND(value, places).',
  },
]);

const COLOR_STRUCT = '#16a085';

// ---- P2 batch: generic suffix access + PID ----
Blockly.defineBlocksWithJsonArray([
  {
    type: 'kos_builtin',
    message0: '%1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'BUILTIN',
        options: [
          ['SHIP', 'SHIP'], ['TARGET', 'TARGET'], ['BODY', 'BODY'],
          ['TERMINAL', 'TERMINAL'], ['STEERINGMANAGER', 'STEERINGMANAGER'],
          ['KUNIVERSE', 'KUNIVERSE'], ['CORE', 'CORE'], ['TIME', 'TIME'],
          ['ETA', 'ETA'], ['ALT', 'ALT'],
        ],
      },
    ],
    output: null,
    colour: COLOR_STRUCT,
    tooltip: 'A built-in kOS object you can read suffixes from.',
  },
  {
    type: 'kos_suffix_get',
    message0: '%1 : %2',
    args0: [
      { type: 'input_value', name: 'OBJ' },
      { type: 'field_suffix', name: 'SUFFIX', text: 'SUFFIX' },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_STRUCT,
    tooltip: 'Read any suffix from a value, e.g. SHIP:VERTICALSPEED or pid:ERROR.',
  },
  {
    type: 'kos_suffix_set',
    message0: 'set %1 : %2 to %3',
    args0: [
      { type: 'input_value', name: 'OBJ' },
      { type: 'field_suffix', name: 'SUFFIX', text: 'SUFFIX' },
      { type: 'input_value', name: 'VALUE' },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_STRUCT,
    tooltip: 'Set any settable suffix, e.g. SET pid:SETPOINT TO 30 or SET SHIP:CONTROL:FORE TO 1.',
  },
  {
    type: 'kos_pidloop',
    message0: 'PIDLOOP ( Kp %1 Ki %2 Kd %3 )',
    args0: [
      { type: 'input_value', name: 'KP', check: 'Number' },
      { type: 'input_value', name: 'KI', check: 'Number' },
      { type: 'input_value', name: 'KD', check: 'Number' },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Create a PID controller. Tune limits later with SET pid:MINOUTPUT / :MAXOUTPUT.',
  },
  {
    type: 'kos_pid_update',
    message0: '%1 : update ( time %2 input %3 )',
    args0: [
      { type: 'input_value', name: 'OBJ' },
      { type: 'input_value', name: 'TIME', check: 'Number' },
      { type: 'input_value', name: 'INPUT', check: 'Number' },
    ],
    inputsInline: true,
    output: 'Number',
    colour: COLOR_FLIGHT,
    tooltip: 'Run one PID step and return the control output: pid:UPDATE(time, input).',
  },
]);

const COLOR_WARP = '#d4a017';

// ---- Time warp ----
Blockly.defineBlocksWithJsonArray([
  {
    type: 'kos_warp_mode',
    message0: 'set warp mode to %1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'MODE',
        options: [['rails', 'RAILS'], ['physics', 'PHYSICS']],
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_WARP,
    tooltip: 'Set the time-warp mode (KUNIVERSE:TIMEWARP:MODE). RAILS = on-rails, PHYSICS = physics warp.',
  },
  {
    type: 'kos_warp_set',
    message0: 'set warp to %1',
    args0: [{ type: 'input_value', name: 'WARP', check: 'Number' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_WARP,
    tooltip: 'Set the warp index (KUNIVERSE:TIMEWARP:WARP). 0 = normal speed, 1..7 faster.',
  },
  {
    type: 'kos_warp_to',
    message0: 'warp to time %1 s',
    args0: [{ type: 'input_value', name: 'TIME', check: 'Number' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_WARP,
    tooltip: 'Warp forward to a universal timestamp in seconds (KUNIVERSE:TIMEWARP:WARPTO).',
  },
  {
    type: 'kos_warp_cancel',
    message0: 'cancel warp',
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_WARP,
    tooltip: 'Stop any active time warp (KUNIVERSE:TIMEWARP:CANCELWARP).',
  },
]);

// ---- P3 + P4 batch: vectors, lists/FOR..IN, RUNPATH, raw control ----
Blockly.defineBlocksWithJsonArray([
  // Vector math
  {
    type: 'kos_vec_op',
    message0: '%1 ( %2 , %3 )',
    args0: [
      {
        type: 'field_dropdown',
        name: 'OP',
        options: [['dot (VDOT)', 'VDOT'], ['cross (VCRS)', 'VCRS'], ['angle (VANG)', 'VANG']],
      },
      { type: 'input_value', name: 'A' },
      { type: 'input_value', name: 'B' },
    ],
    inputsInline: true,
    output: null,
    colour: COLOR_SENSOR,
    tooltip: 'Vector operation: VDOT (dot product), VCRS (cross product), VANG (angle in degrees).',
  },
  {
    type: 'kos_arctan2',
    message0: 'arctan2 ( y %1 , x %2 )',
    args0: [
      { type: 'input_value', name: 'Y', check: 'Number' },
      { type: 'input_value', name: 'X', check: 'Number' },
    ],
    inputsInline: true,
    output: 'Number',
    colour: COLOR_MATH,
    tooltip: 'Two-argument arctangent in degrees: ARCTAN2(y, x).',
  },
  {
    type: 'kos_facing_vector',
    message0: 'ship facing %1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'VEC',
        options: [['forward', 'FOREVECTOR'], ['starboard', 'STARVECTOR'], ['top', 'TOPVECTOR']],
      },
    ],
    output: null,
    colour: COLOR_SENSOR,
    tooltip: 'A unit vector of the ship orientation: SHIP:FACING:FOREVECTOR / STARVECTOR / TOPVECTOR.',
  },

  // Lists + iteration
  {
    type: 'kos_list_new',
    message0: 'new empty list',
    output: null,
    colour: COLOR_SENSOR,
    tooltip: 'Create a new empty list: LIST().',
  },
  {
    type: 'kos_list_add',
    message0: 'add %1 to list %2',
    args0: [
      { type: 'input_value', name: 'VALUE' },
      { type: 'input_value', name: 'LIST' },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_SENSOR,
    tooltip: 'Append a value to a list: list:ADD(value).',
  },
  {
    type: 'kos_list_things',
    message0: 'list %1 in %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'KIND',
        options: [
          ['engines', 'ENGINES'], ['parts', 'PARTS'], ['resources', 'RESOURCES'],
          ['bodies', 'BODIES'], ['targets', 'TARGETS'], ['processors', 'PROCESSORS'],
        ],
      },
      { type: 'field_variable', name: 'VAR', variable: 'items' },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Gather game objects into a list variable: LIST ENGINES IN myList.',
  },
  {
    type: 'kos_for_in',
    message0: 'for each %1 in %2',
    args0: [
      { type: 'field_variable', name: 'VAR', variable: 'item' },
      { type: 'input_value', name: 'LIST' },
    ],
    message1: 'do %1',
    args1: [{ type: 'input_statement', name: 'DO' }],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Iterate over each element of a list: FOR item IN list { ... }.',
  },

  // Program / raw control
  {
    type: 'kos_runpath',
    message0: 'run program %1',
    args0: [{ type: 'field_input', name: 'PATH', text: 'program.ks' }],
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLOW,
    tooltip: 'Run another script file: RUNPATH("file.ks").',
  },
  {
    type: 'kos_raw_control',
    message0: 'set ship control %1 to %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'AXIS',
        options: [
          ['pilot main throttle', 'PILOTMAINTHROTTLE'],
          ['main throttle', 'MAINTHROTTLE'],
          ['yaw', 'YAW'], ['pitch', 'PITCH'], ['roll', 'ROLL'],
          ['fore', 'FORE'], ['starboard', 'STARBOARD'], ['top', 'TOP'],
          ['wheel steer', 'WHEELSTEER'], ['wheel throttle', 'WHEELTHROTTLE'],
          ['neutralize', 'NEUTRALIZE'],
        ],
      },
      { type: 'input_value', name: 'VALUE' },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    colour: COLOR_FLIGHT,
    tooltip: 'Directly set a raw flight control axis: SET SHIP:CONTROL:... TO value.',
  },
]);
