---
title: "中国法定営業日スケジュール拡張"
tagline: "中国の法定祝日・振替出勤日に対応する DeepSeek Harness ホストプラグイン"
description: "ランタイム依存ゼロの純粋 ESM プラグイン。2026–2027 年の中国国務院祝日・振替出勤データを同梱し、ネイティブ定期タスクの次回実行日を自動更新します。"
urlSlug: "dsh-cn-workday-schedule"
locale: "ja"
order: 5
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "DeepSeek Harness", "Host Scheduler", "Holiday Calendar"]
repoUrl: "https://github.com/qinvnb/dsh-cn-workday-schedule"
installLinks:
  - label: "GitHub リポジトリ"
    url: "https://github.com/qinvnb/dsh-cn-workday-schedule"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cn-workday-schedule"
icon: "../../../assets/images/projects/dsh-cn-workday-schedule-icon.png"
highlights:
  - "4 種類のモード：週次最終営業日・週次初日・毎営業日・月末最終営業日"
  - "Host 側の schedule/changed 監視と 6 時間ごとの整合チェックによる自動更新"
  - "2026 年（39 件）・2027 年（34 件）の公式祝日データを内蔵、未キャッシュ年も取得可能"
  - "設定 UI（次回 5 回プレビュー）および cn_workday_schedule ツールを共有"
---

## 動作概要

DSH ネイティブのスケジューラが実行時刻やセッション作成を引き続き担当し、プラグイン側は対象タスクを単発の `RRULE:FREQ=DAILY;COUNT=1` として管理しながら、配信完了直後に次の中国法定営業日を計算してセットします。手動で一時停止されたタスクを勝手に再開することはありません。
