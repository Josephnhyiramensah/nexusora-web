import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'

// Lightweight templated page for sections we expand next (news, blog, careers…).
export default function Simple({ title, kicker, lead }) {
  return (
    <>
      <PageHeader kicker={kicker} title={title} lead={lead} />
      <section className="section">
        <div className="container">
          <div className="placeholder">
            <span className="placeholder__badge"><Icon name="rocket" size={18} /> In progress</span>
            <h2>This section is being built out next.</h2>
            <p className="lead" style={{ margin: '0 auto 24px' }}>
              The structure and navigation are live — we’re filling {title.toLowerCase()} with real
              content in the next stage. In the meantime, reach out and we’ll help you directly.
            </p>
            <Link to="/contact" className="btn btn--navy">Contact the team</Link>
          </div>
        </div>
      </section>
    </>
  )
}
