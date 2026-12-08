---
title: "DSH Theme Integration"
tagline: "DeepSeek Harness のテーマ・フォント・背景・モデルピッカー拡張"
description: "DeepSeek Harness 向けの見た目と操作性の拡張プラグイン。6 ブランドプリセット、9 つのオフライン可変フォント、背景透過設定、キーボード対応モデル選択、過去メッセージ編集に対応。"
urlSlug: "dsh-theme-integration"
locale: "ja"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "CSS Custom Properties", "DeepSeek Harness", "SIL OFL Fonts"]
repoUrl: "https://github.com/qinvnb/dsh-theme-integration"
releaseUrl: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
installLinks:
  - label: "リリース版 (.tgz)"
    url: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-theme-integration"
icon: "../../../assets/images/projects/dsh-theme-integration-icon.png"
highlights:
  - "6 ブランドプリセット（DeepSeek / Claude / ChatGPT / Codex / Antigravity / Cursor）とアクセントカラー設定"
  - "9 つのオフライン SIL OFL 可変フォント同梱、ローカルフォントアップロード対応"
  - "9 種の適応グラデーション・領域別透過調整・ポップオーバー透過防止"
  - "推論強度スライダー付きモデル選択＆履歴メッセージのインライン編集・再実行"
---

## 機能概要

- **外観とフォント**：`Geist` や `JetBrains Mono` を含む可変フォントを同梱し、和文・欧文・コードブロックのフォント、文字サイズ（12–20px）、行間を個別に調整できます。
- **モデル選択とメッセージ操作**：プロバイダフィルタとキーボード操作を備えたモデルメニュー、および DSH ネイティブ分岐を使ったメッセージ編集・再生成・削除を提供します。
