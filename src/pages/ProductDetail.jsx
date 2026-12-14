import { useParams, Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import { products, company, whatsappLink } from '../data/site.js'
import NotFound from './NotFound.jsx'

export default function ProductDetail() {
  const { slug } = useParams()
  const p = products.find(x => x.slug === slug)
  if (!p) return <NotFound />

  const isBooks = p.slug === 'books'

  return (
    <>
      <PageHeader kicker={p.tag} title={p.name} lead={p.summary}>
        {p.free && <div style={{ marginTop: 14 }}><span className="freepill">Free to use</span></div>}
        <div className="hero__actions" style={{ marginTop: 20 }}>
          {isBooks && <>
            <a href={company.booksRegister} className="btn" target="_blank" rel="noopener noreferrer">Get started free →</a>
            <a href={company.booksUrl} className="btn btn--on-dark" target="_blank" rel="noopener noreferrer">View live app</a>
          </>}
          {p.visitUrl && <>
            <a href={p.visitUrl} className="btn" target="_blank" rel="noopener noreferrer">Open the calculator →</a>
            <Link to="/contact" className="btn btn--on-dark">Talk to us</Link>
          </>}
          {!isBooks && !p.visitUrl && <>
            <Link to="/contact" className="btn">Request a demo</Link>
            <a href={whatsappLink(`Hello Nexusora, I would like a demo of ${p.name}.`)} className="btn btn--on-dark" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </>}
        </div>
      </PageHeader>

      {/* features */}
      <section className="section">
        <div className="container">
          <span className="kicker">Everything in one platform</span>
          <h2 style={{ marginBottom: 28 }}>What {p.name} gives you</h2>
          {isBooks && (
            <div className="bookshots" style={{ maxWidth: 420, margin: '0 auto 34px' }}>
              <img src="/images/books-m1.jpg" alt="Nexusora Books on mobile" loading="lazy" />
              <img src="/images/books-m2.jpg" alt="Nexusora Books dashboard on mobile" loading="lazy" />
            </div>
          )}
          <div className="featgrid">
            {p.features.map((f, i) => (
              <div key={i} className="featitem"><span className="featitem__ic"><Icon name="check" size={16} /></span>{f}</div>
            ))}
          </div>
          {p.users && (
            <div className="usersband">
              <div className="usersband__title">Who uses {p.name}?</div>
              <div className="usersband__list">
                {p.users.map((u, i) => <span key={i} className="usersband__chip">{u}</span>)}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* pricing */}
      {p.tiers && (
        <section className="section services-sec">
          <div className="container">
            <div className="center maxw" style={{ margin: '0 auto 40px' }}>
              <span className="kicker" style={{ justifyContent: 'center' }}>Pricing</span>
              <h2>Simple, transparent GHS pricing</h2>
              <p className="lead" style={{ margin: '0 auto' }}>No hidden conversions. Pay in Ghana Cedis. Cancel anytime.</p>
            </div>
            <div className="pricegrid">
              {p.tiers.map((t, i) => (
                <div key={i} className={`pricecard ${t.badge ? 'pricecard--pop' : ''}`}>
                  {t.badge && <div className="pricecard__badge">{t.badge}</div>}
                  <div className="pricecard__name">{t.name}</div>
                  <div className="pricecard__price">{t.price}</div>
                  <div className="pricecard__desc">{t.desc}</div>
                  <ul className="pricecard__feats">
                    {t.features.map((f, j) => <li key={j}><Icon name="check" size={15} /> {f}</li>)}
                  </ul>
                  <a href={company.booksRegister} className={`btn ${t.badge ? '' : 'btn--ghost'}`} target="_blank" rel="noopener noreferrer" style={{ width: '100%' }}>
                    {t.price === 'Custom' ? 'Contact sales' : 'Get started'}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="cta">
        <div className="container cta__inner">
          <div><h2>See {p.name} on your own data.</h2><p>Book a short walkthrough and we’ll show you exactly how it fits your workflow.</p></div>
          <div className="cta__actions">
            <Link to="/contact" className="btn">Request a demo</Link>
            <a href={`mailto:${company.email}`} className="btn btn--on-dark">{company.email}</a>
          </div>
        </div>
      </section>
    </>
  )
}
