---
title: "DSH Cursor Integration"
tagline: "在 DSH 中通过 Cursor 官方 SDK 接入模型，提供多账号路由、会话复用与用量状态栏"
description: "基于 @cursor/sdk 的 DeepSeek Harness 插件：支持多账号会话级绑定与自动切换、原生会话复用与检查点恢复、动态校准压缩、专用代理及 HTTP/2 / HTTP/1.1 SSE 切换。"
urlSlug: "dsh-cursor-integration"
locale: "zh-cn"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "@cursor/sdk", "DeepSeek Harness", "undici", "Zod"]
repoUrl: "https://github.com/qinvnb/dsh-cursor-integration"
releaseUrl: "https://github.com/qinvnb/dsh-cursor-integration/releases/latest"
installLinks:
  - label: "下载 Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-cursor-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cursor-integration"
icon: "../../../assets/images/projects/dsh-cursor-integration-icon.png"
highlights:
  - "按账号自动发现 Cursor 模型目录、Fast Mode、Max Mode 与上下文容量上限"
  - "多账号会话级绑定与额度路由，输入区状态栏展示上下文占比与各账号额度进度"
  - "区分原生复用、检查点恢复、工具续接与历史重建，结合 SDK 实测 Token 触发压缩"
  - "支持 Cursor 专用 HTTP/SOCKS 代理、HTTP/2 与 HTTP/1.1 SSE 切换、脱敏 JSONL 诊断日志"
---

## 快速开始

需要 **Node.js 24.9+**、**DSH LLM 接口 `0.2.1-rc.3+`** 与具备对应模型权限的 **Cursor API Key**：

1. 从 [GitHub Releases](https://github.com/qinvnb/dsh-cursor-integration/releases/latest) 下载最新 `.tgz`（或在本地源码执行 `npm run build && npm pack`），在 DSH 插件管理器中填写本机绝对路径安装。
2. 进入 **设置 → Cursor 集成**，填写账号名称与 API Key 并保存，多账号可依次添加。
3. 在 **模型目录** 拉取可用模型并按需添加，可单独调整模型名称、图片输入能力、上下文容量、Fast Mode 与 Max Mode。

## 主要机制

- **多账号与状态栏**：新会话按模型类别、账期进度与限流冷却择优路由；活跃会话优先保持原账号以维持原生复用与 Prompt Cache，仅在出现可用 Included 额度或当前账号耗尽/限流时切换。
- **上下文复用与压缩**：带图追问、增删工具或切换工作区支持原地热更新复用；结合 SDK 实测 Prompt Token 动态校准密度，触发 DSH 压缩并避免与 SDK 摘要重复。
- **并行工具与网络排查**：并行工具交由 DSH 统一审批执行，兼容 SSH 远程工作区溢出工具输出读取；支持一键检测直连与代理线路，所有诊断日志均脱敏密钥与会话正文。
