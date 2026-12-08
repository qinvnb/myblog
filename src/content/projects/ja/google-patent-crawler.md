---
title: "Google Patent Crawler"
tagline: "Python 標準ライブラリのみで動作する Google Patents 検索・PDF 一括ダウンロードツール"
description: "CPC 分類コード・キーワード・公開番号で Google Patents を月別に検索して CSV 保存し、レジューム対応で特許 PDF を検証ダウンロードする CLI ツール。"
urlSlug: "google-patent-crawler"
locale: "ja"
order: 5
featured: false
status: "maintained"
category: "cli"
stack: ["Python 3.10+", "Standard Library", "CSV Pipeline", "Google Patents"]
repoUrl: "https://github.com/qinvnb/Google-Patent-Crawler"
installLinks:
  - label: "GitHub リポジトリを見る"
    url: "https://github.com/qinvnb/Google-Patent-Crawler"
    primary: true
installCommand: "git clone https://github.com/qinvnb/Google-Patent-Crawler.git"
highlights:
  - "外部依存ゼロ：Python 3.10+ の標準ライブラリのみで構築"
  - "月次チェックポイントによるレジューム機能とプロキシ環境対応"
  - "Google Patents 公式エクスポート CSV のインポートおよび PDF リンク補完に対応"
  - "PDF 検証およびエラーログ記録（logs/download-failures.csv）"
---

## 3 ステップのパイプライン

1. **`create_seeds.py`**：CPC 分類やキーワードから検索シード `seeds.csv` を生成。
2. **`crawler.py`**：月次で検索結果を取得し CSV へ保存。完了済みの月は自動的にスキップします。
3. **`crawler_download_patents_pdfs.py`**：CSV を読み込み、検証済みの特許 PDF を `downloaded_pdfs/` へダウンロードします。
