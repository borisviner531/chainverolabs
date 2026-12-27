import 'dotenv/config'
import express from 'express'
import multer from 'multer'
import nodemailer from 'nodemailer'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { validateApplication, validateResume, validateContact, MAX_FILE_BYTES } from './validate.js'
import { buildCompanyEmail, buildConfirmationEmail, buildContactEmail } from './mail.js'

const {
  PORT = 5000,
  SMTP_HOST,
  SMTP_PORT = 587,
  SMTP_SECURE = 'false',
  SMTP_USER,
  SMTP_PASS,
  MAIL_FROM,
  COMPANY_EMAIL,
  SEND_CONFIRMATION = 'true',
} = process.env

const app = express()
app.set('trust proxy', 1)
app.disable('x-powered-by')

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES, files: 1, fields: 12 },
})

/* ---- SMTP transport ---- */
const configured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && COMPANY_EMAIL)
const transporter = configured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE === 'true',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null

/* ---- tiny in-memory rate limit: 5 applications / 15 min / IP ---- */
const hits = new Map()
const WINDOW = 15 * 60 * 1000
const LIMIT = 5
function rateLimit(req, res, next) {
  const now = Date.now()
  const list = (hits.get(req.ip) || []).filter((t) => now - t < WINDOW)
  if (list.length >= LIMIT) return res.status(429).json({ error: 'Too many applications. Please try again later.' })
  list.push(now)
  hits.set(req.ip, list)
  next()
}
setInterval(() => {
  const now = Date.now()
  for (const [ip, list] of hits) {
    const fresh = list.filter((t) => now - t < WINDOW)
    fresh.length ? hits.set(ip, fresh) : hits.delete(ip)
  }
}, WINDOW).unref()

app.get('/api/health', (_req, res) => res.json({ ok: true, mailConfigured: configured }))

app.post('/api/apply', rateLimit, upload.single('resume'), async (req, res) => {
  const { ok, errors, data } = validateApplication(req.body)

  // Honeypot: bots fill the hidden field. Pretend success, send nothing.
  if (data.honeypot) return res.json({ ok: true })

  const resumeError = validateResume(req.file)
  if (resumeError) errors.resume = resumeError
  if (!ok || resumeError) return res.status(400).json({ error: 'Please check the highlighted fields.', errors })

  if (!transporter) {
    console.error('Mail is not configured. Set SMTP_* and COMPANY_EMAIL in .env')
    return res.status(503).json({ error: 'Applications are temporarily unavailable. Please try again later.' })
  }

  try {
    const mail = buildCompanyEmail(data, req.file)
    await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: COMPANY_EMAIL,
      replyTo: `"${data.name.replace(/"/g, '')}" <${data.email}>`,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      attachments: [{ filename: req.file.originalname.replace(/[^\w.\- ]/g, '_'), content: req.file.buffer }],
    })
  } catch (err) {
    console.error('Failed to send application email:', err.message)
    return res.status(502).json({ error: 'We could not send your application. Please try again in a moment.' })
  }

  // Best-effort confirmation to the applicant: never fail the request because of it.
  if (SEND_CONFIRMATION === 'true') {
    try {
      const c = buildConfirmationEmail(data)
      await transporter.sendMail({ from: MAIL_FROM || SMTP_USER, to: data.email, ...c })
    } catch (err) {
      console.warn('Confirmation email failed:', err.message)
    }
  }

  res.json({ ok: true })
})

app.post('/api/contact', rateLimit, express.json({ limit: '20kb' }), async (req, res) => {
  const { ok, errors, data } = validateContact(req.body)
  if (data.honeypot) return res.json({ ok: true })
  if (!ok) return res.status(400).json({ error: 'Please check the highlighted fields.', errors })
  if (!transporter) {
    console.error('Mail is not configured. Set SMTP_* and COMPANY_EMAIL in .env')
    return res.status(503).json({ error: 'Messages are temporarily unavailable. Please try again later.' })
  }
  try {
    const mail = buildContactEmail(data)
    await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: COMPANY_EMAIL,
      replyTo: `"${data.name.replace(/"/g, '')}" <${data.email}>`,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    })
  } catch (err) {
    console.error('Failed to send contact email:', err.message)
    return res.status(502).json({ error: 'We could not send your message. Please try again in a moment.' })
  }
  res.json({ ok: true })
})

/* ---- errors (multer size limit, malformed bodies) ---- */
app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Resume must be 5 MB or smaller.' : 'Invalid upload.'
    return res.status(400).json({ error: msg, errors: { resume: msg } })
  }
  console.error(err)
  res.status(500).json({ error: 'Something went wrong.' })
})

/* ---- serve the built site in production ---- */
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
if (fs.existsSync(dist)) {
  app.use(express.static(dist))
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}

app.listen(PORT, async () => {
  console.log(`Chainvero Labs server listening on http://localhost:${PORT}`)
  if (!transporter) return console.warn('⚠  Mail not configured: copy .env.example to .env and fill it in.')
  try {
    await transporter.verify()
    console.log(`✔ SMTP connected. Applications will be sent to ${COMPANY_EMAIL}`)
  } catch (err) {
    console.warn('⚠  SMTP check failed:', err.message)
  }
})
