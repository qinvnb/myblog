---
title: "Google Patent Crawler"
tagline: "按 CPC 分类号、关键词或公开号检索 Google Patents 并下载专利 PDF"
description: "基于 Python 3.10+ 标准库的三个独立脚本：按月保存检索结果 CSV（自动跳过已完成月份），导入离线 CSV，以及校验下载专利 PDF。"
urlSlug: "google-patent-crawler"
locale: "zh-cn"
order: 5
featured: false
status: "maintained"
category: "cli"
stack: ["Python 3.10+", "Standard Library", "CSV", "Google Patents"]
repoUrl: "https://github.com/qinvnb/Google-Patent-Crawler"
installLinks:
  - label: "GitHub 仓库"
    url: "https://github.com/qinvnb/Google-Patent-Crawler"
    primary: true
installCommand: "git clone https://github.com/qinvnb/Google-Patent-Crawler.git"
highlights:
  - "仅使用 Python 3.10+ 标准库，无需额外安装第三方依赖"
  - "按月断点续传：重复运行跳过已保存月份，传入 --refresh 重新抓取"
  - "支持通过 --import-csv 离线导入 Google Patents 页面导出的 CSV"
  - "下载前校验 PDF 有效性，失败记录写入 logs/download-failures.csv"
---

## 工作流程

1. `create_seeds.py`：按 CPC 分类号（如 `H01L`）、关键词或公开号以及起止年月生成 `seeds.csv`。
2. `crawler.py`：读取 `seeds.csv` 按月写入 `patents/patents_from_<start>_to_<end>.csv`；单个请求月份全部页完成后才落盘，遇到限流挑战时停止并保留已完成结果。
3. `crawler_download_patents_pdfs.py`：读取结果 CSV 并将校验后的 PDF 保存至 `downloaded_pdfs/`，传入 `--resolve-missing` 可从公开详情页补全缺失的 PDF 下载链接。

```sh
python create_seeds.py --query CN101000001A --start 2006-01 --language ALL --page-size 10
python crawler.py --max-pages 1
python crawler_download_patents_pdfs.py --limit 1
```
