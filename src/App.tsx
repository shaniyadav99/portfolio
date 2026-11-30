import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { education, experience, marquee, profile, projects, rotatingWords, skills, socials, stats } from './data'
import {
  magnetic, tilt, useActiveSection, useClock, useCountUp, usePointer,
  useReveal, useRotator, useScrollProgress, useTheme,
} from './hooks'

const SECTIONS = ['about', 'work', 'projects', 'skills', 'contact']
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

/* ───────────── Chrome ───────────── */

function Background() {
  return (
    <div className="bg" aria-hidden>
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="grid-lines" />
      <div className="spotlight" />
      <div className="grain" />
    </div>
  )
}

function Cursor() {
  return (
    <>
      <div className="cursor-ring" aria-hidden />
      <div className="cursor-dot" aria-hidden />
    </>
  )
}

function ThemeToggle({ theme, onToggle }: { theme: string; onToggle: () => void }) {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  )
}

function Nav() {
  const { theme, toggle } = useTheme()
  const active = useActiveSection(SECTIONS)
  const progress = useScrollProgress()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => setScrolled(progress > 0.01), [progress])
  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="logo" aria-label="Back to top">
          <span className="logo-mark">SY</span>
          <span className="logo-name">Shani Yadav</span>
        </a>
        <nav>
          {SECTIONS.slice(0, 4).map(id => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{id}</a>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <a href="#contact" className="btn btn-glow btn-small" {...magnetic(0.25)}>Hire me</a>
        </div>
      </header>
    </>
  )
}

/* ───────────── Hero ───────────── */

function SplitText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const chars = [...text]
  let k = 0
  return (
    <span className={`split ${className ?? ''}`} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} className="word" aria-hidden>
          {[...word].map(ch => {
            const i = k++
            return (
              <span
                key={i}
                className="ch"
                style={{ ...d(delay + i * 45), backgroundSize: `${chars.length * 100}% 100%`, backgroundPosition: `${(i / (chars.length - 1)) * 100}% 0` }}
              >
                {ch}
              </span>
            )
          })}
          {(k++, null)}
        </span>
      ))}
    </span>
  )
}

function Rotator() {
  const i = useRotator(rotatingWords.length)
  return (
    <span className="rotator" aria-live="polite">
      {rotatingWords.map((w, j) => (
        <span key={w} className={j === i ? 'on' : j === (i - 1 + rotatingWords.length) % rotatingWords.length ? 'off' : ''}>{w}</span>
      ))}
    </span>
  )
}

function Hero() {
  const time = useClock(profile.timezone)
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="status intro" style={d(0)}>
            <span className="dot" /> Open to exciting frontend roles
          </p>
          <h1 className="display">
            <SplitText text="Hi, I’m" className="hi" delay={100} />
            <SplitText text="Shani Yadav" className="grad-text" delay={350} />
          </h1>
          <p className="hero-role intro" style={d(900)}>
            SDE-1 Frontend at{' '}
            <a className="brand-link" href="https://coinswitch.co" target="_blank" rel="noreferrer">CoinSwitch</a>
          </p>
          <p className="lede intro" style={d(1000)}>
            I build <Rotator /> <br />that feel calm even when the markets aren’t.
          </p>
          <div className="cta intro" style={d(1100)}>
            <a href="#projects" className="btn btn-glow" {...magnetic()}>View my work <Arrow /></a>
            {profile.resume && (
              <a href={profile.resume} className="btn btn-ghost" target="_blank" rel="noreferrer" {...magnetic()}>Résumé <Arrow /></a>
            )}
          </div>
          <ul className="hero-socials intro" style={d(1200)}>
            {socials.slice(0, 3).map(s => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="portrait-wrap intro" style={d(400)}>
          <div className="portrait tilt" {...tilt(10)}>
            <div className="portrait-border" />
            <div className="portrait-inner">
              <img src={profile.photo} alt="Shani Yadav standing in a tea garden" width={750} height={1000} />
              <div className="portrait-glare" />
            </div>
            <div className="float-chip c1"><span className="chip-dot g" />React · Next.js</div>
            <div className="float-chip c2"><span className="pulse-line" />CoinSwitch Pro</div>
            <div className="float-chip c3">
              <span className="muted">IST</span><strong>{time}</strong>
            </div>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  )
}

function Stat({ value, suffix, label, hint, i }: (typeof stats)[number] & { i: number }) {
  const [n, ref] = useCountUp(value)
  return (
    <div className="stat reveal" style={d(i * 90)} ref={ref}>
      <strong className="grad-text">{n}{suffix}</strong>
      <span>{label}</span>
      <small className="muted">{hint}</small>
    </div>
  )
}

function Stats() {
  return (
    <div className="stats">
      {stats.map((s, i) => <Stat key={s.label} {...s} i={i} />)}
    </div>
  )
}

function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row.map((w, i) => <span key={i} className="m-pill">{w}</span>)}
      </div>
      <div className="marquee-track reverse">
        {[...row].reverse().map((w, i) => <span key={i} className="m-word">{w}<i>✦</i></span>)}
      </div>
    </div>
  )
}

/* ───────────── About (bento) ───────────── */

function SectionHead({ n, label, title }: { n: string; label: string; title: ReactNode }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow"><span>{n}</span>{label}</p>
      <h2>{title}</h2>
    </div>
  )
}

function TradingCard() {
  const candles = useMemo(() => {
    let p = 50
    return Array.from({ length: 26 }, (_, i) => {
      const o = p
      p = Math.max(18, Math.min(82, p + Math.sin(i * 0.7) * 7 + (i % 3 === 0 ? -4 : 5)))
      const c = p
      return { o, c, h: Math.max(o, c) + 4 + (i % 4), l: Math.min(o, c) - 4 - (i % 3) }
    })
  }, [])
  const [price, setPrice] = useState(68421.5)
  const [up, setUp] = useState(true)
  useEffect(() => {
    const id = setInterval(() => {
      const delta = (Math.random() - 0.45) * 60
      setUp(delta >= 0)
      setPrice(p => p + delta)
    }, 1400)
    return () => clearInterval(id)
  }, [])
  const line = candles.map((c, i) => `${i * 12 + 6},${100 - c.c}`).join(' ')
  return (
    <div className="bento-card trade tilt reveal" style={d(100)} {...tilt(6)}>
      <div className="trade-head">
        <div>
          <p className="card-label">What I build</p>
          <h3>CoinSwitch Pro</h3>
        </div>
        <div className={`ticker ${up ? 'up' : 'down'}`}>
          <span>BTC-PERP</span>
          <strong>${price.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong>
        </div>
      </div>
      <svg className="chart" viewBox="0 0 312 100" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--a2)" stopOpacity=".35" />
            <stop offset="1" stopColor="var(--a2)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {candles.map((c, i) => (
          <g key={i} className={c.c >= c.o ? 'cg' : 'cr'} style={d(i * 40)}>
            <line x1={i * 12 + 6} x2={i * 12 + 6} y1={100 - c.h} y2={100 - c.l} />
            <rect x={i * 12 + 3} width="6" y={100 - Math.max(c.o, c.c)} height={Math.max(1.5, Math.abs(c.c - c.o))} rx="1" />
          </g>
        ))}
        <polygon points={`6,100 ${line} ${25 * 12 + 6},100`} fill="url(#area)" className="area" />
        <polyline points={line} className="trend" pathLength={1} />
      </svg>
      <div className="trade-tabs">
        {['Futures', 'Options', 'Spot'].map((t, i) => <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>)}
      </div>
    </div>
  )
}

function About() {
  const time = useClock(profile.timezone)
  return (
    <section id="about" className="section">
      <SectionHead n="01" label="About me" title={<>Crafting interfaces that feel <span className="grad-text">effortless</span>.</>} />
      <div className="bento">
        <div className="bento-card about-card reveal">
          <p className="card-label">Hello 👋</p>
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <TradingCard />

        <div className="bento-card loc-card reveal" style={d(150)}>
          <div className="radar"><span /><span /><span /><i /></div>
          <div>
            <p className="card-label">Based in</p>
            <h3>{profile.location}</h3>
            <p className="muted mono">{time} · IST</p>
          </div>
        </div>

        <div className="bento-card principles reveal" style={d(200)}>
          <p className="card-label">How I work</p>
          {[
            ['⚡', 'Speed', 'Performance as a feature'],
            ['🎯', 'Craft', 'Pixel-accurate, zero layout shift'],
            ['🤝', 'Ownership', 'Design hand-off → production'],
          ].map(([icon, t, s]) => (
            <div key={t} className="principle">
              <span className="p-icon">{icon}</span>
              <div><strong>{t}</strong><span className="muted">{s}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── Experience ───────────── */

function Work() {
  return (
    <section id="work" className="section">
      <SectionHead n="02" label="Experience" title={<>Where I’ve been <span className="grad-text">building</span>.</>} />
      <ol className="timeline">
        {experience.map((job, i) => (
          <li key={i} className="job reveal">
            <span className="t-node" />
            <div className="job-card tilt" {...tilt(3)}>
              <div className="job-top">
                <div className="company-logo">{job.company[0]}</div>
                <div className="job-title">
                  <h3>{job.role}</h3>
                  <p><span className="grad-text strong">{job.company}</span> · {job.location}</p>
                </div>
                <span className="period-pill"><span className="dot" />{job.period}</span>
              </div>
              <p className="job-summary">{job.summary}</p>
              <ul className="job-points">
                {job.points.map((p, j) => <li key={j} className="reveal" style={d(j * 80)}>{p}</li>)}
              </ul>
              <div className="chips">{job.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          </li>
        ))}
        {education.map((e, i) => (
          <li key={e.school} className="job edu reveal" style={d(i * 90)}>
            <span className="t-node hollow" />
            <div className="job-card tilt" {...tilt(3)}>
              <div className="job-top">
                <div className="company-logo alt">🎓</div>
                <div className="job-title">
                  <h3>{e.degree}</h3>
                  <p><span className="strong">{e.school}</span></p>
                </div>
                <span className="period-pill">{e.period}</span>
              </div>
              <p className="muted small">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ───────────── Projects ───────────── */

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHead n="03" label="Selected work" title={<>Things I’ve <span className="grad-text">made</span>.</>} />
      <div className="projects">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="project tilt reveal"
            style={{ '--pc': p.accent, ...d((i % 2) * 120) } as CSSProperties}
            {...tilt(7)}
          >
            <div className="project-visual">
              <div className="pv-blob" />
              <div className="pv-blob two" />
              <div className="browser">
                <div className="browser-bar"><i /><i /><i /><span>{(p.live ?? p.code).replace(/^https?:\/\//, '').split('/')[0]}</span></div>
                <div className="browser-body">
                  <div className="sk sk-1" /><div className="sk sk-2" />
                  <div className="sk-row"><div className="sk sk-card" /><div className="sk sk-card" /><div className="sk sk-card" /></div>
                  <span className="project-word">{p.title}</span>
                </div>
              </div>
              <span className="project-index">0{i + 1}</span>
            </div>
            <div className="project-info">
              <div className="project-title">
                <h3>{p.title}</h3>
                <span className="year">{p.year}</span>
              </div>
              <p className="blurb">{p.blurb}</p>
              <p>{p.description}</p>
              <div className="chips">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
              <div className="project-links">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-glow btn-small">Live demo <Arrow /></a>}
                <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-ghost btn-small">Source <Arrow /></a>
              </div>
            </div>
            <div className="glare" />
          </article>
        ))}
      </div>
      <div className="more-wrap reveal">
        <a className="btn btn-ghost" href="https://github.com/shaniyadav99?tab=repositories" target="_blank" rel="noreferrer" {...magnetic()}>
          More on GitHub <Arrow />
        </a>
      </div>
    </section>
  )
}

/* ───────────── Skills ───────────── */

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHead n="04" label="Toolkit" title={<>What I <span className="grad-text">work with</span>.</>} />
      <div className="skills">
        {skills.map((g, gi) => (
          <div key={g.group} className="skill-group tilt reveal" style={d(gi * 90)} {...tilt(6)}>
            <h4>{g.group}</h4>
            <div className="skill-pills">
              {g.items.map((s, i) => <span key={s} className="skill-pill" style={d(i * 60)}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ───────────── Contact ───────────── */

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="section contact">
      <div className="contact-card reveal">
        <div className="contact-glow" />
        <p className="eyebrow center"><span>05</span>Contact</p>
        <h2 className="contact-title">
          Let’s build something <span className="grad-text">great</span> together.
        </h2>
        <p className="muted contact-sub">Open to frontend roles and interesting collaborations. My inbox is always open.</p>
        <div className="contact-actions">
          <a href={`mailto:${profile.email}`} className="btn btn-glow btn-lg" {...magnetic()}>Say hello <Arrow /></a>
          <button className="btn btn-ghost btn-lg" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
        </div>
        <ul className="socials">
          {socials.map(s => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" {...magnetic(0.2)}>
                {s.label} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  usePointer()
  return (
    <>
      <Background />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Marquee />
        <About />
        <Work />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React + TypeScript.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
