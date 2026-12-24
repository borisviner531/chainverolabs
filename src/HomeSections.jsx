import { useState } from 'react'
import {
  HOW,
  PRODUCTS,
  USE_CASES,
  COMPARE_HEAD,
  COMPARE_ROWS,
  ROADMAP,
  CLIENTS,
  NEWS,
  FAQ,
} from './data.js'

function Head({ tag, children }) {
  return (
    <div className="section-header">
      <div className="section-tag">{tag}</div>
      <h2 className="section-title">{children}</h2>
    </div>
  )
}

const noop = (e) => e.preventDefault()

export function HowItWorks() {
  return (
    <section className="container home-section">
      <Head tag="// How we work">
        From idea to live product in <span className="gradient-text">four steps</span>
      </Head>
      <div className="how-grid">
        {HOW.map(([n, icon, title, text]) => (
          <div key={n} className="how-card">
            <span className="how-n">{n}</span>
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

export function Ecosystem() {
  return (
    <section className="container home-section">
      <Head tag="// Our toolkit">
        Proven building blocks, <span className="gradient-text">ready to customise</span>
      </Head>
      <div className="features-grid products">
        {PRODUCTS.map(([icon, title, text]) => (
          <div key={title} className="feature-card">
            <div className="feature-icon">
              <i className={`fas ${icon}`} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <a href="#" className="learn-more" onClick={noop}>
              Learn more <i className="fas fa-arrow-right" />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export function UseCases() {
  const [key, setKey] = useState(USE_CASES[0].key)
  const u = USE_CASES.find((x) => x.key === key)
  return (
    <section className="container home-section">
      <Head tag="// Use cases">
        Built for what you are <span className="gradient-text">building</span>
      </Head>
      <div className="uc-tabs" role="tablist">
        {USE_CASES.map((x) => (
          <button
            key={x.key}
            type="button"
            role="tab"
            aria-selected={key === x.key}
            className={key === x.key ? 'active' : ''}
            onClick={() => setKey(x.key)}
          >
            <i className={`fas ${x.icon}`} /> {x.label}
          </button>
        ))}
      </div>
      <div className="uc-panel" role="tabpanel" key={u.key}>
        <div className="uc-text">
          <h3>{u.title}</h3>
          <p>{u.text}</p>
          <ul>
            {u.points.map((pt) => (
              <li key={pt}>
                <i className="fas fa-check-circle" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="uc-metric">
          <i className={`fas ${u.icon}`} />
          <strong className="gradient-text">{u.metric}</strong>
          <span>{u.metricLabel}</span>
        </div>
      </div>
    </section>
  )
}

export function Compare() {
  return (
    <section className="container home-section">
      <Head tag="// Why an agency">
        Faster to start, <span className="gradient-text">easier to trust</span>
      </Head>
      <div className="compare-wrap">
        <table className="compare">
          <thead>
            <tr>
              {COMPARE_HEAD.map((h, i) => (
                <th key={i} className={i === 1 ? 'us' : ''}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row) => (
              <tr key={row[0]}>
                {row.map((c, i) => (
                  <td key={i} className={i === 1 ? 'us' : ''}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="footnote">Illustrative comparison. Actual results vary by project.</p>
    </section>
  )
}

export function Roadmap() {
  return (
    <section className="container home-section">
      <Head tag="// Roadmap">
        Where we are, <span className="gradient-text">where we are going</span>
      </Head>
      <ol className="roadmap">
        {ROADMAP.map((r) => (
          <li key={r.title} className={`rm ${r.status}`}>
            <span className="rm-dot">{r.status === 'done' && <i className="fas fa-check" />}</span>
            <span className="rm-when">{r.when}</span>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
            {r.status === 'active' && <span className="rm-badge">In progress</span>}
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Partners() {
  const row = [...CLIENTS, ...CLIENTS]
  return (
    <section className="partners home-section-lite" aria-label="Teams building on Chainvero">
      <p className="partners-title">Trusted by 140+ teams across finance, gaming, logistics and health</p>
      <div className="marquee">
        <div className="marquee-track">
          {row.map(([icon, name], i) => (
            <span key={name + i} className="marquee-item" aria-hidden={i >= CLIENTS.length}>
              <i className={`fas ${icon}`} /> {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function News() {
  return (
    <section className="container home-section">
      <Head tag="// Latest news">
        From the <span className="gradient-text">Chainvero blog</span>
      </Head>
      <div className="features-grid">
        {NEWS.map((n) => (
          <article key={n.title} className="feature-card news-card">
            <div className="news-meta">
              <span className="news-tag">{n.tag}</span>
              <span>{n.date}</span>
            </div>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
            <a href="#" className="learn-more" onClick={noop}>
              Read more <i className="fas fa-arrow-right" />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="container home-section faq">
      <Head tag="// FAQ">
        Questions, <span className="gradient-text">answered</span>
      </Head>
      <div className="faq-list">
        {FAQ.map(([q, a], i) => (
          <div key={q} className={`faq-item ${open === i ? 'open' : ''}`}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{q}</span>
              <i className="fas fa-plus" />
            </button>
            <div className="faq-a">
              <p>{a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
