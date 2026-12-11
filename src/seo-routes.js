// SEO data for every public page. Used in the browser (src/seo.js) and at build time (vite.config.js).
export const SITE_URL = 'https://www.mindmotionmatrix.com'
export const SITE_NAME = 'Mind Motion Matrix'
export const DEFAULT_IMAGE = SITE_URL + '/logo.jpeg'

export const CLINIC = {
  name: 'Mind Motion Matrix — Dr. Kirthi Kakade',
  phone: '+91-9019372125',
  email: 'contact@mindmotionmatrix.com',
  street: '# 4, Sri Muthyalamma Devi Street K, Seppings Road Cross',
  city: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560001',
  country: 'IN',
  sameAs: [
    'https://www.instagram.com/executive_healthcare.drkirthi',
    'https://www.linkedin.com/in/kirthi-kakade',
    'https://www.facebook.com/share/19Ka85NcXn/',
  ],
}

export const ROUTES = {
  '/': {
    title: 'Mind Motion Matrix | Dr. Kirthi Kakade — Homeopathy & Integrative Health, Bangalore',
    description: 'Dr. Kirthi Kakade, Executive Integrative Health Specialist in Bangalore with 16+ years in homeopathy, counselling and psychotherapy. Personalised care for chronic illness, women\'s health, stress and cancer support. Book a consultation.',
  },
  '/about': {
    title: 'About Dr. Kirthi Kakade | Integrative Health Specialist, Bangalore',
    description: 'Meet Dr. Kirthi Kakade: homeopathic physician, counsellor and psychotherapist with 16+ years of experience. Learn the mission and vision behind Mind Motion Matrix.',
  },
  '/specializations': {
    title: 'Specializations | Homeopathy, Mind-Body Medicine & Chronic Care — Bangalore',
    description: 'Integrative care for chronic disorders, fertility and women\'s wellness, emotional wellbeing, mind-body medicine and supportive cancer care at Mind Motion Matrix, Bangalore.',
  },
  '/programs': {
    title: 'Health Programs & Packages | Mind Motion Matrix, Bangalore',
    description: 'Personalised health programs and care packages: weight loss, oncology support, prenatal and postnatal care, chronic illness and fertility programs with Dr. Kirthi Kakade in Bangalore.',
  },
  '/satvam': {
    title: 'Satvam Integrative Oncology | Supportive Cancer Care in Bangalore',
    description: 'Satvam Integrative Oncology offers supportive, complementary care alongside cancer treatment: nutrition, counselling, family support and wellbeing in Bangalore.',
  },
  '/events': {
    title: 'Events & Workshops | Mind Motion Matrix, Bangalore',
    description: 'Upcoming wellness events, sound therapy sessions and workshops by Mind Motion Matrix in Bangalore. Book your seat online.',
  },
  '/blog': {
    title: 'Health Blog | Homeopathy, Mind-Body & Wellness Articles — Dr. Kirthi Kakade',
    description: 'Articles by Dr. Kirthi Kakade on homeopathy, emotional wellbeing, women\'s health, chronic illness and integrative healing.',
  },
  '/gallery': {
    title: 'Gallery | Mind Motion Matrix, Bangalore',
    description: 'Moments from Mind Motion Matrix: clinic, events, workshops and healing sessions with Dr. Kirthi Kakade in Bangalore.',
  },
  '/faq': {
    title: 'FAQ | Homeopathy & Integrative Care Questions — Mind Motion Matrix',
    description: 'Answers to common questions about consultations, homeopathy, programs, fees and appointments at Mind Motion Matrix, Bangalore.',
  },
  '/contact': {
    title: 'Book a Consultation | Contact Dr. Kirthi Kakade, Bangalore',
    description: 'Book an appointment with Dr. Kirthi Kakade at Mind Motion Matrix, Seppings Road, Bangalore 560001. Call or WhatsApp +91 90193 72125. Mon–Sat 10 AM–7 PM.',
  },
  '/terms-and-conditions': { title: 'Terms & Conditions | Mind Motion Matrix', description: 'Terms and conditions for consultations, programs and services at Mind Motion Matrix.' },
  '/privacy-policy': { title: 'Privacy Policy | Mind Motion Matrix', description: 'How Mind Motion Matrix collects, uses and protects your personal information.' },
  '/refund-policy': { title: 'Refund & Cancellation Policy | Mind Motion Matrix', description: 'Refund and cancellation policy for appointments and programs at Mind Motion Matrix.' },
}

// Sitemap priority per route
export const PRIORITY = { '/': '1.0', '/contact': '0.9', '/about': '0.9', '/programs': '0.9', '/satvam': '0.9', '/specializations': '0.9', '/blog': '0.8', '/faq': '0.7', '/events': '0.7', '/gallery': '0.5' }

export function clinicSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': SITE_URL + '/#clinic',
    name: CLINIC.name,
    url: SITE_URL,
    logo: DEFAULT_IMAGE,
    image: DEFAULT_IMAGE,
    telephone: CLINIC.phone,
    email: CLINIC.email,
    priceRange: '₹₹',
    medicalSpecialty: ['Homeopathic', 'Psychiatric', 'Oncologic'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC.street,
      addressLocality: CLINIC.city,
      addressRegion: CLINIC.region,
      postalCode: CLINIC.postalCode,
      addressCountry: CLINIC.country,
    },
    areaServed: { '@type': 'City', name: 'Bengaluru' },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '16:00', closes: '19:00' },
    ],
    sameAs: CLINIC.sameAs,
    employee: {
      '@type': 'Physician',
      name: 'Dr. Kirthi Kakade',
      description: 'Executive Integrative Health Specialist — homeopathy, counselling and psychotherapy, 16+ years of experience.',
      url: SITE_URL + '/about',
      sameAs: CLINIC.sameAs,
    },
  }
}
