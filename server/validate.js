export const MAX_FILE_BYTES = 5 * 1024 * 1024
// Deliberately stricter than RFC 5322: excludes '"', '<', '>', ',', '(', ')', ';', ':', '\\'
// and whitespace, since those characters can break the Reply-To/To header we build from this value.
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
const ALLOWED_EXT = ['.pdf', '.doc', '.docx']

const clean = (v) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim() : '')

/** Validate the text fields of an application. Returns { ok, errors, data }. */
export function validateApplication(body = {}) {
  const data = {
    role: clean(body.role),
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    phone: clean(body.phone),
    location: clean(body.location),
    link: clean(body.link),
    message: typeof body.message === 'string' ? body.message.trim() : '',
    honeypot: clean(body.hp_token),
  }
  const errors = {}

  if (data.role.length < 2 || data.role.length > 120) errors.role = 'Role is required.'
  if (data.name.length < 2 || data.name.length > 100) errors.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = 'Please enter a valid email.'
  if (data.phone.length > 30) errors.phone = 'Phone number is too long.'
  if (data.location.length < 2 || data.location.length > 100) errors.location = 'Please enter your location.'
  try {
    const u = new URL(data.link)
    if (!['http:', 'https:'].includes(u.protocol)) throw new Error()
  } catch {
    errors.link = 'Please enter a valid http(s) link.'
  }
  if (data.message.length > 3000) errors.message = 'Message is too long (3000 characters max).'

  return { ok: Object.keys(errors).length === 0, errors, data }
}

/** Check extension, size and file signature (magic bytes) of the uploaded resume. */
export function validateResume(file) {
  if (!file) return 'Please attach your resume.'
  const name = (file.originalname || '').toLowerCase()
  const ext = ALLOWED_EXT.find((e) => name.endsWith(e))
  if (!ext) return 'Resume must be a PDF, DOC or DOCX file.'
  if (file.size > MAX_FILE_BYTES) return 'Resume must be 5 MB or smaller.'
  const b = file.buffer
  const isPdf = b.subarray(0, 4).toString('latin1') === '%PDF'
  const isZip = b[0] === 0x50 && b[1] === 0x4b // .docx is a zip container
  const isOle = b[0] === 0xd0 && b[1] === 0xcf // legacy .doc
  const okSig = (ext === '.pdf' && isPdf) || (ext === '.docx' && isZip) || (ext === '.doc' && isOle)
  return okSig ? null : 'That file does not look like a valid resume.'
}

/** Validate the contact-form fields. Returns { ok, errors, data }. */
export function validateContact(body = {}) {
  const data = {
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    phone: clean(body.phone),
    message: typeof body.message === 'string' ? body.message.trim() : '',
    honeypot: clean(body.hp_token),
  }
  const errors = {}
  if (data.name.length < 2 || data.name.length > 100) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = 'Please enter a valid email.'
  if (data.phone.length > 30) errors.phone = 'Phone number is too long.'
  if (data.message.length < 10 || data.message.length > 3000) errors.message = 'Please tell us a little about your project (10 to 3000 characters).'
  return { ok: Object.keys(errors).length === 0, errors, data }
}
