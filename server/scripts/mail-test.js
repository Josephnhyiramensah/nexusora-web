// Sends one test email to CONTACT_TO with the settings in server/.env.
// Usage (inside server/): npm run mail:test
import 'dotenv/config'
import { getTransporter, fromAddress } from '../src/lib/mailer.js'

const mail = getTransporter()
try {
  await mail.verify()
  console.log(`SMTP login OK (${process.env.SMTP_HOST}:${process.env.SMTP_PORT})`)
  const info = await mail.sendMail({
    from: fromAddress(),
    to: process.env.CONTACT_TO,
    subject: 'Nexusora website: mail test',
    text: `This is a test from the nexusoratech.com API, sent ${new Date().toISOString()}.`,
  })
  console.log(`Sent to ${process.env.CONTACT_TO} (message id ${info.messageId}). Check the inbox and the spam folder.`)
  process.exit(0)
} catch (err) {
  console.error(`Mail test FAILED: ${err.message}`)
  process.exit(1)
}
