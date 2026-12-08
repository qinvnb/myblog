---
title: "中国法定工作日定时增强"
tagline: "为 DeepSeek Harness 自动化任务提供中国法定节假日与调休补班调度"
description: "纯 ESM 实现的 DSH 宿主机插件（零运行时依赖）：内置 2026–2027 年国务院放假与调休数据，在原生定时任务每次投递后自动计算并预约下一个中国法定触发日。"
urlSlug: "dsh-cn-workday-schedule"
locale: "zh-cn"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "DeepSeek Harness", "Host Scheduler", "Holiday Calendar"]
repoUrl: "https://github.com/qinvnb/dsh-cn-workday-schedule"
installLinks:
  - label: "GitHub 仓库"
    url: "https://github.com/qinvnb/dsh-cn-workday-schedule"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cn-workday-schedule"
icon: "../../../assets/images/projects/dsh-cn-workday-schedule-icon.png"
highlights:
  - "4 种调度模式：工作周最后一天、工作周第一天、每个法定工作日、每月最后一个法定工作日"
  - "Host 侧监听原生 schedule/changed 事件，投递完成后自动推进至下一触发日"
  - "内置 2026（39 条）和 2027（34 条）放假与调休数据，支持联网刷新 holiday-cn 缓存"
  - "包含设置页面（未来 5 次触发日期预览）以及同源 cn_workday_schedule Agent 工具"
---

## 调度模式

在 **自动化任务** 创建原生任务后，打开 **设置 → 中国工作日定时** 绑定规则，或直接让 Agent 调用 `cn_workday_schedule`：

- `workweek_last_day`（**每个工作周最后一天**）：节前提前放假时提前至放假前最后一天；例如 2026 年国庆节后工作周为 10 月 8 日（周四）至 10 月 10 日（周六补班），任务会排到 10 月 10 日。
- `workweek_first_day`（**每个工作周第一天**）：默认为周一；若周日为调休补班且紧接周一工作日，则以该周日为首日。
- `every_workday`（**每个中国法定工作日**）：周一至周五扣除法定节假日，加上周末调休补班日。
- `month_last_workday`（**每月最后一个法定工作日**）：自然月内最后一个法定工作日。

## 工作机制

原生调度器继续负责准点触发、会话创建、离线补发与历史记录。插件将已托管任务设为单次精确 `RRULE:FREQ=DAILY;COUNT=1`，在 `schedule/changed` 投递后立即把下一次触发推进到匹配的中国法定日期，同时在 DSH 启动与每 6 小时自动对账；若在原生界面手动暂停任务，插件不会强行恢复。
