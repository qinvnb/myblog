---
title: "DSH Cursor Integration"
tagline: "Cursor SDK integration for DeepSeek Harness with multi-account routing, session reuse, and usage bar"
description: "DeepSeek Harness plugin built on @cursor/sdk featuring model catalog discovery, session-scoped multi-account scheduling, native conversation reuse and checkpoints, calibrated compaction, and scoped proxy support."
urlSlug: "dsh-cursor-integration"
locale: "en"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "@cursor/sdk", "DeepSeek Harness", "undici", "Zod"]
repoUrl: "https://github.com/qinvnb/dsh-cursor-integration"
releaseUrl: "https://github.com/qinvnb/dsh-cursor-integration/releases/latest"
installLinks:
  - label: "Download Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-cursor-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cursor-integration"
icon: "../../../assets/images/projects/dsh-cursor-integration-icon.png"
highlights:
  - "Discovers Cursor model catalog per account with Fast Mode, Max Mode, and context window limits"
  - "Session-scoped multi-account routing with a live composer bar for context and quota tracking"
  - "Supports native session reuse, checkpoint recovery, and calibrated DSH compaction"
  - "Scoped HTTP/HTTPS proxy, HTTP/2 or HTTP/1.1 SSE toggle, and redacted JSONL diagnostics"
---

## Quick Start

Requires **Node.js 24.9+**, **DSH LLM interface `0.2.1-rc.3+`**, and a **Cursor API Key**:

1. Download the latest `.tgz` from [GitHub Releases](https://github.com/qinvnb/dsh-cursor-integration/releases/latest) (or run `npm run build && npm pack`) and install it from the DSH Plugin Manager.
2. Open **Settings → Cursor Integration** and add one or more accounts with their API keys.
3. Fetch available models in **Model Catalog** and configure display names, image input, context limits, Fast Mode, or Max Mode as needed.

## Key Mechanisms

- **Account Routing & Usage Bar**: New sessions pick accounts based on model pool, billing cycle progress, and cooldown state; active sessions stay pinned to preserve native reuse and prompt cache unless quota runs out or rate limits hit.
- **Session Reuse & Checkpoints**: Supports hot updates for image follow-ups, tool edits, workspace changes, and context sizing while coordinating DSH compaction via measured SDK prompt tokens.
- **Parallel Tools & Diagnostics**: Routes parallel tool calls through unified DSH approval, handles SSH remote tool output files, and provides one-click proxy/direct route checks with secret-free JSONL logs.
