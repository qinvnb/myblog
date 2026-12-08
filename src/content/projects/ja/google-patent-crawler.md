---
title: "Google Patent Crawler"
tagline: "CPC 分類・キーワード・公開番号による Google Patents 検索＆PDF ダウンロードスクリプト"
description: "Python 3.10+ の標準ライブラリのみで動作する 3 つのスクリプト。月次単位でのレジューム対応検索 CSV 保存、エクスポート CSV の取り込み、検証済み特許 PDF のダウンロードを行います。"
urlSlug: "google-patent-crawler"
locale: "ja"
order: 5
featured: false
status: "maintained"
category: "cli"
stack: ["Python 3.10+", "Standard Library", "CSV", "Google Patents"]
repoUrl: "https://github.com/qinvnb/Google-Patent-Crawler"
installLinks:
  - label: "GitHub リポジトリ"
    url: "https://github.com/qinvnb/Google-Patent-Crawler"
    primary: true
installCommand: "git clone https://github.com/qinvnb/Google-Patent-Crawler.git"
highlights:
  - "Python 3.10+ 標準ライブラリのみ使用（追加パッケージ不要）"
  - "完了済みの月をスキップするレジューム機能（--refresh で再取得）"
  - "Google Patents 公式エクスポート CSV のオフライン取り込み対応"
  - "PDF 妥当性チェックおよび失敗ログ出力（logs/download-failures.csv）"
---

## 実行手順

1. `create_seeds.py` で検索シード `seeds.csv` を生成します。
2. `crawler.py` で月ごとの検索結果を CSV として保存します。
3. `crawler_download_patents_pdfs.py` で CSV を読み込み、検証済みの特許 PDF を `downloaded_pdfs/` へ保存します。
