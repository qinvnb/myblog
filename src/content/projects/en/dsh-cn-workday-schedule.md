---
title: "Chinese Workday Schedule"
tagline: "Chinese statutory holiday and makeup-workday scheduling for DeepSeek Harness"
description: "Pure ESM DSH host plugin with zero runtime dependencies. Bundles 2026–2027 State Council holiday calendars and deterministically advances bound Automation tasks after each delivery."
urlSlug: "dsh-cn-workday-schedule"
locale: "en"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "DeepSeek Harness", "Host Scheduler", "Holiday Calendar"]
repoUrl: "https://github.com/qinvnb/dsh-cn-workday-schedule"
installLinks:
  - label: "GitHub Repository"
    url: "https://github.com/qinvnb/dsh-cn-workday-schedule"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cn-workday-schedule"
icon: "../../../assets/images/projects/dsh-cn-workday-schedule-icon.png"
highlights:
  - "Four modes: workweek_last_day, workweek_first_day, every_workday, month_last_workday"
  - "Host-side advancing via schedule/changed events, startup sync, and 6-hour reconciliation"
  - "Bundles 2026 (39 entries) & 2027 (34 entries) State Council calendars with holiday-cn auto-fetch"
  - "Settings panel with 5-occurrence preview plus shared cn_workday_schedule agent tool"
---

## Scheduling Modes

Create a native task under **Automation tasks**, then bind a rule in **Settings → Chinese workday schedule** (or via `cn_workday_schedule`):

- **`workweek_last_day`**: Adapts to early holiday cutoffs and Saturday makeup workdays (e.g., after China's 2026 National Day break, the Oct 8–10 workweek triggers on Saturday Oct 10).
- **`workweek_first_day`**: Monday by default, or a makeup Sunday directly preceding a Monday workday.
- **`every_workday`**: Monday–Friday excluding statutory holidays, plus weekend makeup workdays.
- **`month_last_workday`**: Final Chinese statutory workday of each calendar month.

## How It Works

The native DSH scheduler keeps ownership of timing, session creation, catch-up, and history. Bound tasks use single-shot `RRULE:FREQ=DAILY;COUNT=1`, and the plugin computes and arms the next statutory date immediately after delivery without forcing paused tasks back on.
