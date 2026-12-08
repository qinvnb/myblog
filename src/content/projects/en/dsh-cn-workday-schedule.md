---
title: "Chinese Workday Schedule"
tagline: "Deterministic Chinese statutory holiday & makeup-workday scheduling for DeepSeek Harness"
description: "Zero-dependency pure ESM host plugin that advances native DSH Automation tasks across China's State Council holidays and weekend makeup workdays, bundled with 2026–2027 calendars and the cn_workday_schedule tool."
urlSlug: "dsh-cn-workday-schedule"
locale: "en"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "DeepSeek Harness", "Deterministic Scheduler", "Holiday Calendar"]
repoUrl: "https://github.com/qinvnb/dsh-cn-workday-schedule"
installLinks:
  - label: "View on GitHub"
    url: "https://github.com/qinvnb/dsh-cn-workday-schedule"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cn-workday-schedule"
icon: "../../../assets/images/projects/dsh-cn-workday-schedule-icon.png"
highlights:
  - "4 statutory modes: workweek_last_day, workweek_first_day, every_workday, month_last_workday"
  - "Deterministic Host auto-advancing via schedule/changed events, 6h reconciliation & startup sync"
  - "Bundled 2026 (39 entries) & 2027 (34 entries) State Council calendars plus automatic holiday-cn caching"
  - "Shared Web Settings UI (5-occurrence preview) and cn_workday_schedule agent tool"
---

## Why This Plugin

Standard Cron and RFC 5545 `RRULE` cannot express China's dynamic holiday adjustments—early cutoffs before long breaks, Saturday/Sunday makeup workdays, or makeup Sundays rolling into the next workweek.

This plugin works alongside the native DSH scheduler: **native scheduling continues to own timing, session creation, offline catch-up, and delivery history, while the plugin deterministically computes and arms the exact next Chinese statutory trigger date on the Host.**

## Four Scheduling Modes

- **`workweek_last_day`**: Automatically shifts weekly reports from Friday to a Saturday makeup workday (or Thursday before a holiday).
- **`workweek_first_day`**: Monday by default, or a makeup Sunday directly preceding a Monday workday.
- **`every_workday`**: Monday–Friday excluding statutory holidays, plus weekend makeup workdays.
- **`month_last_workday`**: Final Chinese statutory workday of each calendar month.
