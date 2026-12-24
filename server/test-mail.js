// Sends a test email using the settings in .env, so you can confirm mail works
// before going live:   npm run test:mail
import 'dotenv/config'
import nodemailer from 'nodemailer'

const { SMTP_HOST, SMTP_PORT = 587, SMTP_SECURE = 'false', SMTP_USER, SMTP_PASS, MAIL_FROM, COMPANY_EMAIL } = process.env
const missing = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'COMPANY_EMAIL'].filter((k) => !process.env[k])
if (missing.length) {
  console.error(`Missing in .env: ${missing.join(', ')}\nCopy .env.example to .env and fill it in.`)
  process.exit(1)
}

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: SMTP_SECURE === 'true',
  auth: { user: SMTP_USER, pass: SMTP_PASS },
})

try {
  await transporter.verify()
  console.log('✔ Connected to SMTP server')
  const info = await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: COMPANY_EMAIL,
    subject: 'Chainvero Labs: test email',
    text: 'If you can read this, job applications will be delivered to this mailbox.',
  })
  console.log(`✔ Test email sent to ${COMPANY_EMAIL} (id ${info.messageId})`)
} catch (err) {
  console.error('✖ Could not send:', err.message)
  if (/Invalid login|535|EAUTH/i.test(err.message))
    console.error('  Check SMTP_USER / SMTP_PASS. Gmail and Outlook need an "app password", not your normal password.')
  process.exit(1)
}
