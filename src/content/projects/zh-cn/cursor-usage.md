---
title: "Cursor Usage"
tagline: "Windows 11 桌面看板与编辑器扩展：一眼掌握 AI 编码额度和每日模型成本"
description: "单进程 Windows 11 桌面应用（托盘 / 悬浮球 / 主屏任务栏组件）与 Cursor 扩展，实时展示套餐额度池、个人按需消费、每日趋势与分模型成本。"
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
  - label: "Open VSX 扩展商店"
    url: "https://open-vsx.org/extension/qinvnb/cursor-usage"
    primary: false
installCommand: "ext install qinvnb.cursor-usage"
icon: "../../../assets/images/projects/cursor-usage-icon.png"
cover: "../../../assets/images/projects/cursor-usage-dashboard.jpg"
screenshots:
  - image: "../../../assets/images/projects/cursor-usage-dashboard.jpg"
    alt: "Cursor Usage 看板总览，显示套餐额度、个人按需用量和每日趋势"
    caption: "看板总览：双额度池环图、周期末预估、按需费用与每日活动趋势"
    theme: "dark"
highlights:
  - "6 个分析视图：总览、个人按需、套餐内、日期、模型、历史周期"
  - "双独立额度池监控：区分 Cursor 模型（Auto / Composer）与其他 API 模型"
  - "桌面端三形态同进程运行：系统托盘仪表、悬浮球与 Windows 11 任务栏组件"
  - "本地零上传：数据仅保存在本机，支持增量拉取、DPAPI 凭据保护与 CSV/JSON 导出"
---

## 为什么做这个工具

在高频使用 AI 编程工具时，往往很难直观判断当月套餐额度还剩多少、哪些模型消耗最快、以及是否接近按需预算上限。**Cursor Usage** 将同一套 TypeScript 数据聚合引擎与 Preact 看板同时运行在 **Windows 11 桌面端** 与 **编辑器扩展** 中，帮助开发者随时掌握用量与成本。

## 核心架构

- **共享数据核心（`packages/core`）**：纯 TypeScript 编写，负责登录凭据解析、请求重试、增量事件缓存、聚合计算、阈值预警与历史周期快照，所有 I/O 通过抽象 `Host` 接口解耦。
- **共享看板界面（`packages/ui`）**：使用 Preact 构建，支持浅色 / 深色主题、中英双语一键切换、表格排序、点击单日或单模型下钻详情，以及完整的快捷键体系（`1`–`6`、`R`、`L`、`,`、`Esc`）。
- **Windows 11 桌面端（`CursorUsage.exe`）**：主线程通过 `pywebview` 承载看板，原生 Win32 消息循环同时驱动任务栏组件与桌面悬浮球，托盘图标随剩余额度动态变色。
- **编辑器扩展（`packages/extension`）**：扩展 ID 为 `qinvnb.cursor-usage`，可在状态栏实时展示当前用量，后台独立刷新。

> 注：Cursor 已更名为 Grok Build，本项目目前按旧版 Cursor 套餐的月度额度与按需用量口径展示数据，所有统计数据均只保存在用户本机。
