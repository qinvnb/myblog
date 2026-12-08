---
title: "DSH Framewake"
tagline: "设置 DeepSeek Harness 启动视频、播放时长与 Windows 窗口大小"
description: "无运行时依赖的 DSH 插件：直接选择或拖入本地 MP4 / WebM 视频保存到素材库，支持 1–300 秒时长、完整显示/铺满窗口切换，以及 Windows 启动窗口尺寸配置。"
urlSlug: "dsh-framewake"
locale: "zh-cn"
order: 2
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "DeepSeek Harness", "HTML5 Video", "C# / Win32"]
repoUrl: "https://github.com/qinvnb/dsh-framewake"
releaseUrl: "https://github.com/qinvnb/dsh-framewake/releases/latest"
installLinks:
  - label: "下载 Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-framewake/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-framewake"
icon: "../../../assets/images/projects/dsh-framewake-icon.png"
cover: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
screenshots:
  - image: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
    alt: "DSH Framewake 视频素材库预览"
    caption: "视频素材库：直接播放卡片或单独预览某段视频的启动效果"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-window-size.jpg"
    alt: "Windows 启动窗口尺寸配置"
    caption: "Windows 启动窗口尺寸设置：预设尺寸、自定义宽高与屏幕范围适配"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
    alt: "DSH Framewake 深色模式设置页面"
    caption: "深色模式设置页与播放时长下拉菜单"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-light.jpg"
    alt: "DSH Framewake 浅色模式设置页面"
    caption: "浅色模式设置页"
    theme: "light"
highlights:
  - "通过 DSH 宿主引导注入在客户端插件加载前播放，每轮启动只播一次"
  - "支持多选或拖入 MP4 / WebM（最大 256 MB、最长 5 分钟），校验通过后复制到本机素材库"
  - "支持完整播放或 1–300 秒循环计时（缓冲时暂停计时），Esc 或点击跳过随时进入 DSH"
  - "可选 Windows 启动窗口宽高设置，通过附带 Win32 辅助程序缩放并居中所属 DSH Desktop 窗口"
---

## 播放与素材库

在 DSH 中打开 **设置 → 启动设置**：

- **导入与切换**：选择或拖入视频后先检查可播放性，再复制到 `$DSH_HOME/storages/dsh-framewake/videos/`，不改动原文件。后续导入会保留当前选中的开场视频。
- **预览一致**：「预览启动效果」与真实启动共用 `boot.js` 播放器，画面比例（铺满窗口 / 完整显示）、音量、时长和淡出行为完全一致。
- **异常退出**：未选视频、文件损坏、加载超时或播放失败时直接让出界面，不阻塞进入 DSH。

## Windows 窗口尺寸

打开「自定义启动尺寸」后可选常用预设或输入宽高（宽 520–7680、高 600–4320）。应用时取消最大化并在当前屏幕可用范围内居中，不修改显示器分辨率。

该功能使用随插件附带的 .NET / Win32 辅助程序，仅查找当前插件宿主所属的 DSH Desktop 进程，不修改 DSH 本体或安装后台服务。
