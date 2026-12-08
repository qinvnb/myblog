---
title: "DSH Theme Integration"
tagline: "Customize themes, CJK+Latin fonts, backgrounds, model picker, and turn actions in DSH"
description: "DeepSeek Harness plugin with 6 brand presets, 9 offline SIL OFL variable fonts, 9 adaptive gradients, a keyboard-driven model picker, and inline historical message editing. Changes apply live."
urlSlug: "dsh-theme-integration"
locale: "en"
order: 4
featured: true
status: "active"
category: "plugin"
stack: ["JavaScript", "CSS Custom Properties", "DeepSeek Harness", "SIL OFL Fonts"]
repoUrl: "https://github.com/qinvnb/dsh-theme-integration"
releaseUrl: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
installLinks:
  - label: "Download Release (.tgz)"
    url: "https://github.com/qinvnb/dsh-theme-integration/releases/latest"
    primary: true
installCommand: "dsh plugin --profile web add github:qinvnb/dsh-theme-integration"
icon: "../../../assets/images/projects/dsh-theme-integration-icon.png"
highlights:
  - "6 brand presets (DeepSeek, Claude, ChatGPT, Codex, Antigravity, Cursor) and custom --ti-accent"
  - "9 bundled SIL OFL variable fonts with CJK+Latin pairings and local font upload up to 35 MB"
  - "9 adaptive ambient gradients with per-region translucency and opaque popover protection"
  - "Keyboard-driven model picker with reasoning effort slider and native branch-based turn editing"
---

## Appearance & Typography

Open **Settings → Theme Integration** after installing:

- **Brand & Accent**: Updates the sidebar brand mark, empty-chat welcome view, and window title bar, with independent `--ti-accent` color configuration.
- **Fonts**: Bundles `Geist`, `Plus Jakarta Sans`, `Outfit`, `Lora`, `Fira Code`, `Inter`, `Noto Serif`, and `JetBrains Mono` alongside 9 CJK+Latin pairings, independent code font selection, size/line-height/weight sliders, and local `.woff2` / `.ttf` / `.otf` uploads.
- **Backgrounds & Surfaces**: Targets `Main Chat`, `Left Sidebar`, `Right Panel`, and `Settings & Cards` independently while keeping `[popover]` and menu overlays opaque.

## Model Picker & Turn Actions

- **Model Picker**: Replaces the composer model dropdown with vendor filter pills, search input, arrow-key navigation, and a segmented reasoning effort slider.
- **Turn Actions**: Edit and resend inline (`Enter` sends, `Shift+Enter` newline, `Esc` cancels), retract to composer, rerun, or delete turns via native DSH session forking while inheriting the current model and reasoning effort.

Uploaded fonts and backgrounds are stored locally under `$DSH_HOME/storages/dsh-theme-integration/`.
