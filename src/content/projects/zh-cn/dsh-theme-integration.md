---
title: "DSH Theme Integration"
tagline: "为 DeepSeek Harness 定制品牌外观、中英差异化字体、弥散背景与命令式模型选择器"
description: "一站式 DSH 界面与交互增强插件：内置 6 大品牌预设、9 个离线可变字体、9 套自适应渐变背景、键盘驱动模型选择器及历史消息原地编辑与分支重发。"
urlSlug: "dsh-theme-integration"
locale: "zh-cn"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "CSS Custom Properties", "DeepSeek Harness", "SIL OFL Variable Fonts"]
repoUrl: "https://github.com/qinvnb/dsh-theme-integration"
releaseUrl: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
installLinks:
  - label: "下载 Release 安装包 (.tgz)"
    url: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-theme-integration"
icon: "../../../assets/images/projects/dsh-theme-integration-icon.png"
highlights:
  - "6 个品牌预设（DeepSeek / Claude / ChatGPT / Codex / Antigravity / Cursor）+ 独立全局强调色"
  - "内置 9 个离线 SIL OFL 可变字体，支持中英文差异化排版、本地字体上传与系统字体实测"
  - "9 套浅/深色自适应弥散渐变 + 分区背景控制与悬浮层防透字保护"
  - "命令式模型选择器（厂商快捷筛选 + 推理等级滑块）与历史消息原地编辑/撤回/重跑"
---

## 五大核心能力

### 1. 品牌外观与独立强调色
内置 **DeepSeek 默认**、**Claude**、**ChatGPT**、**Codex**、**Antigravity**、**Cursor** 共 6 套品牌预设，实时同步侧边栏图标、新对话欢迎语及窗口标题栏；支持自由定制标题与全局强调色 `--ti-accent`。

### 2. 差异化中英全局字体
随包离线分发 9 个 SIL OFL 可变字体文件（`Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Inter`、`Noto Serif`、`JetBrains Mono`），搭配 9 套中英差异化预设、独立代码块字体、字号行高微调以及自定义字体上传（`.woff2` / `.ttf` / `.otf`）。

### 3. 背景、卡片材质与防透字保护
提供 9 套自适应弥散渐变与本地图片/外链支持，支持针对「主对话区 / 左侧边栏 / 右侧面板 / 设置与卡片」4 个区域独立控制可见度、模糊度与卡片毛玻璃材质，并强制保护悬浮菜单不透字。

### 4. 命令式模型选择器与推理滑块
替换输入框工具栏的模型选择器，支持厂商图标、多行胶囊筛选、自动聚焦搜索、全键盘导航与分段式推理强度滑块。

### 5. 历史消息编辑与轮次操作
基于 DSH 原生会话分支提供**原地编辑并重发**、**撤回至输入框**、**重新生成**与**删除此轮**，并自动继承源会话最新的模型与推理等级选择。
