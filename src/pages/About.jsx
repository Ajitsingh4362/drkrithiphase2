import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import drKirthiProfileImg from '../assets/dr-kirthi-profile.jpg'
import TestimonialsSection from '../components/TestimonialsSection'

const P = { fontSize: '17px', color: 'var(--text-muted)', lineHeight: '1.95', marginBottom: '18px' }
const H2 = { fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3vw, 38px)', color: 'var(--navy-800)', marginBottom: '24px', fontWeight: 600 }

function Block({ tag, title, bg = 'var(--white)', children }) {
  return (
    <section style={{ padding: '80px 0', background: bg }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="section-tag">{tag}</span>
        <div className="gold-line" />
        <h2 style={H2}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Lines({ items }) {
  return items.map((t, i) => <p key={i} style={P}>{t}</p>)
}

function Callout({ children }) {
  return (
    <div style={{ background: 'var(--navy-800)', borderLeft: '3px solid var(--gold)', padding: '24px 28px', margin: '28px 0' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--gold-pale)', fontStyle: 'italic', lineHeight: '1.6', margin: 0 }}>{children}</p>
    </div>
  )
}

const DIMENSIONS = [
  { n: 'First', t: 'Physical health', d: 'We explore the presenting complaints, medical history, relevant investigations, lifestyle, nutrition, sleep, digestive health and other physical factors.' },
  { n: 'Second', t: 'Emotional wellbeing', d: 'We explore stress, emotional responses, unresolved concerns, coping mechanisms and the impact of life experiences on everyday functioning.' },
  { n: 'Third', t: 'Behavioural patterns', d: 'We look at routines, habits, thought patterns, motivation, consistency and the everyday decisions that influence health.' },
  { n: 'Fourth', t: 'Lifestyle and environmental influences', d: "Nutrition, physical activity, rest, work pressures, relationships and the individual's surroundings are considered where relevant." },
  { n: 'Fifth', t: 'Individualised care planning', d: 'Based on the assessment, we identify what needs attention, what support may be appropriate and when referral or coordination with another healthcare professional is necessary.' },
]

const WHO = [
  'People experiencing recurring or chronic health concerns who want to explore supportive approaches alongside appropriate medical care.',
  'Individuals navigating autoimmune conditions, digestive concerns, hormonal and menstrual health challenges, weight management difficulties and lifestyle-related health issues.',
  'People experiencing stress, emotional exhaustion, anxiety-related difficulties, sleep disturbances and the physical impact of prolonged stress.',
  'Women navigating different phases of reproductive health and wellbeing.',
  "Parents seeking guidance and appropriate support for children's developmental, behavioural and emotional wellbeing.",
  'Professionals, entrepreneurs, business leaders and high-performing individuals who have spent years investing in their careers but may have neglected their own health.',
]

const WHY_US = [
  'We take the time to understand your concerns, your history, your expectations and the areas where you may need additional support.',
  'We look beyond a single symptom, while respecting the importance of proper diagnosis and medical evaluation.',
  'We work towards individualised care planning rather than assuming that everyone requires the same interventions.',
  'We value emotional wellbeing as much as physical health.',
  'We recognise the importance of collaboration with other healthcare professionals.',
  'We believe that patients deserve clarity about what an intervention can and cannot do.',
]

const QUALS = [
  { icon: '🎓', year: 'Foundation', title: 'Homeopathic Medicine', sub: 'BHMS — Core clinical training in Homeopathic Medicine' },
  { icon: '🧠', year: 'Advanced', title: 'Counseling & Psychotherapy', sub: 'Certified Psychotherapist and Counsellor' },
  { icon: '🌏', year: 'International', title: 'Australia — Newcastle', sub: 'International clinical exposure and practice in Australia' },
  { icon: '🔬', year: 'Integrative', title: 'Acupuncture & Allied Sciences', sub: 'Acupuncture principles, Positive Psychology, NLP' },
  { icon: '🧘', year: 'Holistic', title: 'Mindfulness & Wellness Education', sub: 'Mindfulness practitioner and Integrative Health Educator' },
]

export default function About() {
  const ref = useRef(null)
  useEffect(() => { if (ref.current) ref.current.classList.add('page-enter') }, [])

  return (
    <div ref={ref} style={{ overflowX: 'hidden' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, var(--ivory) 0%, #eef6f3 100%)', padding: '140px 0 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(30,111,106,0.05) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div style={{ position: 'absolute', top: '100px', right: '80px', width: '250px', height: '250px', border: '1px solid rgba(199,166,106,0.12)', transform: 'rotate(45deg)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
            <div style={{ width: '32px', height: '1px', background: 'var(--gold)' }} />
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-body)', fontWeight: 600, color: '#9c7a3c', letterSpacing: '2.5px', textTransform: 'uppercase' }}>About</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(38px, 5vw, 68px)', color: 'var(--navy-800)', fontWeight: 600, marginBottom: '20px' }}>
            Dr. Kirthi Kakade
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--teal)', fontFamily: 'var(--font-display)', fontStyle: 'italic', marginBottom: '16px' }}>
            The Philosophy Behind Your Health. The Person Behind Your Diagnosis.
          </p>
          <p style={{ fontSize: '17px', color: 'var(--text-muted)', maxWidth: '580px', lineHeight: '1.8', fontWeight: 400 }}>
            Executive Integrative Health Specialist with over 16 years of experience across homeopathy, counselling, psychotherapy and complementary health approaches.
          </p>
        </div>
      </section>

      {/* Bio */}
      <section style={{ padding: '90px 0', background: 'var(--ivory)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '72px', alignItems: 'start' }} className="two-col-grid">

            {/* Card */}
            <div style={{ background: 'var(--navy-800)', borderRadius: '2px', padding: '40px', border: '1px solid rgba(199,166,106,0.15)', position: 'sticky', top: '100px' }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', margin: '0 auto 20px', border: '2px solid rgba(199,166,106,0.3)', overflow: 'hidden' }}>
                <img src={drKirthiProfileImg} alt="Dr. Kirthi Kakade" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--gold-pale)', fontWeight: 600 }}>Dr. Kirthi Kakade</div>
                <div style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '6px' }}>Mind Motion Matrix</div>
              </div>
              <div style={{ borderTop: '1px solid rgba(199,166,106,0.15)', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  { label: 'Experience', value: '16+ Years' },
                  { label: 'Training', value: 'India & Australia' },
                  { label: 'Disciplines', value: '6+ Healing Sciences' },
                  { label: 'Specialization', value: 'Mind-Body Medicine' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</span>
                    <span style={{ fontSize: '13px', color: 'var(--gold-pale)', fontWeight: 500 }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '28px' }}>
                <Link to="/contact"><button className="btn-primary cta-blink" style={{ width: '100%', justifyContent: 'center' }}>Book Consultation</button></Link>
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="section-tag">About Me</span>
              <div className="gold-line" />
              <h2 style={H2}>The Person Behind Mind Motion Matrix</h2>
              <Lines items={[
                'I am Dr Kirthi Kakade, an Executive Integrative Health Specialist, with over 16 years of experience across homeopathy, counselling, psychotherapy and complementary health approaches.',
                'My professional journey began with a degree in homeopathic medicine. But over the years, my clinical experience made me realise something important. Understanding illness requires more than understanding the physical symptoms. It requires understanding the individual.',
                "This led me to pursue a Master's degree in Counselling and Psychotherapy, followed by advanced studies in Acupuncture and Traditional Chinese Medicine. I have also trained in areas including NLP, life coaching, mindfulness and other approaches that help individuals understand their behavioural, emotional and lifestyle patterns.",
                'My experience has taken me across clinical practice, aesthetic and wellness consultations, chronic health concerns, psychosomatic presentations, emotional wellbeing and personalised health support.',
                'I have worked with people dealing with very different challenges. But one common observation stayed with me.',
              ]} />
              <Callout>"Two individuals can have the same diagnosis and yet have completely different experiences of illness."</Callout>
              <Lines items={[
                'Their histories are different. Their stressors are different. Their lifestyles, coping mechanisms, emotional responses and health priorities are different. So why should we assume that one standardised approach will adequately address every individual\'s needs?',
                'My journey gradually moved beyond practising one discipline. It became about understanding how different dimensions of health interact, where additional support may be useful, and how care can be better coordinated around the individual.',
                'That is the perspective I bring to Mind Motion Matrix.',
              ]} />
              <p style={{ fontSize: '12px', color: 'var(--text-light)', margin: '0 0 32px', letterSpacing: '1px' }}>— DR. KIRTHI KAKADE</p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {['Homeopathic Physician', 'Psychotherapist', 'Counsellor', 'Mind-Body Specialist', 'NLP Practitioner', 'Mindfulness Expert', 'Women\'s Health', 'Australia Trained'].map((tag, i) => (
                  <span key={i} style={{ background: 'rgba(15,39,68,0.06)', border: '1px solid rgba(15,39,68,0.12)', color: 'var(--navy-800)', fontSize: '11px', padding: '5px 14px', borderRadius: '2px', fontWeight: 500, letterSpacing: '0.5px' }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why MMM was born */}
      <Block tag="Our Purpose" title="Why Mind Motion Matrix Was Born">
        <Lines items={[
          'Mind Motion Matrix was not born simply to create another healthcare brand. It was born out of a realisation.',
          'People do not necessarily need more health information. They need help making sense of their health.',
          'We have become very good at identifying conditions, prescribing interventions and discussing individual symptoms. But how often do we pause to understand the entire picture?',
          "Consider someone struggling with weight management. We can discuss calorie intake, exercise and diet plans. But what about sleep deprivation? Chronic stress? Emotional eating? Hormonal health? Gut health? Daily routines? The individual's relationship with food?",
          'Or consider someone experiencing recurring digestive complaints. Is it only about food? What role might stress, lifestyle, sleep, medication history and other underlying health factors play?',
          'Consider a professional who appears successful, productive and completely in control. But behind that professional image, they may be struggling with anxiety, burnout, disturbed sleep, emotional disconnection or physical exhaustion.',
          'These are not conversations that should be postponed until the body forces us to pay attention.',
          'Mind Motion Matrix was created to bridge this gap: to bring together medical understanding, emotional insight, lifestyle awareness and appropriate complementary care within a personalised framework.',
        ]} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: 'var(--navy-800)', margin: '36px 0 20px', fontWeight: 600 }}>Mind. Motion. Matrix.</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '28px' }}>
          {[
            ['Mind', 'Our thoughts, emotions, behavioural patterns and mental wellbeing.'],
            ['Motion', "The body's physical functioning, activity, adaptation and ability to respond to life."],
            ['Matrix', 'The interconnected network of factors that influence our overall health.'],
          ].map(([t, d]) => (
            <div key={t} style={{ background: 'var(--ivory)', borderTop: '3px solid var(--gold)', padding: '22px 20px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--navy-800)', marginBottom: '8px' }}>{t}</div>
              <div style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{d}</div>
            </div>
          ))}
        </div>
        <p style={P}>When these dimensions are considered together, we can begin asking better questions and developing more meaningful care strategies.</p>
        <Callout>Our purpose is simple: to help people move from merely managing their health concerns to understanding their health more consciously.</Callout>
      </Block>

      {/* Mission & Vision */}
      <Block tag="Mission & Vision" title="What We Are Building" bg="var(--ivory)">
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--teal)', margin: '0 0 14px', fontWeight: 700 }}>Our Mission</h3>
        <Lines items={[
          'Our mission is to make personalised, integrative health support more meaningful, accessible and responsible.',
          'We aim to bring together the understanding of physical health, emotional wellbeing, behavioural patterns and lifestyle influences to create care strategies that recognise the individual behind the condition.',
          'We want to encourage people to become more informed participants in their own healthcare: to ask better questions, to recognise early warning signs, to understand their health patterns, and to make thoughtful decisions in collaboration with qualified healthcare professionals.',
        ]} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--teal)', margin: '32px 0 14px', fontWeight: 700 }}>Our Vision</h3>
        <p style={P}>Our vision is to create a trusted integrative health ecosystem where different disciplines can contribute meaningfully, without competing with or undermining one another. An ecosystem:</p>
        <ul style={{ ...P, paddingLeft: '22px' }}>
          <li>where collaboration is valued over isolated thinking;</li>
          <li>where emotional wellbeing is not treated as an afterthought;</li>
          <li>where prevention, early attention, supportive care and long-term wellbeing receive the importance they deserve;</li>
          <li>where professionals can seek support without feeling that they must sacrifice their ambitions;</li>
          <li>where families navigating chronic illness or cancer do not feel that they have to figure everything out alone;</li>
          <li>and where healthcare is not simply about the next prescription or the next appointment, but about helping individuals understand and participate in their long-term wellbeing.</li>
        </ul>
        <Callout>We want Mind Motion Matrix to stand for something larger than a clinic. We want it to represent a more thoughtful way of approaching health.</Callout>
      </Block>

      {/* MMM testimonials */}
      <TestimonialsSection brand="mmm" tag="Mind Motion Matrix" heading="What Our Patients Say" subheading="Feedback from people we have worked with at Mind Motion Matrix." background="var(--white)" />

      {/* Approach */}
      <Block tag="Our Approach" title="What Makes Our Approach Different?" bg="var(--ivory)">
        <Lines items={[
          'Mind Motion Matrix is not about replacing conventional medicine. It is not about claiming that one system of medicine can solve every health problem. And it is certainly not about offering a combination of therapies simply because they are available.',
          "Our approach starts with the individual, not the treatment menu. We believe that good healthcare begins with good assessment, meaningful conversations and an understanding of the person's health history and current needs.",
          'In a typical consultation focused on one discipline, the attention may naturally remain within that particular treatment framework. At Mind Motion Matrix, we look at the wider picture. Our approach considers five important dimensions.',
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '8px 0 28px' }}>
          {DIMENSIONS.map(d => (
            <div key={d.n} style={{ background: 'var(--white)', borderLeft: '3px solid var(--teal)', padding: '18px 22px' }}>
              <div style={{ fontSize: '11px', color: '#9c7a3c', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>{d.n}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '19px', color: 'var(--navy-800)', fontWeight: 600, marginBottom: '6px' }}>{d.t}</div>
              <div style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.75 }}>{d.d}</div>
            </div>
          ))}
        </div>
        <Lines items={[
          "Our services may include homeopathy, counselling and psychotherapy-based approaches, acupuncture, lifestyle guidance, nutrition support, mindfulness, relaxation and other complementary modalities, depending on the individual's requirements.",
          'But here is something important. We do not believe everyone needs every intervention. We do not believe in unnecessarily complicating healthcare. And we do not believe in selling a package of therapies before understanding the person.',
          'We believe in selecting the right approach for the right individual, at the right time, within the boundaries of professional competence. That is what personalised care should mean.',
        ]} />
        <Callout>It is not about how many services a clinic offers. It is about how intelligently those services are used.</Callout>
      </Block>

      {/* Who we support */}
      <Block tag="Who We Work With" title="The People and Problems We Aim to Support">
        <p style={P}>We work with individuals who are looking for a more comprehensive understanding of their health and wellbeing:</p>
        <ul style={{ ...P, paddingLeft: '22px' }}>{WHO.map((w, i) => <li key={i} style={{ marginBottom: '8px' }}>{w}</li>)}</ul>
        <Callout>Because success should not come at the cost of your wellbeing.</Callout>
        <Lines items={[
          'We also recognise that health concerns do not affect only the individual. They affect families, relationships, work performance and quality of life.',
          'Sometimes, the person seeking help is not the only person who needs support. The family needs understanding too. That is why our approach considers the larger human context wherever appropriate.',
        ]} />
      </Block>

      {/* Why choose us */}
      <Block tag="Why Choose Us" title="The Value of Working With Us" bg="var(--ivory)">
        <Lines items={[
          'You are not coming to us to be fitted into a predetermined treatment package. You are coming to begin a conversation about your health.',
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
          {WHY_US.map((w, i) => (
            <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--teal)', fontSize: '16px', marginTop: '3px' }}>✔</span>
              <span style={{ fontSize: '17px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{w}</span>
            </div>
          ))}
        </div>
        <Lines items={[
          'We cannot promise that every chronic condition will resolve or that every individual will experience the same outcome. What we can offer is a thoughtful, personalised process, professional guidance within our scope of practice and an approach that respects the complexity of being human.',
        ]} />
        <Callout>Genuine care is not about making the biggest promises. It is about asking the right questions, setting realistic expectations and helping people make informed decisions.</Callout>
      </Block>

      {/* Qualifications */}
      <section style={{ padding: '90px 0', background: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="section-tag">Credentials</span>
            <div className="gold-line center" />
            <h2 className="section-title">Academic & Clinical Qualifications</h2>
          </div>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            {QUALS.map((q, i) => (
              <div key={i} style={{ display: 'flex', gap: '24px', marginBottom: '2px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '2px', background: 'var(--navy-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', border: '1px solid rgba(199,166,106,0.2)' }}>{q.icon}</div>
                  {i < QUALS.length - 1 && <div style={{ width: '1px', flex: 1, background: 'rgba(15,39,68,0.1)', margin: '4px 0' }} />}
                </div>
                <div style={{ background: 'var(--ivory)', padding: '20px 24px', flex: 1, marginBottom: i < QUALS.length - 1 ? '4px' : 0, borderBottom: '2px solid transparent', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.currentTarget.style.borderBottom = '2px solid var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.borderBottom = '2px solid transparent'}>
                  <div style={{ fontSize: '10px', color: 'var(--gold)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>{q.year}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--navy-800)', fontWeight: 600, marginBottom: '4px' }}>{q.title}</div>
                  <div style={{ fontSize: '17px', color: 'var(--text-muted)' }}>{q.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--navy-800)', padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 46px)', color: 'var(--white)', marginBottom: '16px' }}>Ready to Begin Your Healing Journey?</h2>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>A personalised consultation is the first step toward lasting transformation.</p>
          <Link to="/contact"><button className="btn-primary cta-blink">Book a Consultation</button></Link>
        </div>
      </section>
    </div>
  )
}
