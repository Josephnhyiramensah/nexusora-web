import { Link } from 'react-router-dom'
import { company, products, services, tel, whatsappLink } from '../data/site.js'
import { Icon } from './Icons.jsx'
import Logo from './Logo.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__blurb">{company.blurb}</p>
            <a href={tel(company.phone)} className="footer__contact"><Icon name="phone" size={18} /> {company.phoneLocal}</a>
            <a href={whatsappLink()} className="footer__contact" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> WhatsApp {company.phoneLocal}</a>
            <a href={tel(company.phone2)} className="footer__contact"><Icon name="phone" size={18} /> {company.phone2Local}</a>
            <a href={`mailto:${company.email}`} className="footer__contact"><Icon name="mail" size={18} /> {company.email}</a>
          </div>

          <div className="footer__cols">
            <FCol title="Products" links={products.map(p => ({ label: p.name, to: `/products/${p.slug}` })).concat([{ label: 'All products', to: '/products' }])} />
            <FCol title="Services" links={services.map(s => ({ label: s.name, to: `/services#${s.slug}` }))} />
            <FCol title="Company" links={[
              { label: 'About us', to: '/company/about' },
              { label: 'Leadership', to: '/company/leadership' },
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
          <span>© {year} {company.name}. All rights reserved.</span>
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
