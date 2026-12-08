---
title: "DSH Cursor Integration"
tagline: "Cursor 公式 SDK によるマルチアカウント制御・ネイティブ会話再利用・使用量バーを統合する DSH プラグイン"
description: "@cursor/sdk を用いた DeepSeek Harness 向け統合プラグイン。モデルカタログ自動取得、複数アカウントのセッション単位ルーティング、チェックポイント復元、プロキシ・HTTP/2 切替に対応。"
urlSlug: "dsh-cursor-integration"
locale: "ja"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["Node.js ESM", "@cursor/sdk", "DeepSeek Harness", "undici", "Zod"]
repoUrl: "https://github.com/qinvnb/dsh-cursor-integration"
releaseUrl: "https://github.com/qinvnb/dsh-cursor-integration/releases/latest"
installLinks:
  - label: "リリース版 (.tgz)"
    url: "https://github.com/qinvnb/dsh-cursor-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-cursor-integration"
icon: "../../../assets/images/projects/dsh-cursor-integration-icon.png"
highlights:
  - "アカウントごとに Cursor モデル一覧・Fast Mode・Max Mode・コンテキスト上限を自動取得"
  - "マルチアカウントのセッション単位ルーティングと入力欄下部の使用量ステータスバー"
  - "ネイティブ会話再利用・チェックポイント復元・SDK 実測値ベースの圧縮制御"
  - "専用プロキシ設定・HTTP/2 / HTTP/1.1 SSE 切替・秘匿化済み JSONL 診断ログ"
---

## 機能概要

**Node.js 24.9+** と **DSH LLM インターフェース `0.2.1-rc.3+`**、および **Cursor API Key** 環境で動作します。

- **マルチアカウント＆使用量バー**：新規セッションは利用枠・請求周期・レート制限に応じて最適なアカウントへルーティングされ、進行中のセッションはキャッシュ維持のため同一アカウントを優先保持します。
- **会話再利用＆ツール連携**：画像追加やワークスペース切替時もネイティブ再利用・チェックポイントから継続でき、SSH リモートワークスペースでのツール出力ファイル読み取りにも対応します。
