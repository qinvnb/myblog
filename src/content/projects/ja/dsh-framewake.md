---
title: "DSH Framewake"
tagline: "DeepSeek Harness 向けの起動動画カスタマイズ・ライブラリ管理・Windows ウィンドウサイズ設定"
description: "依存関係ゼロの DSH プラグイン。ローカルの MP4 / WebM 動画をドラッグ＆ドロップで取り込み、起動時のイントロ動画と Windows ウィンドウ寸法を自由に設定できます。"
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
  - label: "リリース版をダウンロード (.tgz)"
    url: "https://github.com/qinvnb/dsh-framewake/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-framewake"
icon: "../../../assets/images/projects/dsh-framewake-icon.png"
cover: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
screenshots:
  - image: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
    alt: "DSH Framewake ダークモード設定画面"
    caption: "ダークモードでの起動設定画面と再生オプション"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-light.jpg"
    alt: "DSH Framewake ライトモード設定画面"
    caption: "DSH ネイティブコンポーネントに調和したライトモード UI"
    theme: "light"
  - image: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
    alt: "DSH Framewake 動画ライブラリプレビュー"
    caption: "ローカル動画ライブラリ：カード内再生と選択を変えない全画面プレビュー"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-window-size.jpg"
    alt: "Windows 起動ウィンドウサイズ設定"
    caption: "Windows 向けウィンドウ寸法プリセットとモニター作業領域クランプ"
    theme: "light"
highlights:
  - "Host ブート注入：クライアントモジュール読込前から早期再生（1 起動 1 回のみ）"
  - "ドラッグ＆ドロップ対応ライブラリ：再生可能かを事前検証してローカル保存"
  - "柔軟な再生設定：フル再生または 1–300 秒ループ、Esc で即座にスキップ"
  - "Windows ウィンドウサイズ補助：所属 DSH Desktop プロセスのみを対象に安全にリサイズ"
---

## 特徴

**DSH Framewake** は DeepSeek Harness に起動時のオープニング動画とウィンドウサイズ制御を追加するプラグインです。外部通信やランタイム依存を一切持たず、ローカル環境だけで完結します。
