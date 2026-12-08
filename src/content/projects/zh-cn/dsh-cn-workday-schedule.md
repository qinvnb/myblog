---
title: "中国法定工作日定时增强"
tagline: "为 DeepSeek Harness 自动化任务提供中国法定节假日与周末调休补班的确定性宿主机调度"
description: "零构建零依赖纯 ESM DSH 插件：内置 2026–2027 国务院放假与调休数据，自动推进原生定时任务，并提供可视化设置页与同源 cn_workday_schedule Agent 工具。"
urlSlug: "dsh-cn-workday-schedule"
locale: "zh-cn"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "DeepSeek Harness", "Deterministic Scheduler", "Holiday Calendar"]
repoUrl: "https://github.com/qinvnb/dsh-cn-workday-schedule"
installLinks:
  - label: "查看 GitHub 仓库"
    url: "https://github.com/qinvnb/dsh-cn-workday-schedule"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cn-workday-schedule"
icon: "../../../assets/images/projects/dsh-cn-workday-schedule-icon.png"
highlights:
  - "4 种中国法定调度模式：工作周最后一天、工作周第一天、每个法定工作日、每月最后工作日"
  - "确定性 Host 侧自动推进：监听原生 schedule/changed 事件并在投递完成瞬间预约下一触发日"
  - "内置 2026（39 条）与 2027（34 条）官方节假日与调休安排，跨年自动拉取 holiday-cn 缓存"
  - "提供 Web 设置页与同源 cn_workday_schedule 工具，方便周报等流程直接查询当前工作周边界"
---

## 解决什么问题

常规 Cron 与 RFC 5545 `RRULE` 无法表达随国务院放假安排动态变化的中国法定工作周边界（例如节前提前放假、周末调休补班，或周日补班并入下一工作周）。

本插件以伴生托管方式与 DSH 原生调度器协作：**原生调度器继续负责准点触发、会话创建与历史记录，本插件在 Host 侧用确定性代码计算并预约下一个中国法定触发日**，不依赖大模型提示词改期。

## 4 种调度模式

1. `workweek_last_day`（**每个工作周最后一天**）：例如 2026 年国庆节后工作周为 10 月 8 日（周四）至 10 月 10 日（周六补班），周报会自动排到 10 月 10 日而非固定的周五。
2. `workweek_first_day`（**每个工作周第一天**）：默认为周一；若周日为调休补班且紧接周一工作日，则以该周日为首日。
3. `every_workday`（**每个中国法定工作日**）：周一至周五扣除法定节假日，加上周末调休补班日。
4. `month_last_workday`（**每月最后一个法定工作日**）：自然月内最后一个法定工作日。
