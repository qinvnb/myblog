---
title: "DSH Theme Integration"
tagline: "DeepSeek Harness 外观主题、中英字体、背景材质与模型选择器插件"
description: "为 DeepSeek Harness 提供品牌预设、中英差异化字体、9 套渐变/自定义背景、键盘驱动的模型选择器以及历史消息原地编辑、撤回和分支重发，所有外观设置实时生效。"
urlSlug: "dsh-theme-integration"
locale: "zh-cn"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "CSS Custom Properties", "DeepSeek Harness", "SIL OFL Fonts"]
repoUrl: "https://github.com/qinvnb/dsh-theme-integration"
releaseUrl: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
installLinks:
  - label: "下载 Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-theme-integration"
icon: "../../../assets/images/projects/dsh-theme-integration-icon.png"
highlights:
  - "6 个品牌预设（DeepSeek / Claude / ChatGPT / Codex / Antigravity / Cursor）和独立全局强调色"
  - "内置 9 个离线 SIL OFL 可变字体，支持中英文分别搭配、本地字体上传与系统字体检测"
  - "9 套浅/深色自适应弥散渐变及局部透光控制，自动保护悬浮菜单不透字"
  - "命令式模型选择器（厂商筛选 + 推理滑块）与历史消息编辑、撤回、重跑、删除"
---

## 外观与排版

安装启用后打开 **设置 → 主题集成**：

- **品牌与强调色**：切换侧边栏图标、新对话欢迎语与窗口标题栏预设，可自定义标题文本和全局强调色 `--ti-accent`。
- **中英差异化字体**：内置 `Geist`、`Plus Jakarta Sans`、`Outfit`、`Lora`、`Fira Code`、`Inter`、`Noto Serif`、`JetBrains Mono` 字体文件，提供 9 套中英预设与字号、行高、字重及代码块字体独立微调，也支持上传本地 `.woff2` / `.ttf` / `.otf`（最大 35 MB）。
- **背景与卡片材质**：可多选主对话区、左侧边栏、右侧面板、设置与卡片 4 个区域独立调节背景可见度、模糊度、蒙版浓度与卡片不透明度；浮层菜单保持实底不透字。

## 模型选择与消息操作

- **模型选择器**：在输入框工具栏替换原生菜单，支持厂商快捷胶囊筛选、自动聚焦搜索、键盘导航与分段推理等级滑块。关闭开关可随时还原原生菜单。
- **历史消息操作**：基于 DSH 原生会话分支提供原地编辑重发、撤回至输入框、重新生成与删除此轮，并在提交前继承源会话当前选中的模型和推理等级。

上传的字体和背景图片保存在本机 `$DSH_HOME/storages/dsh-theme-integration/`，不读写账号凭据或会话内容。
