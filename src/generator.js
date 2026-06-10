import * as Blockly from 'blockly';

/**
 * KerboScript code generator.
 *
 * KerboScript notes that shape this generator:
 *  - statements end with a period ('.')
 *  - blocks use braces: IF cond { ... } / UNTIL cond { ... }
 *  - comparison: =  <>  <  >  <=  >=   boolean: AND / OR / NOT
 *  - lazy globals: SET name TO value.  (no declaration needed)
 */
export const kos = new Blockly.Generator('KerboScript');

// Operator precedence (low number = binds tighter).
kos.ORDER_ATOMIC = 0;
kos.ORDER_FUNCTION_CALL = 1;
kos.ORDER_UNARY = 2;
kos.ORDER_POWER = 3;
kos.ORDER_MUL_DIV = 4;
kos.ORDER_ADD_SUB = 5;
kos.ORDER_RELATIONAL = 6;
kos.ORDER_LOGICAL_NOT = 7;
kos.ORDER_LOGICAL_AND = 8;
kos.ORDER_LOGICAL_OR = 9;
kos.ORDER_NONE = 99;

kos.INDENT = '  ';

// Reserved KerboScript keywords that must not be used as variable names.
kos.addReservedWords(
  'set,to,is,lock,unlock,if,else,until,from,for,when,then,on,off,wait,print,' +
    'stage,toggle,declare,parameter,function,return,local,global,break,preserve,' +
    'and,or,not,true,false,list,clearscreen'
);

kos.init = function (workspace) {
  this.nameDB_ = this.nameDB_ || new Blockly.Names(this.RESERVED_WORDS_);
  this.nameDB_.setVariableMap(workspace.getVariableMap());
  this.nameDB_.populateVariables(workspace);
  this.nameDB_.populateProcedures(workspace);

  // Function definitions are collected here and emitted once in finish().
  this.definitions_ = Object.create(null);

  // Parameters of user functions are declared with DECLARE PARAMETER inside the
  // function, so they must NOT be hoisted into the file-top DECLARE block.
  const excludedIds = new Set();
  const defBlocks = workspace
    .getBlocksByType('procedures_defnoreturn', false)
    .concat(workspace.getBlocksByType('procedures_defreturn', false));
  for (const block of defBlocks) {
    if (block.getVarModels) {
      for (const model of block.getVarModels()) excludedIds.add(model.getId());
    }
  }
  // LOCK, FOR..IN and LOCAL/GLOBAL declarations define their own variable, so
  // it must not also be hoisted into the file-top DECLARE block.
  for (const type of ['kos_lock_var', 'kos_for_in', 'kos_local_declare']) {
    for (const block of workspace.getBlocksByType(type, false)) {
      const id = block.getFieldValue('VAR');
      if (id) excludedIds.add(id);
    }
  }

  // Declare every other user variable at the top of the file. KerboScript has
  // lazy globals (SET alone works), but explicit declarations are cleaner and
  // avoid referencing a variable that was never assigned.
  this.variableDeclarations_ = Blockly.Variables.allUsedVarModels(workspace)
    .filter((model) => !excludedIds.has(model.getId()))
    .map((model) => this.nameDB_.getName(model.getId(), Blockly.Names.NameType.VARIABLE));
};

kos.finish = function (code) {
  const decls = (this.variableDeclarations_ || []).map((name) => `DECLARE ${name} TO 0.`);
  const defs = Object.values(this.definitions_ || {});
  this.variableDeclarations_ = undefined;
  this.definitions_ = undefined;

  const sections = [];
  if (decls.length) sections.push(decls.join('\n'));
  if (defs.length) sections.push(defs.join('\n\n'));
  if (code.trim()) sections.push(code.trimEnd());
  return sections.length ? sections.join('\n\n') + '\n' : '';
};

/** Append a period-terminated statement and indent nested blocks. */
kos.scrub_ = function (block, code, thisOnly) {
  const nextBlock = block.nextConnection && block.nextConnection.targetBlock();
  const nextCode = thisOnly ? '' : this.blockToCode(nextBlock);
  return code + nextCode;
};

// ---------------------------------------------------------------------------
// Custom kOS blocks
// ---------------------------------------------------------------------------
kos.forBlock['kos_lock_throttle'] = function (block, gen) {
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `LOCK THROTTLE TO ${value}.\n`;
};

kos.forBlock['kos_unlock_throttle'] = function () {
  return 'UNLOCK THROTTLE.\n';
};

kos.forBlock['kos_lock_steering'] = function (block, gen) {
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || 'PROGRADE';
  return `LOCK STEERING TO ${value}.\n`;
};

kos.forBlock['kos_unlock_steering'] = function () {
  return 'UNLOCK STEERING.\n';
};

kos.forBlock['kos_stage'] = function () {
  return 'STAGE.\n';
};

kos.forBlock['kos_toggle'] = function (block) {
  const system = block.getFieldValue('SYSTEM');
  const state = block.getFieldValue('STATE');
  return `${system} ${state}.\n`;
};

kos.forBlock['kos_heading'] = function (block, gen) {
  const compass = gen.valueToCode(block, 'COMPASS', kos.ORDER_NONE) || '0';
  const pitch = gen.valueToCode(block, 'PITCH', kos.ORDER_NONE) || '0';
  return [`HEADING(${compass}, ${pitch})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_direction'] = function (block) {
  return [block.getFieldValue('DIR'), kos.ORDER_ATOMIC];
};

kos.forBlock['kos_ship_value'] = function (block) {
  return [`SHIP:${block.getFieldValue('SUFFIX')}`, kos.ORDER_ATOMIC];
};

kos.forBlock['kos_wait'] = function (block, gen) {
  const seconds = gen.valueToCode(block, 'SECONDS', kos.ORDER_NONE) || '1';
  return `WAIT ${seconds}.\n`;
};

kos.forBlock['kos_wait_until'] = function (block, gen) {
  const condition = gen.valueToCode(block, 'CONDITION', kos.ORDER_NONE) || 'TRUE';
  return `WAIT UNTIL ${condition}.\n`;
};

kos.forBlock['kos_until'] = function (block, gen) {
  const condition = gen.valueToCode(block, 'CONDITION', kos.ORDER_NONE) || 'FALSE';
  const branch = gen.statementToCode(block, 'DO');
  return `UNTIL ${condition} {\n${branch}}\n`;
};

kos.forBlock['kos_print'] = function (block, gen) {
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '""';
  return `PRINT ${value}.\n`;
};

kos.forBlock['kos_clearscreen'] = function () {
  return 'CLEARSCREEN.\n';
};

// ---------------------------------------------------------------------------
// Built-in Blockly blocks mapped to KerboScript
// ---------------------------------------------------------------------------
kos.forBlock['controls_if'] = function (block, gen) {
  let code = '';
  let n = 0;
  do {
    const cond = gen.valueToCode(block, 'IF' + n, kos.ORDER_NONE) || 'FALSE';
    const branch = gen.statementToCode(block, 'DO' + n);
    const keyword = n === 0 ? 'IF' : 'ELSE IF';
    code += `${keyword} ${cond} {\n${branch}}\n`;
    n++;
  } while (block.getInput('IF' + n));

  if (block.getInput('ELSE')) {
    const branch = gen.statementToCode(block, 'ELSE');
    code += `ELSE {\n${branch}}\n`;
  }
  return code;
};

kos.forBlock['logic_compare'] = function (block, gen) {
  const OPS = { EQ: '=', NEQ: '<>', LT: '<', LTE: '<=', GT: '>', GTE: '>=' };
  const op = OPS[block.getFieldValue('OP')];
  const a = gen.valueToCode(block, 'A', kos.ORDER_RELATIONAL) || '0';
  const b = gen.valueToCode(block, 'B', kos.ORDER_RELATIONAL) || '0';
  return [`${a} ${op} ${b}`, kos.ORDER_RELATIONAL];
};

kos.forBlock['logic_operation'] = function (block, gen) {
  const isAnd = block.getFieldValue('OP') === 'AND';
  const op = isAnd ? 'AND' : 'OR';
  const order = isAnd ? kos.ORDER_LOGICAL_AND : kos.ORDER_LOGICAL_OR;
  const a = gen.valueToCode(block, 'A', order) || 'FALSE';
  const b = gen.valueToCode(block, 'B', order) || 'FALSE';
  return [`${a} ${op} ${b}`, order];
};

kos.forBlock['logic_negate'] = function (block, gen) {
  const arg = gen.valueToCode(block, 'BOOL', kos.ORDER_LOGICAL_NOT) || 'FALSE';
  return [`NOT ${arg}`, kos.ORDER_LOGICAL_NOT];
};

kos.forBlock['logic_boolean'] = function (block) {
  return [block.getFieldValue('BOOL') === 'TRUE' ? 'TRUE' : 'FALSE', kos.ORDER_ATOMIC];
};

kos.forBlock['math_number'] = function (block) {
  const num = Number(block.getFieldValue('NUM'));
  const order = num < 0 ? kos.ORDER_UNARY : kos.ORDER_ATOMIC;
  return [String(num), order];
};

kos.forBlock['math_arithmetic'] = function (block, gen) {
  const INFO = {
    ADD: [' + ', kos.ORDER_ADD_SUB],
    MINUS: [' - ', kos.ORDER_ADD_SUB],
    MULTIPLY: [' * ', kos.ORDER_MUL_DIV],
    DIVIDE: [' / ', kos.ORDER_MUL_DIV],
    POWER: [' ^ ', kos.ORDER_POWER],
  };
  const [symbol, order] = INFO[block.getFieldValue('OP')];
  const a = gen.valueToCode(block, 'A', order) || '0';
  const b = gen.valueToCode(block, 'B', order) || '0';
  return [`${a}${symbol}${b}`, order];
};

kos.forBlock['text'] = function (block) {
  const text = block.getFieldValue('TEXT').replace(/"/g, '');
  return [`"${text}"`, kos.ORDER_ATOMIC];
};

kos.forBlock['variables_get'] = function (block, gen) {
  const name = gen.nameDB_.getName(
    block.getFieldValue('VAR'),
    Blockly.Names.NameType.VARIABLE
  );
  return [name, kos.ORDER_ATOMIC];
};

kos.forBlock['variables_set'] = function (block, gen) {
  const name = gen.nameDB_.getName(
    block.getFieldValue('VAR'),
    Blockly.Names.NameType.VARIABLE
  );
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `SET ${name} TO ${value}.\n`;
};

// ---------------------------------------------------------------------------
// Second batch: flight, structures, flow, math
// ---------------------------------------------------------------------------
kos.forBlock['kos_action_group'] = function (block) {
  const ag = block.getFieldValue('AG');
  const state = block.getFieldValue('STATE');
  return state === 'TOGGLE' ? `TOGGLE ${ag}.\n` : `${ag} ${state}.\n`;
};

kos.forBlock['kos_sas_mode'] = function (block) {
  return `SET SASMODE TO "${block.getFieldValue('MODE')}".\n`;
};

kos.forBlock['kos_set_target'] = function (block) {
  const name = block.getFieldValue('NAME').replace(/"/g, '');
  return `SET TARGET TO "${name}".\n`;
};

kos.forBlock['kos_alt_value'] = function (block) {
  return [`ALT:${block.getFieldValue('SUFFIX')}`, kos.ORDER_ATOMIC];
};

kos.forBlock['kos_body_value'] = function (block) {
  return [`BODY("${block.getFieldValue('BODY')}"):${block.getFieldValue('SUFFIX')}`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_vector'] = function (block, gen) {
  const x = gen.valueToCode(block, 'X', kos.ORDER_NONE) || '0';
  const y = gen.valueToCode(block, 'Y', kos.ORDER_NONE) || '0';
  const z = gen.valueToCode(block, 'Z', kos.ORDER_NONE) || '0';
  return [`V(${x}, ${y}, ${z})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_constant'] = function (block) {
  return [`CONSTANT:${block.getFieldValue('C')}`, kos.ORDER_ATOMIC];
};

kos.forBlock['kos_repeat'] = function (block, gen) {
  const times = gen.valueToCode(block, 'TIMES', kos.ORDER_NONE) || '0';
  const branch = gen.statementToCode(block, 'DO');
  const i = gen.nameDB_.getDistinctName('i', Blockly.Names.NameType.VARIABLE);
  return (
    `FROM { LOCAL ${i} IS 1. } UNTIL ${i} > ${times} STEP { SET ${i} TO ${i} + 1. } DO {\n` +
    `${branch}}\n`
  );
};

kos.forBlock['kos_break'] = function () {
  return 'BREAK.\n';
};

kos.forBlock['kos_when_then'] = function (block, gen) {
  const cond = gen.valueToCode(block, 'CONDITION', kos.ORDER_NONE) || 'FALSE';
  let branch = gen.statementToCode(block, 'DO');
  if (block.getFieldValue('PRESERVE') === 'TRUE') {
    branch += kos.INDENT + 'PRESERVE.\n';
  }
  return `WHEN ${cond} THEN {\n${branch}}\n`;
};

kos.forBlock['kos_print_at'] = function (block, gen) {
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '""';
  const col = gen.valueToCode(block, 'COL', kos.ORDER_NONE) || '0';
  const row = gen.valueToCode(block, 'ROW', kos.ORDER_NONE) || '0';
  return `PRINT ${value} AT(${col}, ${row}).\n`;
};

kos.forBlock['kos_minmax'] = function (block, gen) {
  const op = block.getFieldValue('OP');
  const a = gen.valueToCode(block, 'A', kos.ORDER_NONE) || '0';
  const b = gen.valueToCode(block, 'B', kos.ORDER_NONE) || '0';
  return [`${op}(${a}, ${b})`, kos.ORDER_FUNCTION_CALL];
};

// Built-in math blocks mapped to KerboScript functions (angles are in DEGREES).
kos.forBlock['math_single'] = function (block, gen) {
  const op = block.getFieldValue('OP');
  if (op === 'NEG') {
    const arg = gen.valueToCode(block, 'NUM', kos.ORDER_UNARY) || '0';
    return [`-${arg}`, kos.ORDER_UNARY];
  }
  const arg = gen.valueToCode(block, 'NUM', kos.ORDER_NONE) || '0';
  switch (op) {
    case 'ROOT': return [`SQRT(${arg})`, kos.ORDER_FUNCTION_CALL];
    case 'ABS': return [`ABS(${arg})`, kos.ORDER_FUNCTION_CALL];
    case 'LN': return [`LN(${arg})`, kos.ORDER_FUNCTION_CALL];
    case 'LOG10': return [`LOG10(${arg})`, kos.ORDER_FUNCTION_CALL];
    case 'EXP': return [`CONSTANT:E ^ (${arg})`, kos.ORDER_POWER];
    case 'POW10': return [`10 ^ (${arg})`, kos.ORDER_POWER];
    default: return [`SQRT(${arg})`, kos.ORDER_FUNCTION_CALL];
  }
};

kos.forBlock['math_trig'] = function (block, gen) {
  const MAP = { SIN: 'SIN', COS: 'COS', TAN: 'TAN', ASIN: 'ARCSIN', ACOS: 'ARCCOS', ATAN: 'ARCTAN' };
  const fn = MAP[block.getFieldValue('OP')] || 'SIN';
  const arg = gen.valueToCode(block, 'NUM', kos.ORDER_NONE) || '0';
  return [`${fn}(${arg})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['math_round'] = function (block, gen) {
  const MAP = { ROUND: 'ROUND', ROUNDUP: 'CEILING', ROUNDDOWN: 'FLOOR' };
  const fn = MAP[block.getFieldValue('OP')] || 'ROUND';
  const arg = gen.valueToCode(block, 'NUM', kos.ORDER_NONE) || '0';
  return [`${fn}(${arg})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['math_modulo'] = function (block, gen) {
  const a = gen.valueToCode(block, 'DIVIDEND', kos.ORDER_NONE) || '0';
  const b = gen.valueToCode(block, 'DIVISOR', kos.ORDER_NONE) || '1';
  return [`MOD(${a}, ${b})`, kos.ORDER_FUNCTION_CALL];
};

// ---------------------------------------------------------------------------
// Third batch: user functions, maneuver nodes, ORBIT / TARGET
// ---------------------------------------------------------------------------

// User functions. Definitions are stashed in definitions_ and emitted once,
// at the top of the file, by finish().
function defineProcedure(block, gen, withReturn) {
  const name = gen.nameDB_.getName(block.getFieldValue('NAME'), Blockly.Names.NameType.PROCEDURE);
  const params = (block.getVarModels ? block.getVarModels() : []).map((model) =>
    gen.nameDB_.getName(model.getId(), Blockly.Names.NameType.VARIABLE)
  );
  let body = '';
  for (const param of params) {
    body += gen.INDENT + `DECLARE PARAMETER ${param}.\n`;
  }
  body += gen.statementToCode(block, 'STACK');
  if (withReturn) {
    const value = gen.valueToCode(block, 'RETURN', kos.ORDER_NONE) || '';
    body += gen.INDENT + (value ? `RETURN ${value}.\n` : 'RETURN.\n');
  }
  gen.definitions_['%' + name] = `DECLARE FUNCTION ${name} {\n${body}}`;
  return null; // nothing emitted inline at the definition's location
}

kos.forBlock['procedures_defnoreturn'] = function (block, gen) {
  return defineProcedure(block, gen, false);
};

kos.forBlock['procedures_defreturn'] = function (block, gen) {
  return defineProcedure(block, gen, true);
};

function callArgs(block, gen) {
  const args = [];
  for (let i = 0; i < block.arguments_.length; i++) {
    args.push(gen.valueToCode(block, 'ARG' + i, kos.ORDER_NONE) || '0');
  }
  return args.join(', ');
}

kos.forBlock['procedures_callnoreturn'] = function (block, gen) {
  const name = gen.nameDB_.getName(block.getFieldValue('NAME'), Blockly.Names.NameType.PROCEDURE);
  return `${name}(${callArgs(block, gen)}).\n`;
};

kos.forBlock['procedures_callreturn'] = function (block, gen) {
  const name = gen.nameDB_.getName(block.getFieldValue('NAME'), Blockly.Names.NameType.PROCEDURE);
  return [`${name}(${callArgs(block, gen)})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['procedures_ifreturn'] = function (block, gen) {
  const condition = gen.valueToCode(block, 'CONDITION', kos.ORDER_NONE) || 'FALSE';
  let code = `IF ${condition} {\n`;
  if (block.hasReturnValue_) {
    const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
    code += gen.INDENT + `RETURN ${value}.\n`;
  } else {
    code += gen.INDENT + 'RETURN.\n';
  }
  return code + '}\n';
};

// Maneuver nodes
kos.forBlock['kos_node'] = function (block, gen) {
  const t = gen.valueToCode(block, 'TIME', kos.ORDER_NONE) || '0';
  const radial = gen.valueToCode(block, 'RADIAL', kos.ORDER_NONE) || '0';
  const normal = gen.valueToCode(block, 'NORMAL', kos.ORDER_NONE) || '0';
  const prograde = gen.valueToCode(block, 'PROGRADE', kos.ORDER_NONE) || '0';
  return [`NODE(TIME:SECONDS + ${t}, ${radial}, ${normal}, ${prograde})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_nextnode'] = function () {
  return ['NEXTNODE', kos.ORDER_ATOMIC];
};

kos.forBlock['kos_add_node'] = function (block, gen) {
  const node = gen.valueToCode(block, 'NODE', kos.ORDER_NONE) || 'NEXTNODE';
  return `ADD ${node}.\n`;
};

kos.forBlock['kos_remove_node'] = function (block, gen) {
  const node = gen.valueToCode(block, 'NODE', kos.ORDER_NONE) || 'NEXTNODE';
  return `REMOVE ${node}.\n`;
};

kos.forBlock['kos_node_suffix'] = function (block, gen) {
  const node = gen.valueToCode(block, 'NODE', kos.ORDER_FUNCTION_CALL) || 'NEXTNODE';
  return [`${node}:${block.getFieldValue('SUFFIX')}`, kos.ORDER_FUNCTION_CALL];
};

// Orbit / target telemetry
kos.forBlock['kos_orbit_value'] = function (block) {
  return [`${block.getFieldValue('SRC')}:ORBIT:${block.getFieldValue('SUFFIX')}`, kos.ORDER_ATOMIC];
};

kos.forBlock['kos_target_value'] = function (block) {
  return [`TARGET:${block.getFieldValue('SUFFIX')}`, kos.ORDER_ATOMIC];
};

// P1: generic LOCK, FROM loop, ROUND to places
kos.forBlock['kos_local_declare'] = function (block, gen) {
  const scope = block.getFieldValue('SCOPE') || 'LOCAL';
  const name = gen.nameDB_.getName(block.getFieldValue('VAR'), Blockly.Names.NameType.VARIABLE);
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `${scope} ${name} TO ${value}.\n`;
};

kos.forBlock['kos_lock_var'] = function (block, gen) {
  const name = gen.nameDB_.getName(block.getFieldValue('VAR'), Blockly.Names.NameType.VARIABLE);
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `LOCK ${name} TO ${value}.\n`;
};

kos.forBlock['kos_from_loop'] = function (block, gen) {
  const collapse = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean).join(' ');
  const init = collapse(gen.statementToCode(block, 'INIT')) || 'LOCAL i IS 0.';
  const cond = gen.valueToCode(block, 'CONDITION', kos.ORDER_NONE) || 'FALSE';
  const step = collapse(gen.statementToCode(block, 'STEP')) || 'SET i TO i + 1.';
  const body = gen.statementToCode(block, 'DO');
  return `FROM { ${init} } UNTIL ${cond} STEP { ${step} } DO {\n${body}}\n`;
};

kos.forBlock['kos_round_places'] = function (block, gen) {
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  const places = gen.valueToCode(block, 'PLACES', kos.ORDER_NONE) || '0';
  return [`ROUND(${value}, ${places})`, kos.ORDER_FUNCTION_CALL];
};

// P2: generic suffix access + PID
kos.forBlock['kos_builtin'] = function (block) {
  return [block.getFieldValue('BUILTIN'), kos.ORDER_ATOMIC];
};

kos.forBlock['kos_suffix_get'] = function (block, gen) {
  const obj = gen.valueToCode(block, 'OBJ', kos.ORDER_FUNCTION_CALL) || 'SHIP';
  return [`${obj}:${block.getFieldValue('SUFFIX')}`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_suffix_set'] = function (block, gen) {
  const obj = gen.valueToCode(block, 'OBJ', kos.ORDER_FUNCTION_CALL) || 'SHIP';
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `SET ${obj}:${block.getFieldValue('SUFFIX')} TO ${value}.\n`;
};

kos.forBlock['kos_pidloop'] = function (block, gen) {
  const kp = gen.valueToCode(block, 'KP', kos.ORDER_NONE) || '0';
  const ki = gen.valueToCode(block, 'KI', kos.ORDER_NONE) || '0';
  const kd = gen.valueToCode(block, 'KD', kos.ORDER_NONE) || '0';
  return [`PIDLOOP(${kp}, ${ki}, ${kd})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_pid_update'] = function (block, gen) {
  const obj = gen.valueToCode(block, 'OBJ', kos.ORDER_FUNCTION_CALL) || 'pid';
  const time = gen.valueToCode(block, 'TIME', kos.ORDER_NONE) || 'TIME:SECONDS';
  const input = gen.valueToCode(block, 'INPUT', kos.ORDER_NONE) || '0';
  return [`${obj}:UPDATE(${time}, ${input})`, kos.ORDER_FUNCTION_CALL];
};

// P3: vectors, lists, FOR..IN
kos.forBlock['kos_vec_op'] = function (block, gen) {
  const op = block.getFieldValue('OP');
  const a = gen.valueToCode(block, 'A', kos.ORDER_NONE) || 'V(0,0,0)';
  const b = gen.valueToCode(block, 'B', kos.ORDER_NONE) || 'V(0,0,0)';
  return [`${op}(${a}, ${b})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_arctan2'] = function (block, gen) {
  const y = gen.valueToCode(block, 'Y', kos.ORDER_NONE) || '0';
  const x = gen.valueToCode(block, 'X', kos.ORDER_NONE) || '0';
  return [`ARCTAN2(${y}, ${x})`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_facing_vector'] = function (block) {
  return [`SHIP:FACING:${block.getFieldValue('VEC')}`, kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_list_new'] = function () {
  return ['LIST()', kos.ORDER_FUNCTION_CALL];
};

kos.forBlock['kos_list_add'] = function (block, gen) {
  const list = gen.valueToCode(block, 'LIST', kos.ORDER_FUNCTION_CALL) || 'myList';
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `${list}:ADD(${value}).\n`;
};

kos.forBlock['kos_list_things'] = function (block, gen) {
  const name = gen.nameDB_.getName(block.getFieldValue('VAR'), Blockly.Names.NameType.VARIABLE);
  return `LIST ${block.getFieldValue('KIND')} IN ${name}.\n`;
};

kos.forBlock['kos_for_in'] = function (block, gen) {
  const name = gen.nameDB_.getName(block.getFieldValue('VAR'), Blockly.Names.NameType.VARIABLE);
  const list = gen.valueToCode(block, 'LIST', kos.ORDER_NONE) || 'myList';
  const body = gen.statementToCode(block, 'DO');
  return `FOR ${name} IN ${list} {\n${body}}\n`;
};

// P4: program control + raw flight control
kos.forBlock['kos_runpath'] = function (block) {
  const path = block.getFieldValue('PATH').replace(/"/g, '');
  return `RUNPATH("${path}").\n`;
};

kos.forBlock['kos_raw_control'] = function (block, gen) {
  const value = gen.valueToCode(block, 'VALUE', kos.ORDER_NONE) || '0';
  return `SET SHIP:CONTROL:${block.getFieldValue('AXIS')} TO ${value}.\n`;
};

// Time warp
kos.forBlock['kos_warp_mode'] = function (block) {
  return `SET KUNIVERSE:TIMEWARP:MODE TO "${block.getFieldValue('MODE')}".\n`;
};

kos.forBlock['kos_warp_set'] = function (block, gen) {
  const warp = gen.valueToCode(block, 'WARP', kos.ORDER_NONE) || '0';
  return `SET KUNIVERSE:TIMEWARP:WARP TO ${warp}.\n`;
};

kos.forBlock['kos_warp_to'] = function (block, gen) {
  const time = gen.valueToCode(block, 'TIME', kos.ORDER_NONE) || 'TIME:SECONDS';
  return `KUNIVERSE:TIMEWARP:WARPTO(${time}).\n`;
};

kos.forBlock['kos_warp_cancel'] = function () {
  return 'KUNIVERSE:TIMEWARP:CANCELWARP().\n';
};

// Raw passthrough
kos.forBlock['kos_raw'] = function (block) {
  const code = block.getFieldValue('CODE') || '';
  return code + '\n';
};

kos.forBlock['kos_raw_value'] = function (block) {
  return [block.getFieldValue('CODE'), kos.ORDER_ATOMIC];
};

// ---------------------------------------------------------------------------
// Code generation with a block -> line source map (for the editor navigation).
// Each statement block's output is briefly wrapped with a marker carrying its
// id; after generation we record the line each marker lands on, then strip it.
// ---------------------------------------------------------------------------
const MARK = '';

export function generateWithSourceMap(workspace) {
  const original = kos.blockToCode;
  kos.blockToCode = function (block, thisOnly) {
    const result = original.call(this, block, thisOnly);
    if (typeof result === 'string' && block && block.id && result) {
      return MARK + block.id + MARK + result;
    }
    return result;
  };

  let raw;
  try {
    raw = kos.workspaceToCode(workspace);
  } finally {
    kos.blockToCode = original;
  }

  const map = {};
  let line = 1;
  let code = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === MARK) {
      const end = raw.indexOf(MARK, i + 1);
      const id = raw.slice(i + 1, end);
      if (!(id in map)) map[id] = line;
      i = end;
      continue;
    }
    code += ch;
    if (ch === '\n') line++;
  }
  return { code, map };
}
