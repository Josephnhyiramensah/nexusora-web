import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { leaders } from '../data/site.js'
import Words from '../components/Words.jsx'

export default function Leadership() {
  return (
    <>
      <PageHeader
        kicker="Company"
        title="Leadership"
        lead="The people responsible for Nexusora’s products, engineering, operations and the clients we serve."
      />
      <section className="section">
        <div className="container leadgrid2">
          {leaders.map((l, i) => (
            <Reveal key={i} delay={i * 80} as="article" className={`leadcard2 ${l.photo ? 'leadcard2--photo' : ''}`}>
              {l.photo && <img className="leadcard2__photo" src={l.photo} alt={l.name} />}
              <div className="leadcard2__role">{l.role}</div>
              <Words as="h2">{l.name}</Words>
              <p>{l.bio}</p>
              {l.bio2 && <p className="muted">{l.bio2}</p>}
              <div className="leadcard2__exp-title">Areas of expertise</div>
              <ul className="leadcard2__exp">
                {l.expertise.map((e, j) => <li key={j}><Icon name="check" size={15} /> {e}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="cta">
        <div className="container cta__inner">
          <div><Words as="h2">Talk to our team.</Words><p>Call, WhatsApp or send us a message and the right person will get back to you.</p></div>
          <div className="cta__actions"><Link to="/contact" className="btn">Contact us</Link></div>
        </div>
      </section>
    </>
  )
}
