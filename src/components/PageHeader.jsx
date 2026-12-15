import Backdrop from './Backdrop.jsx'
import Words from './Words.jsx'

export default function PageHeader({ kicker, title, lead, children }) {
  return (
    <section className="pagehead">
      <Backdrop />
      <div className="pagehead__grid" aria-hidden="true" />
      <div className="container pagehead__inner">
        {kicker && <span className="kicker kicker--light">{kicker}</span>}
        <Words as="h1" step={55}>{title}</Words>
        {lead && <p className="pagehead__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
