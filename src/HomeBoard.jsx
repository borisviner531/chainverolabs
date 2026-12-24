import { useEffect, useState } from 'react'
import { SERVICE_LIST } from './data.js'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Rotating showcase with a persistent KPI dashboard row ---------- */
const SLIDES = [
  { icon: 'fa-project-diagram', tag: 'Blockchain engineering', title: 'Build on the right chain, the right way', text: 'Custom chains, rollups and smart contracts, designed and delivered end to end.' },
  { icon: 'fa-robot', tag: 'AI agents', title: 'Agents that work while you sleep', text: 'Support, operations and reporting handled by AI agents connected to your tools.' },
  { icon: 'fa-link', tag: 'AI and blockchain', title: 'Smart systems you can verify', text: 'Tamper-proof audit trails for every AI decision and business record.' },
  { icon: 'fa-satellite-dish', tag: 'Run and monitor', title: 'We keep it running, 24/7', text: 'Managed infrastructure, monitoring and incident response after launch.' },
]
const KPIS = [
  ['140+', 'Satisfied teams', 'fa-handshake'],
  ['98%', 'Project success rate', 'fa-bullseye'],
  ['24/7', 'Support coverage', 'fa-headset'],
]

export function Showcase({ go }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || reduceMotion()) return
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 5000)
    return () => clearInterval(t)
  }, [paused])
  const s = SLIDES[i]
  return (
    <section className="container home-section kz-showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="kz-board">
        <div className="kz-slide" key={i} aria-live="polite">
          <span className="kz-icon">
            <i className={`fas ${s.icon}`} />
          </span>
          <div className="kz-tag">{s.tag}</div>
          <h2>{s.title}</h2>
          <p>{s.text}</p>
          <a className="btn btn-primary" href="#" onClick={(e) => { e.preventDefault(); go && go('services') }}>
            <i className="fas fa-cube" /> See our services
          </a>
        </div>
        <div className="kz-side">
          <div className="kz-tabs" role="tablist" aria-label="Capabilities">
            {SLIDES.map((x, k) => (
              <button key={x.tag} type="button" role="tab" aria-selected={k === i} className={k === i ? 'active' : ''} onClick={() => setI(k)}>
                <i className={`fas ${x.icon}`} /> {x.tag}
              </button>
            ))}
          </div>
          <div className="kz-bar" aria-hidden="true">
            <span key={`${i}-${paused}`} className={paused ? 'paused' : ''} />
          </div>
        </div>
      </div>
      <div className="kz-kpis">
        {KPIS.map(([n, l, icon]) => (
          <div key={l} className="kz-kpi">
            <i className={`fas ${icon}`} />
            <strong>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Services grid ---------- */
export function Services({ go }) {
  return (
    <section className="container home-section">
      <div className="section-header">
        <div className="section-tag">// Services</div>
        <h2 className="section-title">
          Blockchain and AI, <span className="gradient-text">built to work together</span>
        </h2>
      </div>
      <div className="kz-services">
        {SERVICE_LIST.map((s) => (
          <a key={s.title} className="kz-service" href="#" onClick={(e) => { e.preventDefault(); go && go('services') }}>
            <span className="kz-icon sm">
              <i className={`fas ${s.icon}`} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <em>{s.stat}</em>
            <span className="kz-more">
              View details <i className="fas fa-arrow-right" />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ---------- Case studies with filter tabs ---------- */
const CASE_TABS = ['All', 'DeFi', 'Gaming', 'Infrastructure', 'Enterprise']
const CASES = [
  { cat: 'DeFi', title: 'Cross-chain lending platform', tags: ['#Solidity', '#Bridge', '#Risk AI'], metric: '$180M', label: 'TVL in 90 days' },
  { cat: 'Gaming', title: 'Gasless game economy with an AI game master', tags: ['#Rollup', '#LLM', '#Unity'], metric: '1.2M', label: 'active players' },
  { cat: 'Infrastructure', title: 'Managed node network', tags: ['#Nodes', '#Monitoring'], metric: '99.99%', label: 'uptime' },
  { cat: 'Enterprise', title: 'Supply-chain ledger with AI document reading', tags: ['#Permissioned', '#OCR', '#Audit'], metric: '-62%', label: 'reconciliation time' },
  { cat: 'DeFi', title: 'Real-time payments and fraud scoring', tags: ['#Stablecoin', '#ML', '#Compliance'], metric: '0.3s', label: 'settlement' },
  { cat: 'Enterprise', title: 'Customer support AI agent', tags: ['#LLM', '#RAG', '#Handover'], metric: '70%', label: 'requests automated' },
]
export function Cases() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? CASES : CASES.filter((c) => c.cat === tab)
  return (
    <section className="container home-section">
      <div className="section-header">
        <div className="section-tag">// Case studies</div>
        <h2 className="section-title">
          Work we are <span className="gradient-text">proud of</span>
        </h2>
      </div>
      <div className="kz-filters" role="tablist" aria-label="Filter case studies">
        {CASE_TABS.map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="kz-cases">
        {list.map((c) => (
          <article key={c.title} className="kz-case">
            <div className="kz-case-metric">
              <strong className="gradient-text">{c.metric}</strong>
              <span>{c.label}</span>
            </div>
            <div className="kz-case-cat">{c.cat}</div>
            <h3>{c.title}</h3>
            <div className="kz-pills">
              {c.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Why us: company stats + certifications ---------- */
const WHY = [
  ['300+', 'Projects delivered'],
  ['140+', 'Clients worldwide'],
  ['80+', 'Engineers and specialists'],
]
const BADGES = [
  ['fa-shield-alt', 'ISO 27001'],
  ['fa-award', 'ISO 9001'],
  ['fa-lock', 'SOC 2 Type II'],
  ['fa-check-double', 'ISTQB Partner'],
  ['fa-cloud', 'AWS Advanced Partner'],
  ['fa-user-shield', 'Privacy certified'],
]
export function WhyUs() {
  return (
    <section className="container home-section">
      <div className="kz-why">
        <div className="kz-why-copy">
          <div className="section-tag">// Why Chainvero</div>
          <h2 className="section-title">
            Built for teams that cannot afford <span className="gradient-text">to get it wrong</span>
          </h2>
          <p>World-class engineering, clear communication and security you can verify, so your launch goes smoothly.</p>
        </div>
        <div className="kz-why-stats">
          {WHY.map(([n, l]) => (
            <div key={l}>
              <strong className="gradient-text">{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="kz-badges">
        {BADGES.map(([icon, label]) => (
          <div key={label} className="kz-badge">
            <i className={`fas ${icon}`} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Next steps ---------- */
const STEPS = [
  ['01', 'Book an intro call', 'A free 30-minute call to hear your idea, goals and timeline.'],
  ['02', 'Sign an NDA, share scope', 'We protect your idea, then run a short workshop to define requirements.'],
  ['03', 'Receive a proposal', 'A clear plan, team and timeline.'],
  ['04', 'Kick off', 'Your team starts building within weeks.'],
]
export function NextSteps() {
  return (
    <section className="container home-section">
      <div className="section-header">
        <div className="section-tag">// Next steps</div>
        <h2 className="section-title">
          From first call to <span className="gradient-text">kick-off</span>
        </h2>
      </div>
      <div className="kz-steps">
        {STEPS.map(([n, t, d]) => (
          <div key={n} className="kz-step">
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
