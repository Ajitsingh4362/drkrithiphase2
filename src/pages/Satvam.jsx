import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import satvamLogoFull from '../assets/satvam-logo-full.png'
import TestimonialsSection from '../components/TestimonialsSection'

const GREEN = '#1f3d2b'
const P = { fontSize: '17px', color: 'rgba(31,61,43,0.82)', lineHeight: '1.95', marginBottom: '18px' }
const H2 = { fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3vw, 38px)', color: GREEN, marginBottom: '24px', fontWeight: 700 }

function Block({ tag, title, bg = '#ffffff', children }) {
  return (
    <section style={{ padding: '80px 0', background: bg }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#4b7c5d', letterSpacing: '2.5px', textTransform: 'uppercase' }}>{tag}</span>
        <div style={{ width: '48px', height: '2px', background: 'var(--gold)', margin: '14px 0 18px' }} />
        <h2 style={H2}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Callout({ children }) {
  return (
    <div style={{ background: GREEN, borderLeft: '3px solid var(--gold)', padding: '24px 28px', margin: '28px 0' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--gold-pale)', fontStyle: 'italic', lineHeight: '1.6', margin: 0 }}>{children}</p>
    </div>
  )
}

const QUESTIONS = [
  'How do we manage the emotional burden?',
  'How do we maintain nutrition and daily functioning?',
  'How do we cope with treatment-related challenges?',
  'How do families provide support without becoming emotionally overwhelmed themselves?',
  'And how do we make informed decisions while navigating a difficult period?',
]

const WHAT_WE_DO = [
  { t: 'Nutritional & lifestyle guidance', d: 'Appropriate nutrition and daily-routine support to help maintain strength and functioning through treatment.' },
  { t: 'Emotional & family counselling', d: 'Support for the patient and the family carrying the emotional weight of a cancer diagnosis.' },
  { t: 'Supportive wellbeing practices', d: 'Practices that help with stress, sleep, fatigue and coping during and after treatment.' },
  { t: 'Carefully assessed complementary care', d: 'Complementary interventions considered only after assessment, in coordination with the treating medical team.' },
]

export default function Satvam() {
  const ref = useRef(null)
  useEffect(() => { if (ref.current) ref.current.classList.add('page-enter') }, [])

  return (
    <div ref={ref} style={{ overflowX: 'hidden' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, #faf7f0 0%, #eef4ee 55%, #faf7f0 100%)', padding: '140px 0 70px', textAlign: 'center' }}>
        <div className="container">
          <img src={satvamLogoFull} alt="SATVAM Integrative Oncology" style={{ height: 'clamp(110px, 15vw, 170px)', width: 'auto', margin: '0 auto 18px', display: 'block' }} />
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 54px)', color: GREEN, fontWeight: 700, margin: '0 0 8px' }}>SATVAM Integrative Oncology</h1>
          <p style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#9c7a3c', marginBottom: '20px' }}>Compassion. Science. Whole-Person Care.</p>
          <p style={{ maxWidth: '680px', margin: '0 auto', fontSize: '17px', lineHeight: 1.9, color: 'rgba(31,61,43,0.8)' }}>
            A supportive, complementary care framework for people living through cancer treatment and the families standing beside them, alongside their primary oncology care.
          </p>
        </div>
      </section>

      {/* Why Satvam */}
      <Block tag="Why Satvam" title="Why Satvam Integrative Oncology?">
        <p style={P}>One of the most meaningful extensions of the Mind Motion Matrix philosophy is Satvam Integrative Oncology.</p>
        <p style={P}>The journey towards establishing Satvam came from recognising the enormous physical, emotional and psychological demands that a cancer diagnosis can place on an individual and their family.</p>
        <Callout>A cancer diagnosis changes more than a medical report.</Callout>
        <p style={P}>It can change routines, relationships, financial priorities, emotional stability, family dynamics and the way a person sees their future. Patients and caregivers often have many questions:</p>
        <ul style={{ ...P, paddingLeft: '22px' }}>{QUESTIONS.map((q, i) => <li key={i} style={{ marginBottom: '6px' }}>{q}</li>)}</ul>
      </Block>

      {/* What we do */}
      <Block tag="What We Do" title="Supportive Care Around Your Oncology Treatment" bg="#f4f8f3">
        <p style={P}>Our intention is to provide a supportive, complementary care framework that respects the patient's primary oncology treatment. Depending on the individual, this may include:</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', margin: '8px 0 28px' }}>
          {WHAT_WE_DO.map(w => (
            <div key={w.t} style={{ background: '#fff', borderRadius: '10px', padding: '22px 20px', border: '1px solid rgba(199,166,106,0.3)' }}>
              <div style={{ width: '32px', height: '3px', background: 'var(--gold)', marginBottom: '12px' }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, color: GREEN, marginBottom: '8px' }}>{w.t}</div>
              <div style={{ fontSize: '15px', color: 'rgba(31,61,43,0.75)', lineHeight: 1.7 }}>{w.d}</div>
            </div>
          ))}
        </div>
        <p style={P}>Where homeopathy or other complementary approaches are considered, they are not presented as cancer treatments or substitutes for evidence-based oncology care. Their suitability, limitations and potential interactions must be assessed carefully in coordination with the treating medical team.</p>
      </Block>

      {/* Purpose */}
      <Block tag="Our Purpose" title="Why We Started Satvam">
        <p style={P}>Conventional oncology remains central to cancer diagnosis and treatment. At Satvam, our intention is not to replace oncology treatment, interfere with prescribed protocols or promise a cure.</p>
        <p style={P}>We want patients and families to have access to thoughtful support, honest conversations and guidance that respects both their medical journey and their human experience.</p>
        <p style={P}>At Satvam, we want to make the journey less isolating, better informed and more supported.</p>
        <Callout>Cancer care is not only about the disease. It is also about the person living through the experience and the family standing beside them.</Callout>
      </Block>

      {/* Satvam testimonials */}
      <TestimonialsSection brand="satvam" tag="Satvam Integrative Oncology" heading="Feedback From Patients & Families" subheading="Experiences shared by people supported through Satvam." background="#f4f8f3" />

      {/* Contact */}
      <section style={{ background: GREEN, padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '860px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4vw, 40px)', color: '#fff', marginBottom: '14px' }}>Contact Satvam</h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', marginBottom: '32px', lineHeight: 1.8 }}>
            Speak with us about supportive care for yourself or a family member.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '36px', textAlign: 'left' }}>
            {[
              { t: 'Call / WhatsApp', v: '+91 90193 72125', href: 'tel:+919019372125' },
              { t: 'Email', v: 'contact@mindmotionmatrix.com', href: 'mailto:contact@mindmotionmatrix.com' },
              { t: 'Clinic Address', v: '# 4, Sri Muthyalamma Devi Street K, Seppings Road Cross, Bangalore – 560001' },
            ].map(c => (
              <div key={c.t} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(199,166,106,0.3)', padding: '20px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: 'var(--gold)', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>{c.t}</div>
                {c.href
                  ? <a href={c.href} style={{ color: 'var(--gold-pale)', fontSize: '15px', wordBreak: 'break-word' }}>{c.v}</a>
                  : <div style={{ color: 'var(--gold-pale)', fontSize: '15px', lineHeight: 1.6 }}>{c.v}</div>}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact"><button className="btn-primary">Book a Consultation</button></Link>
            <a href={'https://wa.me/919019372125?text=' + encodeURIComponent("Hello, I'd like to know more about Satvam Integrative Oncology.")} target="_blank" rel="noopener noreferrer">
              <button className="btn-primary" style={{ background: '#25D366', color: '#fff' }}>WhatsApp Us</button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
