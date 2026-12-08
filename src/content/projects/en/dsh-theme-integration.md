---
title: "DSH Theme Integration"
tagline: "Brand presets, differentiated CJK+Latin typography, ambient backgrounds & command-style model picker for DSH"
description: "Comprehensive UI & workflow plugin for DeepSeek Harness featuring 6 brand identities, 9 bundled SIL OFL variable fonts, 9 adaptive gradients, a keyboard-driven model picker, and inline message editing."
urlSlug: "dsh-theme-integration"
locale: "en"
order: 3
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "CSS Custom Properties", "DeepSeek Harness", "SIL OFL Variable Fonts"]
repoUrl: "https://github.com/qinvnb/dsh-theme-integration"
releaseUrl: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
installLinks:
  - label: "Download Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-theme-integration"
icon: "../../../assets/images/projects/dsh-theme-integration-icon.png"
highlights:
  - "6 brand identities (DeepSeek, Claude, ChatGPT, Codex, Antigravity, Cursor) with independent accent color"
  - "9 offline SIL OFL variable font files pairing distinct Latin and CJK typefaces plus local font uploads"
  - "9 light/dark-adaptive ambient gradients with per-region frosted glass & opaque popover protection"
  - "Command-style model picker with reasoning effort slider & inline historical message editing/reruns"
---

## Core Capabilities

### 1. Brand Identity & Accent Color
Switch seamlessly across **DeepSeek**, **Claude**, **ChatGPT**, **Codex**, **Antigravity**, and **Cursor** visual presets, or set a custom window title, empty-chat greeting, and global `--ti-accent` color.

### 2. Differentiated CJK + Latin Typography
Ships **9 offline SIL OFL variable font files** (`Geist`, `Plus Jakarta Sans`, `Outfit`, `Lora`, `Fira Code`, `Inter`, `Noto Serif`, `JetBrains Mono`) alongside 9 curated CJK+Latin pairings, independent code font controls, font size/line-height sliders, and local `.woff2`/`.ttf`/`.otf` uploads.

### 3. Backgrounds & Opaque Popover Protection
Includes 9 adaptive ambient gradients plus local/remote background images with per-region targeting (`Main Chat`, `Left Sidebar`, `Right Panel`, `Settings & Cards`), keeping `[popover]` menus and dropdowns solid and legible.

### 4. Command Model Picker & Turn Actions
Adds vendor filter pills, keyboard navigation, and a segmented reasoning effort slider, plus inline message editing, retract-to-composer, rerun, and turn deletion powered by native DSH session branching with automatic model & reasoning inheritance.
