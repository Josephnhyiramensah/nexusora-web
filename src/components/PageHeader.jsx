import Backdrop from './Backdrop.jsx'

export default function PageHeader({ kicker, title, lead, children }) {
  return (
    <section className="pagehead">
      <Backdrop />
      <div className="pagehead__grid" aria-hidden="true" />
      <div className="container pagehead__inner">
        {kicker && <span className="kicker kicker--light">{kicker}</span>}
        <h1>{title}</h1>
        {lead && <p className="pagehead__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
