---
title: "Cursor Usage"
tagline: "Cursor 利用枠とモデル別コストを確認できるローカルダッシュボード"
description: "Windows 11 デスクトップアプリ（トレイ・フローティング・タスクバー）とエディタ拡張機能から、プラン枠、従量課金、日別推移とモデルコストをローカルで確認できます。"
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
  - label: "Open VSX"
    url: "https://open-vsx.org/extension/qinvnb/cursor-usage"
    primary: false
installCommand: "ext install qinvnb.cursor-usage"
icon: "../../../assets/images/projects/cursor-usage-icon.png"
cover: "../../../assets/images/projects/cursor-usage-dashboard.png"
screenshots:
  - image: "../../../assets/images/projects/cursor-usage-dashboard.png"
    alt: "Cursor Usage ダッシュボード画面"
    caption: "概要タブ：プラン利用枠、サイクル末予測、日別推移"
    theme: "light"
highlights:
  - "6 つの分析画面（概要・従量課金・プラン内・日別・モデル・過去サイクル）"
  - "Cursor モデル（Auto/Composer）と API モデルの利用枠を個別に表示"
  - "単一プロセスの Windows 11 アプリ（トレイ、フローティング、タスクバー連携）"
  - "差分キャッシュ、DPAPI 認証保存、CSV / JSON エクスポート対応"
---

## 使い方

PC 上の Cursor にサインインした状態で、デスクトップ版または拡張機能を使用します。

- **Windows 11 デスクトップ版**：[GitHub Releases](https://github.com/qinvnb/cursor-usage/releases/latest) から zip を取得して展開し、`CursorUsage.exe` を起動します。トレイからダッシュボード表示やタスクバーウィジェットを有効にできます。
- **エディタ拡張機能**：拡張機能パネルまたは [Open VSX](https://open-vsx.org/extension/qinvnb/cursor-usage) から `qinvnb.cursor-usage` を導入します（Cursor 3.x では Classic モードを使用）。

## 構成

- `packages/core`（TypeScript）：認証読み取り、差分イベントキャッシュ、集計、通知判定を `Host` インターフェース越しに処理。
- `packages/ui`（Preact）：ライト/ダークテーマやショートカットキー（`1`–`6`, `R`, `L`, `,`, `Esc`）を備えた共有 UI。
- `cursor_usage_app`（Python）：`pywebview` と Win32 スレッドを単一プロセスで実行し、全データをローカルのみに保存します。
