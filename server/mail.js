const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const oneLine = (s = '') => String(s).replace(/[\r\n]+/g, ' ').slice(0, 150)

/** Email sent to the company with the applicant's details and resume attached. */
export function buildCompanyEmail(d, file) {
  const rows = [
    ['Role', d.role],
    ['Name', d.name],
    ['Email', d.email],
    ['Phone', d.phone || '—'],
    ['Location', d.location],
    ['GitHub / portfolio', d.link],
    ['Resume', file ? `${file.originalname} (${Math.round(file.size / 1024)} KB)` : '—'],
  ]
  const text =
    `New application: ${d.role}\n\n` +
    rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\nMessage:\n${d.message || '(none)'}\n`

  const html = `<!doctype html><html><body style="margin:0;background:#f4f6fb;font-family:Arial,Helvetica,sans-serif;color:#1b2236">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden">
      <tr><td style="background:#0a0b0f;color:#6ee7ff;padding:20px 28px;font-size:18px;font-weight:bold">CHAINVERO LABS &middot; New application</td></tr>
      <tr><td style="padding:28px">
        <h2 style="margin:0 0 18px;font-size:20px">${esc(d.role)}</h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="padding:8px 0;border-bottom:1px solid #e6eaf3;color:#6b7690;width:150px">${esc(k)}</td><td style="padding:8px 0;border-bottom:1px solid #e6eaf3">${
                  k === 'GitHub / portfolio' ? `<a href="${esc(v)}">${esc(v)}</a>` : k === 'Email' ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v)
                }</td></tr>`
            )
            .join('')}
        </table>
        <h3 style="margin:24px 0 8px;font-size:15px">Message</h3>
        <p style="margin:0;white-space:pre-wrap;line-height:1.6;font-size:14px">${esc(d.message || '(none)')}</p>
      </td></tr>
    </table>
  </td></tr></table></body></html>`

  return { subject: `New application: ${oneLine(d.role)} — ${oneLine(d.name)}`, text, html }
}

/** Short confirmation email sent back to the applicant. */
export function buildConfirmationEmail(d) {
  const text =
    `Hi ${d.name.split(' ')[0]},\n\nThanks for applying for ${d.role} at Chainvero Labs. ` +
    `We have received your application and a member of our engineering team will reply within five business days.\n\n` +
    `— The Chainvero Labs team\n`
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#1b2236;max-width:560px">
    <p>Hi ${esc(d.name.split(' ')[0])},</p>
    <p>Thanks for applying for <strong>${esc(d.role)}</strong> at Chainvero Labs. We have received your application and a member of our engineering team will reply within five business days.</p>
    <p>— The Chainvero Labs team</p></div>`
  return { subject: `We received your application — ${oneLine(d.role)}`, text, html }
}

/** Email sent to the company when someone uses the contact form. */
export function buildContactEmail(d) {
  const text =
    `New contact enquiry from ${oneLine(d.name)}\n\n` +
    `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || '—'}\n\nMessage:\n${d.message}\n`
  const html = `<div style="font-family:Arial,sans-serif;color:#1b2333;max-width:600px">
    <h2 style="margin:0 0 14px">New contact enquiry</h2>
    <p><b>Name:</b> ${esc(d.name)}<br><b>Email:</b> ${esc(d.email)}<br><b>Phone:</b> ${esc(d.phone || '—')}</p>
    <p style="white-space:pre-wrap;border-left:3px solid #6ee7ff;padding-left:12px">${esc(d.message)}</p></div>`
  return { subject: `Contact enquiry: ${oneLine(d.name)}`, text, html }
}
