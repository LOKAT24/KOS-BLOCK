import * as Blockly from 'blockly';
import './style.css';
import './blocks.js';
import { kos, generateWithSourceMap } from './generator.js';
import { toolbox } from './toolbox.js';
import { examples, exampleWorkspace } from './example.js';
import { highlight } from './highlight.js';
import { validate } from './validate.js';
import { parseKerboscript } from './parser.js';

const STORAGE_KEY = 'kos-block-workspace';

const workspace = Blockly.inject('blocklyDiv', {
  toolbox,
  grid: { spacing: 24, length: 3, colour: '#1d2733', snap: true },
  zoom: { controls: true, wheel: true, startScale: 0.95 },
  trashcan: true,
  theme: Blockly.Theme.defineTheme('kosDark', {
    base: Blockly.Themes.Classic,
    componentStyles: {
      workspaceBackgroundColour: '#0f141b',
      toolboxBackgroundColour: '#161d27',
      toolboxForegroundColour: '#e6edf3',
      flyoutBackgroundColour: '#1d2733',
      flyoutForegroundColour: '#e6edf3',
      flyoutOpacity: 1,
      scrollbarColour: '#2a3645',
      insertionMarkerColour: '#4ea1ff',
      insertionMarkerOpacity: 0.4,
    },
  }),
});

const codeInput = document.querySelector('#code-input');
const codeHighlightEl = document.querySelector('#code-highlight code');
const codeHighlightPre = document.querySelector('#code-highlight');
const lineFlash = document.querySelector('#line-flash');
const lineCountEl = document.querySelector('#line-count');

let currentLineMap = {}; // block id -> 1-based line
let lineToBlock = []; // sorted [{ line, id }]
let applyingBlocksToText = false; // guard: text update came from blocks
let applyingTextToBlocks = false; // guard: block change came from parsing text
let navigating = false; // guard: text<->block navigation in progress
let parseTimer = 0;

function runValidation() {
  Blockly.Events.disable();
  try {
    validate(workspace);
  } finally {
    Blockly.Events.enable();
  }
}

function updateHighlightLayer() {
  const text = codeInput.value;
  codeHighlightEl.innerHTML = text
    ? highlight(text)
    : '<span class="tok-comment">// Drag blocks, or type KerboScript here</span>';
  const lines = text ? text.replace(/\n$/, '').split('\n').length : 0;
  lineCountEl.textContent = `${lines} line${lines === 1 ? '' : 's'}`;
  codeHighlightPre.scrollTop = codeInput.scrollTop;
  codeHighlightPre.scrollLeft = codeInput.scrollLeft;
}

function rebuildLineIndex() {
  lineToBlock = Object.entries(currentLineMap)
    .map(([id, line]) => ({ id, line }))
    .sort((a, b) => a.line - b.line);
}

// Blocks -> canonical text + fresh source map.
function renderFromBlocks() {
  const { code, map } = generateWithSourceMap(workspace);
  applyingBlocksToText = true;
  codeInput.value = code;
  applyingBlocksToText = false;
  updateHighlightLayer();
  currentLineMap = map;
  rebuildLineIndex();
  runValidation();
}

// Text -> blocks (debounced). Keeps the user's exact text; rebuilds blocks + map.
function applyTextToBlocks() {
  let result;
  try {
    result = parseKerboscript(codeInput.value);
  } catch {
    return;
  }
  applyingTextToBlocks = true;
  Blockly.Events.disable();
  try {
    workspace.clear();
    Blockly.serialization.workspaces.load(result.state, workspace);
  } finally {
    Blockly.Events.enable();
    applyingTextToBlocks = false;
  }
  currentLineMap = result.lineMap || {};
  rebuildLineIndex();
  runValidation();
  saveState();
}

function saveState() {
  const state = Blockly.serialization.workspaces.save(workspace);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

workspace.addChangeListener((event) => {
  if (event.type === Blockly.Events.SELECTED) {
    handleBlockSelected(event);
    return;
  }
  if (workspace.isDragging()) return;
  if (event.isUiEvent) return;
  if (applyingTextToBlocks) return; // our own load, not a user edit
  renderFromBlocks();
  saveState();
});

function loadState(state) {
  Blockly.Events.disable();
  try {
    workspace.clear();
    Blockly.serialization.workspaces.load(state, workspace);
  } finally {
    Blockly.Events.enable();
  }
  renderFromBlocks();
}

// ---- Editor input: highlight immediately, parse to blocks after a pause ----
codeInput.addEventListener('input', () => {
  if (applyingBlocksToText) return;
  updateHighlightLayer();
  clearTimeout(parseTimer);
  parseTimer = setTimeout(() => {
    applyTextToBlocks();
  }, 500);
});
codeInput.addEventListener('scroll', () => {
  codeHighlightPre.scrollTop = codeInput.scrollTop;
  codeHighlightPre.scrollLeft = codeInput.scrollLeft;
});

// Tab inserts two spaces (matching the generator's indent); Shift+Tab outdents.
codeInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  e.preventDefault();
  const start = codeInput.selectionStart;
  const end = codeInput.selectionEnd;
  const val = codeInput.value;
  if (!e.shiftKey) {
    codeInput.value = val.slice(0, start) + '  ' + val.slice(end);
    codeInput.selectionStart = codeInput.selectionEnd = start + 2;
  } else {
    const lineStart = val.lastIndexOf('\n', start - 1) + 1;
    let removed = 0;
    while (removed < 2 && val[lineStart + removed] === ' ') removed++;
    if (!removed) return;
    codeInput.value = val.slice(0, lineStart) + val.slice(lineStart + removed);
    const caret = Math.max(lineStart, start - removed);
    codeInput.selectionStart = codeInput.selectionEnd = caret;
  }
  updateHighlightLayer();
  clearTimeout(parseTimer);
  parseTimer = setTimeout(applyTextToBlocks, 500);
});

// ---- Navigation: click in text -> locate block ----
function caretLine() {
  return codeInput.value.slice(0, codeInput.selectionStart).split('\n').length;
}
function blockIdForLine(line) {
  let found = null;
  for (const entry of lineToBlock) {
    if (entry.line <= line) found = entry.id;
    else break;
  }
  return found;
}
// Transient gold outline on the navigated-to block. We deliberately do NOT use
// Blockly's selection here: a real selection lingers until the user clicks the
// canvas, and survives reparses, so navigating from the text left blocks stuck
// highlighted. A self-removing CSS class can't get stuck.
let flashedBlock = null;
let flashTimer = 0;
function clearBlockFlash() {
  const root = flashedBlock && flashedBlock.getSvgRoot && flashedBlock.getSvgRoot();
  if (root) root.classList.remove('kos-flash');
  flashedBlock = null;
}
function navigateToBlockFromCaret() {
  const id = blockIdForLine(caretLine());
  if (!id) return;
  const block = workspace.getBlockById(id);
  if (!block) return;
  clearBlockFlash();
  workspace.centerOnBlock(id);
  const root = block.getSvgRoot && block.getSvgRoot();
  if (!root) return;
  root.classList.add('kos-flash');
  flashedBlock = block;
  clearTimeout(flashTimer);
  flashTimer = setTimeout(clearBlockFlash, 1200);
}
codeInput.addEventListener('click', navigateToBlockFromCaret);
codeInput.addEventListener('keyup', (e) => {
  if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End') navigateToBlockFromCaret();
});

// ---- Navigation: select a block -> flash its line in the text ----
function lineForBlock(block) {
  let b = block;
  while (b) {
    if (currentLineMap[b.id] != null) return currentLineMap[b.id];
    b = b.getParent();
  }
  return null;
}
function handleBlockSelected(event) {
  if (navigating || !event.newElementId) return;
  const block = workspace.getBlockById(event.newElementId);
  if (!block) return;
  const line = lineForBlock(block);
  if (!line) return;
  navigating = true;
  flashTextLine(line);
  setTimeout(() => (navigating = false), 60);
}
function flashTextLine(line) {
  const style = getComputedStyle(codeInput);
  let lineHeight = parseFloat(style.lineHeight);
  if (!lineHeight || lineHeight < 4) lineHeight = parseFloat(style.fontSize) * 1.55;
  const padTop = parseFloat(style.paddingTop) || 14;
  // scroll the line into view (centered-ish)
  const target = (line - 1) * lineHeight - codeInput.clientHeight / 2 + lineHeight;
  codeInput.scrollTop = Math.max(0, target);
  codeHighlightPre.scrollTop = codeInput.scrollTop;
  // position + show the flash bar
  lineFlash.style.height = `${lineHeight}px`;
  lineFlash.style.top = `${padTop + (line - 1) * lineHeight - codeInput.scrollTop}px`;
  lineFlash.hidden = false;
  lineFlash.classList.remove('fade');
  // force reflow so the transition restarts
  void lineFlash.offsetWidth;
  lineFlash.classList.add('fade');
  clearTimeout(flashTextLine._t);
  flashTextLine._t = setTimeout(() => {
    lineFlash.hidden = true;
  }, 700);
}

// Restore last session, otherwise start with the example.
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  try {
    loadState(JSON.parse(saved));
  } catch {
    loadState(exampleWorkspace);
  }
} else {
  loadState(exampleWorkspace);
}

// ---- Toolbar actions ----
const exampleSelect = document.querySelector('#example-select');
const exampleGroups = new Map(); // category -> <optgroup>
for (const ex of examples) {
  const category = ex.category || 'Examples';
  let group = exampleGroups.get(category);
  if (!group) {
    group = document.createElement('optgroup');
    group.label = category;
    exampleGroups.set(category, group);
    exampleSelect.appendChild(group);
  }
  const opt = document.createElement('option');
  opt.value = ex.id;
  opt.textContent = ex.name;
  group.appendChild(opt);
}
exampleSelect.addEventListener('change', () => {
  const ex = examples.find((e) => e.id === exampleSelect.value);
  if (ex) {
    loadState(ex.state);
    saveState();
  }
  exampleSelect.value = ''; // reset back to the placeholder label
});

document.querySelector('#btn-clear').addEventListener('click', () => {
  if (confirm('Clear the workspace?')) {
    workspace.clear();
    renderFromBlocks();
    saveState();
  }
});

document.querySelector('#btn-copy').addEventListener('click', async () => {
  const code = kos.workspaceToCode(workspace);
  await navigator.clipboard.writeText(code);
  const btn = document.querySelector('#btn-copy');
  const original = btn.textContent;
  btn.textContent = 'Copied!';
  setTimeout(() => (btn.textContent = original), 1200);
});

// ---- Import .ks ----
const fileInput = document.querySelector('#file-input');
document.querySelector('#btn-import').addEventListener('click', () => {
  if (workspace.getAllBlocks(false).length && !confirm('Importing replaces the current workspace. Continue?')) {
    return;
  }
  fileInput.click();
});

fileInput.addEventListener('change', async () => {
  const file = fileInput.files && fileInput.files[0];
  fileInput.value = ''; // allow re-importing the same file
  if (!file) return;
  const text = await file.text();
  let result;
  try {
    result = parseKerboscript(text);
  } catch (e) {
    alert('Could not parse the file:\n' + e.message);
    return;
  }
  loadState(result.state);
  saveState();
  showReport(result.report, file.name);
});

function showReport(report, fileName) {
  const overlay = document.querySelector('#report-overlay');
  const summary = document.querySelector('#report-summary');
  const list = document.querySelector('#report-list');
  list.innerHTML = '';
  if (!report.length) {
    summary.textContent = `Imported ${fileName} — every construct mapped to a block.`;
  } else {
    summary.textContent =
      `Imported ${fileName}. ${report.length} construct${report.length === 1 ? '' : 's'} ` +
      `had no dedicated block yet and were kept as raw blocks:`;
    for (const item of report) {
      const li = document.createElement('li');
      li.textContent = item.count > 1 ? `${item.text}  (×${item.count})` : item.text;
      list.appendChild(li);
    }
  }
  overlay.hidden = false;
}

document.querySelector('#report-close').addEventListener('click', () => {
  document.querySelector('#report-overlay').hidden = true;
});

document.querySelector('#btn-download').addEventListener('click', () => {
  const code = kos.workspaceToCode(workspace);
  const blob = new Blob([code], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'flight.ks';
  a.click();
  URL.revokeObjectURL(url);
});
