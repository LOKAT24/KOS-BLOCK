// Minimal KerboScript syntax highlighter -> HTML spans.

const KEYWORDS = new Set([
  'SET', 'TO', 'IS', 'LOCK', 'UNLOCK', 'IF', 'ELSE', 'UNTIL', 'FROM', 'FOR', 'IN',
  'WHEN', 'THEN', 'ON', 'OFF', 'WAIT', 'PRINT', 'AT', 'STAGE', 'TOGGLE', 'DECLARE',
  'FUNCTION', 'PARAMETER', 'RETURN', 'LOCAL', 'GLOBAL', 'BREAK', 'PRESERVE',
  'AND', 'OR', 'NOT', 'TRUE', 'FALSE', 'STEP', 'DO', 'ADD', 'REMOVE', 'LIST',
  'CLEARSCREEN', 'RUN', 'RUNPATH',
]);

const BUILTINS = new Set([
  'SHIP', 'TARGET', 'BODY', 'ALT', 'NODE', 'NEXTNODE', 'HEADING', 'PROGRADE',
  'RETROGRADE', 'UP', 'NORTH', 'CONSTANT', 'SASMODE', 'SAS', 'RCS', 'GEAR',
  'LIGHTS', 'BRAKES', 'TIME', 'V', 'R', 'Q', 'SIN', 'COS', 'TAN', 'ARCSIN',
  'ARCCOS', 'ARCTAN', 'SQRT', 'ABS', 'LN', 'LOG10', 'MIN', 'MAX', 'MOD',
  'ROUND', 'CEILING', 'FLOOR', 'STEERING', 'THROTTLE', 'WHEELSTEERING',
  'WHEELTHROTTLE', 'SASMODE', 'NAVMODE',
]);

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function highlight(code) {
  const re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(code))) {
    out += escapeHtml(code.slice(last, m.index));
    last = re.lastIndex;
    if (m[1]) {
      out += `<span class="tok-comment">${escapeHtml(m[1])}</span>`;
    } else if (m[2]) {
      out += `<span class="tok-string">${escapeHtml(m[2])}</span>`;
    } else if (m[3]) {
      out += `<span class="tok-number">${escapeHtml(m[3])}</span>`;
    } else {
      const word = m[4];
      const upper = word.toUpperCase();
      if (KEYWORDS.has(upper)) {
        out += `<span class="tok-keyword">${escapeHtml(word)}</span>`;
      } else if (BUILTINS.has(upper)) {
        out += `<span class="tok-builtin">${escapeHtml(word)}</span>`;
      } else {
        out += escapeHtml(word);
      }
    }
  }
  out += escapeHtml(code.slice(last));
  return out;
}
