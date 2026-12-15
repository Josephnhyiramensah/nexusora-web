import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { MailTo } from '../components/EmailLink.jsx'
import { Icon } from '../components/Icons.jsx'
import { products, company, tel } from '../data/site.js'
import Words from '../components/Words.jsx'

export default function NotFound() {
  return (
    <>
      <PageHeader kicker="Error 404" title="Page not found" lead="The page you are looking for has moved or does not exist." />
      <section className="section">
        <div className="container notfound">
          <div className="notfound__col">
            <Words as="h2">Where to go next</Words>
            <ul className="notfound__links">
              <li><Link to="/">Home <Icon name="arrow" size={16} /></Link></li>
              <li><Link to="/services">Services <Icon name="arrow" size={16} /></Link></li>
              <li><Link to="/products">Products <Icon name="arrow" size={16} /></Link></li>
              <li><Link to="/company/about">About us <Icon name="arrow" size={16} /></Link></li>
              <li><Link to="/contact">Contact <Icon name="arrow" size={16} /></Link></li>
            </ul>
          </div>
          <div className="notfound__col">
            <Words as="h2">Our platforms</Words>
            <ul className="notfound__links">
              {products.map(p => (
                <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name} <Icon name="arrow" size={16} /></Link></li>
              ))}
            </ul>
            <p className="muted notfound__help">
              Need help finding something? Call <a href={tel(company.phone)}>{company.phoneLocal}</a> or email <MailTo address={company.email} />.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
