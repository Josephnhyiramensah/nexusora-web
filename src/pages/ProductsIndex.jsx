import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { products } from '../data/site.js'
import Words from '../components/Words.jsx'

const STATUS = {
  live: { label: 'Live', cls: 'status--live' },
  free: { label: 'Free to use', cls: 'status--free' },
  demo: { label: 'Available by demo', cls: 'status--demo' },
}

export default function ProductsIndex() {
  return (
    <>
      <PageHeader
        kicker="Products"
        title="Platforms we build, host and support"
        lead="Accounting, HR and payroll, Excel business apps and a free gold calculator. We run the servers, security and updates, so your team only has to use them."
      />
      <section className="section">
        <div className="container prodlist">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60} as="article" className="prodrow">
              <div className="prodrow__copy">
                <div className="prodcard__tagrow">
                  <span className="prodcard__tag">{p.tag}</span>
                  <span className={`status status--sm ${STATUS[p.status].cls}`}>{STATUS[p.status].label}</span>
                </div>
                <Words as="h2">{p.name}</Words>
                <p className="muted">{p.summary}</p>
                <ul className="prodcard__points prodrow__points">
                  {p.points.map((pt, j) => <li key={j}><Icon name="check" size={16} /> {pt}</li>)}
                </ul>
                <div className="prodrow__actions">
                  <Link to={`/products/${p.slug}`} className="btn btn--navy">View {p.name.replace('Nexusora ', '').replace('Nexus ', '')}</Link>
                  {p.url && <a href={p.url} className="textlink" target="_blank" rel="noopener noreferrer">{p.urlLabel} <Icon name="arrow" size={16} className="arw" /></a>}
                  {!p.url && <Link to="/contact" className="textlink">Request a demo <Icon name="arrow" size={16} className="arw" /></Link>}
                </div>
              </div>
              <div className={`prodrow__media ${p.screens ? `prodrow__media--${p.screens[0].kind}` : 'prodrow__media--none'}`}>
                {p.screens
                  ? <img src={p.screens[0].src} alt={p.screens[0].alt} loading="lazy" />
                  : <div className="prodrow__icons">{p.groups.slice(0, 4).map((g, j) => <div key={j} className="prodrow__icon"><Icon name={g.icon} size={26} /><span>{g.heading}</span></div>)}</div>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="cta">
        <div className="container cta__inner">
          <div><Words as="h2">Not sure which platform fits?</Words><p>Tell us how your business runs and we will recommend the right one, or build what you need.</p></div>
          <div className="cta__actions">
            <Link to="/contact" className="btn">Talk to us</Link>
            <Link to="/services" className="btn btn--on-dark">Our services</Link>
          </div>
        </div>
      </section>
    </>
  )
}
