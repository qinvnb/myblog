---
title: "DSH Framewake"
tagline: "Custom startup intro videos, persistent video library, and Windows window sizing for DeepSeek Harness"
description: "Zero-dependency DSH plugin for importing local MP4/WebM launch videos, previewing clips inside a native settings library, and sizing the DSH Desktop window on Windows."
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
cover: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
screenshots:
  - image: "../../../assets/images/projects/dsh-framewake-settings-dark.jpg"
    alt: "DSH Framewake dark theme settings page"
    caption: "Startup Settings panel in dark mode with duration, fitting, and sound controls"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-settings-light.jpg"
    alt: "DSH Framewake light theme settings page"
    caption: "Native DSH UI integration in light mode"
    theme: "light"
  - image: "../../../assets/images/projects/dsh-framewake-library-preview.jpg"
    alt: "DSH Framewake video library preview cards"
    caption: "Persistent local video library with inline playback and non-destructive full-window preview"
    theme: "dark"
  - image: "../../../assets/images/projects/dsh-framewake-window-size.jpg"
    alt: "Windows startup window size configuration"
    caption: "Windows window sizing presets, custom dimensions, and work-area clamping"
    theme: "light"
highlights:
  - "Early Host boot injection: plays before client plugin modules finish loading, once per launch"
  - "Multi-file drag & drop library: validates playability before copying locally without modifying originals"
  - "Flexible playback control: full clip or 1–300s loop, buffer-aware timer, contain/cover fit, Escape to skip"
  - "Optional Windows sizing helper: lightweight .NET/Win32 utility targeting only the owning DSH Desktop process"
---

## Overview

**DSH Framewake** brings customizable launch videos and startup window sizing to DeepSeek Harness while keeping zero runtime dependencies and strict local data boundaries.

- **Unified Player Engine**: Both startup playback and the in-settings full-window preview share the exact same `boot.js` player logic, fade-out transitions, and skip shortcuts.
- **Fail-Safe Startup**: Missing selections, corrupt clips, or playback timeouts immediately release the UI so your workspace is never blocked.
- **Local Storage Only**: Videos and `settings.json` stay under `$DSH_HOME/storages/dsh-framewake/` with zero external network requests.
