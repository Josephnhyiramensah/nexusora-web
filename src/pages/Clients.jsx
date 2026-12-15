import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { clients } from '../data/clients.js'
import Words from '../components/Words.jsx'

export default function Clients() {
  return (
    <>
      <PageHeader
        kicker="Clients"
        title="Work we have delivered"
        lead="Business software and websites we have built for companies in Ghana, from gold refining to construction, trading and retail."
      />
      <section className="section">
        <div className="container clientlist">
          {clients.map((c, i) => (
            <Reveal key={c.slug} as="article" id={c.slug} className={`clientrow ${c.image ? '' : 'clientrow--noimg'}`}>
              <div className="clientrow__copy">
                <div className="clientrow__meta">
                  <span className="clientrow__type">{c.type}</span>
                  <span className="clientrow__sector">{c.sector}</span>
                </div>
                <h2>{c.name}{c.short && <span className="clientrow__short"> ({c.short})</span>}</h2>
                <div className="clientrow__work">{c.work}</div>
                <p className="muted">{c.summary}</p>
                <ul className="clientrow__points">
                  {c.points.map((p, j) => <li key={j}><Icon name="check" size={15} /> {p}</li>)}
                </ul>
                <div className="clientrow__foot">
                  <span className="clientrow__place"><Icon name="pin" size={15} /> {c.place}</span>
                  {c.url && <a href={c.url} className="textlink" target="_blank" rel="noopener noreferrer">{c.urlLabel} <Icon name="arrow" size={16} className="arw" /></a>}
                </div>
              </div>
              {c.image && (
                <figure className="clientrow__shot">
                  <div className="clientrow__bar"><span /><span /><span /></div>
                  <img src={c.image.src} alt={c.image.alt} loading={i ? 'lazy' : 'eager'} />
                  {c.caption && <figcaption>{c.caption}</figcaption>}
                </figure>
              )}
            </Reveal>
          ))}
        </div>
      </section>
      <section className="cta">
        <div className="container cta__inner">
          <div><Words as="h2">Have a project in mind?</Words><p>Tell us what your business needs and we will reply with a scope, timeline and price.</p></div>
          <div className="cta__actions">
            <Link to="/contact" className="btn">Request a quote</Link>
            <Link to="/services" className="btn btn--on-dark">Our services</Link>
          </div>
        </div>
      </section>
    </>
  )
}
