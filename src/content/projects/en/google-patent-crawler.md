---
title: "Google Patent Crawler"
tagline: "Python standard-library tool for searching Google Patents by CPC/keywords and downloading validated patent PDFs"
description: "Search Google Patents by CPC classification, keywords, or publication number into monthly resumable CSVs, then resolve and download validated patent PDFs with zero third-party dependencies."
urlSlug: "google-patent-crawler"
locale: "en"
order: 5
featured: false
status: "maintained"
category: "cli"
stack: ["Python 3.10+", "Standard Library", "CSV Pipeline", "Google Patents"]
repoUrl: "https://github.com/qinvnb/Google-Patent-Crawler"
installLinks:
  - label: "View on GitHub"
    url: "https://github.com/qinvnb/Google-Patent-Crawler"
    primary: true
installCommand: "git clone https://github.com/qinvnb/Google-Patent-Crawler.git"
highlights:
  - "Zero third-party dependencies: built purely with the Python 3.10+ standard library"
  - "Monthly resumable checkpoints: skips completed months and stops cleanly on rate-limit challenges"
  - "Offline CSV import compatibility: supports Google Patents native CSV exports with --resolve-missing"
  - "Validated PDF downloads with failure tracking in logs/download-failures.csv"
---

## Three-Step Pipeline

1. **`create_seeds.py`**: Generates `seeds.csv` for CPC codes (e.g., `H01L`), keywords, or publication numbers across target months.
2. **`crawler.py`**: Saves monthly results as CSVs with automatic resume support, proxy compatibility, and offline `--import-csv` ingestion.
3. **`crawler_download_patents_pdfs.py`**: Downloads and validates patent PDFs into `downloaded_pdfs/`, optionally resolving missing PDF URLs from public patent detail pages.

```sh
python create_seeds.py --query CN101000001A --start 2006-01 --language ALL --page-size 10
python crawler.py --max-pages 1
python crawler_download_patents_pdfs.py --limit 1
```
