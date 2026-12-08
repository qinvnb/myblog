---
title: "DSH Framewake"
tagline: "Configure startup videos, playback duration, and Windows window size for DeepSeek Harness"
description: "Zero-dependency DSH plugin to import local MP4/WebM launch clips into a persistent library, configure 1–300s duration and cover/contain fit, and size the Windows DSH Desktop window."
urlSlug: "dsh-framewake"
locale: "en"
order: 2
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "DeepSeek Harness", "HTML5 Video", "C# / Win32"]
repoUrl: "https://github.com/qinvnb/dsh-framewake"
releaseUrl: "https://github.com/qinvnb/dsh-framewake/releases/latest"
installLinks:
  - label: "Download Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-framewake/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-framewake"
icon: "../../../assets/images/projects/dsh-framewake-icon.png"
cover: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
screenshots:
  - image: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
    alt: "DSH Framewake video library preview cards"
    caption: "Local video library with inline playback and per-clip startup preview"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-window-size.jpg"
    alt: "Windows startup window size configuration"
    caption: "Windows window sizing presets, custom dimensions, and work-area clamping"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
    alt: "DSH Framewake dark theme settings page"
    caption: "Dark theme settings panel"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-light.jpg"
    alt: "DSH Framewake light theme settings page"
    caption: "Light theme settings panel"
    theme: "light"
highlights:
  - "Starts from DSH Host boot injections before the React plugin client loads, playing once per launch"
  - "Drag and drop MP4/WebM files (up to 256 MB, 5 min); validated and copied locally without touching originals"
  - "Play full clip or 1–300s loop with buffer-aware timer; skip anytime with Escape"
  - "Optional Windows window size helper targeting only the owning DSH Desktop ancestor process"
---

## Playback & Library

Open **Settings → 启动设置** after installing:

- **Local Storage**: Clips and `settings.json` are stored under `$DSH_HOME/storages/dsh-framewake/`. Removing a library entry or clearing selection does not delete the video files.
- **Shared Player**: Both actual launch and in-settings preview share `boot.js`, matching aspect fit (`cover` / `contain`), sound, duration, and fade-out.
- **Fallback**: Missing files, decode errors, or load timeouts immediately release the UI.

## Windows Window Size

When enabled, dimensions follow Windows display scaling (width 520–7680, height 600–4320), restore maximized state, and center within the monitor work area without altering display resolution. The bundled C#/Win32 helper targets only the current host's DSH Desktop process.
