---
title: "Cursor Usage"
tagline: "Local dashboard for Cursor allowances, on-demand spending, and model costs"
description: "Track billing cycles, included pools, personal on-demand usage, daily trends, and per-model token costs across a Windows 11 desktop app and editor extension. All data stays local."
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
  - label: "Open VSX Extension"
    url: "https://open-vsx.org/extension/qinvnb/cursor-usage"
    primary: false
installCommand: "ext install qinvnb.cursor-usage"
icon: "../../../assets/images/projects/cursor-usage-icon.png"
cover: "../../../assets/images/projects/cursor-usage-dashboard.png"
screenshots:
  - image: "../../../assets/images/projects/cursor-usage-dashboard.png"
    alt: "Cursor Usage dashboard showing plan allowances, on-demand spending, and daily trends"
    caption: "Overview tab showing dual allowance pools, cycle projections, and daily activity"
    theme: "light"
highlights:
  - "Six views: overview, on-demand, included usage, daily activity, models, and past cycles"
  - "Separate tracking for Cursor models (Auto/Composer) and API models with cycle-end projections"
  - "Single-process Windows 11 app with system tray meter, floating widget, and taskbar widget"
  - "Incremental event cache, local DPAPI credential storage, CSV and JSON exports"
---

## Usage

Sign in to Cursor on your machine first, then pick either distribution:

- **Windows 11 Desktop**: Download `CursorUsage-v<version>-win-x64.zip` from [GitHub Releases](https://github.com/qinvnb/cursor-usage/releases/latest), extract the full folder, and run `CursorUsage.exe`. It starts in the system tray, where you can toggle the floating or primary taskbar widget.
- **Editor Extension**: Install `qinvnb.cursor-usage` from the extension panel or [Open VSX](https://open-vsx.org/extension/qinvnb/cursor-usage). On Cursor 3.x, switch to **Classic** mode so third-party status bar items load.

## Structure & Data

- `packages/core` (TypeScript): Auth discovery, retries, incremental event sync, aggregation, alerts (80% / 95% / 3-day pace), and cycle snapshots behind a `Host` interface.
- `packages/ui` (Preact): Shared dashboard supporting light/dark themes, English/Chinese toggle, time-of-day heatmaps, and keyboard shortcuts (`1`–`6`, `R`, `L`, `,`, `Esc`).
- `cursor_usage_app` (Python): `pywebview` host, Win32 message loop for the taskbar/floating widgets, tray gauge, and DPAPI credential storage.
- `packages/extension`: Uses built-in Node `fetch` and `node:sqlite` so status bar updates keep running even when the dashboard tab is closed.

> Note: Cursor has renamed to Grok Build. This project currently targets legacy monthly Cursor plans; compatibility with the shared weekly quota under The X Subscription has not yet been verified.
