![隐藏更新按钮图标](assets/icon-180.png)

# DSH · 隐藏桌面更新按钮

[English](README.md) | 中文

一个轻量的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件，隐藏侧边栏账号行旁边的桌面更新下载按钮，避免误触触发版本更新。

- **零依赖**、无需构建、不修改 DSH 源码。
- 只隐藏那一个更新指示器——旁边的连接状态指示器保持可见。
- **不移除更新能力**：设置页里的手动更新入口照常可用。
- 禁用插件后立即恢复按钮，无需刷新页面。

## 原理

DSH 自带的 `dsh-client-ui-settings-general` 把更新指示器画成账号行旁的一个 `<button>`，它没有自己的槽位。因此本插件不改任何 UI，只注入一条限定范围的 CSS 规则。规则按稳定的 `_triggerRow` / `_indicator` 类名后缀匹配（类名哈希是构建产物），并锁定始终带 `aria-disabled` 的那个按钮，从而不影响旁边的连接指示器。

## 安装

使用 DSH 命令行从 GitHub 安装：

```powershell
dsh plugin --profile web add github:MoYu-YYDS666/dsh-hide-update-button
```

也可以在 Web 界面的 **插件 → 添加插件** 里粘贴仓库地址安装。安装后刷新 Web 界面即可，无需任何配置。

> 如果你用的不是 `web` 配置（例如 `desktop`），把命令里的 `web` 换成你的配置名。

## 卸载

```powershell
dsh plugin --profile web remove @local/dsh-hide-update-button
```

## 兼容性

- 适用于侧边栏账号行渲染上述更新指示器的 DSH 桌面 / Web 版本。
- 若未来 DSH 改了这段结构，这条规则会自然失配、按钮重新出现——不会造成任何故障。

## 许可

[MIT](LICENSE) © MoYu-YYDS666
