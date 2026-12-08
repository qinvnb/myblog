---
title: "Cursor Usage"
tagline: "Local Windows 11 dashboard & editor extension for AI coding allowances and model costs"
description: "Single-process Windows 11 desktop app (tray, floating widget, taskbar widget) and editor extension tracking plan pools, on-demand spending, daily trends, and per-model cost."
urlSlug: "cursor-usage"
locale: "en"
order: 1
featured: true
status: "active"
category: "desktop"
stack: ["TypeScript", "Preact", "Python", "pywebview", "Win32", "VS Code Extension"]
repoUrl: "https://github.com/qinvnb/cursor-usage"
releaseUrl: "https://github.com/qinvnb/cursor-usage/releases/latest"
installLinks:
  - label: "Download for Windows"
    url: "https://github.com/qinvnb/cursor-usage/releases/latest"
    primary: true
  - label: "Install from Open VSX"
    url: "https://open-vsx.org/extension/qinvnb/cursor-usage"
    primary: false
installCommand: "ext install qinvnb.cursor-usage"
icon: "../../../assets/images/projects/cursor-usage-icon.png"
cover: "../../../assets/images/projects/cursor-usage-dashboard.jpg"
screenshots:
  - image: "../../../assets/images/projects/cursor-usage-dashboard.jpg"
    alt: "Cursor Usage dashboard showing plan allowances, on-demand spending, and daily trends"
    caption: "Overview dashboard with dual allowance pools, cycle projections, and daily cost trends"
    theme: "dark"
highlights:
  - "Six analytical views: overview, on-demand spending, included usage, daily activity, models, and past cycles"
  - "Separate allowance pools for Cursor models (Auto/Composer) vs. API models with end-of-cycle projections"
  - "Single-process Windows 11 integration: dynamic tray meter, floating widget, and primary taskbar widget"
  - "Local-first privacy: incremental event caching, DPAPI credential storage, CSV & JSON exports"
---

## Overview

**Cursor Usage** brings clarity to AI coding subscription allowances, personal on-demand spending, and token efficiency. Both the standalone Windows 11 desktop application and the Open VSX editor extension share the same TypeScript core engine and Preact UI.

## Architecture

- **Data Core (`packages/core`)**: Pure TypeScript engine handling auth discovery, incremental event sync, aggregation, threshold alerts (80% / 95% / 3-day depletion pace), and billing cycle snapshots behind a clean `Host` abstraction.
- **Dashboard UI (`packages/ui`)**: Responsive Preact dashboard featuring light/dark themes, instant English/Chinese switching, time-of-day heatmaps, per-model cache hit rates, and keyboard shortcuts (`1`–`6`, `R`, `L`, `,`, `Esc`).
- **Windows 11 Desktop (`CursorUsage.exe`)**: Lightweight `pywebview` host combined with a native Win32 thread for the primary taskbar widget, floating widget, and dynamic system tray gauge.
- **Editor Extension (`packages/extension`)**: Published as `qinvnb.cursor-usage` on Open VSX, keeping your status bar updated even when the dashboard panel is closed.
