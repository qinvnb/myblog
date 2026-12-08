---
title: "Google Patent Crawler"
tagline: "Search Google Patents by CPC code, keywords, or publication number and download patent PDFs"
description: "Three Python 3.10+ standard-library scripts to save monthly search results as resumable CSV files, ingest Google Patents CSV exports offline, and download validated patent PDFs."
urlSlug: "google-patent-crawler"
locale: "en"
order: 5
featured: false
status: "maintained"
category: "cli"
stack: ["Python 3.10+", "Standard Library", "CSV", "Google Patents"]
repoUrl: "https://github.com/qinvnb/Google-Patent-Crawler"
installLinks:
  - label: "GitHub Repository"
    url: "https://github.com/qinvnb/Google-Patent-Crawler"
    primary: true
installCommand: "git clone https://github.com/qinvnb/Google-Patent-Crawler.git"
highlights:
  - "Uses only the Python 3.10+ standard library with zero third-party packages"
  - "Monthly resume support: skips saved months on rerun unless --refresh is passed"
  - "Ingests native Google Patents CSV exports via --import-csv"
  - "Validates downloaded PDFs and logs failed attempts to logs/download-failures.csv"
---

## Workflow

1. `create_seeds.py` writes `seeds.csv` from a CPC classification (e.g., `H01L`), keywords, or publication number across a month range.
2. `crawler.py` writes monthly results to `patents/patents_from_<start>_to_<end>.csv`, saving a month only after all requested pages complete.
3. `crawler_download_patents_pdfs.py` saves validated PDFs under `downloaded_pdfs/`, with optional `--resolve-missing` to look up PDF links from public detail pages.

```sh
python create_seeds.py --query CN101000001A --start 2006-01 --language ALL --page-size 10
python crawler.py --max-pages 1
python crawler_download_patents_pdfs.py --limit 1
```
