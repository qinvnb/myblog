---
title: "Cursor Usage"
tagline: "Cursor 用量本地看板（Windows 11 桌面端与编辑器扩展）"
description: "在桌面托盘、悬浮球、Windows 11 任务栏组件和编辑器状态栏中查看 Cursor 计费周期、套餐额度、个人按需消费与每日模型成本。所有统计数据仅保留在本机。"
urlSlug: "cursor-usage"
locale: "zh-cn"
order: 1
featured: true
status: "active"
category: "desktop"
stack: ["TypeScript", "Preact", "Python", "pywebview", "Win32", "VS Code Extension"]
repoUrl: "https://github.com/qinvnb/cursor-usage"
releaseUrl: "https://github.com/qinvnb/cursor-usage/releases/latest"
installLinks:
  - label: "下载 Windows 桌面版"
    url: "https://github.com/qinvnb/cursor-usage/releases/latest"
    primary: true
  - label: "Open VSX 扩展"
    url: "https://open-vsx.org/extension/qinvnb/cursor-usage"
    primary: false
installCommand: "ext install qinvnb.cursor-usage"
icon: "../../../assets/images/projects/cursor-usage-icon.png"
cover: "../../../assets/images/projects/cursor-usage-dashboard.png"
screenshots:
  - image: "../../../assets/images/projects/cursor-usage-dashboard.png"
    alt: "Cursor Usage 看板总览，显示套餐额度、个人按需用量和每日趋势"
    caption: "总览面板：套餐额度池进度、周期末预估、按需费用与每日活动柱状图"
    theme: "light"
highlights:
  - "六个分析视图：总览、个人按需、套餐内、日期、模型与历史周期"
  - "拆分 Cursor 模型（Auto / Composer）与其他 API 模型两个独立额度池"
  - "Windows 11 桌面端单进程运行，支持托盘仪表、悬浮球与主屏任务栏组件"
  - "增量拉取与本地缓存，支持 DPAPI 凭据保存、CSV 与完整 JSON 导出"
---

## 使用方式

先在当前电脑登录 Cursor，再按使用习惯选择桌面版或编辑器扩展：

- **Windows 11 桌面端**：从 [Releases](https://github.com/qinvnb/cursor-usage/releases/latest) 下载 `CursorUsage-v<版本>-win-x64.zip`，解压完整目录后运行 `CursorUsage.exe`。应用从系统托盘启动，可按需开启任务栏组件或悬浮球。
- **编辑器扩展**：在扩展面板搜索 `qinvnb.cursor-usage`（或访问 [Open VSX](https://open-vsx.org/extension/qinvnb/cursor-usage)）。安装后状态栏右侧会显示当前用量，点击或运行命令 `Cursor Usage: 打开用量看板`。Cursor 3.x 请确认启用 **Classic** 模式。

## 结构与数据

- `packages/core`（TypeScript）：登录凭据解析、接口拉取、增量事件缓存、聚合、阈值预警与历史快照，所有 I/O 通过 `Host` 接口抽象。
- `packages/ui`（Preact）：桌面端与扩展共用的看板界面，支持浅色 / 深色主题、中英文切换、表格排序以及单日 / 单模型下钻面板。
- `cursor_usage_app`（Python）：`pywebview` 宿主、Win32 任务栏与悬浮球线程、托盘图表和 DPAPI 本地凭据存储。
- `packages/extension`：基于 Node 内置 `fetch` 与 `node:sqlite` 的扩展宿主，在看板关闭时继续定时刷新状态栏。

> 注：Cursor 已更名为 Grok Build。本项目目前按旧版 Cursor 套餐的月度额度与按需用量口径统计；切换到 The X Subscription 周额度模式后的兼容性尚未验证。
