---
title: "DSH Framewake"
tagline: "为 DeepSeek Harness 定制启动开场视频、素材库与 Windows 启动窗口尺寸"
description: "零运行时依赖的 DSH 插件：直接导入或拖入本地 MP4 / WebM 视频作为启动开场，支持素材库内嵌预览、1–300 秒时长控制与 Windows 窗口宽高自适应。"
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
  - label: "下载 Release 安装包 (.tgz)"
    url: "https://github.com/qinvnb/dsh-framewake/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-framewake"
icon: "../../../assets/images/projects/dsh-framewake-icon.png"
cover: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
screenshots:
  - image: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
    alt: "DSH Framewake 深色模式设置页面"
    caption: "深色模式下的「启动设置」页面与播放参数控制"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-light.jpg"
    alt: "DSH Framewake 浅色模式设置页面"
    caption: "浅色模式下与 DSH 原生组件融合的设置界面"
    theme: "light"
  - image: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
    alt: "DSH Framewake 视频素材库预览"
    caption: "本地持久化素材库：支持卡片内直接播放及独立全窗口启动效果预览"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-window-size.jpg"
    alt: "Windows 启动窗口尺寸配置面板"
    caption: "Windows 窗口尺寸设置：支持常用预设、自定义宽高及显示器工作区边界适配"
    theme: "light"
highlights:
  - "Host 引导阶段尽早注入：在客户端插件模块加载前即启动开场播放，每轮启动仅播放一次"
  - "多选 / 拖放导入素材库：自动校验可播放性并复制至本机素材库，支持切换默认开场与独立试看"
  - "精细播放控制：完整播放或 1–300 秒定时（短视频自动循环，缓冲自动暂停计时），Esc 随时跳过"
  - "Windows 窗口尺寸控制：附带轻量 .NET / Win32 辅助程序，安全缩放并居中所属 DSH Desktop 窗口"
---

## 功能亮点

**DSH Framewake**（启动设置）为 DeepSeek Harness 提供仪式感十足且克制安全的视频开场与窗口管理能力，无任何外部运行时依赖，也不下载外部媒体或读取账号配置。

- **真启动与预览同源**：设置页中的「预览启动效果」与真实启动共用 `boot.js` 播放器，画面比例（铺满 / 完整显示）、音量、时长与淡出节奏完全一致。
- **容错兜底**：遇到空素材、文件损坏、加载超时或播放异常时自动让出界面，绝不阻塞 DSH 正常启动。
- **数据安全边界**：所有视频副本与 `settings.json` 均保存于本机 `$DSH_HOME/storages/dsh-framewake/`，原文件不会被修改或上传。
