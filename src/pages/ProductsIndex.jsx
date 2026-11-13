import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import { products } from '../data/site.js'

export default function ProductsIndex() {
  return (
    <>
      <PageHeader kicker="Platforms" title="Software, ready to run" lead="Subscription platforms built, hosted and supported by Nexusora — so you get the value without managing the infrastructure." />
      <section className="section">
        <div className="container prodgrid prodgrid--index">
          {products.map(p => (
            <article key={p.slug} className="prodcard">
              <div className="prodcard__tag">{p.tag}</div>
              <h3>{p.name}</h3>
              <p className="muted">{p.summary}</p>
              <ul className="prodcard__points">
                {p.points.map((pt, j) => <li key={j}><Icon name="check" size={16} /> {pt}</li>)}
              </ul>
              <Link to={`/products/${p.slug}`} className="textlink">Learn more <Icon name="arrow" size={16} className="arw" /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
