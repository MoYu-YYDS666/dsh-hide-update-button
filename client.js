window.__ModuleLoader__.load({
  id: '@local/dsh-hide-update-button',
  factory(require) {
    // No React import: this module renders nothing. It only installs one style
    // rule and removes it again on disposal.
    const STYLE_ID = '@local/dsh-hide-update-button/hide-update-button.css';

    /*
     * The desktop update control is drawn by the shipped
     * `dsh-client-ui-settings-general` plugin inside its sidebar trigger row:
     *
     *   <div class="<hash>_triggerRow">        <- settings + account row
     *     <button class="<hash>_indicator" aria-disabled="...">   <- "新版本"
     *     <button class="<hash>_indicator" data-phase="...">      <- connection state
     *
     * Both are buttons with an `<hash>_indicator` class, so the class alone is
     * ambiguous. The update control is the only one that always carries
     * `aria-disabled` (React writes it even when false), which keeps the
     * neighbouring connection indicator visible.
     *
     * Class hashes are build artifacts, so the rules match on the stable
     * `_triggerRow` / `_indicator` suffixes rather than on a fixed hash.
     */
    const CSS = [
      '[class*="_triggerRow"] > button[class*="_indicator"][aria-disabled] {',
      '  display: none !important;',
      '}',
      /* Rail mode uses `_railRow`; the update control is hidden there anyway,
         but the rule keeps the intent explicit if that changes. */
      '[class*="_railRow"] > button[class*="_indicator"][aria-disabled] {',
      '  display: none !important;',
      '}',
    ].join('\n');

    function applyStyle() {
      if (typeof document === 'undefined') return () => {};
      let tag = document.querySelector(`style[data-plugin-css=${JSON.stringify(STYLE_ID)}]`);
      if (tag === null) {
        tag = document.createElement('style');
        tag.dataset.plugin = '@local/dsh-hide-update-button';
        tag.dataset.pluginCss = STYLE_ID;
        tag.textContent = CSS;
        document.head.appendChild(tag);
      }
      return () => {
        tag.remove();
      };
    }

    return {
      inject: [],
      apply(ctx) {
        // `ctx.effect` ties the style element's lifetime to the plugin, so
        // disabling the bundle restores the button without a page reload.
        ctx.effect(applyStyle, 'hide-update-button: style rule');
      },
    };
  },
});
