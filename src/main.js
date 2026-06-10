import * as Blockly from 'blockly';
import './style.css';
import './blocks.js';
import { kos } from './generator.js';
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

const codeEl = document.querySelector('#codeOutput code');
const lineCountEl = document.querySelector('#line-count');

function regenerate() {
  const code = kos.workspaceToCode(workspace);
  codeEl.innerHTML = code
    ? highlight(code)
    : '<span class="tok-comment">// Drag blocks to build your flight program</span>';
  const lines = code ? code.trimEnd().split('\n').length : 0;
  lineCountEl.textContent = `${lines} line${lines === 1 ? '' : 's'}`;

  // Refresh validation warnings without re-triggering the change listener.
  Blockly.Events.disable();
  try {
    validate(workspace);
  } finally {
    Blockly.Events.enable();
  }
}

function saveState() {
  const state = Blockly.serialization.workspaces.save(workspace);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Regenerate code and persist on every meaningful change.
workspace.addChangeListener((event) => {
  if (workspace.isDragging()) return;
  if (event.isUiEvent) return;
  regenerate();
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
  regenerate();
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
for (const ex of examples) {
  const opt = document.createElement('option');
  opt.value = ex.id;
  opt.textContent = ex.name;
  exampleSelect.appendChild(opt);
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
    regenerate();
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
