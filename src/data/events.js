// Events list — naya event add karna ho to bas is array mein ek object aur daal do.
// Booking admin panel ke "Appointments" tab mein aati hai (service = "Event: <title>").

export const UPI_ID = 'kakadekirthi@okhdfcbank'
export const UPI_NAME = 'Dr Kirthi Kakade'

export const EVENTS = [
  {
    slug: 'aqua-sound-therapy',
    title: 'Aqua Sound Therapy',
    emoji: '🌊',
    image: '/events/aqua-sound-therapy.jpg',
    tagline: 'Relax • Reconnect • Renew',
    intro: 'Experience a unique wellness journey combining sound, water, and deep relaxation in a serene environment.',
    benefits: [
      'Promotes deep relaxation and calmness',
      'Helps reduce everyday stress and mental fatigue',
      'Supports emotional balance and inner peace',
      'Encourages mindful connection between body and mind',
      'Creates a soothing environment for overall wellbeing',
    ],
    duration: '90 Minutes of Relaxation & Wellbeing',
    date: '2026-10-31',
    dateLabel: 'October 31',
    venue: 'Bangalore Hyatt Hotel',
    time: '11:00 AM – 2:00 PM',
    extra: 'Followed by High Tea',
    regularPrice: 5999,
    price: 3999,
    offerLabel: 'Early Bird / Navratri Offer',
    phone: '+91 9019372125',
  },
]
