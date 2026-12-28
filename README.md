<div align="center">

<img src="website/public/favicon.svg" width="76" height="76" alt="SpaceRail logo" />

# SpaceRail

**Keep every window on a quiet rail.**

A lightweight, native macOS sidebar that gathers every open window across all your Spaces and full-screen apps into tidy project shelves — fast, private, and free.

[![Release](https://img.shields.io/github/v/release/Shubham-kumar799/SpaceRail?style=flat-square&color=d94a2b&label=release)](https://github.com/Shubham-kumar799/SpaceRail/releases/latest)
[![Platform](https://img.shields.io/badge/macOS-14.0%2B-151513?style=flat-square)](https://spacerail.skumar799874.workers.dev)
[![Architecture](https://img.shields.io/badge/Apple%20Silicon%20%26%20Intel-universal-6f6c63?style=flat-square)](https://github.com/Shubham-kumar799/SpaceRail/releases/latest)
[![License](https://img.shields.io/github/license/Shubham-kumar799/SpaceRail?style=flat-square&color=2f6f4e)](LICENSE)

[**Download DMG**](https://github.com/Shubham-kumar799/SpaceRail/releases/latest/download/SpaceRail.dmg) · [**Website**](https://spacerail.skumar799874.workers.dev) · [**Report a Bug**](https://github.com/Shubham-kumar799/SpaceRail/issues/new?labels=bug&title=%5BBug%5D+) · [**Request a Feature**](https://github.com/Shubham-kumar799/SpaceRail/issues/new?labels=enhancement&title=%5BFeature%5D+)

<br />

<img src="website/public/og-image.png" width="820" alt="SpaceRail preview banner" />

</div>

---

## Highlights

- **All-Spaces Discovery** — See every window across all macOS Spaces and full-screen apps in one list (or toggle to the current Space only). Click or press `Return` to jump straight to the exact window.
- **Custom Project Shelves** — Group windows from any app into color-coded shelves with custom icons. Drag to assign or reorder, collapse sections, and keep your setup across relaunches.
- **Slide-Out Edge Sidebar** — Slides smoothly from the left or right edge over full-screen apps without stealing focus. Reveal it via edge hover or `⌥S`, auto-hide after a configurable delay, or pin it open.
- **Custom Window Renaming** — Tell identical browser, document, or editor windows apart at a glance with searchable custom names and one-click reset.
- **Optional Live Thumbnails** — Preview what's inside each window right in the sidebar. Off by default so you never see a Screen Recording prompt unless you opt in.
- **Fast, Native & Private** — Built purely for macOS with zero Electron, no Dock clutter, no accounts, and no tracking. Includes automatic in-app updates via Sparkle 2 and Launch at Login.

> **Intentional scope:** SpaceRail focuses strictly on organizing and jumping between macOS Spaces and full-screen windows — leaving window sizing and tiling to macOS or your preferred tiler.

## Install

### Download (Recommended)

1. Download the latest [**`SpaceRail.dmg`**](https://github.com/Shubham-kumar799/SpaceRail/releases/latest/download/SpaceRail.dmg) (universal binary for Apple Silicon & Intel, macOS 14.0+).
2. Drag **SpaceRail** into your **Applications** folder.
3. On first launch, **right-click SpaceRail → Open** to bypass the macOS security prompt (CI builds are ad-hoc signed).
4. Grant **Accessibility** permission when prompted (**System Settings → Privacy & Security → Accessibility**).

Updates are delivered automatically in the background via Sparkle 2, or manually from the menu bar or Settings.

### Build from Source

Requires macOS 14.0 (Sonoma) or newer and Xcode / Command Line Tools (`xcode-select --install`).

```bash
git clone https://github.com/Shubham-kumar799/SpaceRail.git
cd SpaceRail/macos

# Run unit tests
swift test

# Build, sign, install to /Applications, and launch
./scripts/build_app.sh --install --run
```

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `⌥S` | Toggle sidebar from any app or full-screen Space |
| `⌘F` | Focus search field (and select existing text) |
| `↑` / `↓` | Move selection inside sidebar |
| `Return` | Jump to the selected window |
| `Esc` | Clear search or hide auto-hide sidebar |
| `⌘A` / `⌘C` / `⌘X` / `⌘V` | Standard editing shortcuts in Search and sheets |
| `⌘Z` / `⇧⌘Z` | Undo / Redo in Search and sheets |
| `⌘,` | Open Settings |
| `⌘Q` | Quit SpaceRail |

## Permissions

| Permission | Required | Why |
| --- | --- | --- |
| **Accessibility** | Yes | Reads window titles across Spaces, focuses the window you pick, and closes windows from the right-click menu. |
| **Screen Recording** | Optional | Only requested if you enable live window preview thumbnails in **Settings → Appearance**. Off by default. |

<details>
<summary><strong>Project Architecture &amp; Developer Guide</strong></summary>

<br />

```
SpaceRail/
├── .github/workflows/
│   ├── build-macos.yml                 # CI tests & universal DMG build (scoped to macos/**)
│   └── release-macos.yml               # Tagged release + Sparkle EdDSA signing + appcast.xml
├── macos/                              # Native macOS app (Swift Package, macOS 14+)
│   ├── Package.swift
│   ├── Resources/Info.plist
│   ├── scripts/
│   │   ├── build_app.sh                # Build, icon gen, bundle, Sparkle embed, sign, DMG/install
│   │   └── generate_icon.swift         # Swiss geometric .icns generator
│   ├── Sources/
│   │   ├── SpaceRailCore/              # Pure-Foundation core logic (geometry, shelves, nav, filter)
│   │   └── SpaceRail/                  # AppKit + SwiftUI menu bar app
│   └── Tests/SpaceRailCoreTests/       # Core unit tests
└── website/                            # Vite + React + TypeScript site (Cloudflare Workers/Pages)
```

**Website local dev:**
```bash
cd website
npm install
npm run dev    # http://localhost:5173
npm run build  # Static output in website/dist/
```

**Build options (`macos/scripts/build_app.sh`):** `--universal`, `--dmg`, `--debug`, `--install`, `--run`, `--sign "<identity>"`, `--adhoc`.

</details>

## Feedback & Contact

- **Feature requests & bugs:** Open an issue on [GitHub Issues](https://github.com/Shubham-kumar799/SpaceRail/issues).
- **Direct email:** [skumar799874@gmail.com](mailto:skumar799874@gmail.com?subject=SpaceRail%3A%20Feature%20Request)

## License

MIT License — see [LICENSE](LICENSE).
