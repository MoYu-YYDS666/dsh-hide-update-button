# 隐藏桌面更新按钮 / Hide Update Button

隐藏侧边栏账号行旁边的桌面更新下载按钮，避免误触触发版本更新。

Hides the desktop update download button beside the sidebar account row, so it cannot be clicked by accident.

## 行为 / Behavior

- 只隐藏更新指示器；旁边的连接状态指示器保持可见。
- 不移除更新能力：设置页里的手动更新入口照常可用。
- 禁用插件后按钮立即恢复，无需刷新页面。

Only the update indicator is hidden; the neighbouring connection indicator stays visible. Updates are not removed — the manual entry in Settings keeps working. Disabling the plugin restores the button immediately.

## 原理 / How

插件不改 DSH 源码，只在客户端注入一条限定范围的 CSS 规则，按稳定的 `_triggerRow` / `_indicator` 类名后缀匹配，并锁定始终带 `aria-disabled` 的按钮。

The plugin injects one scoped CSS rule that matches the stable `_triggerRow` / `_indicator` class suffixes and targets the button that always carries `aria-disabled`. No DSH source is changed.

若未来 DSH 改了这段结构，规则会自然失配、按钮重新出现，不会造成故障。

If a future DSH release changes that markup, the rule simply stops matching and the button reappears — nothing breaks.
