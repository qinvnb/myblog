---
title: "中国法定営業日スケジュール拡張"
tagline: "中国の法定祝日と振替出勤日に対応した DeepSeek Harness 決定論的スケジューラ"
description: "依存ゼロの純粋 ESM ホストプラグイン。2026–2027 年の中国国務院祝日・振替出勤データを内蔵し、DSH ネイティブの定期タスクを次回営業日へ自動更新します。"
urlSlug: "dsh-cn-workday-schedule"
locale: "ja"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "DeepSeek Harness", "Deterministic Scheduler", "Holiday Calendar"]
repoUrl: "https://github.com/qinvnb/dsh-cn-workday-schedule"
installLinks:
  - label: "GitHub リポジトリを見る"
    url: "https://github.com/qinvnb/dsh-cn-workday-schedule"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cn-workday-schedule"
icon: "../../../assets/images/projects/dsh-cn-workday-schedule-icon.png"
highlights:
  - "4 つのスケジュールモード：週次最終営業日・週次初日・毎営業日・月末最終営業日"
  - "Host 側での決定論的自動更新（schedule/changed 監視＋6 時間ごとの整合性チェック）"
  - "2026 年（39 件）・2027 年（34 件）の公式祝日データを同梱し、未キャッシュ年も自動取得"
  - "Web 設定画面（次回 5 回プレビュー付き）と cn_workday_schedule エージェントツールを共有"
---

## 概要

標準の Cron や `RRULE` では、中国の祝日や週末の振替出勤日（調休）に伴う勤務週の変動を正確に表現できません。**dsh-cn-workday-schedule** は DSH ネイティブのスケジューラと連携し、配信完了直後に次の中国法定営業日を計算して自動セットします。
