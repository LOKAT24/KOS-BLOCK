import * as Blockly from 'blockly';
import { SUFFIXES, COMMON_SUFFIXES } from './suffixes.js';

// A dropdown of documented kOS suffixes whose options depend on the base object
// the suffix block is reading from (the OBJ input of kos_suffix_get /
// kos_suffix_set). Unlike a plain FieldDropdown it accepts ANY value, so suffix
// chains that aren't in the curated list — e.g. imported `CONTROL:FORE` or a
// hand-typed one — still load and display correctly instead of being rejected.

// Called by FieldDropdown with `this` bound to the field instance.
function menuGenerator() {
  const value = this.getValue ? this.getValue() : null;
  let base = null;
  const block = this.getSourceBlock && this.getSourceBlock();
  if (block && block.getInputTargetBlock) {
    const obj = block.getInputTargetBlock('OBJ');
    if (obj && obj.type === 'kos_builtin') base = obj.getFieldValue('BUILTIN');
  }
  const list = (base && SUFFIXES[base]) || COMMON_SUFFIXES;
  const options = list.map((s) => [s, s]);
  // Always keep the current value selectable, even if it isn't in the curated
  // list (otherwise FieldDropdown can't display it).
  if (value && !options.some(([, v]) => v === value)) {
    options.unshift([value, value]);
  }
  return options;
}

export class FieldSuffix extends Blockly.FieldDropdown {
  constructor(value, validator, config) {
    super(menuGenerator, validator, config);
    if (value != null && value !== Blockly.Field.SKIP_SETUP) this.setValue(value);
  }

  static fromJson(options) {
    return new this(options.text != null ? options.text : 'SUFFIX', undefined, options);
  }

  // Accept any non-empty suffix string, not only menu entries. Suffixes are
  // case-insensitive in kOS; store the upper-case canonical form the generator
  // and parser already use.
  doClassValidation_(newValue) {
    if (typeof newValue !== 'string') return null;
    const v = newValue.trim().toUpperCase();
    return v || null;
  }

  // Show the raw stored value even when it isn't one of the curated options.
  getText_() {
    return this.getValue();
  }
}

Blockly.fieldRegistry.register('field_suffix', FieldSuffix);
