import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import { company } from '../data/site.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <PageHeader kicker="Contact" title="Let’s start a conversation" lead="Tell us what you’re trying to do. We’ll reply with the clearest next step — no jargon, no pressure." />
      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <a className="contact__card" href={`mailto:${company.email}`}>
              <span className="contact__icon"><Icon name="mail" size={20} /></span>
              <div><div className="contact__k">Email</div><div className="contact__v">{company.email}</div><div className="contact__v muted">{company.email2}</div></div>
            </a>
            <a className="contact__card" href={`tel:${company.phone.replace(/\s/g,'')}`}>
              <span className="contact__icon"><Icon name="phone" size={20} /></span>
              <div><div className="contact__k">Phone</div><div className="contact__v">{company.phone}</div><div className="contact__v muted">{company.phone2}</div></div>
            </a>
            {company.offices.map((o, i) => (
              <div key={i} className="contact__card">
                <span className="contact__icon"><Icon name="pin" size={20} /></span>
                <div><div className="contact__k">{o.tag} — {o.city}</div><div className="contact__v muted">{o.area}</div></div>
              </div>
            ))}
          </div>

          <form className="contact__form" onSubmit={(e) => {
            e.preventDefault()
            const f = new FormData(e.target)
            const subject = `Website enquiry — ${f.get('need')} (${f.get('name')})`
            const body =
              `Name: ${f.get('name')}\n` +
              `Organisation: ${f.get('org') || '—'}\n` +
              `Email: ${f.get('email')}\n` +
              `Phone: ${f.get('phone') || '—'}\n` +
              `Interest: ${f.get('need')}\n\n` +
              `${f.get('message') || ''}`
            // Opens the visitor's mail client addressed to Nexusora.
            window.location.href =
              `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
            setSent(true)
          }}>
            {sent ? (
              <div className="contact__sent">
                <span className="contact__sent-badge"><Icon name="check" size={22} /></span>
                <h3>Opening your email…</h3>
                <p className="muted">Your message is addressed to {company.email}. If your mail app didn’t open, email us directly at {company.email}.</p>
              </div>
            ) : (
              <>
                <div className="field2">
                  <label className="field"><span>Name</span><input name="name" required placeholder="Your name" /></label>
                  <label className="field"><span>Organisation</span><input name="org" placeholder="Company / institution" /></label>
                </div>
                <div className="field2">
                  <label className="field"><span>Email</span><input name="email" type="email" required placeholder="you@company.com" /></label>
                  <label className="field"><span>Phone</span><input name="phone" placeholder="+233…" /></label>
                </div>
                <label className="field"><span>What do you need?</span>
                  <select name="need" defaultValue="A custom software build">
                    <option>A custom software build</option>
                    <option>Nexusora Books / Workforce / Gold Engine</option>
                    <option>Network or infrastructure</option>
                    <option>Cybersecurity</option>
                    <option>Data, AI or training</option>
                    <option>HR consultancy &amp; psychology support</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="field"><span>Message</span><textarea name="message" rows="4" placeholder="A few lines about your project…" /></label>
                <button className="btn" type="submit">Send message</button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
