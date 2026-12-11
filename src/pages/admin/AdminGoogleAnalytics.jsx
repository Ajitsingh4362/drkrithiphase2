import { useEffect, useState } from 'react'
import { ADMIN_PASSWORD } from '../../lib/supabase'

const GA_LINK = 'https://analytics.google.com/analytics/web/#/a420178910p569249777/reports/intelligenthome'
const BAR = 'var(--teal)'
const PAGE_NAMES = { '/': 'Home', '/about': 'About', '/contact': 'Contact', '/programs': 'Programs', '/specializations': 'Specializations', '/blog': 'Blog', '/faq': 'FAQ', '/events': 'Events', '/gallery': 'Gallery', '/satvam': 'Satvam' }
const EVENT_NAMES = { click_call: 'Call button clicks', click_whatsapp: 'WhatsApp button clicks', form_submit: 'Form submissions', generate_lead: 'Leads' }

const card = { background: 'var(--white)', border: '1px solid rgba(15,39,68,0.06)', borderRadius: '10px', padding: '20px', boxShadow: 'var(--shadow-sm)' }
const label = { fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }

function fmtDuration(s) {
  const m = Math.floor(s / 60), sec = Math.round(s % 60)
  return m ? `${m}m ${sec}s` : `${sec}s`
}

function Tile({ title, value, note }) {
  return (
    <div style={card}>
      <div style={label}>{title}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: 700, color: 'var(--navy-800)', margin: '6px 0 2px' }}>{value}</div>
      {note && <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{note}</div>}
    </div>
  )
}

// Ranked list with thin horizontal bars; single hue, value shown as text
function RankList({ title, items, nameOf = x => x, unit }) {
  const max = Math.max(1, ...items.map(i => i.value))
  return (
    <div style={card}>
      <div style={{ ...label, marginBottom: '14px' }}>{title}</div>
      {!items.length && <div style={{ fontSize: '14px', color: 'var(--text-light)' }}>No data yet</div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map(i => (
          <div key={i.label} title={`${nameOf(i.label)}: ${i.value.toLocaleString('en-IN')} ${unit}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '14px', color: 'var(--navy-800)', marginBottom: '4px' }}>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{nameOf(i.label)}</span>
              <span style={{ fontWeight: 600, flexShrink: 0 }}>{i.value.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(15,39,68,0.06)', borderRadius: '4px' }}>
              <div style={{ width: `${(i.value / max) * 100}%`, height: '100%', background: BAR, borderRadius: '4px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Daily visitors: single-series column chart with hover tooltip
function DailyChart({ data, days }) {
  const [hover, setHover] = useState(null)
  // GA skips days with no visitors; fill them with 0
  const map = Object.fromEntries(data.map(d => [d.date, d.value]))
  const series = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10).replace(/-/g, '')
    series.push({ date: d, value: map[key] || 0 })
  }
  const max = Math.max(1, ...series.map(s => s.value))
  const fmt = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  return (
    <div style={card}>
      <div style={{ ...label, marginBottom: '14px' }}>Visitors per day — last {days} days</div>
      <div style={{ position: 'relative', height: '160px', display: 'flex', alignItems: 'flex-end', gap: '2px', borderBottom: '1px solid rgba(15,39,68,0.12)' }}
        onMouseLeave={() => setHover(null)}>
        {series.map((s, i) => (
          <div key={i} onMouseEnter={() => setHover(i)} style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', cursor: 'default' }}>
            <div style={{ width: '100%', height: `${(s.value / max) * 100}%`, minHeight: s.value ? '2px' : 0, background: BAR, opacity: hover === null || hover === i ? 1 : 0.45, borderRadius: '4px 4px 0 0' }} />
          </div>
        ))}
        {hover !== null && (
          <div style={{ position: 'absolute', top: 0, left: `${Math.min(80, (hover / series.length) * 100)}%`, background: 'var(--navy-800)', color: '#fff', fontSize: '12px', padding: '6px 10px', borderRadius: '6px', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
            {fmt(series[hover].date)}: <strong>{series[hover].value}</strong> visitors
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-light)', marginTop: '6px' }}>
        <span>{fmt(series[0].date)}</span><span>Peak: {max} / day</span><span>{fmt(series[series.length - 1].date)}</span>
      </div>
    </div>
  )
}

function SetupHelp() {
  return (
    <div style={{ ...card, lineHeight: 1.8, fontSize: '14px', color: 'var(--navy-800)' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '10px' }}>One-time setup needed</h3>
      <p>To show Google Analytics data here, add a Google service account key to Vercel. Your developer can do this in about 10 minutes.</p>
      <p style={{ marginTop: '10px' }}>Meanwhile you can open the full report in Google Analytics:</p>
      <a href={GA_LINK} target="_blank" rel="noopener noreferrer" className="admin-btn-primary" style={{ display: 'inline-block', marginTop: '12px' }}>Open Google Analytics ↗</a>
    </div>
  )
}

export default function AdminGoogleAnalytics() {
  const [days, setDays] = useState(28)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true); setError('')
    fetch(`/api/ga-report?days=${days}`, { headers: { 'x-admin-key': ADMIN_PASSWORD } })
      .then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || `Error ${r.status}`); return j })
      .then(setData)
      .catch(e => { setData(null); setError(e.message) })
      .finally(() => setLoading(false))
  }, [days])

  const ev = Object.fromEntries((data?.events || []).map(e => [e.label, e.value]))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <h1>Google Analytics</h1>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          {[7, 28, 90].map(d => (
            <button key={d} onClick={() => setDays(d)} className={days === d ? 'admin-btn-primary admin-btn-sm' : 'admin-btn-outline admin-btn-sm'}>Last {d} days</button>
          ))}
          <a href={GA_LINK} target="_blank" rel="noopener noreferrer" className="admin-btn-outline admin-btn-sm">Open in Google ↗</a>
        </div>
      </div>

      {loading && <p className="admin-empty">Loading Google Analytics…</p>}
      {!loading && error === 'not_configured' && <SetupHelp />}
      {!loading && error && error !== 'not_configured' && (
        <div style={{ ...card, color: '#8f3d3d' }}>Could not load Google Analytics: {error}
          <div style={{ marginTop: '10px' }}><a href={GA_LINK} target="_blank" rel="noopener noreferrer">Open Google Analytics ↗</a></div>
        </div>
      )}

      {!loading && data && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
            <Tile title="On site right now" value={data.realtime} note="last 30 minutes" />
            <Tile title="Visitors" value={data.totals.users.toLocaleString('en-IN')} note={`${data.totals.newUsers.toLocaleString('en-IN')} new`} />
            <Tile title="Page views" value={data.totals.views.toLocaleString('en-IN')} />
            <Tile title="Visits" value={data.totals.sessions.toLocaleString('en-IN')} note={`avg ${fmtDuration(data.totals.avgDuration)}`} />
            <Tile title="Call clicks" value={ev.click_call || 0} note="mobile bar" />
            <Tile title="WhatsApp clicks" value={ev.click_whatsapp || 0} note="mobile bar" />
          </div>
          <DailyChart data={data.daily} days={data.days} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            <RankList title="Top pages" items={data.pages} unit="views" nameOf={p => PAGE_NAMES[p] || p} />
            <RankList title="Where visitors came from" items={data.sources} unit="visits" />
            <RankList title="Top cities" items={data.cities} unit="visitors" nameOf={c => c === '(not set)' ? 'Unknown' : c} />
            <RankList title="Devices" items={data.devices} unit="visitors" nameOf={d => d.charAt(0).toUpperCase() + d.slice(1)} />
            <RankList title="Contact actions" items={data.events} unit="clicks" nameOf={e => EVENT_NAMES[e] || e} />
          </div>
        </div>
      )}
    </div>
  )
}
