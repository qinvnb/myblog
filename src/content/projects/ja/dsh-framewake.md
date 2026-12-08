---
title: "DSH Framewake"
tagline: "DeepSeek Harness の起動動画・再生時間・Windows ウィンドウサイズ設定"
description: "ランタイム依存なしの DSH プラグイン。ローカルの MP4 / WebM 動画をライブラリに取り込み、再生時間や画面比率、Windows 起動時のウィンドウ寸法を設定できます。"
urlSlug: "dsh-framewake"
locale: "ja"
order: 2
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "DeepSeek Harness", "HTML5 Video", "C# / Win32"]
repoUrl: "https://github.com/qinvnb/dsh-framewake"
releaseUrl: "https://github.com/qinvnb/dsh-framewake/releases/latest"
installLinks:
  - label: "リリース版 (.tgz)"
    url: "https://github.com/qinvnb/dsh-framewake/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-framewake"
icon: "../../../assets/images/projects/dsh-framewake-icon.png"
cover: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
screenshots:
  - image: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
    alt: "DSH Framewake 動画ライブラリプレビュー"
    caption: "ローカル動画ライブラリと選択中動画のプレビュー"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-window-size.jpg"
    alt: "Windows 起動ウィンドウサイズ設定"
    caption: "Windows ウィンドウ寸法プリセットとカスタム入力"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
    alt: "DSH Framewake ダークモード設定画面"
    caption: "ダークモード設定画面"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-light.jpg"
    alt: "DSH Framewake ライトモード設定画面"
    caption: "ライトモード設定画面"
    theme: "light"
highlights:
  - "DSH Host ブート注入によりクライアント読込前から再生（1 起動 1 回のみ）"
  - "MP4 / WebM（最大 256 MB・5 分）をドラッグ＆ドロップで検証・ローカル保存"
  - "フル再生または 1–300 秒ループ、Esc キーでいつでもスキップ"
  - "所属 DSH Desktop プロセスのみを対象とする Windows ウィンドウサイズ調整"
---

## 機能概要

動画コピーと `settings.json` は `$DSH_HOME/storages/dsh-framewake/` に保存され、元ファイルは変更されません。再生エラーや読み込みタイムアウト時は即座に通常画面へ移行します。
