import * as Blockly from 'blockly';

const LOOP_TYPES = new Set(['kos_until', 'kos_repeat', 'kos_from_loop']);

function hasLoopAncestor(block) {
  let parent = block.getSurroundParent();
  while (parent) {
    if (LOOP_TYPES.has(parent.type)) return true;
    parent = parent.getSurroundParent();
  }
  return false;
}

/**
 * Set warning icons on blocks that are likely mistakes for a flight script.
 * Wrapped by the caller in Blockly.Events.disable() so it doesn't re-trigger
 * the change listener.
 */
export function validate(workspace) {
  for (const block of workspace.getAllBlocks(false)) {
    block.setWarningText(null);
  }

  // BREAK only makes sense inside a loop.
  for (const block of workspace.getBlocksByType('kos_break', false)) {
    if (!hasLoopAncestor(block)) {
      block.setWarningText('BREAK only works inside an UNTIL or repeat loop.');
    }
  }

  // Triggers run every physics tick, so WAIT inside them stalls the trigger.
  for (const trigger of workspace.getBlocksByType('kos_when_then', false)) {
    const input = trigger.getInput('DO');
    const start = input && input.connection && input.connection.targetBlock();
    if (!start) continue;
    for (const inner of start.getDescendants(false)) {
      if (inner.type === 'kos_wait' || inner.type === 'kos_wait_until') {
        inner.setWarningText('Avoid WAIT inside a WHEN/THEN trigger; triggers run every physics tick.');
      }
    }
  }

  // SASMODE conflicts with cooked steering.
  if (workspace.getBlocksByType('kos_lock_steering', false).length > 0) {
    for (const sas of workspace.getBlocksByType('kos_sas_mode', false)) {
      sas.setWarningText('SAS mode does not work together with LOCK STEERING. Use one or the other.');
    }
  }
}
