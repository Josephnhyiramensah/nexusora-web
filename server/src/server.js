import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import contact from './routes/contact.js'

const required = ['MONGODB_URI', 'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'CONTACT_TO']
const missing = required.filter(k => !process.env[k])
if (missing.length) console.warn(`[config] missing settings: ${missing.join(', ')}`)

const app = express()
app.set('trust proxy', 1) // behind nginx: needed for the real client address and rate limits
app.disable('x-powered-by')

const origins = (process.env.ALLOWED_ORIGINS || 'https://nexusoratech.com').split(',').map(s => s.trim()).filter(Boolean)
app.use(helmet())
app.use(cors({ origin: origins, methods: ['GET', 'POST'] }))
app.use(express.json({ limit: '20kb' }))

app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }))

app.get('/api/health', (_req, res) => res.json({
  status: 'ok',
  db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  time: new Date().toISOString(),
}))

app.use('/api/contact', contact)

app.use('/api', (_req, res) => res.status(404).json({ ok: false, message: 'Not found' }))

app.use((err, _req, res, _next) => {
  console.error('[error]', err)
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') {
    return res.status(400).json({ ok: false, message: 'The request could not be read.' })
  }
  res.status(500).json({ ok: false, message: 'We could not send your enquiry. Please call or WhatsApp us.' })
})

const PORT = Number(process.env.PORT || 5001)

// Listen first, connect after: a short database outage must not crash-loop PM2.
app.listen(PORT, '127.0.0.1', () => console.log(`[api] listening on 127.0.0.1:${PORT}`))

// If the first connection fails (network, Atlas access list), try again every 30 seconds.
// After a successful connection, the MongoDB driver reconnects on its own.
const connectDb = () => mongoose.connect(process.env.MONGODB_URI || '')
  .then(() => console.log('[db] connected'))
  .catch(err => {
    console.error('[db] connection error:', err.message, '(retrying in 30s)')
    setTimeout(connectDb, 30_000)
  })
connectDb()
