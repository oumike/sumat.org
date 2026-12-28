import { useEffect, useState } from 'react'

// Dune palette — light and dark variable maps matching the CSS custom
// properties in index.css. Mode is chosen automatically by time of day and
// can be overridden with the toggle in the card's top-right corner.
const dune = {
  light: {
    '--bg-top': '#daa464',
    '--bg-bottom': '#767f9e',
    '--card-bg': '#e8ddb4',
    '--surface': '#f6efda',
    '--border': '#dec384',
    '--text': '#3d4256',
    '--muted': '#6b6a5e',
    '--accent': '#767f9e',
    '--accent-soft': '#eee4c2',
    '--hover-border': '#daa464',
    '--focus-ring': '#dec384',
    '--shadow': '0 18px 45px rgba(118, 127, 158, 0.22)',
  },
  dark: {
    '--bg-top': '#161922',
    '--bg-bottom': '#0c0e13',
    '--card-bg': '#1f232e',
    '--surface': '#2b303d',
    '--border': '#3f4557',
    '--text': '#f2ecd6',
    '--muted': '#cfc8ac',
    '--accent': '#e6cd93',
    '--accent-soft': '#2a2f3c',
    '--hover-border': '#daa464',
    '--focus-ring': '#dec384',
    '--shadow': '0 18px 45px rgba(0, 0, 0, 0.5)',
  },
}

function applyMode(mode) {
  for (const [key, value] of Object.entries(dune[mode])) {
    document.documentElement.style.setProperty(key, value)
  }
}

// Daytime (07:00–18:59) is light; evening and night are dark.
function modeForNow() {
  const hour = new Date().getHours()
  return hour >= 7 && hour < 19 ? 'light' : 'dark'
}

const projects = [
  {
    name: 'Camillia',
    url: 'https://camillia.sumat.org',
    label: 'camillia.sumat.org',
    summary:
      'Meshtastic-compatible firmware for ESP32-S3 handhelds with multi-channel chat, browser setup, YAML import/export, GPS, and direct messages.',
  },
  {
    name: 'Platy APRS',
    url: 'https://platy.sumat.org',
    label: 'platy.sumat.org',
    summary:
      'APRS client firmware for ESP32-S3 handhelds that talks KISS over Bluetooth LE to a TNC or radio, or LoRa APRS on the board\'s own radio, with a browser-based flasher.',
  },
  {
    name: 'Monster for Cyberspace',
    url: 'https://monster.sumat.org',
    label: 'monster.sumat.org',
    summary:
      'Standalone ESP32 firmware client for the cyberspace.online text-only social network: cIRC chat, C-Mail, the Feed, guilds and profiles, with a browser flasher.',
  },
  {
    name: 'Scheff for Zello',
    url: 'https://oumike.github.io/scheff-zello/',
    label: 'oumike.github.io/scheff-zello',
    summary:
      'A Zello push-to-talk client for ESP32-S3 and ESP32-P4 handhelds, carrying Opus voice and channel text through the board\'s own mic and speaker, configurable from the touch screen or a browser.',
  },
  {
    name: 'Scheff for EchoLink',
    url: 'https://oumike.github.io/scheff-echolink/',
    label: 'oumike.github.io/scheff-echolink',
    summary:
      'An EchoLink client for ESP32 handhelds and the CardputerZero that uses each board\'s display, mic, speaker and Wi-Fi to connect to stations, repeaters and conferences without a PC.',
  },
  {
    name: 'Indie Books of Detroit',
    url: 'https://www.indiebooksofdetroit.com',
    label: 'www.indiebooksofdetroit.com',
    summary:
      'A photo blog documenting independent bookstores in and around Detroit, with writeups and imagery from visits around Michigan.',
  },
]

const meshRelated = [
    {name: 'WWMeshGroup', url: 'https://wwmeshgroup.ddns.net/index.html', label: 'wwmeshgroup.org', summary: 'A fantastic group of people!'},
  {
    name: 'Eastside Mesh',
    url: 'https://eastsidemesh.com',
    label: 'eastsidemesh.com',
    summary:
      'A community-owned LoRa mesh network that started on Detroit\'s east side and is expanding across east Michigan, running Meshtastic and MeshCore.',
  },
  {
    name: 'MichMesh',
    url: 'https://michmesh.com',
    label: 'michmesh.com',
    summary:
      'A volunteer-run Michigan off-grid LoRa mesh community focused on free communications, emergency resilience, and local node hosting.',
  },
  {
    name: 'MeshCore',
    url: 'https://meshcore.io',
    label: 'meshcore.io',
    summary:
      'An open-source encrypted off-grid messaging system using LoRa mesh networking, companion apps, and hardware profiles for nodes and repeaters.',
  },
  {
    name: 'Meshtastic',
    url: 'https://meshtastic.org',
    label: 'meshtastic.org',
    summary:
      'The core open-source off-grid mesh platform for low-power LoRa devices, designed for decentralized communication without cellular or internet.',
  }
]

const awesomeProjects = [
    {
        name: 'WADAMESH',
        url: 'https://www.wadamesh.com',
        label: 'wadamesh.com',
        summary:
          'MeshCore Meshcomod firmware with a full touchscreen experience for supported devices, including on-device maps, chat, channels, and contacts.',
    },
    {
        name: 'Squatch Mesh',
        url: 'https://squatchmesh.com',
        label: 'squatchmesh.com',
        summary:
          'Free, open-source MeshCore firmware that turns the LilyGo T-Deck, T-Lora Pager and ThinkNode M9 into standalone off-grid messengers, with channels, DMs, rooms and Wi-Fi self-updates.',
    },
    {
        name: 'Ratspeak',
        url: 'https://ratspeak.org',
        label: 'ratspeak.org',
        summary:
          'A privacy-first decentralized mesh network stack built for multiple transports and devices, with no accounts and open-source code.',
    },
    {
        name: 'Plai (for Cardputer)',
        url: 'https://github.com/d4rkmen/plai',
        label: 'github.com/d4rkmen/plai',
        summary:
          'A standalone Meshtastic communicator for M5Stack CardPuter that runs without phone tethering and includes offline maps and robust on-device tools.',
    }
]

const githubUrl = 'https://github.com/oumike'
const linkedInUrl = 'https://www.linkedin.com/in/michael-cojocari-83b1495/'
const blueskyUrl = 'https://bsky.app/profile/oumike.bsky.social'
const mastodonUrl = 'https://mastodon.social/@oumike'
const qrzUrl = 'https://www.qrz.com/db/KF8CQP'
const gmailUrl = 'mailto:michael.cojocari@gmail.com'
const coffeeUrl = 'https://buymeacoffee.com/oumike'

// Buy Me a Coffee's button script ends in document.writeln(), which would wipe
// an already-parsed page, so it can't just be dropped in as a <script> tag
// here. It only takes that path when it finds its own
// script[data-name="bmc-button"] in the DOM; loaded without one it just leaves
// window.bmcBtnWidget behind, which we call with the same data-* values and
// render into the footer ourselves.
const bmcScriptSrc = 'https://cdnjs.buymeacoffee.com/1.0.0/button.prod.min.js'
const bmcButton = {
  text: 'Buy me a book.',
  slug: 'oumike',
  color: '#FFDD00',
  emoji: '\u{1F4D6}',
  font: 'Cookie',
  fontColor: '#000000',
  outlineColor: '#000000',
  coffeeColor: '#ffffff',
}

function BuyMeACoffee() {
  const [markup, setMarkup] = useState(null)

  useEffect(() => {
    let cancelled = false

    const render = () => {
      if (cancelled || typeof window.bmcBtnWidget !== 'function') return
      setMarkup(
        window.bmcBtnWidget(
          bmcButton.text,
          bmcButton.slug,
          bmcButton.color,
          bmcButton.emoji,
          bmcButton.font,
          bmcButton.fontColor,
          bmcButton.outlineColor,
          bmcButton.coffeeColor,
        ),
      )
    }

    if (typeof window.bmcBtnWidget === 'function') {
      render()
      return () => {
        cancelled = true
      }
    }

    let script = document.querySelector(`script[src="${bmcScriptSrc}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = bmcScriptSrc
      script.async = true
      document.body.appendChild(script)
    }
    script.addEventListener('load', render)

    return () => {
      cancelled = true
      script.removeEventListener('load', render)
    }
  }, [])

  // Until (or unless) the script loads, fall back to a plain text link.
  return markup ? (
    <div className="footer-coffee" dangerouslySetInnerHTML={{ __html: markup }} />
  ) : (
    <a
      className="footer-link"
      href={coffeeUrl}
      target="_blank"
      rel="noreferrer"
    >
      {bmcButton.text}
    </a>
  )
}

const aboutMeSummary =
  'I am a senior full stack developer with more than two decades of experience across enterprise and startup work. I build and support end-to-end systems using TypeScript (Angular, NestJS), Node.js, PHP, Python, C#, and SQL, with strong CI/CD automation and cloud delivery practices. I enjoy learning new technologies, collaborating closely with clients and teams, and turning complex requirements into practical software. Outside of software, I am a photographer, writer, and artist.'

function App() {
  const [mode, setMode] = useState(modeForNow)
  // Once the user picks a mode manually, stop auto-switching for the session.
  const [manual, setManual] = useState(false)

  useEffect(() => {
    applyMode(mode)
  }, [mode])

  useEffect(() => {
    if (manual) return
    const id = setInterval(() => setMode(modeForNow()), 60 * 1000)
    return () => clearInterval(id)
  }, [manual])

  const toggleMode = () => {
    setManual(true)
    setMode((m) => (m === 'light' ? 'dark' : 'light'))
  }

  return (
    <main className="page">
      <section className="card" aria-labelledby="projects-heading">
        <button
          type="button"
          className="mode-toggle"
          onClick={toggleMode}
          aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
        >
          {mode === 'light' ? '☾' : '☀'}
        </button>
        <header className="site-header">
          <h1>Sumat</h1>
          <nav className="top-nav" aria-label="Jump to sections">
            <a className="top-nav-link" href="#about-me-heading">About Me</a>
            <a className="top-nav-link" href="#projects-heading">Projects</a>
            <a className="top-nav-link" href="#awesome-projects-heading">Awesome Projects</a>
            <a className="top-nav-link" href="#mesh-related-heading">Mesh Related</a>
          </nav>
        </header>
        <section className="awesome-projects-section" aria-labelledby="about-me-heading">
          <h2 id="about-me-heading" className="section-title">About Me</h2>
          <p className="intro">{aboutMeSummary}</p>
        </section>
      <section className="awesome-projects-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="section-title">Projects</h2>
        <p className="intro">Some recent projects I've been working on.</p>

        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.url} className="project-item">
              <a
                className="project-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="project-header">
                  <span className="project-name">{project.name}</span>
                  <span className="project-url">{project.label}</span>
                </span>
                <span className="project-summary">{project.summary}</span>
              </a>
            </li>
          ))}
        </ul>
        <section className="awesome-projects-section" aria-labelledby="awesome-projects-heading">
          <h2 id="awesome-projects-heading" className="section-title">
            Awesome Projects
          </h2>
        <p className="intro">Some excellent projects that I use.</p>

          <ul className="project-list mesh-list">
            {awesomeProjects.map((project) => (
              <li key={project.url} className="project-item">
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="project-header">
                    <span className="project-name">{project.name}</span>
                    <span className="project-url">{project.label}</span>
                  </span>
                  <span className="project-summary">{project.summary}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="mesh-section" aria-labelledby="mesh-related-heading">
          <h2 id="mesh-related-heading" className="section-title">
            Mesh Related
          </h2>
          <p className="intro">Mesh related links.</p>

          <ul className="project-list mesh-list">
            {meshRelated.map((project) => (
              <li key={project.url} className="project-item">
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="project-header">
                    <span className="project-name">{project.name}</span>
                    <span className="project-url">{project.label}</span>
                  </span>
                  <span className="project-summary">{project.summary}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="site-footer" aria-label="Footer">
          <p className="footer-label">Find me on</p>
          <div className="footer-links">
            <a
              className="footer-link"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="footer-link"
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="footer-link"
              href={blueskyUrl}
              target="_blank"
              rel="noreferrer"
            >
              Bluesky
            </a>
            <a
              className="footer-link"
              href={mastodonUrl}
              target="_blank"
              rel="me noreferrer"
            >
              Mastodon
            </a>
            <a
              className="footer-link"
              href={qrzUrl}
              target="_blank"
              rel="noreferrer"
            >
              QRZ
            </a>
            <a
              className="footer-link"
              href={gmailUrl}
            >
              Gmail
            </a>
          </div>
          <BuyMeACoffee />
        </footer>
      </section>
      </section>
    </main>
  )
}

export default App
