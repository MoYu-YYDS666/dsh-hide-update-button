/**
 * Host half of the bundle.
 *
 * The button this bundle hides is rendered inside `sidebar.settings`, which the
 * shipped `dsh-client-ui-settings-general` plugin owns: it draws the desktop
 * update indicator as a plain `<button>` next to the account row and exposes no
 * slot of its own. Hiding therefore happens entirely in the Client module, which
 * injects one scoped rule. The Host half intentionally does nothing, so no
 * update capability is removed and the Settings page keeps its manual entry.
 */
export function apply() {}
