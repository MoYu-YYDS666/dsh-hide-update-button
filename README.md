![Hide update button icon](assets/icon-180.png)

# DSH · Hide Update Button

English | [中文](README.zh.md)

A tiny [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin that hides the desktop update download button beside the sidebar account row, so it cannot be clicked by accident.

- **Zero dependencies**, no build step, no changes to the DSH source.
- Hides only that one update indicator — the connection-state indicator next to it stays visible.
- Updates are **not removed**: the manual update entry in Settings keeps working.
- Disabling the plugin restores the button immediately, without a page reload.

## Why

The shipped `dsh-client-ui-settings-general` plugin draws an update indicator as a `<button>` next to the account row. It has no slot of its own, so this plugin injects one scoped CSS rule instead of replacing any UI. The rule matches the stable `_triggerRow` / `_indicator` class suffixes (class hashes are build artifacts) and targets the button that always carries `aria-disabled`, leaving the neighbouring connection indicator alone.

## Install

From GitHub, using the DSH CLI:

```powershell
dsh plugin --profile web add github:MoYu-YYDS666/dsh-hide-update-button
```

Or install from **Plugins → Add plugin** in the Web GUI by pasting the repository URL. Refresh the Web GUI after installing; no configuration is required.

> Replace `web` with your profile name (for example `desktop`) if you use another profile.

## Uninstall

```powershell
dsh plugin --profile web remove @local/dsh-hide-update-button
```

## Compatibility

- DeepSeek Harness desktop/Web build whose sidebar account row renders the update indicator described above.
- If a future DSH release changes that markup, the rule simply stops matching and the button reappears — nothing breaks.

## License

[MIT](LICENSE) © MoYu-YYDS666
