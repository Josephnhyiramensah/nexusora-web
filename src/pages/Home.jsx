import { Link } from 'react-router-dom'
import Backdrop from '../components/Backdrop.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { products, services, stats, whatsappLink } from '../data/site.js'
import { clients } from '../data/clients.js'
import Words from '../components/Words.jsx'

const STATUS = { live: ['Live', 'status--live'], free: ['Free', 'status--free'], demo: ['By demo', 'status--demo'] }

const REASONS = [
  { icon: 'people', t: 'One accountable team', d: 'Software, networks, security and training from the same people, so nothing falls between suppliers.' },
  { icon: 'shield', t: 'Security by default', d: 'Access control, encrypted connections, backups and audit trails are part of what we build, not extras.' },
  { icon: 'phone', t: 'Easy to reach', d: 'Call or WhatsApp the people who built your system. Offices in Kumasi and Accra.' },
  { icon: 'doc', t: 'Documented and handed over', d: 'Every project ends with documentation, training and a clear support agreement.' },
]

export default function Home() {
  const featured = clients.filter(c => c.image).slice(0, 3)
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <Backdrop />
        <div className="hero__grid" aria-hidden="true" data-parallax="-0.12" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="kicker kicker--light">Kumasi · Accra · Est. 2025</span>
            <h1 aria-label="Where knowledge meets technology."><Words step={70} start={2}>Where knowledge</Words><br /><span className="hero__accent"><Words step={70} start={4}>meets technology.</Words></span></h1>
            <p className="hero__lead">We build and host business software, set up and secure networks and systems, and train organisations and individuals across Africa.</p>
            <div className="hero__actions">
              <Link to="/services" className="btn">Our services</Link>
              <Link to="/products" className="btn btn--on-dark">Our products</Link>
            </div>
            <div className="hero__stats">
              {stats.map((s, i) => (
                <div key={i} className="hero__stat">
                  <div className="hero__stat-val mono-num">{s.value}</div>
                  <div className="hero__stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <aside className="hero__panel" aria-hidden="true" data-parallax="0.12">
            <div className="orbit">
              <span className="orbit__ring orbit__ring--a" /><span className="orbit__ring orbit__ring--b" />
              <div className="orbit__core"><img src="/brand/nexusora-mark-white.svg" alt="" width="72" height="66" /></div>
              <div className="orbit__spin">
                <span className="orbit__node" style={{ '--a': '0deg' }}><i><Icon name="code" size={20} /></i></span>
                <span className="orbit__node" style={{ '--a': '90deg' }}><i><Icon name="server" size={20} /></i></span>
                <span className="orbit__node" style={{ '--a': '180deg' }}><i><Icon name="spark" size={20} /></i></span>
                <span className="orbit__node" style={{ '--a': '270deg' }}><i><Icon name="shield" size={20} /></i></span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- STRIP ---------- */}
      <section className="section--tight strip">
        <div className="container strip__inner">
          <span className="strip__label">One team, the whole stack</span>
          <div className="marquee">
            <div className="marquee__track">
              {[0, 1].map(copy => (
                <ul key={copy} className="marquee__list" aria-hidden={copy === 1 || undefined}>
                  {services.map(s => <li key={s.slug}>{s.name}</li>)}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section services-sec">
        <div className="container">
          <div className="eyrow">
            <div>
              <span className="kicker">Services</span>
              <Words as="h2">What we do for organisations</Words>
            </div>
            <Link to="/services" className="textlink">All services <Icon name="arrow" size={16} className="arw" /></Link>
          </div>
          <div className="svcgrid">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 60}>
                <Link to={`/services#${s.slug}`} className="svccard">
                  <span className="svccard__icon"><Icon name={s.icon} size={22} /></span>
                  <h3>{s.name}</h3>
                  <p className="muted">{s.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="section">
        <div className="container">
          <div className="eyrow">
            <div>
              <span className="kicker">Products</span>
              <Words as="h2">Platforms we build, host and support</Words>
            </div>
            <Link to="/products" className="textlink">All products <Icon name="arrow" size={16} className="arw" /></Link>
          </div>
          <div className="prodgrid">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60} as="article" className="prodcard">
                <div className="prodcard__tagrow">
                  <span className="prodcard__tag">{p.tag}</span>
                  <span className={`status status--sm ${STATUS[p.status][1]}`}>{STATUS[p.status][0]}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="muted">{p.summary}</p>
                <ul className="prodcard__points">
                  {p.points.map((pt, j) => <li key={j}><Icon name="check" size={15} /> {pt}</li>)}
                </ul>
                <Link to={`/products/${p.slug}`} className="textlink">View {p.name.replace('Nexusora ', '').replace('Nexus ', '')} <Icon name="arrow" size={16} className="arw" /></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLIENTS ---------- */}
      <section className="section services-sec">
        <div className="container">
          <div className="eyrow">
            <div>
              <span className="kicker">Clients</span>
              <Words as="h2">Work we have delivered</Words>
            </div>
            <Link to="/clients" className="textlink">All clients <Icon name="arrow" size={16} className="arw" /></Link>
          </div>
          <div className="clientgrid">
            {featured.map((c, i) => (
              <Reveal key={c.slug} delay={i * 70} as="article" className="clientcard2">
                <Link to={`/clients#${c.slug}`} className="clientcard2__shot"><img src={c.image.src} alt={c.image.alt} loading="lazy" /></Link>
                <div className="clientcard2__body">
                  <span className="clientrow__type">{c.type}</span>
                  <h3>{c.name}</h3>
                  <div className="clientcard2__work">{c.work}</div>
                  <p className="muted">{c.sector}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="clientnames">
            {clients.map(c => <span key={c.slug}>{c.name}</span>)}
          </div>
        </div>
      </section>

      {/* ---------- WHY ---------- */}
      <section className="section">
        <div className="container">
          <div className="center maxw" style={{ margin: '0 auto 40px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>Why Nexusora</span>
            <Words as="h2">How we work with you</Words>
          </div>
          <div className="valgrid valgrid--4">
            {REASONS.map((r, i) => (
              <Reveal key={i} delay={i * 60} className="valcard">
                <span className="valcard__icon"><Icon name={r.icon} size={22} /></span>
                <h3>{r.t}</h3>
                <p className="muted">{r.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <div className="container cta__inner">
          <div>
            <Words as="h2">Let us build it with you.</Words>
            <p>Tell us what your business needs. We reply with a written scope, timeline and price.</p>
          </div>
          <div className="cta__actions">
            <Link to="/contact" className="btn">Request a quote</Link>
            <a href={whatsappLink('Hello Nexusora, I would like to discuss a project.')} className="btn btn--on-dark" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={17} /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  )
}
