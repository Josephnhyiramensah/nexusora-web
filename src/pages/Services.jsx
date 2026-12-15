import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { services, products, whatsappLink } from '../data/site.js'
import { process } from '../data/services.js'
import Words from '../components/Words.jsx'

function ServiceVisual({ s }) {
  if (s.products) {
    return (
      <div className="svcprods">
        {products.map(p => (
          <Link key={p.slug} to={`/products/${p.slug}`} className="svcprods__item">
            <div>
              <div className="svcprods__name">{p.name}</div>
              <div className="svcprods__tag">{p.tag}</div>
            </div>
            <Icon name="arrow" size={18} />
          </Link>
        ))}
      </div>
    )
  }
  if (s.programmes) {
    return (
      <div className="progs">
        {s.programmes.map((g, i) => (
          <div key={i} className="progs__item">
            <div className="progs__len">{g.length}</div>
            <div className="progs__title">{g.title}</div>
            <p>{g.text}</p>
          </div>
        ))}
      </div>
    )
  }
  if (s.image) {
    return <figure className="svcsec__img"><img src={s.image.src} alt={s.image.alt} loading="lazy" style={s.image.position ? { objectPosition: s.image.position } : undefined} /></figure>
  }
  return (
    <div className="svcsec__panel">
      <div className="svcsec__panel-icon"><Icon name={s.icon} size={34} /></div>
      <div className="svcsec__panel-title">{s.name}</div>
      <p>{s.summary}</p>
    </div>
  )
}

export default function Services() {
  return (
    <>
      <PageHeader
        kicker="Services"
        title="IT services for businesses, schools and institutions"
        lead="We build and host software, set up and secure networks and systems, advise on data, Excel and HR, and train teams and individuals. One accountable team from the first visit to ongoing support."
      />

      {/* index */}
      <section className="section--tight svcindex-sec">
        <div className="container svcindex">
          {services.map(s => (
            <a key={s.slug} href={`#${s.slug}`} className="svcindex__item">
              <span className="svcindex__icon"><Icon name={s.icon} size={20} /></span>
              <span>{s.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* each service */}
      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`section svcsec ${i % 2 ? 'services-sec' : ''}`}>
          <div className={`container svcsec__grid ${i % 2 ? 'svcsec__grid--flip' : ''}`}>
            <Reveal className="svcsec__copy">
              <div className="svcsec__head">
                <span className="svcblock__icon"><Icon name={s.icon} size={24} /></span>
                <Words as="h2">{s.name}</Words>
              </div>
              <p className="svcsec__intro">{s.intro}</p>

              <div className="svcsec__lists">
                <div>
                  <div className="svcsec__label">{s.programmes ? 'Subjects' : 'What we do'}</div>
                  <ul className="svcsec__list">{s.offer.map((o, j) => <li key={j}><Icon name="check" size={15} /> {o}</li>)}</ul>
                </div>
                {s.deliver && (
                  <div>
                    <div className="svcsec__label">What you receive</div>
                    <ul className="svcsec__list svcsec__list--get">{s.deliver.map((o, j) => <li key={j}><Icon name="check" size={15} /> {o}</li>)}</ul>
                  </div>
                )}
                {s.audiences && (
                  <div>
                    <div className="svcsec__label">Who we train</div>
                    <ul className="svcsec__list svcsec__list--get">{s.audiences.map((o, j) => <li key={j}><Icon name="check" size={15} /> {o}</li>)}</ul>
                  </div>
                )}
              </div>

              {s.note && <p className="svcsec__note">{s.note}</p>}
              {s.programmes && <p className="svcsec__note">Fees depend on the programme, the number of learners and where the training takes place. Contact us for a quote.</p>}

              <div className="svcsec__actions">
                <Link to={s.programmes ? '/contact?topic=training' : '/contact?topic=quote'} className="btn btn--navy">{s.programmes ? 'Enquire about training' : 'Request a quote'}</Link>
                {s.related
                  ? <Link to={s.related.to} className="textlink">{s.related.label} <Icon name="arrow" size={16} className="arw" /></Link>
                  : <a href={whatsappLink(`Hello Nexusora, I would like to discuss ${s.name}.`)} className="textlink" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> Discuss on WhatsApp</a>}
              </div>
            </Reveal>
            <Reveal delay={100} className="svcsec__visual">
              <ServiceVisual s={s} />
            </Reveal>
          </div>
        </section>
      ))}

      {/* how we work */}
      <section className="section">
        <div className="container">
          <div className="center maxw" style={{ margin: '0 auto 40px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>How we work</span>
            <Words as="h2">From first call to ongoing support</Words>
          </div>
          <ol className="steps">
            {process.map((p, i) => (
              <Reveal as="li" key={i} delay={i * 70} className="steps__item">
                <span className="steps__num">{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <Words as="h2">Tell us what you need.</Words>
            <p>We reply with a written scope, timeline and price.</p>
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
