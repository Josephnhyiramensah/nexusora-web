// Resends the emails for enquiries that were saved but not emailed
// (for example while the SMTP login was wrong). Safe to run more than once.
// Usage (inside server/): npm run mail:resend
import 'dotenv/config'
import mongoose from 'mongoose'
import Enquiry from '../src/models/Enquiry.js'
import { getTransporter, fromAddress, notificationEmail, acknowledgementEmail } from '../src/lib/mailer.js'

const mail = getTransporter()
try {
  await mongoose.connect(process.env.MONGODB_URI)
  await mail.verify()
} catch (err) {
  console.error(`Resend stopped: ${err.message}`)
  process.exit(1)
}

const pending = await Enquiry.find({
  $or: [{ notified: false }, { email: { $nin: [null, ''] }, acknowledged: false }],
}).sort({ createdAt: 1 })

console.log(`${pending.length} enquiry(ies) to resend`)
for (const e of pending) {
  const errors = []
  if (!e.notified) {
    try {
      const n = notificationEmail(e)
      await mail.sendMail({ from: fromAddress(), to: process.env.CONTACT_TO, replyTo: e.email ? { name: e.name, address: e.email } : undefined, subject: n.subject, html: n.html, text: n.text })
      e.notified = true
    } catch (err) { errors.push(`notify: ${err.message}`) }
  }
  if (e.email && !e.acknowledged) {
    try {
      const a = acknowledgementEmail(e)
      await mail.sendMail({ from: fromAddress(), to: e.email, subject: a.subject, html: a.html, text: a.text })
      e.acknowledged = true
    } catch (err) { errors.push(`ack: ${err.message}`) }
  }
  e.mailError = errors.length ? errors.join(' | ').slice(0, 500) : undefined
  await e.save()
  console.log(`${e.ref}: ${errors.length ? `FAILED (${e.mailError})` : 'sent'}`)
}
await mongoose.disconnect()
