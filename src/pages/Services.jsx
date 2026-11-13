import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import { services } from '../data/site.js'

const IMG = {
  'custom-software': './images/svc-software.jpg',
  'cybersecurity': './images/svc-cyber.jpg',
  'network': './images/svc-network.jpg',
  'data-ai': './images/svc-data.jpg',
  'excel': './images/svc-excel.jpg',
  'hr-consultancy': './images/svc-hr.jpg',
  'sysadmin': './images/svc-sysadmin.jpg',
  'it-training': './images/svc-training.jpg',
}

export default function Services() {
  return (
    <>
      <PageHeader kicker="Six specialised divisions" title="Everything your IT needs, under one roof" lead="One firm, six divisions. Pick one, or let us run the lot — every engagement is delivered by one accountable Nexusora team." />
      <section className="section">
        <div className="container">
          <div className="svcdetail">
            {services.map((s, i) => (
              <article key={s.slug} id={s.slug} className="svcblock">
                <div className="svcblock__head">
                  <span className="svcblock__icon"><Icon name={s.icon} size={24} /></span>
                  <div>
                    <h2>{s.name}</h2>
                    <p className="muted">{s.summary}</p>
                    <Link to="/contact" className="textlink">Enquire about this <Icon name="arrow" size={16} className="arw" /></Link>
                  </div>
                </div>
                <div className="svcblock__incl">
                  <div className="svcblock__incl-title">What’s included</div>
                  <ul>
                    {s.bullets.map((b, j) => <li key={j}><Icon name="check" size={15} /> {b}</li>)}
                  </ul>
                </div>
                <div className="svcblock__thumb"><img src={IMG[s.slug]} alt={s.name} loading="lazy" /></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="container cta__inner">
          <div><h2>Get a quote for your project.</h2><p>Transparent GHS pricing. Response within one business day.</p></div>
          <div className="cta__actions"><Link to="/contact" className="btn">Request a quote</Link></div>
        </div>
      </section>
    </>
  )
}
