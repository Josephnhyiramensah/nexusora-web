import Backdrop from './Backdrop.jsx'

const BACKDROP = ['./images/office-exterior-blur.jpg', './images/office-interior-blur.jpg']

export default function PageHeader({ kicker, title, lead, children }) {
  return (
    <section className="pagehead">
      <Backdrop images={BACKDROP} veil="strong" />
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
