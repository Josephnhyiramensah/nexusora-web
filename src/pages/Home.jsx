import { Link } from 'react-router-dom'
import { products, services, stats, company } from '../data/site.js'
import { Icon } from '../components/Icons.jsx'
import Backdrop from '../components/Backdrop.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Home() {
  const books = products.find(p => p.slug === 'books')
  const nge = products.find(p => p.slug === 'gold-engine')
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <Backdrop />
        <div className="hero__grid" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="kicker kicker--light">Kumasi, Ghana · Est. 2025</span>
            <h1>Where knowledge<br /><span className="hero__accent">meets technology.</span></h1>
            <p className="hero__lead">
              A premier multi-service IT firm — building cutting-edge software,
              training tomorrow’s tech talent, and driving digital transformation for businesses across Africa.
            </p>
            <div className="hero__actions">
              <Link to="/services" className="btn">Explore our services</Link>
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
          <aside className="hero__panel" aria-hidden="true">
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

      {/* ---------- CAPABILITY STRIP ---------- */}
      <section className="section--tight strip">
        <div className="container strip__inner">
          <span className="strip__label">One firm, the whole stack</span>
          <ul className="strip__items">
            <li>Custom software</li><li>Cybersecurity</li><li>Networks</li>
            <li>Data &amp; AI</li><li>IT training</li><li>Consulting</li>
          </ul>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="section" id="products">
        <div className="container">
          <div className="eyrow" style={{ marginBottom: 40 }}>
            <div>
              <span className="kicker">Platforms</span>
              <h2>Software your organisation runs on</h2>
            </div>
            <p className="lead" style={{ marginBottom: 0 }}>
              Subscription platforms built, hosted and supported by Nexusora — ready to use, priced to grow with you.
            </p>
          </div>
          <div className="prodgrid">
            {products.map((p, i) => (
              <article key={p.slug} className={`prodcard ${i === 0 ? 'prodcard--feature' : ''}`}>
                <div className="prodcard__tagrow">
                  <span className="prodcard__tag">{p.tag}</span>
                  <span className={`status status--sm status--${p.status}`}>{{ live: 'Live', free: 'Free', demo: 'By demo' }[p.status]}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="muted">{p.summary}</p>
                <ul className="prodcard__points">
                  {p.points.map((pt, j) => <li key={j}><Icon name="check" size={16} /> {pt}</li>)}
                </ul>
                <Link to={`/products/${p.slug}`} className="textlink">Learn more <Icon name="arrow" size={16} className="arw" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BOOKS SPOTLIGHT ---------- */}
      <section className="section spotlight">
        <div className="container spotlight__inner">
          <Reveal className="spotlight__copy">
            <span className="kicker kicker--light">Accounting platform</span>
            <h2>{books.name}</h2>
            <p className="spotlight__lead">{books.lead}</p>
            <ul className="spotlight__feats">
              {books.groups.flatMap(g => g.items).slice(0, 8).map((f, i) => <li key={i}><Icon name="check" size={16} /> {f}</li>)}
            </ul>
            <div className="hero__actions">
              <a href={books.primary.href} className="btn" target="_blank" rel="noopener noreferrer">Start free trial</a>
              <Link to="/products/books" className="btn btn--on-dark">See all features</Link>
            </div>
          </Reveal>
          <Reveal as="aside" className="spotlight__panel" delay={120}>
            <div className="spotlight__badge"><span className="livedot livedot--bright">● Live</span> at nexusorabooks.com</div>
            <div className="spotlight__users">
              <div className="spotlight__users-title">Plans</div>
              {books.pricing.plans.map((t, i) => <div key={i} className="spotlight__user"><Icon name="check" size={14} /> {t.name}: {t.price} {t.period}</div>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- NEXUS GOLD ENGINE ---------- */}
      <section className="section--tight nge">
        <div className="container nge__inner">
          <Reveal>
            <div className="nge__tag"><span className="nge__free">Free tool</span> <span className="livedot livedot--bright">● Live</span></div>
            <h2>{nge.name}</h2>
            <p>{nge.summary}</p>
            <ul className="nge__feats">
              {nge.points.map((pt, i) => <li key={i}><Icon name="check" size={15} /> {pt}</li>)}
            </ul>
            <div className="hero__actions">
              <a href={nge.visitUrl} className="btn" target="_blank" rel="noopener noreferrer">Open the calculator →</a>
              <Link to="/products/gold-engine" className="btn btn--on-dark">Learn more</Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="nge__emblem">
            <div className="nge__coin"><Icon name="spark" size={40} /></div>
            <div className="nge__url">nge.nexusorabooks.com</div>
          </Reveal>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section services-sec">
        <div className="container">
          <div className="center maxw" style={{ margin: '0 auto 48px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>Six specialised divisions</span>
            <h2>One firm. Everything you need.</h2>
            <p className="lead" style={{ margin: '0 auto' }}>From a single build to your entire infrastructure — delivered, maintained and taught by one accountable team.</p>
          </div>
          <div className="svcgrid">
            {services.map(s => (
              <Link key={s.slug} to={`/services#${s.slug}`} className="svccard">
                <span className="svccard__icon"><Icon name={s.icon} size={22} /></span>
                <h3>{s.name}</h3>
                <p className="muted">{s.summary}</p>
                <span className="svccard__more">Details <Icon name="arrow" size={15} className="arw" /></span>
              </Link>
            ))}
            <div className="svccard svccard--cta">
              <h3>Not sure where to start?</h3>
              <p className="muted">Tell us the problem — we’ll scope the right mix of software and support.</p>
              <Link to="/contact" className="btn btn--navy">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Let’s build what’s next for your organisation.</h2>
            <p>Transparent GHS pricing. We respond within one business day.</p>
          </div>
          <div className="cta__actions">
            <Link to="/contact" className="btn">Request a quote</Link>
            <a href={`mailto:${company.email}`} className="btn btn--on-dark">{company.email}</a>
          </div>
        </div>
      </section>
    </>
  )
}
