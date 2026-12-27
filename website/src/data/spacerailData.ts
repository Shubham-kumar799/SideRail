export const REPO_URL = 'https://github.com/Shubham-kumar799/SpaceRail'
export const RELEASES_URL = `${REPO_URL}/releases/latest`
export const DMG_DOWNLOAD_URL = `${REPO_URL}/releases/latest/download/SpaceRail.dmg`
export const ISSUES_URL = `${REPO_URL}/issues`
export const FEATURE_REQUEST_URL = `${REPO_URL}/issues/new?labels=enhancement&title=%5BFeature%5D+`
export const BUG_REPORT_URL = `${REPO_URL}/issues/new?labels=bug&title=%5BBug%5D+`
export const CONTACT_EMAIL = 'skumar799874@gmail.com'
export const CONTACT_MAILTO =
  'mailto:skumar799874@gmail.com?subject=SpaceRail%3A%20Feature%20Request'

export interface AccentPreset {
  id: string
  name: string
  hex: string
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'cobalt', name: 'Cobalt', hex: '#4F7DF3' },
  { id: 'indigo', name: 'Indigo', hex: '#6366F1' },
  { id: 'violet', name: 'Violet', hex: '#8B5CF6' },
  { id: 'fuchsia', name: 'Fuchsia', hex: '#D946EF' },
  { id: 'rose', name: 'Rose', hex: '#F43F5E' },
  { id: 'coral', name: 'Coral', hex: '#F97316' },
  { id: 'amber', name: 'Amber', hex: '#F59E0B' },
  { id: 'emerald', name: 'Emerald', hex: '#10B981' },
  { id: 'teal', name: 'Teal', hex: '#14B8A6' },
  { id: 'sky', name: 'Sky', hex: '#0EA5E9' },
  { id: 'slate', name: 'Slate', hex: '#64748B' },
  { id: 'graphite', name: 'Graphite', hex: '#71717A' },
]

export interface DemoShelf {
  id: string
  name: string
  color: string
  glyph: 'build' | 'design' | 'comms' | 'star' | 'terminal' | 'globe'
}

export interface DemoWindow {
  id: string
  shelfId: string | null
  appName: string
  appBadge: string
  appColor: string
  title: string
  alias?: string
  space: string
  fullScreen?: boolean
  previewHeadline: string
  previewLines: string[]
}

export const DEMO_SHELVES: DemoShelf[] = [
  { id: 'engineering', name: 'Engineering', color: '#4F7DF3', glyph: 'build' },
  { id: 'design', name: 'Design & Docs', color: '#8B5CF6', glyph: 'design' },
  { id: 'comms', name: 'Comms', color: '#10B981', glyph: 'comms' },
]

export const DEMO_WINDOWS: DemoWindow[] = [
  {
    id: 'w-xcode',
    shelfId: 'engineering',
    appName: 'Xcode',
    appBadge: 'Xc',
    appColor: '#1E88E5',
    title: 'SpaceRail — SidebarPanelController.swift',
    alias: 'iOS Simulator',
    space: 'Full Screen',
    fullScreen: true,
    previewHeadline: 'SidebarPanelController.swift',
    previewLines: [
      'final class SidebarPanelController {',
      '    func configureEdgePanel(edge: SidebarEdge) {',
      '        panel.level = .popUpMenu - 1',
      '        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]',
      '    }',
      '}',
    ],
  },
  {
    id: 'w-vscode',
    shelfId: 'engineering',
    appName: 'VS Code',
    appBadge: 'VS',
    appColor: '#007ACC',
    title: 'InteractiveDemo.tsx — SpaceRail',
    space: 'Desktop 2',
    previewHeadline: 'SpaceRail / website',
    previewLines: [
      'import { useState, useMemo } from "react"',
      'export function InteractiveDemo() {',
      '  const [edge, setEdge] = useState<"left" | "right">("left")',
      '  const [groupMode, setGroupMode] = useState<"shelves" | "apps">("shelves")',
      '}',
    ],
  },
  {
    id: 'w-terminal',
    shelfId: 'engineering',
    appName: 'Terminal',
    appBadge: '>_',
    appColor: '#334155',
    title: 'zsh — ~/code/SpaceRail/macos',
    alias: 'API Server',
    space: 'Desktop 1',
    previewHeadline: 'zsh — 120×34',
    previewLines: [
      '$ swift test --package-path macos',
      'Test Suite "SpaceRailCoreTests.xctest" passed.',
      'Executed 22 tests, with 0 failures (0.010s)',
      '$ ./scripts/build_app.sh --universal --dmg',
      '==> Created macos/dist/SpaceRail.dmg',
    ],
  },
  {
    id: 'w-figma',
    shelfId: 'design',
    appName: 'Figma',
    appBadge: 'Fg',
    appColor: '#A259FF',
    title: 'SpaceRail Landing Page — v2 Explorations',
    space: 'Desktop 3',
    previewHeadline: 'Landing Page · Frame 1440×900',
    previewLines: [
      '• Hero — Glass sidebar preview + 12 accents',
      '• Features — 6 native Swift capability cards',
      '• Shortcuts — Tactile macOS keycap grid',
      '• Install — Universal DMG + Build from source',
    ],
  },
  {
    id: 'w-safari',
    shelfId: 'design',
    appName: 'Safari',
    appBadge: 'Sf',
    appColor: '#0EA5E9',
    title: 'Apple — macOS Spaces & Mission Control Guide',
    space: 'Desktop 2',
    previewHeadline: 'support.apple.com/guide/mac-help/work-in-multiple-spaces',
    previewLines: [
      'Organize open app windows across multiple desktops',
      'Switch cleanly between full-screen apps and workspaces',
      'Use keyboard shortcuts or trackpad gestures to jump',
      'Keep related windows grouped together in SpaceRail',
    ],
  },
  {
    id: 'w-slack',
    shelfId: 'comms',
    appName: 'Slack',
    appBadge: 'Sl',
    appColor: '#10B981',
    title: '#macos-releases — SpaceRail',
    space: 'Desktop 1',
    previewHeadline: '#macos-releases',
    previewLines: [
      'shubham: Moved app to macos/ and scaffolded website/.',
      'ci-bot: macOS 15 build passed — SpaceRail.dmg uploaded.',
      'review: Zero Electron, instant Space switching feels crisp.',
    ],
  },
  {
    id: 'w-linear',
    shelfId: null,
    appName: 'Linear',
    appBadge: 'Ln',
    appColor: '#6366F1',
    title: 'PS-42 · Cloudflare Pages preview deploy',
    space: 'Desktop 3',
    previewHeadline: 'PS-42 · In Progress',
    previewLines: [
      'Root directory: website',
      'Build command:  npm run build',
      'Output dir:     dist',
      'Status:         Ready for Cloudflare Pages',
    ],
  },
]

export interface FeatureItem {
  id: string
  title: string
  description: string
  icon: 'spaces' | 'shelves' | 'sidebar' | 'rename' | 'thumbnails' | 'swift'
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'spaces',
    title: 'All-Spaces Discovery',
    description:
      'See every window across all macOS Spaces and full-screen apps in one list — or toggle to the current Space only. Click or press Return to jump straight to the exact window.',
    icon: 'spaces',
  },
  {
    id: 'shelves',
    title: 'Custom Project Shelves',
    description:
      'Group windows from any app into color-coded shelves with custom icons. Drag to organize or reorder, collapse sections, and keep your setup every time you reopen the app.',
    icon: 'shelves',
  },
  {
    id: 'sidebar',
    title: 'Slide-Out Edge Sidebar',
    description:
      'Slides smoothly from the left or right edge of your screen — even over full-screen apps — without stealing focus. Reveal it by hovering at the edge, pressing your shortcut, or pinning it open.',
    icon: 'sidebar',
  },
  {
    id: 'rename',
    title: 'Custom Window Renaming',
    description:
      'Tell identical browser, document, or editor windows apart at a glance. Give any window a custom name you can search for, and reset it back to the original title anytime.',
    icon: 'rename',
  },
  {
    id: 'thumbnails',
    title: 'Optional Live Thumbnails',
    description:
      "Preview what's inside each window right in the sidebar. Live thumbnails are off by default, so you'll never see a Screen Recording permission prompt unless you choose to turn them on.",
    icon: 'thumbnails',
  },
  {
    id: 'swift',
    title: 'Fast, Native & Private',
    description:
      'Built specifically for macOS so it feels instant and uses almost no memory. No Dock clutter, no accounts, no tracking, and it keeps working smoothly after your Mac wakes from sleep.',
    icon: 'swift',
  },
]

export interface ShortcutItem {
  keys: string[]
  action: string
  detail: string
}

export const SHORTCUTS: ShortcutItem[] = [
  { keys: ['⌥', 'S'], action: 'Toggle sidebar', detail: 'Customizable shortcut to reveal or hide from any app or full-screen Space' },
  { keys: ['⌘', 'F'], action: 'Focus search', detail: 'Jump into search and select existing text' },
  { keys: ['↑', '↓'], action: 'Move selection', detail: 'Navigate windows and shelves with wrap-around' },
  { keys: ['Return'], action: 'Focus window', detail: 'Switch Space and bring the exact window forward' },
  { keys: ['Esc'], action: 'Clear / dismiss', detail: 'Clear search query or tuck away auto-hide sidebar' },
  { keys: ['⌘', ','], action: 'Open Settings', detail: 'Configure edge, density, accent, and auto-hide delay' },
  { keys: ['⌘', 'Q'], action: 'Quit SpaceRail', detail: 'Cleanly exit from the sidebar or menu bar' },
]

export interface FAQItem {
  question: string
  answer: string
}

export const FAQS: FAQItem[] = [
  {
    question: 'Does SpaceRail collect any data or window titles?',
    answer:
      'No. SpaceRail runs 100% locally on your Mac with no tracking, no analytics, and no account required. Your shelves, custom window names, and settings never leave your Mac.',
  },
  {
    question: 'Does it work on both Apple Silicon and Intel Macs?',
    answer:
      'Yes. Every release works natively on both Apple Silicon (M1–M4) and Intel Macs running macOS 14 (Sonoma) or newer.',
  },
  {
    question: 'Why does macOS show a security warning on first launch?',
    answer:
      "SpaceRail is a free open-source app and isn't currently notarized with a paid Apple Developer account. Right-click SpaceRail in Applications and click Open on first launch — macOS will remember your choice after that.",
  },
  {
    question: 'How do updates work?',
    answer:
      'SpaceRail checks for updates automatically in the background and notifies you when a new version is ready. You can also check manually anytime from the menu bar or Settings.',
  },
  {
    question: 'Does SpaceRail tile or resize my windows?',
    answer:
      'No. SpaceRail is intentionally focused on organizing and jumping between macOS Spaces and full-screen windows — leaving window sizing and tiling to macOS or your preferred tiler.',
  },
]
