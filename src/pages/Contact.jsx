import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Icon } from '../components/Icons.jsx'
import EmailActions from '../components/EmailLink.jsx'
import { company, whatsappLink } from '../data/site.js'
import Words from '../components/Words.jsx'

const TOPICS = ['General enquiry', 'Request a quote', 'Product demo', 'IT training', 'Support']
const PRODUCTS = ['Nexusora Books', 'Nexusora Excel Studio', 'Nexusora Workforce', 'Nexus Gold Engine']
const PRODUCT_SLUGS = { books: 'Nexusora Books', 'excel-studio': 'Nexusora Excel Studio', workforce: 'Nexusora Workforce', 'gold-engine': 'Nexus Gold Engine' }
const TOPIC_KEYS = { quote: 'Request a quote', demo: 'Product demo', training: 'IT training', support: 'Support' }

const OFFICES = [
  { ...company.offices[0], map: 'Atonsu, Kumasi, Ghana' },
  { ...company.offices[1], map: 'Taiman, Accra, Ghana' },
]

const empty = { name: '', phone: '', email: '', organisation: '', topic: 'General enquiry', product: '', message: '', website: '' }

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState({ status: 'idle' }) // idle | sending | sent | failed
  const startedAt = useRef(Date.now())

  // Product pages link here with ?topic=demo&product=workforce
  useEffect(() => {
    const topic = TOPIC_KEYS[params.get('topic')]
    const product = PRODUCT_SLUGS[params.get('product')]
    if (topic || product) setForm(f => ({ ...f, topic: topic || f.topic, product: product || f.product }))
  }, [params])

  const set = (k) => (e) => { setForm(f => ({ ...f, [k]: e.target.value })); setErrors(er => ({ ...er, [k]: undefined })) }
  const showProduct = form.topic === 'Product demo' || form.topic === 'Support'

  async function submit(e) {
    e.preventDefault()
    const local = {}
    if (form.name.trim().length < 2) local.name = 'Enter your name.'
    if (!/^\+?[0-9\s()-]{9,20}$/.test(form.phone.trim())) local.phone = 'Enter a phone number we can call or WhatsApp.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) local.email = 'Enter a valid email address, or leave it empty.'
    if (form.message.trim().length < 10) local.message = 'Tell us a little more (at least 10 characters).'
    if (Object.keys(local).length) { setErrors(local); return }

    setState({ status: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, product: showProduct ? form.product : '', page: window.location.pathname + window.location.search, startedAt: startedAt.current }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        setState({ status: 'sent', ref: data.ref, acknowledged: data.acknowledged })
        setForm(empty)
        return
      }
      if (res.status === 400 && data.errors) { setErrors(data.errors); setState({ status: 'idle' }); return }
      setState({ status: 'failed', message: data.message })
    } catch {
      setState({ status: 'failed' })
    }
  }

  const waText = `Hello Nexusora, I would like to make an enquiry${form.topic ? ` (${form.topic})` : ''}.`

  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Talk to Nexusora"
        lead="Call or WhatsApp us Monday to Saturday, 7:00 to 17:30, send an enquiry, or visit our offices in Kumasi and Accra."
      />

      {/* ways to reach us */}
      <section className="section--tight">
        <div className="container reach">
          <div className="reach__card reach__card--main">
            <div className="reach__icon"><Icon name="phone" size={22} /></div>
            <div className="reach__label">Call / WhatsApp</div>
            {company.lines.map(l => (
              <div key={l.local} className="reach__line">
                <a href={`tel:${l.intl}`} className="reach__num">{l.local}</a>
                <div className="reach__btns">
                  <a href={`tel:${l.intl}`} className="btn btn--sm btn--navy"><Icon name="phone" size={15} /> Call</a>
                  <a href={whatsappLink(waText, l.wa)} className="btn btn--sm btn--wa" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={15} /> WhatsApp</a>
                </div>
              </div>
            ))}
            <div className="reach__hours"><Icon name="clock" size={15} /> {company.hours}</div>
          </div>
          <div className="reach__card">
            <div className="reach__icon"><Icon name="mail" size={22} /></div>
            <div className="reach__label">Email</div>
            <EmailActions address={company.email} subject="Enquiry from nexusoratech.com" />
            <p className="muted">For quotes, documents and anything you want in writing.</p>
          </div>
        </div>
      </section>

      {/* form + offices */}
      <section className="section services-sec">
        <div className="container contactgrid">
          <div className="enq">
            <Words as="h2">Send an enquiry</Words>
            <p className="muted">We reply by phone, WhatsApp or email. Fields marked * are required.</p>

            {state.status === 'sent' ? (
              <div className="enq__done" role="status">
                <div className="enq__done-icon"><Icon name="check" size={28} /></div>
                <h3>Thank you. Your enquiry has been sent.</h3>
                <p>Your reference number is <strong>{state.ref}</strong>. A member of our team will contact you.</p>
                {state.acknowledged && <p className="muted">A confirmation has been sent to your email.</p>}
                <button type="button" className="btn btn--ghost" onClick={() => setState({ status: 'idle' })}>Send another enquiry</button>
              </div>
            ) : (
              <form className="enq__form" onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="f-name">Full name *</label>
                  <input id="f-name" value={form.name} onChange={set('name')} autoComplete="name" maxLength={100} aria-invalid={!!errors.name} />
                  {errors.name && <span className="field__err">{errors.name}</span>}
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-phone">Phone or WhatsApp *</label>
                    <input id="f-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" maxLength={30} aria-invalid={!!errors.phone} />
                    {errors.phone && <span className="field__err">{errors.phone}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input id="f-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" maxLength={160} aria-invalid={!!errors.email} />
                    {errors.email && <span className="field__err">{errors.email}</span>}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-org">Organisation</label>
                  <input id="f-org" value={form.organisation} onChange={set('organisation')} autoComplete="organization" maxLength={120} />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-topic">Enquiry about *</label>
                    <select id="f-topic" value={form.topic} onChange={set('topic')}>
                      {TOPICS.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  {showProduct && (
                    <div className="field">
                      <label htmlFor="f-product">Product</label>
                      <select id="f-product" value={form.product} onChange={set('product')}>
                        <option value="">Select a product</option>
                        {PRODUCTS.map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="f-msg">Message *</label>
                  <textarea id="f-msg" rows={6} value={form.message} onChange={set('message')} maxLength={3000} aria-invalid={!!errors.message} />
                  {errors.message && <span className="field__err">{errors.message}</span>}
                </div>
                {/* spam trap: hidden from people */}
                <div className="hp" aria-hidden="true">
                  <label htmlFor="f-web">Website</label>
                  <input id="f-web" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
                </div>
                {state.status === 'failed' && (
                  <div className="enq__fail" role="alert">
                    {state.message || 'Your enquiry could not be sent just now.'} Please call or{' '}
                    <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>.
                  </div>
                )}
                <button type="submit" className="btn enq__submit" disabled={state.status === 'sending'}>
                  {state.status === 'sending' ? 'Sending…' : 'Send enquiry'}
                </button>
                <p className="enq__privacy">We use your details only to reply to this enquiry. See our <Link to="/privacy">Privacy Policy</Link>.</p>
              </form>
            )}
          </div>

          <div className="offices">
            {OFFICES.map(o => (
              <div key={o.city} className="office">
                <iframe
                  title={`Map of ${o.city} office area`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(o.map)}&z=14&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="office__body">
                  <div className="office__tag">{o.tag}</div>
                  <div className="office__city">{o.city}</div>
                  <div className="office__area"><Icon name="pin" size={15} /> {o.area}</div>
                  <div className="office__area"><Icon name="clock" size={15} /> {company.hours}</div>
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.map)}`} className="textlink" target="_blank" rel="noopener noreferrer">Get directions <Icon name="arrow" size={16} className="arw" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
