import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import KeyJLogo from '../components/KeyJLogo.jsx'

const VALUES = [
  { icon: 'spark', t: 'Excellence', d: 'World-class quality in every project, training session and consultation we take on.' },
  { icon: 'shield', t: 'Integrity', d: 'Transparent pricing, honest communication and full accountability for every commitment.' },
  { icon: 'rocket', t: 'Innovation', d: 'Continuously evolving with technology — from AI to modern cloud and beyond.' },
  { icon: 'cap', t: 'Empowerment', d: 'Training the next generation of African tech talent is central to everything we do.' },
  { icon: 'people', t: 'Partnership', d: 'We invest in long-term relationships — our very first client got free software access.' },
  { icon: 'grid', t: 'Impact', d: 'Every solution creates measurable, lasting value for businesses and communities.' },
]

export default function About() {
  return (
    <>
      <PageHeader
        kicker="Our story"
        title="The connected wisdom of technology."
        lead="Nexusora Technologies delivers end-to-end digital solutions — built in Kumasi, Ghana, and serving businesses across Africa."
      />

      {/* Who we are + image */}
      <section className="section">
        <div className="container two-col two-col--wide">
          <div>
            <span className="kicker">Who we are</span>
            <h2>One partner, end to end</h2>
            <p>Nexusora Technologies is a premier IT firm — rooted in Ghana, serving clients across Africa — offering everything from custom software development and Python/Django web apps to network infrastructure, data analytics, cybersecurity, IT training and business consulting.</p>
            <p>The name <strong>Nexusora</strong> joins the Latin <em>Nexus</em> — connection, bond, link — with <em>Ora</em> — wisdom, voice, knowledge. Together: <strong>“The Connected Wisdom of Technology.”</strong></p>
            <p className="muted">We serve individuals, startups, SMEs, schools, hospitals, government institutions and large enterprises — from a simple website to a full multi-tenant SaaS platform.</p>
            <div className="meaning">
              <div className="meaning__part meaning__part--navy"><strong>NEXUS</strong><span>connection · link · bond</span></div>
              <div className="meaning__plus">+</div>
              <div className="meaning__part meaning__part--gold"><strong>ORA</strong><span>wisdom · voice · knowledge</span></div>
            </div>
          </div>
          <div className="aboutmedia">
            <img src="./images/about-team.jpg" alt="The Nexusora team at work" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section--tight">
        <div className="container mvgrid">
          <div className="mvcard mvcard--navy">
            <div className="mvcard__label">Our mission</div>
            <p>To provide world-class, affordable digital solutions and technology training that empower individuals, businesses and institutions in Ghana and across Africa to thrive in the digital economy.</p>
          </div>
          <div className="mvcard mvcard--royal">
            <div className="mvcard__label">Our vision</div>
            <p>To become a leading technology partner for digital transformation and IT capacity building across Africa — connecting every community to next-generation technology.</p>
          </div>
        </div>
      </section>

      {/* Values / objectives */}
      <section className="section why" id="objectives">
        <div className="container">
          <div className="center maxw" style={{ margin: '0 auto 44px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>What we stand for</span>
            <h2>Our core values</h2>
          </div>
          <div className="valgrid valgrid--3">
            {VALUES.map((v, i) => (
              <div key={i} className="valcard">
                <span className="valcard__icon"><Icon name={v.icon} size={22} /></span>
                <h3>{v.t}</h3>
                <p className="muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* facts band */}
      <section className="section--tight statband">
        <div className="container statband__inner">
          {[['2025', 'Founded in Kumasi'], ['6', 'Specialised divisions'], ['2', 'Offices — Kumasi & Accra'], ['Ghana & West Africa', 'Market we serve']].map(([v, l], i) => (
            <div key={i} className="statband__item">
              <div className="statband__val mono-num" style={{ fontSize: v.length > 4 ? '1.3rem' : undefined }}>{v}</div>
              <div className="statband__label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div><h2>Meet the people behind Nexusora.</h2><p>Get to know the team leading our product, engineering and operations.</p></div>
          <div className="cta__actions"><Link to="/company/leadership" className="btn">View leadership</Link></div>
        </div>
      </section>
    </>
  )
}
