import { Link } from 'react-router-dom'
import { company, products, services } from '../data/site.js'
import { Icon } from './Icons.jsx'
import KeyJLogo from './KeyJLogo.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__mark"><KeyJLogo size={44} /></div>
            <div className="footer__word">NEXUSORA <span>TECHNOLOGIES</span></div>
            <p className="footer__blurb">{company.blurb}</p>
            <a href={`mailto:${company.email}`} className="footer__contact"><Icon name="mail" size={18} /> {company.email}</a>
            <a href={`tel:${company.phone.replace(/\s/g,'')}`} className="footer__contact"><Icon name="phone" size={18} /> {company.phone}</a>
            <a href={`tel:${company.phone2.replace(/\s/g,'')}`} className="footer__contact"><Icon name="phone" size={18} /> {company.phone2}</a>
          </div>

          <div className="footer__cols">
            <FCol title="Products" links={products.map(p => ({ label: p.name, to: `/products/${p.slug}` })).concat([{ label: 'All products', to: '/products' }, { label: 'Pricing', to: '/pricing' }])} />
            <FCol title="Services" links={services.slice(0,5).map(s => ({ label: s.name, to: `/services#${s.slug}` }))} />
            <FCol title="Company" links={[{label:'About us',to:'/company/about'},{label:'Leadership',to:'/company/leadership'},{label:'Partners',to:'/company/partners'},{label:'Newsroom',to:'/company/news'},{label:'Careers',to:'/company/careers'}]} />
            <FCol title="Resources" links={[{label:'Blog',to:'/resources/blog'},{label:'Case studies',to:'/resources/case-studies'},{label:'Documentation',to:'/resources/docs'},{label:'Help centre',to:'/resources/support'}]} />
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
          <div className="footer__office footer__office--cta">
            <div>
              <div className="footer__office-tag">Let’s build</div>
              <Link to="/contact" className="textlink" style={{ color: 'var(--gold-soft)' }}>Start a project <Icon name="arrow" size={16} className="arw" /></Link>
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
