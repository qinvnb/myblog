---
title: "DSH Theme Integration"
tagline: "DeepSeek Harness のブランド外観・和欧混植フォント・背景・モデルピッカーを統合カスタマイズ"
description: "DeepSeek Harness 向け UI/UX 拡張プラグイン。6 つのブランドプリセット、9 つのオフライン可変フォント、9 種の適応グラデーション、キーボード対応モデルピッカー、過去メッセージ編集を搭載。"
urlSlug: "dsh-theme-integration"
locale: "ja"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "CSS Custom Properties", "DeepSeek Harness", "SIL OFL Variable Fonts"]
repoUrl: "https://github.com/qinvnb/dsh-theme-integration"
releaseUrl: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
installLinks:
  - label: "リリース版をダウンロード (.tgz)"
    url: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-theme-integration"
icon: "../../../assets/images/projects/dsh-theme-integration-icon.png"
highlights:
  - "6 ブランドプリセット（DeepSeek / Claude / ChatGPT / Codex / Antigravity / Cursor）＋独立アクセントカラー"
  - "9 つのオフライン SIL OFL 可変フォント内蔵、ローカルフォントアップロード対応"
  - "9 種の明暗適応グラデーションと領域別すりガラス・ポップオーバー透過防止"
  - "推論レベルスライダー付きモデルピッカー＆履歴メッセージのインライン編集・再生成"
---

## 主な機能

- **ブランド＆アクセントカラー**：サイドバー・ウェルカム画面・ウィンドウタイトルを一括切替。
- **CJK + 欧文フォント最適化**：`Geist` や `JetBrains Mono` などの可変フォントを同梱し、本文サイズ・行間・ウェイトを細かく調整可能。
- **コマンド式モデルピッカー＆メッセージ編集**：キーボード操作に最適化されたモデル選択と、DSH ネイティブ分岐によるメッセージの再編集・再実行を提供します。
