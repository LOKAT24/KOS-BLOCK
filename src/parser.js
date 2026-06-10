// KerboScript -> Blockly serialization parser.
//
// Goal: round-trip the constructs that have dedicated blocks, and for anything
// else emit a `kos_raw` / `kos_raw_value` passthrough block so the script stays
// editable. Every fallback is collected into a report so the user knows which
// features still need real blocks.

// ---- Allowed dropdown values (must mirror blocks.js) ----
const SHIP_SUFFIXES = new Set([
  'ALTITUDE', 'APOAPSIS', 'PERIAPSIS', 'VELOCITY:SURFACE:MAG', 'VELOCITY:ORBIT:MAG',
  'AIRSPEED', 'GROUNDSPEED', 'LATITUDE', 'LONGITUDE', 'DYNAMICPRESSURE', 'MASS',
  'MAXTHRUST', 'AVAILABLETHRUST',
]);
const ALT_SUFFIXES = new Set(['RADAR', 'APOAPSIS', 'PERIAPSIS']);
const ORBIT_SUFFIXES = new Set([
  'APOAPSIS', 'PERIAPSIS', 'ECCENTRICITY', 'INCLINATION', 'PERIOD',
  'SEMIMAJORAXIS', 'LAN', 'ARGUMENTOFPERIAPSIS', 'TRUEANOMALY',
]);
const TARGET_SUFFIXES = new Set([
  'POSITION:MAG', 'ALTITUDE', 'APOAPSIS', 'PERIAPSIS', 'VELOCITY:ORBIT:MAG',
]);
const NODE_SUFFIXES = new Set(['ETA', 'PROGRADE', 'RADIALOUT', 'NORMAL', 'DELTAV:MAG', 'BURNVECTOR']);
const BODY_NAMES = new Set(['KERBIN', 'MUN', 'MINMUS', 'DUNA', 'SUN']);
const BODY_SUFFIXES = new Set(['RADIUS', 'MU', 'MASS', 'ATM:HEIGHT']);
const DIRECTIONS = new Set(['PROGRADE', 'RETROGRADE', 'UP', 'NORTH']);
// Built-in singleton objects you can read suffixes from. Must match the
// kos_builtin dropdown in blocks.js. Used so a suffix root like SHIP/BODY/TIME
// is NOT treated as a user variable (which would get a bogus top-of-file DECLARE).
const BUILTIN_OBJECTS = new Set([
  'SHIP', 'TARGET', 'BODY', 'TERMINAL', 'STEERINGMANAGER', 'KUNIVERSE', 'CORE',
  'TIME', 'ETA', 'ALT',
]);
const SYSTEMS = new Set(['SAS', 'RCS', 'GEAR', 'LIGHTS', 'BRAKES']);
const SASMODES = new Set([
  'STABILITYASSIST', 'PROGRADE', 'RETROGRADE', 'NORMAL', 'ANTINORMAL',
  'RADIALOUT', 'RADIALIN', 'TARGET', 'ANTITARGET', 'MANEUVER',
]);
const WARP_MODES = new Set(['RAILS', 'PHYSICS']);
const LIST_KINDS = new Set(['ENGINES', 'PARTS', 'RESOURCES', 'BODIES', 'TARGETS', 'PROCESSORS']);
const CONTROL_AXES = new Set([
  'PILOTMAINTHROTTLE', 'MAINTHROTTLE', 'YAW', 'PITCH', 'ROLL', 'FORE', 'STARBOARD',
  'TOP', 'WHEELSTEER', 'WHEELTHROTTLE', 'NEUTRALIZE',
]);

const MATH_SINGLE = { SQRT: 'ROOT', ABS: 'ABS', LN: 'LN', LOG10: 'LOG10' };
const MATH_TRIG = { SIN: 'SIN', COS: 'COS', TAN: 'TAN', ARCSIN: 'ASIN', ARCCOS: 'ACOS', ARCTAN: 'ATAN' };
const MATH_ROUND = { ROUND: 'ROUND', CEILING: 'ROUNDUP', FLOOR: 'ROUNDDOWN' };

// ---- Tokenizer ----
function tokenize(src) {
  const tokens = [];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === ' ' || c === '\t' || c === '\r' || c === '\n') { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '"') {
      const start = i;
      let j = i + 1;
      while (j < n && src[j] !== '"') { if (src[j] === '\\') j++; j++; }
      j++;
      tokens.push({ type: 'string', value: src.slice(start, j), start, end: j });
      i = j;
      continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      const start = i;
      let j = i;
      while (j < n && /[0-9]/.test(src[j])) j++;
      // a single decimal point, only if followed by a digit (so the statement
      // terminator '.' is not swallowed, e.g. "WAIT 0.5.")
      if (src[j] === '.' && /[0-9]/.test(src[j + 1] || '')) {
        j++;
        while (j < n && /[0-9]/.test(src[j])) j++;
      }
      if (src[j] === 'e' || src[j] === 'E') {
        j++;
        if (src[j] === '+' || src[j] === '-') j++;
        while (j < n && /[0-9]/.test(src[j])) j++;
      }
      tokens.push({ type: 'number', value: src.slice(start, j), start, end: j });
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      const start = i;
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      tokens.push({ type: 'ident', value: src.slice(start, j), start, end: j });
      i = j;
      continue;
    }
    const two = src.substr(i, 2);
    if (two === '<>' || two === '<=' || two === '>=') {
      tokens.push({ type: 'op', value: two, start: i, end: i + 2 });
      i += 2;
      continue;
    }
    if ('()+-*/^=<>,:{}.'.includes(c)) {
      tokens.push({ type: 'op', value: c, start: i, end: i + 1 });
      i++;
      continue;
    }
    i++; // skip unknown char
  }
  tokens.push({ type: 'eof', value: '', start: n, end: n });
  return tokens;
}

export function parseKerboscript(src) {
  const tokens = tokenize(src);
  let pos = 0;
  const report = new Map();
  const variables = new Map(); // name(lower) -> {name, id}

  // Pre-scan user function names so calls to them aren't reported as unknown.
  const userFunctions = new Set();
  for (let i = 0; i < tokens.length - 1; i++) {
    if (tokens[i].type === 'ident' && tokens[i].value.toUpperCase() === 'FUNCTION' &&
        tokens[i + 1].type === 'ident') {
      userFunctions.add(tokens[i + 1].value.toLowerCase());
    }
  }

  // Source map: statement block id -> 1-based source line (for editor navigation).
  const lineMap = {};
  let blockId = 0;
  // Function definitions are hat blocks (no prev/next), placed as separate top-level blocks.
  const pendingDefs = [];
  const lineStarts = [0];
  for (let k = 0; k < src.length; k++) if (src[k] === '\n') lineStarts.push(k + 1);
  function lineOf(offset) {
    let lo = 0;
    let hi = lineStarts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (lineStarts[mid] <= offset) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  }

  function addReport(text) {
    const item = report.get(text);
    if (item) item.count++;
    else report.set(text, { text, count: 1 });
  }
  function varRef(name) {
    const key = name.toLowerCase();
    if (!variables.has(key)) {
      variables.set(key, { name, id: 'var_' + key + '_' + variables.size });
    }
    return { type: 'variables_get', fields: { VAR: { id: variables.get(key).id } } };
  }
  function varField(name) {
    varRef(name);
    return { id: variables.get(name.toLowerCase()).id };
  }
  // The base object of a suffix chain: a built-in singleton or a user variable.
  function baseObj(name) {
    const u = name.toUpperCase();
    if (BUILTIN_OBJECTS.has(u)) return { type: 'kos_builtin', fields: { BUILTIN: u } };
    if (DIRECTIONS.has(u)) return { type: 'kos_direction', fields: { DIR: u } };
    return varRef(name);
  }

  const peek = (k = 0) => tokens[pos + k];
  const next = () => tokens[pos++];
  const atEof = () => peek().type === 'eof';
  const isOp = (v, k = 0) => peek(k).type === 'op' && peek(k).value === v;
  const isKw = (w, k = 0) => peek(k).type === 'ident' && peek(k).value.toUpperCase() === w;
  function eatDot() { if (isOp('.')) next(); }

  // Raw text helpers -------------------------------------------------------
  function rawValueFrom(startTok) {
    return { type: 'kos_raw_value', fields: { CODE: src.slice(startTok.start, tokens[pos - 1].end).trim() } };
  }

  // ---- Expressions -------------------------------------------------------
  const BIN = {
    OR: { prec: 1, build: (a, b) => ({ type: 'logic_operation', fields: { OP: 'OR' }, inputs: { A: w(a), B: w(b) } }) },
    AND: { prec: 2, build: (a, b) => ({ type: 'logic_operation', fields: { OP: 'AND' }, inputs: { A: w(a), B: w(b) } }) },
    '=': { prec: 3, build: cmp('EQ') }, '<>': { prec: 3, build: cmp('NEQ') },
    '<': { prec: 3, build: cmp('LT') }, '<=': { prec: 3, build: cmp('LTE') },
    '>': { prec: 3, build: cmp('GT') }, '>=': { prec: 3, build: cmp('GTE') },
    '+': { prec: 4, build: arith('ADD') }, '-': { prec: 4, build: arith('MINUS') },
    '*': { prec: 5, build: arith('MULTIPLY') }, '/': { prec: 5, build: arith('DIVIDE') },
    '^': { prec: 6, right: true, build: arith('POWER') },
  };
  function w(node) { return { block: node }; }
  function cmp(op) { return (a, b) => ({ type: 'logic_compare', fields: { OP: op }, inputs: { A: w(a), B: w(b) } }); }
  function arith(op) { return (a, b) => ({ type: 'math_arithmetic', fields: { OP: op }, inputs: { A: w(a), B: w(b) } }); }

  function binOpHere() {
    const t = peek();
    if (t.type === 'op' && BIN[t.value]) return t.value;
    if (t.type === 'ident') {
      const u = t.value.toUpperCase();
      if (u === 'AND' || u === 'OR') return u;
    }
    return null;
  }

  function parseExpr(minPrec = 0) {
    let left = parseUnary();
    let op;
    while ((op = binOpHere()) && BIN[op].prec >= minPrec) {
      next();
      const info = BIN[op];
      const right = parseExpr(info.right ? info.prec : info.prec + 1);
      left = info.build(left, right);
    }
    return left;
  }

  function parseUnary() {
    if (isOp('-')) {
      next();
      const startTok = tokens[pos - 1];
      const operand = parseUnary();
      if (operand.type === 'math_number') return { type: 'math_number', fields: { NUM: -operand.fields.NUM } };
      void startTok;
      return { type: 'math_single', fields: { OP: 'NEG' }, inputs: { NUM: w(operand) } };
    }
    if (isKw('NOT')) {
      next();
      return { type: 'logic_negate', inputs: { BOOL: w(parseUnary()) } };
    }
    return parseAtom();
  }

  function parseArgs() {
    const args = [];
    next(); // consume '('
    if (!isOp(')')) {
      args.push(parseExpr());
      while (isOp(',')) { next(); args.push(parseExpr()); }
    }
    if (isOp(')')) next();
    return args;
  }

  function parseAtom() {
    const t = peek();
    if (t.type === 'number') { next(); return { type: 'math_number', fields: { NUM: Number(t.value) } }; }
    if (t.type === 'string') { next(); return { type: 'text', fields: { TEXT: t.value.slice(1, -1) } }; }
    if (isOp('(')) {
      next();
      const inner = parseExpr();
      if (isOp(')')) next();
      return inner;
    }
    if (t.type === 'ident') return parseIdentExpr();
    // Unknown token: consume and wrap as raw
    const startTok = t;
    next();
    addReport(`expression: ${t.value}`);
    return rawValueFrom(startTok);
  }

  function parseIdentExpr() {
    const startTok = peek();
    const name = next().value;
    const upper = name.toUpperCase();

    if (upper === 'TRUE' || upper === 'FALSE') {
      return { type: 'logic_boolean', fields: { BOOL: upper } };
    }

    // Function call form: ident( ... )
    if (isOp('(')) {
      const args = parseArgs();
      const call = mapCall(upper, name, args, startTok);
      // BODY("x"):suffix
      if (upper === 'BODY' && isOp(':')) return mapBodySuffix(args, startTok);
      return call;
    }

    // Suffix chain: ident ( : ident )*
    const parts = [name];
    while (isOp(':') && peek(1).type === 'ident') {
      next();
      parts.push(next().value);
    }

    // Suffix-method call, e.g. pid:UPDATE(t, in)
    if (isOp('(')) {
      const method = parts[parts.length - 1].toUpperCase();
      const receiver = parts.slice(0, -1);
      const args = parseArgs();
      if (method === 'UPDATE' && args.length === 2 && receiver.length >= 1) {
        const obj = receiver.length === 1 ? baseObj(receiver[0]) : mapSuffixChain(receiver, startTok);
        return { type: 'kos_pid_update', inputs: { OBJ: w(obj), TIME: w(args[0]), INPUT: w(args[1]) } };
      }
      addReport(`method: :${method}()`);
      return rawValueFrom(startTok);
    }

    return mapSuffixChain(parts, startTok);
  }

  function mapCall(upper, name, args, startTok) {
    const A = (i) => (args[i] ? w(args[i]) : w({ type: 'math_number', fields: { NUM: 0 } }));
    if (upper === 'HEADING' && args.length >= 2) return { type: 'kos_heading', inputs: { COMPASS: A(0), PITCH: A(1) } };
    if (upper === 'V' && args.length >= 3) return { type: 'kos_vector', inputs: { X: A(0), Y: A(1), Z: A(2) } };
    if (MATH_SINGLE[upper] && args.length === 1) return { type: 'math_single', fields: { OP: MATH_SINGLE[upper] }, inputs: { NUM: A(0) } };
    if (MATH_TRIG[upper] && args.length === 1) return { type: 'math_trig', fields: { OP: MATH_TRIG[upper] }, inputs: { NUM: A(0) } };
    if (upper === 'ROUND' && args.length === 2) return { type: 'kos_round_places', inputs: { VALUE: A(0), PLACES: A(1) } };
    if (MATH_ROUND[upper] && args.length === 1) return { type: 'math_round', fields: { OP: MATH_ROUND[upper] }, inputs: { NUM: A(0) } };
    if ((upper === 'MIN' || upper === 'MAX') && args.length === 2) return { type: 'kos_minmax', fields: { OP: upper }, inputs: { A: A(0), B: A(1) } };
    if (upper === 'MOD' && args.length === 2) return { type: 'math_modulo', inputs: { DIVIDEND: A(0), DIVISOR: A(1) } };
    if (upper === 'PIDLOOP' && args.length === 3) return { type: 'kos_pidloop', inputs: { KP: A(0), KI: A(1), KD: A(2) } };
    if ((upper === 'VDOT' || upper === 'VCRS' || upper === 'VANG') && args.length === 2) {
      return { type: 'kos_vec_op', fields: { OP: upper }, inputs: { A: A(0), B: A(1) } };
    }
    if (upper === 'ARCTAN2' && args.length === 2) return { type: 'kos_arctan2', inputs: { Y: A(0), X: A(1) } };
    if (upper === 'LIST' && args.length === 0) return { type: 'kos_list_new' };
    // Calls to user-defined functions stay as raw text (they generate correctly).
    if (!userFunctions.has(name.toLowerCase())) addReport(`function: ${name}()`);
    return rawValueFrom(startTok);
  }

  function mapBodySuffix(args, startTok) {
    // We are positioned on ':' after BODY(...)
    next(); // ':'
    const sufParts = [];
    if (peek().type === 'ident') {
      sufParts.push(next().value);
      while (isOp(':') && peek(1).type === 'ident') { next(); sufParts.push(next().value); }
    }
    const suffix = sufParts.join(':').toUpperCase();
    const bodyArg = args[0];
    const bodyName = bodyArg && bodyArg.type === 'text' ? bodyArg.fields.TEXT : '';
    if (BODY_NAMES.has(bodyName.toUpperCase()) && BODY_SUFFIXES.has(suffix)) {
      const canon = bodyName.toUpperCase() === 'SUN' ? 'Sun'
        : bodyName.charAt(0).toUpperCase() + bodyName.slice(1).toLowerCase();
      return { type: 'kos_body_value', fields: { BODY: canon, SUFFIX: suffix } };
    }
    addReport(`BODY suffix: ${bodyName}:${suffix}`);
    return rawValueFrom(startTok);
  }

  function mapSuffixChain(parts, startTok) {
    const root = parts[0].toUpperCase();
    const rest = parts.slice(1).join(':').toUpperCase();

    if (parts.length === 1) {
      if (DIRECTIONS.has(root)) return { type: 'kos_direction', fields: { DIR: root } };
      if (root === 'NEXTNODE') return { type: 'kos_nextnode' };
      if (BUILTIN_OBJECTS.has(root)) return baseObj(parts[0]);
      return varRef(parts[0]);
    }
    if (root === 'SHIP') {
      if (SHIP_SUFFIXES.has(rest)) return { type: 'kos_ship_value', fields: { SUFFIX: rest } };
      if (rest === 'FACING:FOREVECTOR' || rest === 'FACING:STARVECTOR' || rest === 'FACING:TOPVECTOR') {
        return { type: 'kos_facing_vector', fields: { VEC: rest.slice(7) } };
      }
      if (rest.startsWith('ORBIT:') && ORBIT_SUFFIXES.has(rest.slice(6))) {
        return { type: 'kos_orbit_value', fields: { SRC: 'SHIP', SUFFIX: rest.slice(6) } };
      }
    } else if (root === 'ALT') {
      if (ALT_SUFFIXES.has(rest)) return { type: 'kos_alt_value', fields: { SUFFIX: rest } };
    } else if (root === 'TARGET') {
      if (rest.startsWith('ORBIT:') && ORBIT_SUFFIXES.has(rest.slice(6))) {
        return { type: 'kos_orbit_value', fields: { SRC: 'TARGET', SUFFIX: rest.slice(6) } };
      }
      if (TARGET_SUFFIXES.has(rest)) return { type: 'kos_target_value', fields: { SUFFIX: rest } };
    } else if (root === 'CONSTANT') {
      if (rest === 'PI' || rest === 'E') return { type: 'kos_constant', fields: { C: rest } };
    } else if (root === 'NEXTNODE') {
      if (NODE_SUFFIXES.has(rest)) {
        return { type: 'kos_node_suffix', fields: { SUFFIX: rest }, inputs: { NODE: w({ type: 'kos_nextnode' }) } };
      }
    }
    // No dedicated block: use the generic suffix-get (handles any structure).
    void startTok;
    return { type: 'kos_suffix_get', fields: { SUFFIX: rest }, inputs: { OBJ: w(baseObj(parts[0])) } };
  }

  // ---- Statements --------------------------------------------------------
  function rawStatement(startTok, reportText) {
    // Consume one statement. A brace construct ends at its matching '}', a plain
    // statement ends at the next '.' at depth 0. Returns one kos_raw block per
    // source line so each stays single-line and editable.
    let depth = 0;
    let sawBrace = false;
    while (!atEof()) {
      if (isOp('{')) { depth++; sawBrace = true; next(); continue; }
      if (isOp('}')) {
        if (depth > 0) depth--;
        next();
        if (sawBrace && depth === 0) break;
        continue;
      }
      if (isOp('.') && depth === 0) { next(); break; }
      next();
    }
    const text = src.slice(startTok.start, tokens[pos - 1].end).trim();
    if (reportText !== false) addReport(reportText || `statement: ${firstLine(text)}`);
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length)
      .map((line) => ({ type: 'kos_raw', fields: { CODE: line } }));
  }

  function parseBlock() {
    // expects current token '{'
    if (isOp('{')) next();
    const stmts = parseStatements(true);
    if (isOp('}')) next();
    return stmts;
  }

  function chain(stmts) {
    if (!stmts.length) return null;
    for (let i = stmts.length - 1; i > 0; i--) stmts[i - 1].next = { block: stmts[i] };
    return stmts[0];
  }

  // DECLARE FUNCTION name { DECLARE PARAMETER p... <body> } -> procedures_defnoreturn.
  // RETURN statements stay as raw blocks inside the body (they generate correctly),
  // which keeps the reconstruction simple and round-trip safe.
  function parseFunctionDef(startTok) {
    const defLine = lineOf(startTok.start);
    next(); // DECLARE
    next(); // FUNCTION
    const name = peek().type === 'ident' ? next().value : 'func';
    if (isOp('{')) next();
    const params = [];
    while (isKw('DECLARE') && isKw('PARAMETER', 1)) {
      next(); next(); // DECLARE PARAMETER
      do {
        if (peek().type === 'ident') {
          const pn = next().value;
          params.push({ name: pn, id: varField(pn).id });
          if (isKw('IS') || isKw('TO')) { next(); parseExpr(); } // discard default value
        }
      } while (isOp(',') && next());
      eatDot();
    }
    const body = parseStatements(true);
    if (isOp('}')) next();
    eatDot();
    const node = { type: 'procedures_defnoreturn', fields: { NAME: name }, id: 'p' + blockId++ };
    lineMap[node.id] = defLine;
    if (params.length) node.extraState = { params };
    const head = chain(body);
    if (head) node.inputs = { STACK: w(head) };
    pendingDefs.push(node);
    return null; // collected separately; not part of the statement chain
  }

  // name (IS|TO) expr [, name (IS|TO) expr]* .  -> array of kos_local_declare nodes.
  // `scope` is the LOCAL/GLOBAL keyword that introduced the list; it is preserved
  // so the declaration round-trips inline instead of being hoisted to a file-top
  // DECLARE.
  function parseDeclList(scope) {
    const nodes = [];
    do {
      if (peek().type !== 'ident') break;
      const name = next().value;
      if (isKw('IS') || isKw('TO')) next();
      const value = parseExpr();
      nodes.push({
        type: 'kos_local_declare',
        fields: { SCOPE: scope, VAR: varField(name) },
        inputs: { VALUE: w(value) },
      });
    } while (isOp(',') && next());
    eatDot();
    return nodes;
  }

  function parseStatement() {
    const startTok = peek();

    if (isKw('IF')) {
      next();
      const cond = parseExpr();
      const doBranch = chain(parseBlock());
      const node = { type: 'controls_if', inputs: {} };
      if (cond) node.inputs.IF0 = w(cond);
      if (doBranch) node.inputs.DO0 = w(doBranch);
      if (isKw('ELSE')) {
        next();
        node.extraState = { hasElse: true };
        const elseBranch = chain(parseBlock());
        if (elseBranch) node.inputs.ELSE = w(elseBranch);
      }
      return node;
    }

    if (isKw('UNTIL')) {
      next();
      const cond = parseExpr();
      const body = chain(parseBlock());
      const node = { type: 'kos_until', inputs: {} };
      if (cond) node.inputs.CONDITION = w(cond);
      if (body) node.inputs.DO = w(body);
      return node;
    }

    if (isKw('FROM')) {
      next();
      const initStmts = isOp('{') ? parseBlock() : [];
      let cond = null;
      if (isKw('UNTIL')) { next(); cond = parseExpr(); }
      let stepStmts = [];
      if (isKw('STEP')) { next(); stepStmts = isOp('{') ? parseBlock() : []; }
      let doStmts = [];
      if (isKw('DO')) { next(); doStmts = isOp('{') ? parseBlock() : []; }
      eatDot();
      const node = { type: 'kos_from_loop', inputs: {} };
      const initHead = chain(initStmts);
      if (initHead) node.inputs.INIT = w(initHead);
      if (cond) node.inputs.CONDITION = w(cond);
      const stepHead = chain(stepStmts);
      if (stepHead) node.inputs.STEP = w(stepHead);
      const doHead = chain(doStmts);
      if (doHead) node.inputs.DO = w(doHead);
      return node;
    }

    if ((isKw('LOCAL') || isKw('GLOBAL')) && peek(1).type === 'ident' &&
        (isKw('IS', 2) || isKw('TO', 2))) {
      const scope = next().value.toUpperCase(); // LOCAL / GLOBAL
      return parseDeclList(scope);
    }

    if (isKw('FOR') && peek(1).type === 'ident') {
      next();
      const varName = next().value;
      if (isKw('IN')) next();
      const listExpr = parseExpr();
      const body = isOp('{') ? parseBlock() : [];
      eatDot();
      const node = { type: 'kos_for_in', fields: { VAR: varField(varName) }, inputs: { LIST: w(listExpr) } };
      const head = chain(body);
      if (head) node.inputs.DO = w(head);
      return node;
    }

    if (isKw('LIST') && peek(1).type === 'ident' &&
        LIST_KINDS.has(peek(1).value.toUpperCase()) && isKw('IN', 2) && peek(3).type === 'ident') {
      next();
      const kind = next().value.toUpperCase();
      next(); // IN
      const v = next().value;
      eatDot();
      return { type: 'kos_list_things', fields: { KIND: kind, VAR: varField(v) } };
    }

    if ((isKw('RUNPATH') || isKw('RUNONCEPATH')) && isOp('(', 1)) {
      next();
      const args = parseArgs();
      eatDot();
      if (args.length === 1 && args[0].type === 'text') {
        return { type: 'kos_runpath', fields: { PATH: args[0].fields.TEXT } };
      }
      return { type: 'kos_raw', fields: { CODE: src.slice(startTok.start, tokens[pos - 1].end).trim() } };
    }

    if (isKw('WHEN')) {
      next();
      const cond = parseExpr();
      if (isKw('THEN')) next();
      const body = parseBlock();
      let preserve = 'FALSE';
      if (body.length && body[body.length - 1].type === 'kos_raw' &&
          /^PRESERVE\s*\.?$/i.test(body[body.length - 1].fields.CODE.trim())) {
        body.pop();
        preserve = 'TRUE';
      }
      const node = { type: 'kos_when_then', fields: { PRESERVE: preserve }, inputs: {} };
      if (cond) node.inputs.CONDITION = w(cond);
      const head = chain(body);
      if (head) node.inputs.DO = w(head);
      return node;
    }

    if (isKw('LOCK')) {
      next();
      if (isKw('THROTTLE')) { next(); if (isKw('TO')) next(); const e = parseExpr(); eatDot(); return { type: 'kos_lock_throttle', inputs: { VALUE: w(e) } }; }
      if (isKw('STEERING')) { next(); if (isKw('TO')) next(); const e = parseExpr(); eatDot(); return { type: 'kos_lock_steering', inputs: { VALUE: w(e) } }; }
      if (peek().type === 'ident' && isKw('TO', 1)) {
        const nm = next().value;
        next(); // TO
        const e = parseExpr();
        eatDot();
        return { type: 'kos_lock_var', fields: { VAR: varField(nm) }, inputs: { VALUE: w(e) } };
      }
      return rawStatement(startTok);
    }

    if (isKw('UNLOCK')) {
      next();
      if (isKw('THROTTLE')) { next(); eatDot(); return { type: 'kos_unlock_throttle' }; }
      if (isKw('STEERING')) { next(); eatDot(); return { type: 'kos_unlock_steering' }; }
      return rawStatement(startTok);
    }

    if (isKw('SET')) {
      next();
      if (peek().type === 'ident') {
        // Parse the assignment target: ident ( : ident )*
        const lhs = [next().value];
        while (isOp(':') && peek(1).type === 'ident') { next(); lhs.push(next().value); }
        if (isKw('TO') || isKw('IS')) {
          next();
          if (lhs.length === 1) {
            const targetUpper = lhs[0].toUpperCase();
            if (targetUpper === 'SASMODE' && peek().type === 'string' &&
                SASMODES.has(peek().value.slice(1, -1).toUpperCase())) {
              const s = next().value.slice(1, -1).toUpperCase(); eatDot();
              return { type: 'kos_sas_mode', fields: { MODE: s } };
            }
            if (targetUpper === 'TARGET' && peek().type === 'string') {
              const s = next().value.slice(1, -1); eatDot();
              return { type: 'kos_set_target', fields: { NAME: s } };
            }
            if (targetUpper === 'WARP') {
              const value = parseExpr(); eatDot();
              return { type: 'kos_warp_set', inputs: { WARP: w(value) } };
            }
            if (targetUpper === 'WARPMODE' && peek().type === 'string' &&
                WARP_MODES.has(peek().value.slice(1, -1).toUpperCase())) {
              const m = next().value.slice(1, -1).toUpperCase(); eatDot();
              return { type: 'kos_warp_mode', fields: { MODE: m } };
            }
            const value = parseExpr(); eatDot();
            return { type: 'variables_set', fields: { VAR: varField(lhs[0]) }, inputs: { VALUE: w(value) } };
          }
          // Dedicated time-warp tiles for the full KUNIVERSE:TIMEWARP form.
          const restU = lhs.slice(1).join(':').toUpperCase();
          if (lhs[0].toUpperCase() === 'KUNIVERSE' && restU === 'TIMEWARP:WARP') {
            const value = parseExpr(); eatDot();
            return { type: 'kos_warp_set', inputs: { WARP: w(value) } };
          }
          if (lhs[0].toUpperCase() === 'KUNIVERSE' && restU === 'TIMEWARP:MODE' &&
              peek().type === 'string' && WARP_MODES.has(peek().value.slice(1, -1).toUpperCase())) {
            const m = next().value.slice(1, -1).toUpperCase(); eatDot();
            return { type: 'kos_warp_mode', fields: { MODE: m } };
          }
          // Dedicated raw-control tile: SET SHIP:CONTROL:<axis> TO value.
          if (lhs[0].toUpperCase() === 'SHIP' && restU.startsWith('CONTROL:') &&
              CONTROL_AXES.has(restU.slice(8))) {
            const value = parseExpr(); eatDot();
            return { type: 'kos_raw_control', fields: { AXIS: restU.slice(8) }, inputs: { VALUE: w(value) } };
          }
          // Suffix assignment: SET obj:suffix TO value.
          const value = parseExpr(); eatDot();
          return { type: 'kos_suffix_set', fields: { SUFFIX: restU }, inputs: { OBJ: w(baseObj(lhs[0])), VALUE: w(value) } };
        }
      }
      return rawStatement(startTok);
    }

    if (isKw('DECLARE')) {
      // DECLARE FUNCTION -> raw (whole function); DECLARE name TO expr -> set/skip
      if (isKw('FUNCTION', 1)) return parseFunctionDef(startTok);
      next(); // DECLARE
      if (isKw('LOCAL') || isKw('GLOBAL')) next();
      if (peek().type === 'ident' && (isKw('TO', 1) || isKw('IS', 1))) {
        const targetName = next().value;
        next();
        const value = parseExpr();
        eatDot();
        // A bare "DECLARE x TO 0." is almost certainly our own auto-declaration; drop it.
        if (value.type === 'math_number' && value.fields.NUM === 0) return null;
        return { type: 'variables_set', fields: { VAR: varField(targetName) }, inputs: { VALUE: w(value) } };
      }
      return rawStatement(startTok);
    }

    if (isKw('PRINT')) {
      next();
      const value = parseExpr();
      if (isKw('AT')) {
        next();
        const args = parseArgs();
        eatDot();
        const A = (i) => (args[i] ? w(args[i]) : w({ type: 'math_number', fields: { NUM: 0 } }));
        return { type: 'kos_print_at', inputs: { VALUE: w(value), COL: A(0), ROW: A(1) } };
      }
      eatDot();
      return { type: 'kos_print', inputs: { VALUE: w(value) } };
    }

    if (isKw('WAIT')) {
      next();
      if (isKw('UNTIL')) { next(); const e = parseExpr(); eatDot(); return { type: 'kos_wait_until', inputs: { CONDITION: w(e) } }; }
      const e = parseExpr();
      eatDot();
      return { type: 'kos_wait', inputs: { SECONDS: w(e) } };
    }

    if (isKw('STAGE')) { next(); eatDot(); return { type: 'kos_stage' }; }
    if (isKw('CLEARSCREEN')) { next(); eatDot(); return { type: 'kos_clearscreen' }; }
    if (isKw('BREAK')) { next(); eatDot(); return { type: 'kos_break' }; }
    // RETURN is kept as a raw line (no dedicated block); it is a known keyword.
    if (isKw('RETURN')) return rawStatement(startTok, false);
    // PRESERVE is handled by the enclosing WHEN; elsewhere keep it as a raw line.
    if (isKw('PRESERVE')) { next(); eatDot(); return { type: 'kos_raw', fields: { CODE: 'PRESERVE.' } }; }

    if (isKw('ADD')) { next(); const e = parseExpr(); eatDot(); return { type: 'kos_add_node', inputs: { NODE: w(e) } }; }
    if (isKw('REMOVE')) { next(); const e = parseExpr(); eatDot(); return { type: 'kos_remove_node', inputs: { NODE: w(e) } }; }

    // Time-warp method statements (both the WARPTO shorthand and the full form)
    if (isKw('WARPTO') && isOp('(', 1)) {
      next();
      const args = parseArgs();
      eatDot();
      return { type: 'kos_warp_to', inputs: { TIME: w(args[0] || { type: 'math_number', fields: { NUM: 0 } }) } };
    }
    if (isKw('KUNIVERSE') && isOp(':', 1) && isKw('TIMEWARP', 2) && isOp(':', 3) && peek(4).type === 'ident') {
      const m = peek(4).value.toUpperCase();
      if (m === 'WARPTO' || m === 'CANCELWARP') {
        next(); next(); next(); next(); next(); // KUNIVERSE : TIMEWARP : <method>
        const args = parseArgs();
        eatDot();
        if (m === 'WARPTO') {
          return { type: 'kos_warp_to', inputs: { TIME: w(args[0] || { type: 'math_number', fields: { NUM: 0 } }) } };
        }
        return { type: 'kos_warp_cancel' };
      }
    }

    if (isKw('TOGGLE')) {
      next();
      if (peek().type === 'ident' && /^AG([1-9]|10)$/i.test(peek().value)) {
        const ag = next().value.toUpperCase(); eatDot();
        return { type: 'kos_action_group', fields: { AG: ag, STATE: 'TOGGLE' } };
      }
      return rawStatement(startTok);
    }

    // Identifier-led: "SAS ON.", "AG1 OFF.", system on/off
    if (peek().type === 'ident' && (isKw('ON', 1) || isKw('OFF', 1))) {
      const word = next().value;
      const state = next().value.toUpperCase();
      eatDot();
      const wu = word.toUpperCase();
      if (SYSTEMS.has(wu)) return { type: 'kos_toggle', fields: { SYSTEM: wu, STATE: state } };
      if (/^AG([1-9]|10)$/i.test(word)) return { type: 'kos_action_group', fields: { AG: wu, STATE: state } };
      return { type: 'kos_raw', fields: { CODE: `${word} ${state}.` } };
    }

    // list:ADD(value).  -> kos_list_add
    if (peek().type === 'ident') {
      const save = pos;
      const recv = [next().value];
      while (isOp(':') && peek(1).type === 'ident') { next(); recv.push(next().value); }
      if (recv[recv.length - 1].toUpperCase() === 'ADD' && isOp('(')) {
        const args = parseArgs();
        eatDot();
        if (args.length === 1) {
          const r = recv.slice(0, -1);
          const obj = r.length === 1 ? baseObj(r[0]) : mapSuffixChain(r, startTok);
          return { type: 'kos_list_add', inputs: { VALUE: w(args[0]), LIST: w(obj) } };
        }
      }
      pos = save; // not a list:ADD statement
    }

    return rawStatement(startTok);
  }

  function parseStatements(insideBlock) {
    const stmts = [];
    while (!atEof()) {
      if (insideBlock && isOp('}')) break;
      if (isOp('.')) { next(); continue; } // stray terminator
      const before = pos;
      const startLine = lineOf(peek().start);
      const node = parseStatement();
      const produced = Array.isArray(node) ? node : node ? [node] : [];
      produced.forEach((nd, k) => {
        if (!nd.id) {
          nd.id = 'p' + blockId++;
          lineMap[nd.id] = startLine + k;
        }
        stmts.push(nd);
      });
      if (pos === before) next(); // guard against no-progress
    }
    return stmts;
  }

  const top = chain(parseStatements(false));
  const state = { blocks: { languageVersion: 0, blocks: [] } };
  if (top) { top.x = 40; top.y = 40; state.blocks.blocks.push(top); }
  // Function definitions are standalone hat blocks, laid out to the side.
  let defY = 40;
  for (const def of pendingDefs) {
    def.x = 520;
    def.y = defY;
    defY += 240;
    state.blocks.blocks.push(def);
  }
  if (variables.size) state.variables = [...variables.values()];

  return {
    state,
    lineMap,
    report: [...report.values()].sort((a, b) => a.text.localeCompare(b.text)),
  };
}

function firstLine(text) {
  const line = text.split('\n')[0].trim();
  return line.length > 60 ? line.slice(0, 57) + '...' : line;
}
