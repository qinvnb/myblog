---
title: "Cursor Usage"
tagline: "AI コーディング利用枠とモデル別コストを可視化する Windows 11 デスクトップ & 拡張機能"
description: "単一プロセスの Windows 11 デスクトップアプリ（トレイ・フローティング・タスクバーウィジェット）とエディタ拡張機能で、プラン枠・従量課金・日次推移をローカルで把握できます。"
urlSlug: "cursor-usage"
locale: "ja"
order: 1
featured: true
status: "active"
category: "desktop"
stack: ["TypeScript", "Preact", "Python", "pywebview", "Win32", "VS Code Extension"]
repoUrl: "https://github.com/qinvnb/cursor-usage"
releaseUrl: "https://github.com/qinvnb/cursor-usage/releases/latest"
installLinks:
  - label: "Windows 版をダウンロード"
    url: "https://github.com/qinvnb/cursor-usage/releases/latest"
    primary: true
  - label: "Open VSX で入手"
    url: "https://open-vsx.org/extension/qinvnb/cursor-usage"
    primary: false
installCommand: "ext install qinvnb.cursor-usage"
icon: "../../../assets/images/projects/cursor-usage-icon.png"
cover: "../../../assets/images/projects/cursor-usage-dashboard.jpg"
screenshots:
  - image: "../../../assets/images/projects/cursor-usage-dashboard.jpg"
    alt: "Cursor Usage ダッシュボードの全体画面"
    caption: "概要ダッシュボード：2 つの利用枠プール、サイクル末予測、モデル別コスト推移"
    theme: "dark"
highlights:
  - "6 つの分析ビュー：概要・従量課金・プラン内利用・日別・モデル別・過去サイクル"
  - "Cursor モデル（Auto/Composer）と API モデルの独立した利用枠プールと末日予測"
  - "単一プロセス設計：動的トレイアイコン、フローティング、Windows 11 タスクバー連携"
  - "完全ローカル保存：差分キャッシュ、DPAPI 認証保護、CSV / JSON エクスポート対応"
---

## 概要

**Cursor Usage** は、AI コーディングツールの月次利用枠、従量課金コスト、トークン効率をローカル環境だけで可視化するツールです。Windows 11 デスクトップアプリとエディタ拡張機能は、共通の TypeScript コアと Preact UI で動作します。

## アーキテクチャ

- **データコア (`packages/core`)**：認証解析、リトライ付き差分取得、集計、80%/95% 警告および枯渇予測を担う純粋な TypeScript エンジン。
- **ダッシュボード UI (`packages/ui`)**：Preact 製インターフェース。ライト/ダーク切替、日本語・英語・中国語対応 UI、ヒートマップ、モデル別キャッシュヒット率表示、キーボード操作（`1`–`6`, `R`, `L`, `,`, `Esc`）を搭載。
- **Windows 11 デスクトップ**：`pywebview` とネイティブ Win32 メッセージループを単一プロセスで統合し、タスクバーやトレイに常駐します。
