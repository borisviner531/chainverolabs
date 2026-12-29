import { createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  PAGES,
  STATS,
  CHART_BARS,
  FEATURES,
  ARCH,
  ARCH_POINTS,
  CUBES,
  TEAM,
  ACHIEVEMENTS,
  JOBS,
  FOOTER_COLS,
  SOCIALS,
  VALUES,
  PERKS,
  CULTURE_STATS,
  CLIENT_STATS,
  CLIENTS,
  CASE_STUDIES,
  TESTIMONIALS,
  TEAM_PHOTO,
  LIFE,
  COMPANY,
  SERVICE_LIST,
  slugify,
  serviceBySlug,
  ABOUT_FACTS,
  ABOUT_PILLARS,
  ABOUT_STORY,
} from './data.js'
import { Portrait, Scene, ServiceArt } from './Art.jsx'
import { Showcase, Services, Cases, WhyUs, NextSteps } from './HomeBoard.jsx'
import { HowItWorks, Ecosystem, UseCases, Compare, Roadmap, Partners, News, Faq } from './HomeSections.jsx'

const validPage = (id) => PAGES.some(([p]) => p === id)

// #about, #about/team, #about/culture. Old #team and #culture links open the About page.
const parseHash = () => {
  // Project pages use a real path: /project/<service-slug>
  const m = window.location.pathname.match(/^\/project(?:\/([^/]+))?\/?$/)
  if (m) {
    const idx = m[1] ? serviceBySlug(m[1]) : -1
    return idx >= 0 ? { page: 'project', section: '', slug: m[1] } : { page: 'services', section: '' }
  }
  const [raw, sec] = window.location.hash.replace('#', '').split('/')
  if (['team', 'culture', 'clients', 'achievements'].includes(raw)) return { page: 'about', section: raw }
  if (raw === 'technology') return { page: 'services', section: '' }
  return { page: validPage(raw) ? raw : 'home', section: sec || '' }
}

/* ---------- Logo (same mark as /logo.svg and the favicon) ---------- */
function LogoMark({ size = 40 }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="rgLeft" x1="15" y1="71" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8fefff" />
          <stop offset="1" stopColor="#2f9cff" />
        </linearGradient>
        <linearGradient id="rgRight" x1="85" y1="29" x2="50" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4a7bff" />
          <stop offset="1" stopColor="#1b3fd6" />
        </linearGradient>
        <linearGradient id="rgTop" x1="15" y1="29" x2="85" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3350d0" />
          <stop offset="1" stopColor="#1a1f72" />
        </linearGradient>
      </defs>
      <path d="M50 8 85 29 50 50 15 29z" fill="url(#rgTop)" />
      <path d="M15 29 50 50 50 92 15 71z" fill="url(#rgLeft)" />
      <path d="M50 50 85 29 85 71 50 92z" fill="url(#rgRight)" />
      <path d="M50 30 66.66 40 66.66 60 50 70 33.34 60 33.34 40z" fill="#0a1020" />
      <path d="M50 8 15 29 15 71 50 92 85 71 85 29z M50 30 33.34 40 33.34 60 50 70 66.66 60 66.66 40z" fill="none" stroke="#0a1020" strokeOpacity="0.4" strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 8 85 29 M15 29 50 50 M15 71 50 92" stroke="#bdeeff" strokeOpacity="0.55" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
function Logo({ onClick }) {
  return (
    <div className="logo" onClick={onClick} role="link" aria-label="Chainvero Labs home">
      <LogoMark />
      <span className="logo-word">
        <b>CHAINVERO</b> <i>LABS</i>
      </span>
    </div>
  )
}

/* ---------- Contact modal ---------- */
const ContactCtx = createContext(() => {})
const API = import.meta.env.VITE_API_URL || ''
const EMPTY = { name: '', email: '', phone: '', message: '', hp_token: '' }

function ContactModal({ onClose }) {
  const [f, setF] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [banner, setBanner] = useState('')
  const first = useRef(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  useEffect(() => {
    first.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const submit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (f.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(f.email.trim())) errs.email = 'Please enter a valid email.'
    if (f.message.trim().length < 10) errs.message = 'Please tell us a little about your project.'
    setErrors(errs)
    if (Object.keys(errs).length) return setBanner('Please check the highlighted fields.')
    setBanner('')
    setStatus('sending')
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrors(body.errors || {})
        setBanner(body.error || 'Something went wrong. Please try again.')
        return setStatus('error')
      }
      setStatus('done')
    } catch {
      setBanner('Could not reach the server. Please try again.')
      setStatus('error')
    }
  }

  const mapQuery = encodeURIComponent(`${COMPANY.address.join(', ')}`)
  const field = (k, label, props = {}) => (
    <label className={`ct-field ${errors[k] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input value={f[k]} onChange={set(k)} {...props} ref={k === 'name' ? first : undefined} />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  )

  return (
    <div className="ct-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ct-modal" role="dialog" aria-modal="true" aria-labelledby="ct-title">
        <button className="ct-close" aria-label="Close" onClick={onClose}>
          <i className="fas fa-times" />
        </button>
        <div className="ct-form-col">
          {status === 'done' ? (
            <div className="ct-done">
              <i className="fas fa-check-circle" />
              <h2>Thank you</h2>
              <p>We have your message and will reply within one business day.</p>
              <button className="btn btn-primary" onClick={onClose}>Close</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 id="ct-title">Contact us</h2>
              <p className="ct-sub">Tell us about your project and we will get back to you.</p>
              {banner && <div className="ct-banner" role="alert">{banner}</div>}
              <div className="ct-row">
                {field('name', 'Name *', { autoComplete: 'name' })}
                {field('email', 'Email *', { type: 'email', autoComplete: 'email' })}
              </div>
              <div className="ct-row">
                {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
              </div>
              <label className={`ct-field ${errors.message ? 'has-error' : ''}`}>
                <span>How can we help? *</span>
                <textarea rows={4} value={f.message} onChange={set('message')} />
                {errors.message && <em>{errors.message}</em>}
              </label>
              <input className="ct-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="hp_token" value={f.hp_token} onChange={set('hp_token')} />
              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                <i className="fas fa-paper-plane" /> {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>
            </form>
          )}
        </div>
        <aside className="ct-info">
          <h3>Our location</h3>
          <div className="ct-map">
            <iframe
              title={`Map showing ${COMPANY.name}`}
              src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <ul>
            <li><i className="fas fa-building" /><span><b>{COMPANY.name}</b><br />{COMPANY.address.map((l) => <span key={l}>{l}<br /></span>)}</span></li>
            <li><i className="fas fa-phone" /><a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, '')}`}>{COMPANY.phone}</a></li>
            <li><i className="fas fa-envelope" /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><i className="fas fa-clock" /><span>{COMPANY.hours}</span></li>
          </ul>
          <a className="btn btn-outline" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">
            <i className="fas fa-directions" /> Open in Maps
          </a>
        </aside>
      </div>
    </div>
  )
}

/* ---------- Header ---------- */
function Header({ page, go, menuOpen, setMenuOpen }) {
  const openContact = useContext(ContactCtx)
  return (
    <header className="container">
      <Logo onClick={() => go('home')} />
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {PAGES.map(([id, label]) => (
          <a key={id} className={page === id ? 'active' : ''} onClick={() => go(id)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a href="#" className="btn btn-primary" onClick={(e) => { e.preventDefault(); openContact() }}>
          <i className="fas fa-envelope" /> Contact us
        </a>
        <button
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
        </button>
      </div>
    </header>
  )
}

/* ---------- Home ---------- */
function Home({ go }) {
  const openContact = useContext(ContactCtx)
  return (
    <>
      <section className="xl-hero">
        <video
          className="xl-hero-video"
          src="https://videos.pexels.com/video-files/8716873/8716873-uhd_2560_1440_25fps.mp4"
          poster="/images/hero-bg.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
        <div className="xl-hero-scrim" />
        <div className="container xl-hero-inner">
          <div className="xl-eyebrow">Blockchain and AI agency</div>
          <h1>Blockchain systems for real operations</h1>
          <p>
            Chainvero Labs is a blockchain and AI agency. We design, build and run secure platforms and AI
            agents for real operations.
          </p>
          <div className="xl-buttons">
            <a className="btn btn-primary" onClick={() => go('services')}>
              Our services
            </a>
            <a className="btn btn-outline" onClick={openContact}>
              Contact us
            </a>
          </div>
        </div>
      </section>

      <Showcase go={go} />

      <div className="container stats-section">
        {STATS.map(([n, l]) => (
          <div key={l} className="stat-item">
            <div className="stat-number">{n}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>

      <div className="container features">
        <div className="section-header">
          <div className="section-tag">// Why Chainvero</div>
          <h2 className="section-title">
            Built for <span className="gradient-text">real operations</span>
          </h2>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">
                <i className={`fas ${f.icon}`} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      <Services go={go} />
      <HowItWorks />
      <Ecosystem />
      <UseCases />
      <Compare />
      <Cases />
      <Roadmap />
      <Partners />
      <WhyUs />
      <NextSteps />
      <News />
      <Faq />

      <div className="container">
        <div className="hx-split">
          <div className="hx-split-img">
            <img src="/images/welcome-wall.jpg" alt="Welcome to Chainvero Labs chalkboard wall in our office" loading="lazy" />
          </div>
          <div className="hx-split-copy">
            <h2>Let&apos;s build together</h2>
            <p>
              Ready to take the next step? Get in touch and let&apos;s explore how we can turn your bold
              idea into a world-changing venture, together.
            </p>
            <a href="#" className="hx-split-btn" onClick={(e) => { e.preventDefault(); openContact() }}>
              Contact us
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Services ---------- */
// Real project photo: public/images/services/01.jpg ... 06.jpg. A missing file falls back to the drawn illustration.
function ServiceMedia({ n, kind, alt }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <ServiceArt kind={kind} />
  return <img className="svc-photo" src={`/images/services/${String(n).padStart(2, '0')}.jpg`} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}
function ProjectPage({ index, go, openProject }) {
  const openContact = useContext(ContactCtx)
  const s = SERVICE_LIST[index]
  const others = SERVICE_LIST.map((x, i) => [x, i]).filter(([, i]) => i !== index)
  return (
    <div className="container pj">
      <nav className="pj-crumbs" aria-label="Breadcrumb">
        <a onClick={() => go('services')}>Services</a>
        <span>/</span>
        <b>{s.title}</b>
      </nav>

      <article className="pj-hero">
        <div className="pj-media">
          <ServiceMedia n={index + 1} kind={s.art} alt={`${s.title}: project image`} />
        </div>
        <div className="pj-copy">
          <span className="svc-no">Service {String(index + 1).padStart(2, '0')}</span>
          <h1>{s.title}</h1>
          <p className="pj-text">{s.long}</p>
          <ul>
            {s.points.map((p) => (
              <li key={p}>
                <i className="fas fa-check-circle" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="pj-actions">
            <em className="sv-stat">{s.stat}</em>
            <a className="btn btn-primary" onClick={openContact}>
              <i className="fas fa-paper-plane" /> Start a project
            </a>
            <a className="btn btn-outline" onClick={() => go('services')}>
              <i className="fas fa-arrow-left" /> All services
            </a>
          </div>
        </div>
      </article>

      <section className="pj-more">
        <h2>More services</h2>
        <div className="pj-grid">
          {others.map(([x, i]) => (
            <a key={x.title} className="pj-card" onClick={() => openProject(i)}>
              <div className="pj-thumb">
                <ServiceMedia n={i + 1} kind={x.art} alt={x.title} />
              </div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}

function ServicesPage({ go, openProject }) {
  const openContact = useContext(ContactCtx)
  return (
    <div className="container">
      <div className="tech-hero">
        <h1 className="gradient-text">Services</h1>
        <p>Blockchain engineering and AI agents, from first prototype to production.</p>
        <a className="btn btn-primary" onClick={openContact}>
          <i className="fas fa-envelope" /> Talk to us about your project
        </a>
      </div>

      <div className="svc-list">
        {SERVICE_LIST.map((s, i) => (
          <article key={s.title} className={`svc-row ${i % 2 ? 'flip' : ''}`}>
            <div className="svc-media">
              <ServiceMedia n={i + 1} kind={s.art} alt={`${s.title}: project photo`} />
            </div>
            <div className="svc-copy">
              <span className="svc-no">Service {String(i + 1).padStart(2, '0')}</span>
              <span className="kz-icon sm">
                <i className={`fas ${s.icon}`} />
              </span>
              <h2>{s.title}</h2>
              <p>{s.long}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>
                    <i className="fas fa-check-circle" /> {p}
                  </li>
                ))}
              </ul>
              <div className="svc-foot">
                <em>{s.stat}</em>
                <a className="btn btn-outline" onClick={() => openProject(i)}>
                  Discuss this service <i className="fas fa-arrow-right" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <NextSteps />
    </div>
  )
}

/* ---------- Photos ---------- */
// Shows the real image when the file exists in /public/images, otherwise a styled placeholder.
function Photo({ src, alt, icon, hue = 190, className = '', art, pos }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <div className={`photo ${className}`} style={{ '--h': hue }}>
      <div className="photo-art" aria-hidden="true">
        {art || <i className={`fas ${icon}`} />}
      </div>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={loaded ? 'loaded' : ''}
          style={pos ? { objectPosition: pos } : undefined}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

/* ---------- Team member photo ---------- */
const slug = (name) =>
  name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
// Shows /images/team/<name>.jpg when it exists, otherwise a gradient initials avatar.
function Avatar({ name, index, photo }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const hue = (index * 47 + 170) % 360
  return (
    <div className="avatar" style={{ '--h': hue }}>
      <Portrait index={index} />
      {!failed && (
        <img
          src={photo || `/images/team/${slug(name)}.jpg`}
          alt={`Portrait of ${name}`}
          loading="lazy"
          className={loaded ? 'loaded' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

// Illustrated group portrait, shown until a real team photo is added.
function GroupArt() {
  const back = [90, 240, 390, 540, 690, 840, 990]
  const front = [165, 315, 465, 615, 765, 915]
  const person = (x, y, r, hue, key) => (
    <g key={key} transform={`translate(${x} ${y})`}>
      <path
        d={`M${-r * 1.55} ${r * 3.2} C${-r * 1.55} ${r * 1.1} ${-r * 0.8} ${r * 0.95} 0 ${r * 0.95} C${r * 0.8} ${r * 0.95} ${r * 1.55} ${r * 1.1} ${r * 1.55} ${r * 3.2} Z`}
        fill={`hsl(${hue} 70% 42%)`}
      />
      <circle cx="0" cy={-r * 0.35} r={r} fill={`hsl(${hue} 60% 78%)`} />
      <path
        d={`M${-r} ${-r * 0.55} C${-r * 0.9} ${-r * 1.5} ${r * 0.9} ${-r * 1.5} ${r} ${-r * 0.55} C${r * 0.4} ${-r * 0.95} ${-r * 0.4} ${-r * 0.95} ${-r} ${-r * 0.55} Z`}
        fill={`hsl(${(hue + 200) % 360} 35% 22%)`}
      />
    </g>
  )
  return (
    <svg viewBox="0 0 1080 460" preserveAspectRatio="xMidYMax slice" className="group-art">
      <defs>
        <radialGradient id="gaGlow" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#6ee7ff" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a0b0f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="460" fill="url(#gaGlow)" />
      {back.map((x, i) => person(x, 190 + (i % 2) * 14, 34, (i * 52 + 190) % 360, 'b' + i))}
      {front.map((x, i) => person(x, 262 + (i % 2) * 10, 40, (i * 61 + 260) % 360, 'f' + i))}
    </svg>
  )
}

function TeamPhoto() {
  return (
    <figure className="team-photo">
      <Photo src={TEAM_PHOTO.file} alt={TEAM_PHOTO.alt} icon="fa-users" hue={190} art={<GroupArt />} pos={TEAM_PHOTO.pos} />
      <figcaption>
        <i className="fas fa-camera" /> {TEAM_PHOTO.caption}
      </figcaption>
    </figure>
  )
}

function LifeGallery() {
  return (
    <div className="life">
      <div className="section-header">
        <div className="section-tag">// Life at Chainvero</div>
        <h2 className="section-title">
          Behind the <span className="gradient-text">code</span>
        </h2>
      </div>
      <div className="life-grid">
        {LIFE.map((l) => (
          <figure key={l.title} className={`life-item ${l.size}`}>
            <Photo src={l.file} alt={`${l.title}: ${l.caption}`} icon={l.icon} hue={l.hue} art={<Scene kind={l.scene} hue={l.hue} />} pos={l.pos} />
            <figcaption>
              <strong>{l.title}</strong>
              <span>{l.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

/* ---------- About (story + team + culture) ---------- */
function StorySection() {
  return (
    <section id="about-story" className="about-section">
      <div className="section-header">
        <div className="section-tag">// Our story</div>
        <h2 className="section-title">
          Blockchain and AI, <span className="gradient-text">built by one team</span>
        </h2>
      </div>
      <div className="story-grid">
        <div className="story-text">
          {ABOUT_STORY.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="story-facts">
          {ABOUT_FACTS.map(([n, l]) => (
            <div key={l} className="fact">
              <strong className="gradient-text">{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="pillars">
        {ABOUT_PILLARS.map(([icon, title, text]) => (
          <div key={title} className="feature-card">
            <div className="feature-icon">
              <i className={`fas ${icon}`} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function TeamSection() {
  return (
    <section id="about-team" className="about-section">
      <div className="section-header">
        <div className="section-tag">// The team</div>
        <h2 className="section-title">
          The minds behind <span className="gradient-text">Chainvero</span>
        </h2>
        <p className="section-sub">
          Blockchain engineers, AI specialists and designers united by one mission: secure,
          intelligent systems that work for real businesses.
        </p>
      </div>
      <TeamPhoto />
      <div className="team-grid">
        {TEAM.map((m, idx) => (
          <div key={m.name} className="team-card">
            <Avatar name={m.name} index={idx} photo={m.photo} />
            <h3>{m.name}</h3>
            <div className="team-role">{m.role}</div>
            <p className="team-bio">{m.bio}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CultureSection() {
  return (
    <section id="about-culture" className="about-section">
      <div className="section-header">
        <div className="section-tag">// Our culture</div>
        <h2 className="section-title">
          How we <span className="gradient-text">work and live</span>
        </h2>
        <p className="section-sub">
          We are scattered across 32 countries and we still show up for each other. Great infrastructure
          is built by people who feel trusted, not watched, and who are allowed to be tired, honest and
          still proud of the work.
        </p>
      </div>

      <blockquote className="culture-quote">
        <p>
          "Our best week this year wasn't a launch, it was the week a junior engineer caught a bug that
          would have cost a client real money, and three people dropped what they were doing to help her
          fix it before anyone even asked. That's the company we're trying to build."
        </p>
        <cite>Daniel Brooks, Co-founder &amp; CEO</cite>
      </blockquote>

      <div className="stats-section">
        {CULTURE_STATS.map(([n, l]) => (
          <div key={l} className="stat-item">
            <div className="stat-number">{n}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>

      <div className="features-grid values-grid">
        {VALUES.map((v) => (
          <div key={v.title} className="feature-card">
            <div className="feature-icon">
              <i className={`fas ${v.icon}`} />
            </div>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>

      <h3 className="sub-title">Perks &amp; benefits</h3>
      <div className="perks-grid">
        {PERKS.map(([icon, title, text]) => (
          <div key={title} className="perk">
            <i className={`fas ${icon}`} />
            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>

      <LifeGallery />
    </section>
  )
}

function About({ go }) {
  const tabs = [
    ['story', 'Our story', 'fa-book-open'],
    ['team', 'Team', 'fa-users'],
    ['culture', 'Culture', 'fa-heart'],
    ['clients', 'Clients', 'fa-handshake'],
    ['achievements', 'Achievements', 'fa-trophy'],
    ['office', 'Our office', 'fa-map-marker-alt'],
  ]
  return (
    <div className="container">
      <div className="about-hero">
        <h1 className="gradient-text">About Chainvero Labs</h1>
        <p>
          We are a blockchain and AI agency building secure, intelligent systems for real operations,
          and we love doing it together.
        </p>
        <div className="about-nav">
          {tabs.map(([id, label, icon]) => (
            <a key={id} onClick={() => go('about', id)}>
              <i className={`fas ${icon}`} /> {label}
            </a>
          ))}
        </div>
      </div>

      <StorySection />
      <TeamSection />
      <CultureSection />
      <ClientsSection />
      <AchievementsSection />
      <OfficeSection />

      <div className="cta-banner">
        <h2 className="gradient-text">Come build with us</h2>
        <p>We are hiring developers across blockchain, AI, smart contracts and infrastructure.</p>
        <a className="btn btn-primary" onClick={() => go('careers')}>
          <i className="fas fa-briefcase" /> View open roles
        </a>
      </div>
    </div>
  )
}

/* ---------- Office ---------- */
function OfficeSection() {
  const mapQuery = encodeURIComponent(COMPANY.address.join(', '))
  return (
    <section id="about-office" className="about-section">
      <div className="section-header">
        <div className="section-tag">// Our office</div>
        <h2 className="section-title">
          Where we <span className="gradient-text">build</span>
        </h2>
        <p className="section-sub">Our home base, on the lake in Zug, Switzerland.</p>
      </div>

      <div className="office-card">
        <div className="office-photo">
          <img src="/images/office.jpg" alt="Chainvero Labs office in Zug, Switzerland" loading="lazy" />
        </div>
        <div className="office-info">
          <h3>{COMPANY.name}</h3>
          <ul>
            <li>
              <i className="fas fa-building" />
              <span>{COMPANY.address.map((l) => <span key={l}>{l}<br /></span>)}</span>
            </li>
            <li>
              <i className="fas fa-phone" />
              <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, '')}`}>{COMPANY.phone}</a>
            </li>
            <li>
              <i className="fas fa-envelope" />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </li>
            <li>
              <i className="fas fa-clock" />
              <span>{COMPANY.hours}</span>
            </li>
          </ul>
          <a
            className="btn btn-outline"
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            <i className="fas fa-directions" /> Open in Maps
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------- Clients ---------- */
function ClientsSection() {
  return (
    <section id="about-clients" className="about-section">
      <div className="section-header">
        <div className="section-tag">// Clients</div>
        <h2 className="section-title">
          Trusted by <span className="gradient-text">builders</span>
        </h2>
      </div>
      <div className="clients-hero">
        <p>
          From finance to games and identity, teams choose Chainvero when security and
          speed are non-negotiable.
        </p>
      </div>

      <div className="stats-section">
        {CLIENT_STATS.map(([n, l]) => (
          <div key={l} className="stat-item">
            <div className="stat-number">{n}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>

      <div className="logo-wall">
        {CLIENTS.map(([icon, name]) => (
          <div key={name} className="logo-tile">
            <i className={`fas ${icon}`} />
            <span>{name}</span>
          </div>
        ))}
      </div>

      <div className="features">
        <div className="section-header">
          <div className="section-tag">// Case studies</div>
          <h2 className="section-title">
            Results that <span className="gradient-text">speak for themselves</span>
          </h2>
        </div>
        <div className="features-grid">
          {CASE_STUDIES.map((c) => (
            <div key={c.client} className="ach-card">
              <div className="case-sector">{c.sector}</div>
              <h3>{c.client}</h3>
              <p>{c.text}</p>
              <div className="case-metric">
                <strong className="gradient-text">{c.metric}</strong>
                <span>{c.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="features testimonials">
        <div className="section-header">
          <div className="section-tag">// What clients say</div>
          <h2 className="section-title">
            In their <span className="gradient-text">own words</span>
          </h2>
        </div>
        <div className="features-grid">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="feature-card testimonial">
              <i className="fas fa-quote-left" />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

    </section>
  )
}

/* ---------- Achievements ---------- */
function AchievementsSection() {
  return (
    <section id="about-achievements" className="about-section">
      <div className="section-header">
        <div className="section-tag">// Achievements</div>
        <h2 className="section-title">
          Milestones that <span className="gradient-text">matter</span>
        </h2>
        <p className="section-sub">From testnet to billions secured: the moments that shaped Chainvero Labs.</p>
      </div>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map((a) => (
          <div key={a.title} className="ach-card">
            <div className="ach-icon accent-cyan">
              <i className={`fas ${a.icon}`} />
            </div>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <div className="ach-meta">
              <span>{a.meta[0]}</span>
              <span>{a.meta[1]}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Careers ---------- */
function JobList({ onApply }) {
  return (
    <>
      <div className="careers-hero">
        <h1 className="gradient-text">Build blockchain and AI that matters</h1>
        <p>
          Join a remote-first team building blockchain and AI systems for real businesses.{' '}
          <strong className="accent-cyan">{JOBS.length} open developer roles</strong> right now.
        </p>
      </div>
      <div className="jobs-list">
        {JOBS.map((j) => (
          <div key={j.title} className="job-card">
            <div className="job-info">
              <h3>{j.title}</h3>
              <div className="job-meta">
                <span>
                  <i className="fas fa-map-marker-alt" />
                  {j.place}
                </span>
                <span>
                  <i className="fas fa-clock" />
                  {j.type}
                </span>
                <span>
                  <i className="fas fa-layer-group" />
                  {j.team}
                </span>
              </div>
            </div>
            <button type="button" className="btn btn-outline" onClick={() => onApply(j)}>
              Apply <i className="fas fa-arrow-right" />
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

function JobSection({ title, items }) {
  return (
    <section className="jd-section">
      <h3>{title}</h3>
      <ul>
        {items.map((t) => (
          <li key={t}>
            <i className="fas fa-check-circle" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

const API_URL = import.meta.env.VITE_API_URL || ''
const MAX_FILE = 5 * 1024 * 1024

function ApplyForm({ job }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [fileName, setFileName] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const form = e.target
    const file = form.resume.files[0]
    if (file && file.size > MAX_FILE) {
      setFieldErrors({ resume: 'Resume must be 5 MB or smaller.' })
      setError('Please check the highlighted fields.')
      setStatus('error')
      return
    }

    setStatus('sending')
    setError('')
    setFieldErrors({})
    try {
      const res = await fetch(`${API_URL}/api/apply`, { method: 'POST', body: new FormData(form) })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setFieldErrors(body.errors || {})
        throw new Error(body.error || 'Something went wrong. Please try again.')
      }
      setStatus('sent')
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? 'Could not reach the server. Please try again.' : err.message)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="apply-panel apply-done" role="status">
        <i className="fas fa-circle-check" />
        <h3>Application received</h3>
        <p>
          Thanks for applying for <strong>{job.title}</strong>. A member of our engineering team will
          reply within five business days. We have emailed you a confirmation.
        </p>
      </div>
    )
  }

  const sending = status === 'sending'
  const err = (k) => fieldErrors[k] && <span className="field-error">{fieldErrors[k]}</span>

  return (
    <form className="apply-panel" onSubmit={submit} noValidate={false}>
      <h3>Apply for this role</h3>
      <p className="apply-sub">Tell us a little about yourself. We read every application.</p>
      <input type="hidden" name="role" value={job.title} />
      {/* Honeypot: hidden from people, filled in by bots */}
      <input className="hp" type="text" name="hp_token" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="field-row">
        <label className="field">
          Full name
          <input name="name" required maxLength={100} placeholder="Ada Lovelace" autoComplete="name" />
          {err('name')}
        </label>
        <label className="field">
          Email
          <input name="email" type="email" required placeholder="ada@email.com" autoComplete="email" />
          {err('email')}
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>
            Phone <span className="opt">(optional)</span>
          </span>
          <input name="phone" type="tel" maxLength={30} placeholder="+1 555 000 0000" autoComplete="tel" />
          {err('phone')}
        </label>
        <label className="field">
          Location
          <input name="location" required maxLength={100} placeholder="City, Country" />
          {err('location')}
        </label>
      </div>
      <label className="field">
        GitHub / portfolio / LinkedIn
        <input name="link" type="url" required placeholder="https://github.com/you" />
        {err('link')}
      </label>
      <label className="field">
        Resume / CV
        <span className="file-input">
          <i className="fas fa-paperclip" />
          <span>{fileName || 'Choose a PDF or DOCX (max 5 MB)'}</span>
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            onChange={(e) => setFileName(e.target.files[0]?.name || '')}
          />
        </span>
        {err('resume')}
      </label>
      <label className="field">
        <span>
          Why Chainvero? <span className="opt">(optional)</span>
        </span>
        <textarea
          name="message"
          rows="4"
          maxLength={3000}
          placeholder="Tell us about something you have built that you are proud of..."
        />
        {err('message')}
      </label>

      {status === 'error' && (
        <p className="form-error" role="alert">
          <i className="fas fa-exclamation-circle" /> {error}
        </p>
      )}

      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? (
          <>
            Sending… <i className="fas fa-spinner fa-spin" />
          </>
        ) : (
          <>
            Submit application <i className="fas fa-paper-plane" />
          </>
        )}
      </button>
    </form>
  )
}

function JobDetail({ job, onBack }) {
  return (
    <>
      <button type="button" className="back-link" onClick={onBack}>
        <i className="fas fa-arrow-left" /> All open roles
      </button>
      <div className="apply-layout">
        <article className="jd-panel">
          <div className="hero-badge">{job.team}</div>
          <h1 className="gradient-text">{job.title}</h1>
          <div className="job-meta">
            <span>
              <i className="fas fa-map-marker-alt" />
              {job.place}
            </span>
            <span>
              <i className="fas fa-clock" />
              {job.type}
            </span>
            <span>
              <i className="fas fa-layer-group" />
              {job.team}
            </span>
          </div>
          <p className="jd-summary">{job.summary}</p>
          <JobSection title="What you will do" items={job.resp} />
          <JobSection title="What we are looking for" items={job.req} />
          <JobSection title="Nice to have" items={job.nice} />
          <section className="jd-section">
            <h3>What we offer</h3>
            <p className="jd-offer">
              Remote-first with flexible hours, equity, a $3,000 annual learning budget, health
              cover, 20 weeks of paid parental leave and twice-yearly team retreats.
            </p>
          </section>
        </article>
        <aside>
          <ApplyForm job={job} />
        </aside>
      </div>
    </>
  )
}

function Careers() {
  const [job, setJob] = useState(null)
  const open = (j) => {
    setJob(j)
    window.scrollTo({ top: 0 })
  }
  const close = () => {
    setJob(null)
    window.scrollTo({ top: 0 })
  }
  return (
    <div className="container">
      {job ? <JobDetail job={job} onBack={close} /> : <JobList onApply={open} />}
    </div>
  )
}

/* ---------- Footer ---------- */
function Footer({ go }) {
  const openContact = useContext(ContactCtx)
  const goTo = (label) => {
    const id = label.toLowerCase()
    if (['team', 'culture', 'clients', 'achievements'].includes(id)) go('about', id)
    else if (id === 'contact us') openContact()
    else if (['blockchain engineering', 'smart contracts', 'ai agents', 'infrastructure'].includes(id)) go('services')
    else if (['case studies', 'insights'].includes(id)) go('home')
    else if (validPage(id)) go(id)
  }
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo onClick={() => go('home')} />
            <p>A blockchain and AI agency building secure systems for real operations.</p>
            <div className="social-icons">
              {SOCIALS.map((s) => (
                <a key={s} href="#" aria-label={s.replace('fa-', '')} onClick={(e) => e.preventDefault()}>
                  <i className={`fab ${s}`} />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLS.map(([title, links]) => (
            <div key={title} className="footer-links">
              <h4>{title}</h4>
              <ul>
                {links.map((l) => (
                  <li key={l}>
                    <a onClick={() => goTo(l)}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Chainvero Labs. All rights reserved. Not financial advice.
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const page = route.page
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = (e) => {
    if (e && e.preventDefault) e.preventDefault()
    setMenuOpen(false)
    setContactOpen(true)
  }

  useEffect(() => {
    const onHash = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onHash)
    }
  }, [])

  useEffect(() => {
    const name = page === 'project' ? SERVICE_LIST[serviceBySlug(route.slug)].title : PAGES.find(([id]) => id === page)[1]
    document.title = `CHAINVERO LABS | ${name}`
  }, [page, route.slug])

  const go = (id, section = '') => {
    const hash = section ? `${id}/${section}` : id
    if (window.location.pathname !== '/') window.history.pushState(null, '', `/#${hash}`)
    else window.location.hash = hash
    setRoute({ page: id, section })
    setMenuOpen(false)
  }
  // Open a service project page at /project/<slug>
  const openProject = (i) => {
    window.history.pushState(null, '', `/project/${slugify(SERVICE_LIST[i].title)}`)
    setRoute({ page: 'project', section: '', slug: slugify(SERVICE_LIST[i].title) })
    setMenuOpen(false)
  }

  // Scroll to the requested About section, or to the top when changing page.
  useEffect(() => {
    if (route.section) {
      const el = document.getElementById(`about-${route.section}`)
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [route.page, route.section, route.slug])

  return (
    <ContactCtx.Provider value={openContact}>
      <div className="bg-grid" />
      <div className="bg-glow" />
      <div className="bg-glow-2" />

      <Header page={page === 'project' ? 'services' : page} go={go} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        {page === 'home' && <Home go={go} />}
        {page === 'services' && <ServicesPage go={go} openProject={openProject} />}
        {page === 'project' && <ProjectPage index={serviceBySlug(route.slug)} go={go} openProject={openProject} />}
        {page === 'about' && <About go={go} />}
        {page === 'careers' && <Careers />}
      </main>

      <Footer go={go} />
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </ContactCtx.Provider>
  )
}
