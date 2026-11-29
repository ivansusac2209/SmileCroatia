const MAX_REQUEST_BYTES = 16 * 1024
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CONTACT_METHODS = new Set(['email', 'phone', 'whatsapp'])
const TRAVELER_COUNTS = new Set(['1', '2', '3', '4+'])
const ACCOMMODATION_PREFERENCES = new Set(['no-preference', 'hotel', 'apartment'])

function securityHeaders(source = {}) {
  const headers = new Headers(source)
  headers.set('x-content-type-options', 'nosniff')
  headers.set('x-frame-options', 'DENY')
  headers.set('referrer-policy', 'strict-origin-when-cross-origin')
  headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()')
  return headers
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: securityHeaders({
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    }),
  })
}

function cleanText(value, maxLength) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength)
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

function isIsoDateOrEmpty(value) {
  if (!value) return true
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value + 'T00:00:00.000Z')
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

async function sendInquiry(request, env) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405)
  }

  const requestUrl = new URL(request.url)
  const origin = request.headers.get('origin')
  if (!origin || origin !== requestUrl.origin) {
    return json({ error: 'Invalid request origin.' }, 403)
  }

  const contentType = (request.headers.get('content-type') || '').split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') {
    return json({ error: 'Unsupported request format.' }, 415)
  }

  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_REQUEST_BYTES) {
    return json({ error: 'The inquiry is too large. Please shorten the information and try again.' }, 413)
  }

  let rawBody
  try {
    rawBody = await request.arrayBuffer()
  } catch {
    return json({ error: 'The submitted form could not be read. Please try again.' }, 400)
  }

  if (rawBody.byteLength > MAX_REQUEST_BYTES) {
    return json({ error: 'The inquiry is too large. Please shorten the information and try again.' }, 413)
  }

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_EMAIL) {
    return json({ error: 'The inquiry service is not configured yet. Please try again later.' }, 503)
  }

  let data
  try {
    data = JSON.parse(new TextDecoder().decode(rawBody))
  } catch {
    return json({ error: 'The submitted form is not valid. Please try again.' }, 400)
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return json({ error: 'The submitted form is not valid. Please try again.' }, 400)
  }

  const allowedFields = new Set([
    'name', 'email', 'phone', 'country', 'preferred_contact',
    'preferred_arrival', 'preferred_departure', 'travelers', 'accommodation_preference',
  ])
  if (Object.keys(data).some((key) => !allowedFields.has(key))) {
    return json({ error: 'This form accepts contact and travel-planning details only. Do not submit medical information or files.' }, 400)
  }
  if (Object.values(data).some((value) => typeof value !== 'string')) {
    return json({ error: 'The submitted form contains an invalid field.' }, 400)
  }

  const name = cleanText(data.name, 120)
  const email = cleanText(data.email, 254).toLowerCase()
  const phone = cleanText(data.phone, 80)
  const country = cleanText(data.country, 100)
  const preferredContact = cleanText(data.preferred_contact, 20)
  const preferredArrival = cleanText(data.preferred_arrival, 10)
  const preferredDeparture = cleanText(data.preferred_departure, 10)
  const travelers = cleanText(data.travelers, 2)
  const accommodationPreference = cleanText(data.accommodation_preference, 20)

  if (!name || !email || !EMAIL_RE.test(email) || !phone || !country) {
    return json({ error: 'Please provide your name, email, phone number and country.' }, 400)
  }
  if (!CONTACT_METHODS.has(preferredContact)) {
    return json({ error: 'Please select a valid contact method.' }, 400)
  }
  if (preferredArrival && !isIsoDateOrEmpty(preferredArrival)) {
    return json({ error: 'Please enter a valid arrival date.' }, 400)
  }
  if (preferredDeparture && !isIsoDateOrEmpty(preferredDeparture)) {
    return json({ error: 'Please enter a valid departure date.' }, 400)
  }
  if (preferredArrival && preferredDeparture && preferredDeparture < preferredArrival) {
    return json({ error: 'Departure date must be on or after the arrival date.' }, 400)
  }
  if (!TRAVELER_COUNTS.has(travelers)) {
    return json({ error: 'Please select a valid number of travelers.' }, 400)
  }
  if (!ACCOMMODATION_PREFERENCES.has(accommodationPreference)) {
    return json({ error: 'Please select a valid accommodation preference.' }, 400)
  }

  const text = [
    'New inquiry from SmileCroatia',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + (phone || 'Not provided'),
    'Country: ' + (country || 'Not provided'),
    'Preferred contact: ' + (preferredContact || 'Not provided'),
    'Preferred arrival: ' + (preferredArrival || 'Not provided'),
    'Preferred departure: ' + (preferredDeparture || 'Not provided'),
    'Travelers: ' + (travelers || 'Not provided'),
    'Accommodation preference: ' + (accommodationPreference || 'No preference'),
    '',
    'This inquiry contains contact and travel-planning details only. No clinical records or attachments are accepted.',
  ].join('\n')

  const html = '<h2>New inquiry from SmileCroatia</h2>' +
    '<table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#ddd">' +
    '<tr><th align="left">Name</th><td>' + escapeHtml(name) + '</td></tr>' +
    '<tr><th align="left">Email</th><td>' + escapeHtml(email) + '</td></tr>' +
    '<tr><th align="left">Phone</th><td>' + escapeHtml(phone || 'Not provided') + '</td></tr>' +
    '<tr><th align="left">Country</th><td>' + escapeHtml(country || 'Not provided') + '</td></tr>' +
    '<tr><th align="left">Preferred contact</th><td>' + escapeHtml(preferredContact || 'Not provided') + '</td></tr>' +
    '<tr><th align="left">Preferred arrival</th><td>' + escapeHtml(preferredArrival || 'Not provided') + '</td></tr>' +
    '<tr><th align="left">Preferred departure</th><td>' + escapeHtml(preferredDeparture || 'Not provided') + '</td></tr>' +
    '<tr><th align="left">Travelers</th><td>' + escapeHtml(travelers || 'Not provided') + '</td></tr>' +
    '<tr><th align="left">Accommodation preference</th><td>' + escapeHtml(accommodationPreference || 'No preference') + '</td></tr>' +
    '</table>' +
    '<p>This inquiry contains contact and travel-planning details only. No clinical records or attachments are accepted.</p>'

  let response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: 'Bearer ' + env.RESEND_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL,
        to: [env.RESEND_TO_EMAIL],
        reply_to: email,
        subject: 'New SmileCroatia inquiry from ' + name,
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

  // Send a separate receipt confirmation only for website form submissions.
  // The business notification above remains the source of truth if this optional reply fails.
  const confirmationText = [
    'Hello ' + name + ',',
    '',
    'Thank you for contacting Smile Croatia.',
    'We have received your inquiry. Our team will review your message and aims to reply within one business day.',
    '',
    'Please note that this is an automatic confirmation, not a clinical assessment or treatment recommendation.',
    '',
    'Kind regards,',
    'Smile Croatia Team',
    'info@smilecroatia.net',
  ].join('\\n')

  const confirmationHtml = '<p>Hello ' + escapeHtml(name) + ',</p>' +
    '<p>Thank you for contacting Smile Croatia.</p>' +
    '<p>We have received your inquiry. Our team will review your message and aims to reply within one business day.</p>' +
    '<p>Please note that this is an automatic confirmation, not a clinical assessment or treatment recommendation.</p>' +
    '<p>Kind regards,<br><strong>Smile Croatia Team</strong><br>info@smilecroatia.net</p>'

  try {
    const confirmationResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: 'Bearer ' + env.RESEND_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL.includes('<')
          ? env.RESEND_FROM_EMAIL
          : 'Smile Croatia <' + env.RESEND_FROM_EMAIL + '>',
        to: [email],
        reply_to: env.RESEND_TO_EMAIL,
        subject: 'We received your inquiry | Smile Croatia',
        text: confirmationText,
        html: confirmationHtml,
      }),
    })

    if (!confirmationResponse.ok) {
      const confirmationError = await confirmationResponse.json().catch(() => ({}))
      console.error('Resend could not send the inquiry receipt confirmation', confirmationResponse.status, confirmationError?.name || 'unknown error')
    }
  } catch (error) {
    console.error('Could not send the inquiry receipt confirmation', error instanceof Error ? error.message : 'unknown error')
  }

  return json({ success: true })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/inquiry') {
      return sendInquiry(request, env)
    }

    const assetResponse = await env.ASSETS.fetch(request)
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers: securityHeaders(assetResponse.headers),
    })
  },
}
