import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import crypto from 'node:crypto'
import Enquiry from '../models/Enquiry.js'
import { getTransporter, fromAddress, notificationEmail, acknowledgementEmail } from '../lib/mailer.js'

const router = Router()

export const TOPICS = ['General enquiry', 'Request a quote', 'Product demo', 'IT training', 'Support']
export const PRODUCTS = ['Nexusora Books', 'Nexusora Excel Studio', 'Nexusora Workforce', 'Nexus Gold Engine']

// 5 enquiries per hour from one address is plenty for a real person.
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many enquiries from this connection. Please call or WhatsApp us instead.' },
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[0-9\s()-]{9,20}$/

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function validate(body) {
  const data = {
    name: str(body.name, 100),
    phone: str(body.phone, 30),
    email: str(body.email, 160).toLowerCase(),
    organisation: str(body.organisation, 120),
    topic: str(body.topic, 60),
    product: str(body.product, 60),
    message: str(body.message, 3000),
    page: str(body.page, 200),
  }
  const errors = {}
  if (data.name.length < 2) errors.name = 'Enter your name.'
  if (!PHONE_RE.test(data.phone)) errors.phone = 'Enter a phone number we can call or WhatsApp.'
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = 'Enter a valid email address, or leave it empty.'
  if (!TOPICS.includes(data.topic)) errors.topic = 'Choose what your enquiry is about.'
  if (data.product && !PRODUCTS.includes(data.product)) data.product = ''
  if (data.message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'
  return { data, errors }
}

// NX-251215-7K3Q: date plus four characters that are easy to read over the phone.
function makeRef() {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.randomBytes(4)
  const tail = Array.from(bytes, b => alphabet[b % alphabet.length]).join('')
  return `NX-${ymd}-${tail}`
}

router.post('/', limiter, async (req, res, next) => {
  try {
    const body = req.body || {}

    // Spam traps: a hidden field people never fill in, and a minimum time on the form.
    const startedAt = Number(body.startedAt)
    if (str(body.website, 200) || (startedAt && Date.now() - startedAt < 3000)) {
      return res.status(200).json({ ok: true, ref: makeRef() })
    }

    const { data, errors } = validate(body)
    if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors })

    let enquiry
    for (let attempt = 0; attempt < 3 && !enquiry; attempt++) {
      try {
        enquiry = await Enquiry.create({
          ...data,
          ref: makeRef(),
          ip: req.ip,
          userAgent: str(req.get('user-agent'), 300),
        })
      } catch (err) {
        if (err?.code !== 11000) throw err // retry only on a duplicate reference
      }
    }
    if (!enquiry) throw new Error('Could not create a unique reference')

    // The enquiry is saved before any email is attempted, so a mail fault never loses it.
    res.status(201).json({ ok: true, ref: enquiry.ref, acknowledged: Boolean(enquiry.email) })

    const mail = getTransporter()
    const errorsSeen = []
    try {
      const n = notificationEmail(enquiry)
      await mail.sendMail({
        from: fromAddress(), to: process.env.CONTACT_TO,
        replyTo: enquiry.email ? { name: enquiry.name, address: enquiry.email } : undefined,
        subject: n.subject, html: n.html, text: n.text,
      })
      enquiry.notified = true
    } catch (err) { errorsSeen.push(`notify: ${err.message}`) }

    if (enquiry.email) {
      try {
        const a = acknowledgementEmail(enquiry)
        await mail.sendMail({ from: fromAddress(), to: enquiry.email, subject: a.subject, html: a.html, text: a.text })
        enquiry.acknowledged = true
      } catch (err) { errorsSeen.push(`ack: ${err.message}`) }
    }

    if (errorsSeen.length) {
      enquiry.mailError = errorsSeen.join(' | ').slice(0, 500)
      console.error(`[contact] ${enquiry.ref} mail failed: ${enquiry.mailError}`)
    }
    await enquiry.save()
  } catch (err) {
    if (!res.headersSent) return next(err)
    console.error('[contact] after response:', err.message)
  }
})

export default router
