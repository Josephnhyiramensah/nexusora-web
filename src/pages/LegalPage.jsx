import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { legalPages } from '../data/legal.js'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function LegalPage({ page }) {
  return (
    <>
      <PageHeader kicker="Legal" title={page.title} lead={page.intro} />
      <section className="section">
        <div className="container legal">
          <aside className="legal__side">
            <div className="legal__updated">Last updated {page.updated}</div>
            <nav className="legal__toc" aria-label="On this page">
              {page.sections.map(s => <a key={s.h} href={`#${slug(s.h)}`}>{s.h}</a>)}
            </nav>
            <div className="legal__others">
              {legalPages.filter(l => l.path !== page.path).map(l => <Link key={l.path} to={l.path}>{l.title}</Link>)}
            </div>
          </aside>
          <article className="legal__body">
            {page.sections.map(s => (
              <section key={s.h} id={slug(s.h)} className="legal__sec">
                <h2>{s.h}</h2>
                {s.p?.map((t, i) => <p key={i}>{t}</p>)}
                {s.list && <ul>{s.list.map((t, i) => <li key={i}>{t}</li>)}</ul>}
                {s.p2?.map((t, i) => <p key={i}>{t}</p>)}
                {s.link && <p><a href={s.link.href} target="_blank" rel="noopener noreferrer">{s.link.label}</a></p>}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}
