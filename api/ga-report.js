// Vercel serverless function: Google Analytics (GA4) report for the admin panel.
// Env vars (Vercel → Settings → Environment Variables):
//   GA_SERVICE_ACCOUNT_JSON  full JSON key of a Google Cloud service account (Viewer on the GA property)
//   GA_PROPERTY_ID           GA4 property id (default 569249777)
import crypto from 'crypto'

const PROPERTY = process.env.GA_PROPERTY_ID || '569249777'
const ADMIN_KEY = process.env.VITE_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'drKrithi@2024'

let cachedToken = null

function b64url(buf) { return Buffer.from(buf).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_') }

async function getToken(sa) {
  if (cachedToken && cachedToken.exp > Date.now() + 60000) return cachedToken.token
  const now = Math.floor(Date.now() / 1000)
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = b64url(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }))
  const signer = crypto.createSign('RSA-SHA256'); signer.update(`${header}.${claims}`)
  const jwt = `${header}.${claims}.${b64url(signer.sign(sa.private_key))}`
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  })
  const j = await r.json()
  if (!r.ok) throw new Error('Google login failed: ' + (j.error_description || j.error))
  cachedToken = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 }
  return j.access_token
}

async function ga(token, method, body) {
  const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${PROPERTY}:${method}`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  const j = await r.json()
  if (!r.ok) throw new Error(j.error?.message || 'GA request failed')
  return j
}

const rows = (rep) => (rep.rows || []).map(r => ({ dims: r.dimensionValues.map(d => d.value), vals: r.metricValues.map(m => Number(m.value)) }))

export default async function handler(req, res) {
  if (req.headers['x-admin-key'] !== ADMIN_KEY) return res.status(401).json({ error: 'Unauthorized' })
  if (!process.env.GA_SERVICE_ACCOUNT_JSON) return res.status(503).json({ error: 'not_configured' })
  const days = [7, 28, 90].includes(Number(req.query.days)) ? Number(req.query.days) : 28
  const dateRanges = [{ startDate: `${days}daysAgo`, endDate: 'today' }]
  try {
    const sa = JSON.parse(process.env.GA_SERVICE_ACCOUNT_JSON)
    const token = await getToken(sa)
    const top = (dim, metric, limit = 8) => ga(token, 'runReport', { dateRanges, dimensions: [{ name: dim }], metrics: [{ name: metric }], orderBys: [{ metric: { metricName: metric }, desc: true }], limit })
    const [totals, daily, pages, sources, cities, devices, events, realtime] = await Promise.all([
      ga(token, 'runReport', { dateRanges, metrics: ['activeUsers', 'newUsers', 'sessions', 'screenPageViews', 'averageSessionDuration'].map(name => ({ name })) }),
      ga(token, 'runReport', { dateRanges, dimensions: [{ name: 'date' }], metrics: [{ name: 'activeUsers' }], orderBys: [{ dimension: { dimensionName: 'date' } }] }),
      top('pagePath', 'screenPageViews', 10),
      top('sessionDefaultChannelGroup', 'sessions'),
      top('city', 'activeUsers'),
      top('deviceCategory', 'activeUsers', 4),
      ga(token, 'runReport', { dateRanges, dimensions: [{ name: 'eventName' }], metrics: [{ name: 'eventCount' }], dimensionFilter: { filter: { fieldName: 'eventName', inListFilter: { values: ['click_call', 'click_whatsapp', 'form_submit', 'generate_lead'] } } } }),
      ga(token, 'runRealtimeReport', { metrics: [{ name: 'activeUsers' }] }),
    ])
    const t = rows(totals)[0]?.vals || [0, 0, 0, 0, 0]
    const list = (rep) => rows(rep).map(r => ({ label: r.dims[0], value: r.vals[0] }))
    res.setHeader('Cache-Control', 'no-store')
    res.status(200).json({
      days,
      realtime: rows(realtime)[0]?.vals[0] || 0,
      totals: { users: t[0], newUsers: t[1], sessions: t[2], views: t[3], avgDuration: t[4] },
      daily: rows(daily).map(r => ({ date: r.dims[0], value: r.vals[0] })),
      pages: list(pages), sources: list(sources), cities: list(cities), devices: list(devices), events: list(events),
    })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}
