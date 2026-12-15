import { useParams, Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { products, whatsappLink } from '../data/site.js'
import NotFound from './NotFound.jsx'
import Words from '../components/Words.jsx'

const STATUS = {
  live: { label: 'Live', cls: 'status--live' },
  free: { label: 'Free to use', cls: 'status--free' },
  demo: { label: 'Available by demo', cls: 'status--demo' },
}

// One button: internal route, external site or WhatsApp chat.
function Action({ a, className }) {
  if (!a) return null
  if (a.whatsapp) {
    return <a href={whatsappLink(a.whatsapp)} className={className} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={17} /> {a.label}</a>
  }
  if (a.external) {
    return <a href={a.href} className={className} target="_blank" rel="noopener noreferrer">{a.label}</a>
  }
  return <Link to={a.href} className={className}>{a.label}</Link>
}

export default function ProductDetail() {
  const { slug } = useParams()
  const p = products.find(x => x.slug === slug)
  if (!p) return <NotFound />

  const status = STATUS[p.status]
  const others = products.filter(x => x.slug !== p.slug)
  const phone = p.screens?.[0]?.kind === 'phone'

  return (
    <>
      <PageHeader kicker={p.tag} title={p.name} lead={p.lead}>
        <div className="pstatus">
          <span className={`status ${status.cls}`}>{status.label}</span>
          {p.urlLabel && <a href={p.url} className="pstatus__url" target="_blank" rel="noopener noreferrer">{p.urlLabel}</a>}
        </div>
        <div className="hero__actions">
          <Action a={p.primary} className="btn" />
          <Action a={p.secondary} className="btn btn--on-dark" />
        </div>
      </PageHeader>

      {/* overview */}
      <section className="section">
        <div className={`container povw ${phone ? 'povw--phone' : ''} `}>
          <Reveal className="povw__copy">
            <span className="kicker">Overview</span>
            <Words as="h2">{p.overview.title}</Words>
            {p.overview.text.map((t, i) => <p key={i} className="povw__p">{t}</p>)}
            {p.screens && (
              <ul className="povw__facts">
                {p.overview.facts.map((f, i) => <li key={i}><Icon name="check" size={16} /> {f}</li>)}
              </ul>
            )}
          </Reveal>
          {!p.screens && (
            <Reveal delay={120} as="aside" className="glance">
              <div className="glance__title">At a glance</div>
              <ul>{p.overview.facts.map((f, i) => <li key={i}><Icon name="check" size={17} /> {f}</li>)}</ul>
              <Action a={p.primary} className="btn glance__btn" />
            </Reveal>
          )}
          {p.screens && (
            <Reveal delay={120} className={`pshots pshots--${p.screens[0].kind} ${p.screens.length > 1 ? 'pshots--stack' : ''}`}>
              {p.screens.map((s, i) => (
                <figure key={i} className="pshots__item"><img src={s.src} alt={s.alt} loading={i ? 'lazy' : 'eager'} /></figure>
              ))}
            </Reveal>
          )}
        </div>
      </section>

      {/* catalogue (Excel Studio) */}
      {p.catalogue && (
        <section className="section services-sec">
          <div className="container">
            <div className="eyrow" style={{ marginBottom: 32 }}>
              <div>
                <span className="kicker">Catalogue</span>
                <Words as="h2">{p.catalogue.title}</Words>
              </div>
              <p className="lead" style={{ marginBottom: 0 }}>{p.catalogue.note}</p>
            </div>
            <div className="catgrid">
              {p.catalogue.items.map((it, i) => (
                <div key={i} className="catitem">
                  <div>
                    <div className="catitem__name">{it.name}</div>
                    <div className="catitem__desc">{it.desc}</div>
                  </div>
                  <div className="catitem__price">{it.price}</div>
                </div>
              ))}
            </div>
            <div className="catextras">
              {p.catalogue.extras.map((it, i) => (
                <div key={i} className="catextra">
                  <div>
                    <div className="catitem__name">{it.name}</div>
                    <div className="catitem__desc">{it.desc}</div>
                  </div>
                  <div className="catitem__price">{it.price}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* capabilities */}
      <section className={`section ${p.catalogue ? '' : 'services-sec'}`}>
        <div className="container">
          <div className="center maxw" style={{ margin: '0 auto 36px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>Features</span>
            <Words as="h2">What {p.name} does</Words>
          </div>
          <div className={`capgrid capgrid--${Math.min(p.groups.length, 4)}`}>
            {p.groups.map((g, i) => (
              <Reveal key={i} delay={i * 60} className="capcard">
                <div className="capcard__icon"><Icon name={g.icon} size={22} /></div>
                <h3>{g.heading}</h3>
                <ul>{g.items.map((it, j) => <li key={j}><Icon name="check" size={15} /> {it}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* pricing */}
      {p.pricing && (
        <section className={`section ${p.catalogue ? 'services-sec' : ''}`}>
          <div className="container">
            <div className="center maxw" style={{ margin: '0 auto 40px' }}>
              <span className="kicker" style={{ justifyContent: 'center' }}>Pricing</span>
              <Words as="h2">{p.pricing.title}</Words>
              <p className="lead" style={{ margin: '0 auto' }}>{p.pricing.note}</p>
            </div>
            <div className={`pricegrid pricegrid--${p.pricing.plans.length}`}>
              {p.pricing.plans.map((t, i) => (
                <div key={i} className={`pricecard ${t.badge ? 'pricecard--pop' : ''}`}>
                  {t.badge && <div className="pricecard__badge">{t.badge}</div>}
                  <div className="pricecard__name">{t.name}</div>
                  <div className="pricecard__price">{t.price}</div>
                  <div className="pricecard__desc">{t.period}</div>
                  <ul className="pricecard__feats">
                    {t.items.map((f, j) => <li key={j}><Icon name="check" size={15} /> {f}</li>)}
                  </ul>
                  <Action a={t.cta} className={`btn ${t.badge ? '' : 'btn--ghost'} pricecard__btn`} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {p.pricingNote && (
        <section className="section--tight">
          <div className="container">
            <div className="pnote">
              <Icon name="chart" size={22} />
              <p>{p.pricingNote}</p>
              <Action a={p.primary} className="btn btn--navy" />
            </div>
          </div>
        </section>
      )}

      {/* audience */}
      <section className="section--tight">
        <div className="container">
          <div className="audience">
            <div className="audience__title">Who it is for</div>
            <div className="audience__list">
              {p.audience.map((u, i) => <span key={i} className="audience__chip">{u}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* other products */}
      <section className="section services-sec">
        <div className="container">
          <span className="kicker">More from Nexusora</span>
          <Words as="h2" style={{ marginBottom: 26 }}>Our other platforms</Words>
          <div className="prodgrid prodgrid--3">
            {others.map(o => (
              <article key={o.slug} className="prodcard">
                <div className="prodcard__tagrow">
                  <span className="prodcard__tag">{o.tag}</span>
                  <span className={`status status--sm ${STATUS[o.status].cls}`}>{STATUS[o.status].label}</span>
                </div>
                <h3>{o.name}</h3>
                <p className="muted">{o.summary}</p>
                <Link to={`/products/${o.slug}`} className="textlink">View {o.name.replace('Nexusora ', '')} <Icon name="arrow" size={16} className="arw" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <Words as="h2">{p.status === 'demo' ? `See ${p.name} on your own structure.` : `Questions about ${p.name}?`}</Words>
            <p>{p.status === 'demo' ? 'Book a guided demo and we will set it up around your branches, departments and pay.' : 'Call or WhatsApp us, or send a message and we will get back to you.'}</p>
          </div>
          <div className="cta__actions">
            <Link to={`/contact?topic=${p.status === 'demo' ? 'demo' : 'support'}&product=${p.slug}`} className="btn">{p.status === 'demo' ? 'Request a demo' : 'Contact us'}</Link>
            <a href={whatsappLink(`Hello Nexusora, I have a question about ${p.name}.`)} className="btn btn--on-dark" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={17} /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  )
}
