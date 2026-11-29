const MAX_MESSAGE_LENGTH = 5000

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

async function sendInquiry(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)

  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return json({ error: 'Invalid request origin.' }, 403)

  const length = Number(request.headers.get('content-length') || 0)
  if (length > 256 * 1024) return json({ error: 'The inquiry is too large.' }, 413)

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_EMAIL) {
    return json({ error: 'The inquiry service is not configured yet. Please try again later or contact us by email.' }, 503)
  }

  let form
  try {
    form = await request.formData()
  } catch {
    return json({ error: 'The submitted form could not be read. Please try again.' }, 400)
  }

  // Defense in depth: this endpoint no longer accepts or forwards health-record attachments.
  if (form.has('attachment')) {
    return json({ error: 'Medical records and file uploads are temporarily unavailable. Please contact the clinic directly for a secure upload method.' }, 400)
  }

  const name = String(form.get('name') || '').trim().slice(0, 160)
  const email = String(form.get('email') || '').trim().slice(0, 254)
  const phone = String(form.get('phone') || '').trim().slice(0, 80)
  const country = String(form.get('country') || '').trim().slice(0, 120)
  const preferredContact = String(form.get('preferred_contact') || '').trim().slice(0, 40)
  const message = String(form.get('message') || '').trim().slice(0, MAX_MESSAGE_LENGTH)

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Please provide your name and a valid email address.' }, 400)
  }

  const text = [
    'New general contact inquiry from SmileCroatia',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Country: ${country || 'Not provided'}`,
    `Preferred contact: ${preferredContact || 'Not provided'}`,
    '',
    'Message:',
    message || 'Not provided',
    '',
    'Note: This form is intended for general contact inquiries only. Do not send health records or sensitive medical details.',
  ].join('\n')

  const html = `
    <h2>New general contact inquiry from SmileCroatia</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#ddd">
      <tr><th align="left">Name</th><td>${escapeHtml(name)}</td></tr>
      <tr><th align="left">Email</th><td>${escapeHtml(email)}</td></tr>
      <tr><th align="left">Phone</th><td>${escapeHtml(phone || 'Not provided')}</td></tr>
      <tr><th align="left">Country</th><td>${escapeHtml(country || 'Not provided')}</td></tr>
      <tr><th align="left">Preferred contact</th><td>${escapeHtml(preferredContact || 'Not provided')}</td></tr>
      <tr><th align="left">Message</th><td>${escapeHtml(message || 'Not provided').replace(/\n/g, '<br>')}</td></tr>
    </table>
    <p>This form is for general contact inquiries only. Do not send health records or sensitive medical details.</p>
  `

  let response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL,
        to: [env.RESEND_TO_EMAIL],
        reply_to: email,
        subject: `New SmileCroatia inquiry from ${name}`,
        text,
        html,
      }),
    })
  } catch {
    return json({ error: 'The email service could not be reached. Your inquiry was not sent; please try again later.' }, 502)
  }

  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    console.error('Resend rejected an inquiry', response.status, result?.name || result?.statusCode || 'unknown error')
    return json({
      error: response.status === 401 || response.status === 403
        ? 'The email service is not configured correctly yet. Please try again later.'
        : 'We could not send your inquiry right now. Please try again later.',
    }, 502)
  }

  return json({ success: true })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/inquiry') return sendInquiry(request, env)
    return env.ASSETS.fetch(request)
  },
}
