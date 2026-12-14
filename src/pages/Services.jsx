import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import { services } from '../data/site.js'

// Our own photos and product screens only.
const IMG = {
  'custom-software': { src: '/images/svc-software.jpg', alt: 'Software development' },
  'cybersecurity': { src: '/images/svc-cyber.jpg', alt: 'Security monitoring' },
  'network': { src: '/images/project-network-rack.jpg', alt: 'Nexusora engineer configuring a network rack' },
  'data-ai': { src: '/images/excel-studio-accounting.webp', alt: 'Financial dashboard built in Nexusora Excel Studio' },
  'excel': { src: '/images/excel-studio-retail.webp', alt: 'Shop and inventory dashboard built in Nexusora Excel Studio' },
  'hr-consultancy': { src: '/images/svc-hr.jpg', alt: 'Team working session' },
  'sysadmin': { src: '/images/project-computer-lab.jpg', alt: 'Computer lab set up and configured by Nexusora' },
  'it-training': { src: '/images/nexusora-network-lab.jpg', alt: 'Nexusora network lab' },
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
                <div className="svcblock__thumb"><img src={IMG[s.slug].src} alt={IMG[s.slug].alt} loading="lazy" /></div>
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
