import nodemailer from 'nodemailer'

let transporter

export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 2525),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 15000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    })
  }
  return transporter
}

export const fromAddress = () => ({ name: process.env.MAIL_FROM_NAME || 'Nexusora Technologies', address: process.env.MAIL_FROM })

// Every value from the form goes through this before it is placed in an email.
export const esc = (v = '') => String(v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const NAVY = '#0E396D'
const GOLD = '#D89D0C'

function layout(title, bodyHtml) {
  return `<!doctype html><html><body style="margin:0;background:#eef2f8;font-family:Arial,Helvetica,sans-serif;color:#1d2b45">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f8;padding:24px 0"><tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden">
    <tr><td style="background:${NAVY};padding:22px 28px;border-bottom:4px solid ${GOLD}">
      <div style="color:#ffffff;font-size:20px;font-weight:bold;letter-spacing:2px">NEXUSORA</div>
      <div style="color:${GOLD};font-size:11px;font-weight:bold;letter-spacing:3px">TECHNOLOGIES</div>
    </td></tr>
    <tr><td style="padding:28px">
      <h1 style="margin:0 0 16px;font-size:20px;color:${NAVY}">${title}</h1>
      ${bodyHtml}
    </td></tr>
    <tr><td style="padding:16px 28px;background:#f6f8fb;font-size:12px;color:#6a7690">
      Nexusora Technologies · Atonsu, Kumasi · Taiman, Accra<br>
      Call / WhatsApp 054 821 1310 · 024 301 0495 · info@nexusoratech.com · nexusoratech.com
    </td></tr>
  </table></td></tr></table></body></html>`
}

const row = (label, value) => `<tr>
  <td style="padding:8px 10px;border:1px solid #e6ebf3;font-weight:bold;width:32%;background:#f6f8fb">${label}</td>
  <td style="padding:8px 10px;border:1px solid #e6ebf3">${value}</td></tr>`

export function notificationEmail(e) {
  const html = layout(`New enquiry ${esc(e.ref)}`, `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">
      ${row('Reference', esc(e.ref))}
      ${row('Topic', esc(e.topic) + (e.product ? ` (${esc(e.product)})` : ''))}
      ${row('Name', esc(e.name))}
      ${row('Phone', `<a href="tel:${esc(e.phone.replace(/\s/g, ''))}">${esc(e.phone)}</a>`)}
      ${row('Email', e.email ? `<a href="mailto:${esc(e.email)}">${esc(e.email)}</a>` : 'Not given')}
      ${row('Organisation', e.organisation ? esc(e.organisation) : 'Not given')}
      ${row('Sent from', e.page ? esc(e.page) : 'Contact page')}
    </table>
    <h2 style="font-size:15px;color:${NAVY};margin:22px 0 8px">Message</h2>
    <div style="white-space:pre-wrap;background:#f6f8fb;border-left:4px solid ${GOLD};padding:14px;border-radius:6px;font-size:14px">${esc(e.message)}</div>`)
  const text = [
    `New enquiry ${e.ref}`, `Topic: ${e.topic}${e.product ? ` (${e.product})` : ''}`, `Name: ${e.name}`,
    `Phone: ${e.phone}`, `Email: ${e.email || 'Not given'}`, `Organisation: ${e.organisation || 'Not given'}`,
    '', e.message,
  ].join('\n')
  return { subject: `New enquiry ${e.ref}: ${e.topic} from ${e.name}`, html, text }
}

export function acknowledgementEmail(e) {
  const html = layout('We have received your enquiry', `
    <p style="font-size:14px;line-height:1.6">Hello ${esc(e.name)},</p>
    <p style="font-size:14px;line-height:1.6">Thank you for contacting Nexusora Technologies. Your enquiry about <strong>${esc(e.topic)}</strong> has been received and a member of our team will contact you.</p>
    <p style="font-size:14px;line-height:1.6">Your reference number is <strong style="color:${NAVY}">${esc(e.ref)}</strong>. Please quote it when you call or write to us.</p>
    <p style="font-size:14px;line-height:1.6">If your request is urgent, call or WhatsApp us on 054 821 1310 or 024 301 0495, Monday to Saturday, 7:00 to 17:30.</p>
    <p style="margin:22px 0 0"><a href="https://wa.me/233548211310?text=${encodeURIComponent(`Hello Nexusora, my enquiry reference is ${e.ref}.`)}" style="display:inline-block;background:${GOLD};color:#012158;font-weight:bold;text-decoration:none;padding:11px 20px;border-radius:8px;font-size:14px">WhatsApp us</a></p>
    <p style="font-size:14px;line-height:1.6;margin-top:24px">Nexusora Technologies</p>`)
  const text = [
    `Hello ${e.name},`, '',
    `Thank you for contacting Nexusora Technologies. Your enquiry about ${e.topic} has been received and a member of our team will contact you.`, '',
    `Your reference number is ${e.ref}. Please quote it when you call or write to us.`, '',
    'If your request is urgent, call or WhatsApp us on 054 821 1310 or 024 301 0495, Monday to Saturday, 7:00 to 17:30.', '',
    'Nexusora Technologies', 'nexusoratech.com',
  ].join('\n')
  return { subject: `Your enquiry ${e.ref} | Nexusora Technologies`, html, text }
}
