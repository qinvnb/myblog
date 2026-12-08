---
title: "Google Patent Crawler"
tagline: "仅依赖 Python 标准库的 Google Patents 分类检索与专利 PDF 断点续传下载工具"
description: "按 CPC 分类号、关键词或公开号按月检索 Google Patents 结果并导出 CSV，支持断点续传、CSV 导出导入与批量校验下载专利 PDF。"
urlSlug: "google-patent-crawler"
locale: "zh-cn"
order: 5
featured: false
status: "maintained"
category: "cli"
stack: ["Python 3.10+", "Standard Library", "CSV Pipeline", "Google Patents"]
repoUrl: "https://github.com/qinvnb/Google-Patent-Crawler"
installLinks:
  - label: "查看 GitHub 仓库"
    url: "https://github.com/qinvnb/Google-Patent-Crawler"
    primary: true
installCommand: "git clone https://github.com/qinvnb/Google-Patent-Crawler.git"
highlights:
  - "零第三方依赖：三步流水线脚本完全基于 Python 3.10+ 标准库编写"
  - "按月断点续传：已完成的月份自动跳过，支持代理配置与限流保护"
  - "离线 CSV 导入兼容：可直接解析 Google Patents 官方导出的 1,000 条 CSV 并补全 PDF 链接"
  - "PDF 完整性校验与失败日志追踪（logs/download-failures.csv）"
---

## 三步工作流

1. **`create_seeds.py`**：根据 CPC 分类号（如 `H01L`）、关键词或专利公开号以及起止年月生成 `seeds.csv`。
2. **`crawler.py`**：逐月请求检索接口并落盘结果 CSV；已保存完成的月份自动跳过，支持 `--refresh` 刷新与 `--import-csv` 离线导入。
3. **`crawler_download_patents_pdfs.py`**：读取结果 CSV 并下载验证后的专利 PDF 至 `downloaded_pdfs/`，支持 `--resolve-missing` 补全缺失下载链接。

```sh
python create_seeds.py --query CN101000001A --start 2006-01 --language ALL --page-size 10
python crawler.py --max-pages 1
python crawler_download_patents_pdfs.py --limit 1
```
