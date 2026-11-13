import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import { leaders } from '../data/site.js'

export default function Leadership() {
  const initials = (n) => n.replace('-', ' ').split(' ').slice(0, 2).map(w => w[0]).join('')
  return (
    <>
      <PageHeader
        kicker="Company"
        title="Leadership"
        lead="The people accountable for Nexusora’s products, engineering, operations and the clients we serve."
      />
      <section className="section">
        <div className="container leadstack">
          {leaders.map((l, i) => (
            <article key={i} className={`leadprofile ${i % 2 ? 'leadprofile--alt' : ''}`}>
              <div className="leadprofile__media">
                {l.photo
                  ? <img src={l.photo} alt={l.name} />
                  : <div className="leadprofile__ph" aria-hidden="true">{initials(l.name)}</div>}
              </div>
              <div className="leadprofile__body">
                <h2>{l.name}</h2>
                <div className="leadprofile__role">{l.role}</div>
                <p>{l.bio}</p>
                {l.bio2 && <p className="muted">{l.bio2}</p>}
                {l.expertise && (
                  <>
                    <div className="leadprofile__exp-title">Areas of expertise</div>
                    <ul className="leadprofile__exp">
                      {l.expertise.map((e, j) => <li key={j}><Icon name="check" size={15} /> {e}</li>)}
                    </ul>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
