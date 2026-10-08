import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import QRCode from 'qrcode'
import { supabase } from '../lib/supabase'
import { EVENTS, UPI_ID, UPI_NAME } from '../data/events'

const ADMIN_WHATSAPP = '919019372125'
const MAX_SEATS = 4

const inr = n => '₹' + Number(n).toLocaleString('en-IN')
const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '')

function upiLink(event, amount, name) {
  const note = `${event.title} - ${name}`.replace(/[^\w\s-]/g, '').slice(0, 50)
  // Manually built (no URLSearchParams) — kuch UPI apps "+" ko space nahi samajhte aur "%40" pe UPI ID galat padhte hain
  return `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(note)}`
}

const label = { fontSize: '10px', color: '#9c7a3c', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: 600 }
const inp = {
  width: '100%', background: '#ffffff',
  border: '1px solid rgba(199,166,106,0.4)', borderRadius: '2px',
  padding: '13px 16px', color: 'var(--navy-800)',
  fontSize: '14px', fontFamily: 'var(--font-body)',
  outline: 'none', boxSizing: 'border-box',
}

export default function Events() {
  const ref = useRef(null)
  useEffect(() => { if (ref.current) ref.current.classList.add('page-enter') }, [])

  return (
    <div ref={ref} style={{ overflowX: 'hidden' }}>
      <section style={{ background: 'linear-gradient(160deg, var(--ivory) 0%, #e9f3f6 100%)', padding: '140px 0 50px' }}>
        <div className="container">
          <span className="section-tag">Upcoming Events</span>
          <div className="gold-line" />
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 5vw, 56px)', color: 'var(--navy-800)', fontWeight: 600, marginBottom: '14px' }}>
            Events &amp; Retreats
          </h1>
          <p style={{ fontSize: '17px', color: 'var(--text-muted)', maxWidth: '560px', lineHeight: '1.8' }}>
            Live wellness experiences by Mind Motion Matrix. Seats are limited — reserve yours below.
          </p>
        </div>
      </section>

      {EVENTS.map(ev => <EventBlock key={ev.slug} event={ev} />)}
    </div>
  )
}

function EventBlock({ event }) {
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', seats: 1, message: '' })
  const [error, setError] = useState('')
  const [showPay, setShowPay] = useState(false)
  const [done, setDone] = useState(false)

  const amount = event.price * Number(form.seats)
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const proceed = () => {
    const digits = form.phone.replace(/\D/g, '')
    if (!form.name.trim()) return setError('Please enter your full name.')
    if (digits.length < 10) return setError('Please enter a valid phone / WhatsApp number.')
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return setError('Please enter a valid email address.')
    setError('')
    setShowPay(true)
  }

  return (
    <section style={{ padding: '40px 0 100px', background: 'linear-gradient(180deg, #e9f3f6 0%, var(--ivory) 40%)' }}>
      <div className="container">
        {/* Poster */}
        <div style={{ borderRadius: '6px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(199,166,106,0.3)', marginBottom: '28px', position: 'relative' }}>
          <img src={event.image} alt={`${event.title} — ${event.dateLabel}, ${event.venue}`}
            style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '64px' }}>
          <button className="btn-primary cta-blink" onClick={scrollToForm} style={{ padding: '16px 40px', fontSize: '14px' }}>
            🎟️ Book Your Seat — {inr(event.price)}
          </button>
        </div>

        <div className="event-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '48px', alignItems: 'start' }}>
          {/* Details */}
          <div style={{ minWidth: 0 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.4vw, 42px)', color: 'var(--navy-800)', marginBottom: '10px' }}>
              {event.emoji} {event.title}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--teal)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              {event.tagline}
            </p>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: '1.85', marginBottom: '32px', maxWidth: '560px' }}>
              {event.intro}
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--navy-800)', marginBottom: '16px' }}>✨ Benefits</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 36px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {event.benefits.map(b => (
                <li key={b} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: 'var(--charcoal)', lineHeight: '1.6' }}>
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(30,111,106,0.12)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', flexShrink: 0, marginTop: '1px' }}>✓</span>
                  {b}
                </li>
              ))}
            </ul>

            <div style={{ background: 'var(--navy-800)', borderRadius: '4px', padding: '8px 0', border: '1px solid rgba(199,166,106,0.2)' }}>
              {[
                ['🕐', event.duration],
                ['📅', event.dateLabel],
                ['📍', event.venue],
                ['⏰', event.time],
                ['☕', event.extra],
                ['📞', event.phone],
              ].map(([icon, text]) => (
                <div key={icon} style={{ display: 'flex', gap: '14px', alignItems: 'center', padding: '12px 22px', fontSize: '14px', color: 'rgba(255,255,255,0.88)' }}>
                  <span style={{ fontSize: '17px' }}>{icon}</span>
                  {icon === '📞'
                    ? <a href={`tel:${event.phone.replace(/\s/g, '')}`} style={{ color: 'var(--gold-pale)' }}>{text}</a>
                    : <span>{text}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Booking form */}
          <div ref={formRef} style={{ scrollMarginTop: '110px', background: 'linear-gradient(160deg, #ffffff 0%, #f7ecd9 100%)', padding: '36px', borderRadius: '2px', border: '1px solid rgba(199,166,106,0.35)', minWidth: 0, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--gold)' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: 'var(--navy-800)', marginBottom: '16px' }}>Book Your Seat</h3>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span style={{ fontSize: '34px', fontWeight: 700, color: 'var(--navy-800)', fontFamily: 'var(--font-display)' }}>{inr(event.price)}</span>
              <span style={{ fontSize: '16px', color: 'rgba(15,39,68,0.45)', textDecoration: 'line-through' }}>{inr(event.regularPrice)}</span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#fff', background: '#c0392b', padding: '3px 8px', borderRadius: '2px' }}>
                Save {inr(event.regularPrice - event.price)}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#9c7a3c', fontWeight: 600, marginBottom: '24px' }}>
              🔥 {event.offerLabel} · per person · 🎟️ Limited seats
            </p>

            {done ? (
              <div style={{ background: 'rgba(30,111,106,0.1)', border: '1px solid rgba(30,111,106,0.35)', borderRadius: '2px', padding: '22px', fontSize: '14px', color: 'var(--teal)', lineHeight: '1.7' }}>
                <div style={{ fontSize: '22px', marginBottom: '6px' }}>✅</div>
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>Booking received!</div>
                <div style={{ color: 'var(--charcoal)' }}>
                  Thank you. Our team will verify your payment and confirm your seat on WhatsApp shortly.
                  For any help call <a href={`tel:${event.phone.replace(/\s/g, '')}`}>{event.phone}</a>.
                </div>
                <button className="btn-outline-dark" style={{ marginTop: '16px' }}
                  onClick={() => { setDone(false); setForm({ name: '', phone: '', email: '', seats: 1, message: '' }) }}>
                  Book another seat
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={label} htmlFor="ev-name">Full Name *</label>
                  <input id="ev-name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" style={inp} autoComplete="name" />
                </div>
                <div className="form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div>
                    <label style={label} htmlFor="ev-phone">Phone / WhatsApp *</label>
                    <input id="ev-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" style={inp} inputMode="tel" autoComplete="tel" />
                  </div>
                  <div>
                    <label style={label} htmlFor="ev-seats">Seats</label>
                    <select id="ev-seats" name="seats" value={form.seats} onChange={handleChange} style={{ ...inp, cursor: 'pointer' }}>
                      {Array.from({ length: MAX_SEATS }, (_, i) => i + 1).map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'seat' : 'seats'} — {inr(event.price * n)}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={label} htmlFor="ev-email">Email</label>
                  <input id="ev-email" name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" style={inp} inputMode="email" autoComplete="email" />
                </div>
                <div>
                  <label style={label} htmlFor="ev-msg">Anything we should know?</label>
                  <textarea id="ev-msg" name="message" value={form.message} onChange={handleChange} rows={3}
                    placeholder="Health conditions, guest names, etc. (optional)" style={{ ...inp, resize: 'vertical', lineHeight: '1.6' }} />
                </div>

                {error && (
                  <div style={{ background: 'rgba(180,60,40,0.1)', border: '1px solid rgba(180,60,40,0.3)', borderRadius: '2px', padding: '12px 14px', fontSize: '13px', color: '#b03a2e' }}>
                    ⚠️ {error}
                  </div>
                )}

                <button onClick={proceed} className="cta-blink"
                  style={{
                    width: '100%', background: 'var(--navy-800)', color: '#fff', border: 'none', padding: '16px',
                    borderRadius: '2px', fontSize: '14px', fontWeight: 700, cursor: 'pointer',
                    fontFamily: 'var(--font-body)', letterSpacing: '1px',
                  }}>
                  💳 Pay Online {inr(amount)} via UPI
                </button>
                <p style={{ fontSize: '11px', color: 'rgba(15,39,68,0.5)', textAlign: 'center', lineHeight: '1.6' }}>
                  GPay, PhonePe, Paytm or any UPI app · 🔒 Your details are safe with us
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showPay && (
        <PayModal
          event={event}
          form={form}
          amount={amount}
          onClose={() => setShowPay(false)}
          onDone={() => { setShowPay(false); setDone(true) }}
        />
      )}

      <style>{`
        @media (max-width: 900px) { .event-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
        @media (max-width: 520px) { .form-row-2 { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function PayModal({ event, form, amount, onClose, onDone }) {
  const link = upiLink(event, amount, form.name)
  const mobile = isMobile()
  const [qr, setQr] = useState('')
  const [showQr, setShowQr] = useState(!mobile)
  const [utr, setUtr] = useState('')
  const [copied, setCopied] = useState(false)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    QRCode.toDataURL(link, { width: 260, margin: 1, color: { dark: '#0F2744', light: '#ffffff' } })
      .then(setQr).catch(() => setQr(''))
  }, [link])

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  const copyUpi = async () => {
    try { await navigator.clipboard.writeText(UPI_ID); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch (_) {}
  }

  const confirm = async () => {
    setSaving(true); setErr('')
    const lines = [
      `🎟️ EVENT BOOKING — ${event.title}`,
      `Seats: ${form.seats}`,
      `Amount: ${inr(amount)} (UPI to ${UPI_ID})`,
      `Payment: Customer says paid — please verify`,
      `UTR / Txn ID: ${utr.trim() || 'not provided'}`,
      form.message.trim() ? `Note: ${form.message.trim()}` : null,
    ].filter(Boolean)

    const { error } = await supabase.from('appointments').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      service: `Event: ${event.title}`,
      message: lines.join('\n'),
      preferred_date: event.date,
      preferred_time: event.time,
      status: 'pending',
    })

    if (error) {
      setSaving(false)
      setErr('Could not save your booking. Please try again or call ' + event.phone + '.')
      return
    }

    const waMsg = encodeURIComponent(
      `🎟️ New Event Booking — ${event.title}\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nSeats: ${form.seats}\nAmount: ${inr(amount)}\nUTR: ${utr.trim() || 'N/A'}`
    )
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${waMsg}`, '_blank')
    onDone()
  }

  // Portal: page-enter animation ka transform position:fixed ko tod deta hai, isliye body mein render
  return createPortal(
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(15,39,68,0.75)', zIndex: 1100,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', overflowY: 'auto',
    }}>
      <div role="dialog" aria-modal="true" aria-label="Pay via UPI" onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: '8px', padding: '26px', maxWidth: '380px', width: '100%',
        textAlign: 'center', border: '1px solid rgba(199,166,106,0.4)', maxHeight: '94vh', overflowY: 'auto',
      }}>
        <div style={{ fontSize: '12px', color: '#9c7a3c', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700 }}>
          {event.title} · {form.seats} {Number(form.seats) === 1 ? 'seat' : 'seats'}
        </div>
        <div style={{ fontSize: '34px', color: 'var(--navy-800)', fontWeight: 700, margin: '6px 0 16px', fontFamily: 'var(--font-display)' }}>
          {inr(amount)}
        </div>

        <a href={link} style={{
          display: 'block', background: '#1E6F6A', color: '#fff', padding: '15px', borderRadius: '4px',
          fontSize: '15px', fontWeight: 700, textDecoration: 'none', letterSpacing: '0.5px',
        }}>
          📲 Pay {inr(amount)} with UPI App
        </a>
        {!mobile && (
          <p style={{ fontSize: '11px', color: 'rgba(15,39,68,0.55)', marginTop: '8px' }}>
            On a computer? Scan the QR below with your phone.
          </p>
        )}

        {showQr ? (
          qr && <img src={qr} alt={`UPI QR for ${inr(amount)}`} style={{ width: '220px', maxWidth: '100%', margin: '14px auto 0', display: 'block', border: '1px solid rgba(199,166,106,0.3)', borderRadius: '6px' }} />
        ) : (
          <button onClick={() => setShowQr(true)} style={{ background: 'none', border: 'none', color: 'var(--teal)', fontSize: '12px', marginTop: '10px', cursor: 'pointer', textDecoration: 'underline' }}>
            Show QR code instead
          </button>
        )}

        <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '13px', color: 'var(--navy-800)' }}>
          UPI ID: <strong>{UPI_ID}</strong>
          <button onClick={copyUpi} style={{ border: '1px solid rgba(199,166,106,0.5)', background: '#fff', borderRadius: '2px', padding: '3px 8px', fontSize: '11px', cursor: 'pointer' }}>
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>

        <div style={{ borderTop: '1px solid rgba(15,39,68,0.08)', marginTop: '18px', paddingTop: '16px', textAlign: 'left' }}>
          <label style={label} htmlFor="ev-utr">UPI Transaction / UTR ID (optional)</label>
          <input id="ev-utr" value={utr} onChange={e => setUtr(e.target.value)} placeholder="e.g. 4281XXXXXXXX" style={inp} />
        </div>

        {err && <p style={{ fontSize: '12px', color: '#b03a2e', marginTop: '10px' }}>⚠️ {err}</p>}

        <button onClick={confirm} disabled={saving} style={{
          width: '100%', background: saving ? 'rgba(199,166,106,0.5)' : 'var(--gold)', color: 'var(--navy-800)',
          border: 'none', padding: '14px', borderRadius: '2px', fontSize: '13px', fontWeight: 700,
          cursor: saving ? 'not-allowed' : 'pointer', marginTop: '14px', fontFamily: 'var(--font-body)', letterSpacing: '1px',
        }}>
          {saving ? 'Saving…' : "✅ I've Paid — Confirm My Seat"}
        </button>
        <button onClick={onClose} style={{ width: '100%', background: 'transparent', color: 'rgba(15,39,68,0.6)', border: 'none', padding: '10px', fontSize: '12px', cursor: 'pointer', marginTop: '4px' }}>
          Cancel
        </button>
      </div>
    </div>,
    document.body
  )
}
