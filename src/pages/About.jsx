import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/Icons.jsx'
import { products, services } from '../data/site.js'
import Words from '../components/Words.jsx'

const VALUES = [
  { icon: 'spark', t: 'Quality', d: 'Work that is tested, documented and finished properly, whether it is a network, a system or a training programme.' },
  { icon: 'shield', t: 'Integrity', d: 'Clear prices, honest advice and full accountability for what we commit to.' },
  { icon: 'rocket', t: 'Innovation', d: 'We keep learning and apply modern tools, including AI, where they genuinely help our clients.' },
  { icon: 'cap', t: 'Empowerment', d: 'We train people as well as serve them, so organisations can run their own technology with confidence.' },
  { icon: 'people', t: 'Partnership', d: 'We stay with clients after delivery, with support and maintenance that keeps systems running.' },
  { icon: 'grid', t: 'Impact', d: 'Every project should save time, reduce risk or help a business grow, and we measure ourselves by that.' },
]

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About us"
        title="The connected wisdom of technology"
        lead="Nexusora Technologies is an IT company founded in Kumasi, Ghana, in 2025. We build and host software, set up and secure networks and systems, advise on data and people, and train organisations and individuals across Africa."
      />

      <section className="section">
        <div className="container two-col two-col--wide">
          <Reveal>
            <span className="kicker">Who we are</span>
            <Words as="h2">One team for the whole of your IT</Words>
            <p>We started in Kumasi with a simple idea: a business should be able to get its software, network, security and training from one team that knows how everything fits together, and that stays accountable after the work is delivered.</p>
            <p>Today we run our own platforms, including <Link to="/products/books">Nexusora Books</Link> and <Link to="/products/excel-studio">Nexusora Excel Studio</Link>, build systems and websites for clients in gold refining, construction, trading and retail, install and maintain networks, and train staff teams, schools, children and adults.</p>
            <p>The name <strong>Nexusora</strong> joins the Latin <em>nexus</em> (connection, bond) with <em>ora</em> (wisdom, voice). Together they mean <strong>the connected wisdom of technology</strong>.</p>
            <div className="meaning">
              <div className="meaning__part meaning__part--navy"><strong>NEXUS</strong><span>connection · link · bond</span></div>
              <div className="meaning__plus">+</div>
              <div className="meaning__part meaning__part--gold"><strong>ORA</strong><span>wisdom · voice · knowledge</span></div>
            </div>
          </Reveal>
          <Reveal delay={100} className="aboutmedia">
            <img src="/images/nexusora-network-engineer.jpg" alt="Nexusora engineer installing network equipment" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container mvgrid">
          <div className="mvcard mvcard--navy">
            <div className="mvcard__label">Our mission</div>
            <p>To provide dependable, affordable technology and training that help individuals, businesses and institutions in Ghana and across Africa work better.</p>
          </div>
          <div className="mvcard mvcard--royal">
            <div className="mvcard__label">Our vision</div>
            <p>To be a trusted technology partner for organisations across Africa, known for systems that work and people who can run them.</p>
          </div>
        </div>
      </section>

      <section className="section why" id="values">
        <div className="container">
          <div className="center maxw" style={{ margin: '0 auto 44px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>What we stand for</span>
            <Words as="h2">Our values</Words>
          </div>
          <div className="valgrid valgrid--3">
            {VALUES.map((v, i) => (
              <Reveal key={i} delay={(i % 3) * 60} className="valcard">
                <span className="valcard__icon"><Icon name={v.icon} size={22} /></span>
                <h3>{v.t}</h3>
                <p className="muted">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight statband">
        <div className="container statband__inner">
          {[['2025', 'Founded in Kumasi'], [String(services.length), 'Service lines'], [String(products.length), 'Software platforms'], ['2', 'Offices, Kumasi and Accra']].map(([v, l], i) => (
            <div key={i} className="statband__item">
              <div className="statband__val mono-num">{v}</div>
              <div className="statband__label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div><Words as="h2">Meet the people behind Nexusora.</Words><p>The leadership responsible for our products, engineering and operations.</p></div>
          <div className="cta__actions">
            <Link to="/company/leadership" className="btn">Leadership</Link>
            <Link to="/clients" className="btn btn--on-dark">Our clients</Link>
          </div>
        </div>
      </section>
    </>
  )
}
