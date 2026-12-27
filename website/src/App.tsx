import { useState } from 'react'
import { AppIcon } from './components/AppIcon'
import { InteractiveDemo } from './components/InteractiveDemo'
import {
  ACCENT_PRESETS,
  BUG_REPORT_URL,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  FAQS,
  FEATURES,
  FEATURE_REQUEST_URL,
  ISSUES_URL,
  RELEASES_URL,
  REPO_URL,
  SHORTCUTS,
  type FeatureItem,
} from './data/siderailData'
import './App.css'

const BUILD_COMMAND = `git clone ${REPO_URL}.git
cd SideRail/macos
./scripts/build_app.sh --install --run`

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  switch (icon) {
    case 'spaces':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13" y="4" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="3" y="13" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'shelves':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 11h16M4 15.5h16" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'sidebar':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 4v16" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.75 8.5h1.5M5.75 12h1.5M5.75 15.5h1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'rename':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M13.5 6.5 17.5 10.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'thumbnails':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="8.5" cy="10" r="1.4" fill="currentColor" />
          <path d="m21 15-4.5-4.5L7 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'swift':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 4 7v6c0 4.6 3.4 8.2 8 9 4.6-.8 8-4.4 8-9V7l-8-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [accentHex, setAccentHex] = useState<string>(ACCENT_PRESETS[0].hex)
  const [copied, setCopied] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUILD_COMMAND)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      setCopiedEmail(false)
    }
  }

  return (
    <div className="ed-page">
      <header className="ed-header">
        <div className="ed-header-inner">
          <a href="#" className="ed-brand">
            <AppIcon size={26} />
            <span className="ed-brand-name">
              Side<span className="ed-brand-rail">Rail</span>
            </span>
            <span className="ed-version-pill">v1.0.0</span>
          </a>

          <nav className="ed-nav" aria-label="Primary navigation">
            <a href="#demo">Demo</a>
            <a href="#features">Capabilities</a>
            <a href="#shortcuts">Shortcuts</a>
            <a href="#install">Install</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="ed-header-actions">
            <a className="ed-link-btn" href={REPO_URL} target="_blank" rel="noreferrer">
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a className="ed-btn ed-btn--ink ed-btn--sm" href={RELEASES_URL} target="_blank" rel="noreferrer">
              <DownloadIcon />
              <span>Download</span>
            </a>
          </div>
        </div>
      </header>

      <main className="ed-main">
        {/* Asymmetric Swiss Hero */}
        <section className="ed-hero">
          <div className="ed-hero-grid">
            <div className="ed-hero-left">
              <div className="ed-kicker">
                <span className="ed-kicker-dot" aria-hidden="true" />
                <span>00 / MACOS WINDOW &amp; SHELF RAIL</span>
              </div>
              <h1>Keep every window on a quiet rail.</h1>
            </div>

            <div className="ed-hero-right">
              <p className="ed-hero-lead">
                A lightweight macOS sidebar that gathers every open window across all your
                Spaces and full-screen apps into tidy project shelves — fast, native, and
                completely private.
              </p>

              <div className="ed-hero-actions">
                <a className="ed-btn ed-btn--ink" href={RELEASES_URL} target="_blank" rel="noreferrer">
                  <DownloadIcon />
                  <span>Download for macOS</span>
                </a>
                <a className="ed-btn ed-btn--outline" href={REPO_URL} target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  <span>View Source</span>
                </a>
              </div>
            </div>
          </div>

          <div className="ed-specs">
            <div className="ed-spec-cell">
              <span className="ed-spec-label">License</span>
              <span className="ed-spec-value">Free &amp; Open Source</span>
            </div>
            <div className="ed-spec-cell">
              <span className="ed-spec-label">Compatibility</span>
              <span className="ed-spec-value">Apple Silicon &amp; Intel</span>
            </div>
            <div className="ed-spec-cell">
              <span className="ed-spec-label">Platform</span>
              <span className="ed-spec-value">Native macOS 14+</span>
            </div>
            <div className="ed-spec-cell">
              <span className="ed-spec-label">Updates</span>
              <span className="ed-spec-value">Automatic In-App</span>
            </div>
          </div>
        </section>

        {/* Studio-Framed Interactive Preview */}
        <section id="demo" className="ed-studio">
          <div className="ed-studio-bar">
            <span className="ed-studio-title">
              <span className="ed-studio-dot" aria-hidden="true" />
              Live Interactive Preview
            </span>
            <span className="ed-studio-hint">
              Click rows · Drag between shelves · Right-click · Toggle Theme, Edge, or Unpin
            </span>
          </div>
          <div className="ed-studio-body">
            <InteractiveDemo accentHex={accentHex} onAccentChange={setAccentHex} />
          </div>
        </section>

        {/* 01 / Capabilities */}
        <section id="features" className="ed-section">
          <div className="ed-section-head">
            <div className="ed-kicker">01 / CAPABILITIES</div>
            <div className="ed-section-head-grid">
              <h2>Designed for multi-Space macOS workflows.</h2>
              <p>
                Organize and jump between windows and full-screen Spaces cleanly — without
                cluttering your Dock or fighting window tilers.
              </p>
            </div>
          </div>

          <div className="ed-ledger-grid">
            {FEATURES.map((feature, index) => (
              <article key={feature.id} className="ed-ledger-cell">
                <div className="ed-ledger-top">
                  <span className="ed-index">0{index + 1}</span>
                  <span className="ed-feature-icon">
                    <FeatureIcon icon={feature.icon} />
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 02 / Keyboard Workflow */}
        <section id="shortcuts" className="ed-section">
          <div className="ed-split">
            <div className="ed-split-aside">
              <div className="ed-kicker">02 / KEYBOARD WORKFLOW</div>
              <h2>Instant from anywhere, even in full-screen.</h2>
              <p>
                Works reliably from any app or full-screen Space, with built-in keyboard
                navigation and instant search.
              </p>
            </div>

            <div className="ed-table">
              {SHORTCUTS.map((item) => (
                <div key={item.action} className="ed-table-row">
                  <div className="ed-keys">
                    {item.keys.map((key) => (
                      <kbd key={key}>{key}</kbd>
                    ))}
                  </div>
                  <div className="ed-table-action">{item.action}</div>
                  <div className="ed-table-detail">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Install & Permissions */}
        <section id="install" className="ed-section">
          <div className="ed-section-head">
            <div className="ed-kicker">03 / INSTALL &amp; PERMISSIONS</div>
            <div className="ed-section-head-grid">
              <h2>Download and start in seconds.</h2>
              <p>
                Works on macOS 14 (Sonoma) and newer for both Apple Silicon and Intel
                Macs. Everything stays locally on your Mac.
              </p>
            </div>
          </div>

          <div className="ed-install-grid">
            <div className="ed-install-cell">
              <span className="ed-tag">Recommended</span>
              <h3>Direct Download</h3>
              <p>
                Download <code>SideRail.dmg</code>, drag SideRail into your Applications
                folder, and allow Accessibility access when prompted.
              </p>
              <ul className="ed-list">
                <li>Works on macOS 14 (Sonoma) and newer</li>
                <li>Runs natively on Apple Silicon and Intel Macs</li>
                <li>Lives quietly in your menu bar with Launch at Login</li>
                <li>Checks for updates automatically in the background</li>
                <li>
                  First launch tip: right-click SideRail → Open to bypass the macOS
                  security prompt
                </li>
              </ul>
              <a className="ed-btn ed-btn--ink" href={RELEASES_URL} target="_blank" rel="noreferrer">
                <DownloadIcon />
                <span>Download Latest Release</span>
              </a>
            </div>

            <div className="ed-install-cell">
              <span className="ed-tag ed-tag--muted">From Source</span>
              <h3>Build &amp; Install Locally</h3>
              <p>
                Prefer to build SideRail yourself? Clone the repository and run the
                install script in Terminal.
              </p>
              <div className="ed-terminal">
                <div className="ed-terminal-bar">
                  <span>Terminal</span>
                  <button type="button" className="ed-copy-btn" onClick={handleCopy}>
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre>
                  <code>{BUILD_COMMAND}</code>
                </pre>
              </div>
            </div>
          </div>

          <div className="ed-perms-grid">
            <div className="ed-perm-cell">
              <div className="ed-perm-head">
                <h4>Accessibility</h4>
                <span className="ed-perm-pill ed-perm-pill--req">Required</span>
              </div>
              <p>
                Reads window titles across Spaces, focuses the exact window you pick, and
                closes windows from the right-click menu. Enable in{' '}
                <strong>System Settings → Privacy &amp; Security → Accessibility</strong>.
              </p>
            </div>

            <div className="ed-perm-cell">
              <div className="ed-perm-head">
                <h4>Screen Recording</h4>
                <span className="ed-perm-pill ed-perm-pill--opt">Optional · Off by default</span>
              </div>
              <p>
                Only requested if you enable live window preview thumbnails in{' '}
                <strong>Settings → Appearance</strong>. Works completely without it.
              </p>
            </div>
          </div>
        </section>

        {/* 04 / FAQ */}
        <section id="faq" className="ed-section">
          <div className="ed-split">
            <div className="ed-split-aside">
              <div className="ed-kicker">04 / FAQ</div>
              <h2>Common questions.</h2>
              <p>
                Still curious about something? Open an issue or discussion on{' '}
                <a className="ed-inline-link" href={ISSUES_URL} target="_blank" rel="noreferrer">
                  GitHub Issues
                </a>
                .
              </p>
            </div>

            <div className="ed-faq">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.question} className={`ed-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="ed-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span className="ed-faq-sign" aria-hidden="true">+</span>
                    </button>
                    <div className="ed-faq-panel" aria-hidden={!isOpen}>
                      <div className="ed-faq-panel-inner">
                        <div className="ed-faq-answer">{item.answer}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
        {/* 05 / Feedback & Contact */}
        <section id="contact" className="ed-section">
          <div className="ed-split">
            <div className="ed-split-aside">
              <div className="ed-kicker">05 / FEEDBACK &amp; CONTACT</div>
              <h2>Have an idea or ran into a bug?</h2>
              <p>
                Pick whichever works best — open a public issue on GitHub so others can
                follow along, or send an email straight to my inbox.
              </p>
            </div>

            <div className="ed-contact-grid">
              <div className="ed-contact-cell">
                <span className="ed-tag ed-tag--muted">Public Board</span>
                <h3>GitHub Issues</h3>
                <p>Best for feature requests, bug reports, and tracking fixes.</p>
                <div className="ed-contact-actions">
                  <a
                    className="ed-btn ed-btn--ink ed-btn--sm"
                    href={FEATURE_REQUEST_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Request a Feature
                  </a>
                  <a
                    className="ed-btn ed-btn--outline ed-btn--sm"
                    href={BUG_REPORT_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Report a Bug
                  </a>
                </div>
              </div>

              <div className="ed-contact-cell">
                <span className="ed-tag ed-tag--muted">Direct Email</span>
                <h3>Send an Email</h3>
                <p>
                  Opens your mail app with subject{' '}
                  <code>SideRail: Feature Request</code>.
                </p>
                <div className="ed-contact-actions">
                  <a className="ed-btn ed-btn--ink ed-btn--sm" href={CONTACT_MAILTO}>
                    Send Email
                  </a>
                  <button
                    type="button"
                    className="ed-btn ed-btn--outline ed-btn--sm"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? 'Copied Email' : 'Copy Email'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ed-footer">
        <div className="ed-footer-inner">
          <div className="ed-footer-brand">
            <AppIcon size={22} />
            <span className="ed-brand-name">
              Side<span className="ed-brand-rail">Rail</span>
            </span>
            <span className="ed-footer-meta">· MIT License · Native macOS</span>
          </div>
          <div className="ed-footer-links">
            <a href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">Releases</a>
            <a href={ISSUES_URL} target="_blank" rel="noreferrer">Issues</a>
            <a href={CONTACT_MAILTO}>Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
