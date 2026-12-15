import { Link } from 'react-router-dom'
import { company, products, services, whatsappLink } from '../data/site.js'
import { Icon } from './Icons.jsx'
import Logo from './Logo.jsx'
import { MailTo } from './EmailLink.jsx'
import { legalPages } from '../data/legal.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__blurb">{company.blurb}</p>
            <div className="footer__lines">
              <div className="footer__lines-label"><Icon name="phone" size={18} /> Call / WhatsApp</div>
              {company.lines.map(l => (
                <div key={l.local} className="footer__line">
                  <a href={`tel:${l.intl}`}>{l.local}</a>
                  <a href={whatsappLink('', l.wa)} className="footer__wa" target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${l.local}`}><Icon name="whatsapp" size={17} /></a>
                </div>
              ))}
            </div>
            <MailTo address={company.email} className="footer__contact"><Icon name="mail" size={18} /> {company.email}</MailTo>
          </div>

          <div className="footer__cols">
            <FCol title="Products" links={products.map(p => ({ label: p.name, to: `/products/${p.slug}` })).concat([{ label: 'All products', to: '/products' }])} />
            <FCol title="Services" links={services.map(s => ({ label: s.name, to: `/services#${s.slug}` }))} />
            <FCol title="Company" links={[
              { label: 'About us', to: '/company/about' },
              { label: 'Leadership', to: '/company/leadership' },
              { label: 'Clients', to: '/clients' },
              { label: 'Contact us', to: '/contact' },
            ]} />
          </div>
        </div>

        <div className="footer__offices">
          {company.offices.map((o, i) => (
            <div key={i} className="footer__office">
              <Icon name="pin" size={18} />
              <div>
                <div className="footer__office-tag">{o.tag}</div>
                <div className="footer__office-city">{o.city}</div>
                <div className="footer__office-area">{o.area}</div>
              </div>
            </div>
          ))}
          <div className="footer__office">
            <Icon name="clock" size={18} />
            <div>
              <div className="footer__office-tag">Opening hours</div>
              <div className="footer__office-city">{company.hours.split(',')[0]}</div>
              <div className="footer__office-area">{company.hours.split(',')[1]?.trim()}</div>
            </div>
          </div>
        </div>

        <div className="footer__bar">
          <span suppressHydrationWarning>© {year} {company.name}. All rights reserved.</span>
          <nav className="footer__legal" aria-label="Legal">
            {legalPages.map(l => <Link key={l.path} to={l.path}>{l.title}</Link>)}
          </nav>
          <span className="footer__tag">{company.tagline}</span>
        </div>
      </div>
    </footer>
  )
}

function FCol({ title, links }) {
  return (
    <div className="footer__col">
      <div className="footer__col-title">{title}</div>
      <ul>{links.map((l, i) => <li key={i}><Link to={l.to}>{l.label}</Link></li>)}</ul>
    </div>
  )
}
