import img from '../assets/images.js'
import birthdayRooftop from '../assets/img/birthday-rooftop.webp'

export const contact = {
  phone: '+8801733356770',
  phoneDisplay: '+880 1733-356770',
  email: 'info.skysquare@gmail.com',
  addressLines: [
    'Plot 39 & 41, Uttara Square Shopping Mall',
    'Sonargaon Janapath Road, Sector 13',
    'Uttara, Dhaka 1230, Bangladesh',
  ],
  mapEmbed:
    'https://maps.google.com/maps?q=Uttara%20Square%20Shopping%20Mall%2C%20Sonargaon%20Janapath%20Road%2C%20Sector%2013%2C%20Uttara%2C%20Dhaka%201230%2C%20Bangladesh&z=16&output=embed',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Uttara%20Square%20Shopping%20Mall%2C%20Sonargaon%20Janapath%20Road%2C%20Sector%2013%2C%20Uttara%2C%20Dhaka%201230%2C%20Bangladesh',
}

export const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/SkySquareConventionHall', icon: 'facebook' },
  { name: 'Instagram', href: 'https://www.instagram.com/skysquareconventionhall', icon: 'instagram' },
  { name: 'YouTube', href: 'https://www.youtube.com/@SkySquareConventionHall', icon: 'youtube' },
]

export const grandOpening = new Date('2026-12-16T00:00:00+06:00')

// Routes mirror the current site so later pages slot straight in.
export const nav = [
  {
    label: 'About',
    items: [
      { label: 'Overview', href: '/overview', note: 'Who we are' },
      { label: 'Mission & Values', href: '/mission-and-values', note: 'What we stand for' },
      { label: 'Our Team', href: '/our-team', note: 'The people behind every event' },
      { label: 'Join Us', href: '/join-us', note: 'Careers at Sky Square' },
    ],
  },
  {
    label: 'Explore',
    items: [
      { label: 'Hall 1 · Premium (Duplex)', href: '/hall/hall-1-premium-duplex', note: '10,000 sq ft · 700+ guests' },
      { label: 'Hall 2 · Platinum', href: '/hall/hall-2-platinum', note: '16,000 sq ft · 1,000+ guests' },
      { label: 'Photo Gallery', href: '/photo-gallery', note: 'Moments from our halls' },
      { label: 'News & Media', href: '/news-and-media', note: 'Announcements & press' },
    ],
  },
  {
    label: 'Plan Your Event',
    items: [
      { label: 'Wedding', href: '/events/wedding', note: 'Wedding, reception & holud' },
      { label: 'Fair & Exhibitions', href: '/events/fair-exhibitions', note: 'Expos, stalls & launches' },
      { label: 'Venues', href: '/venues', note: 'Compare our spaces' },
      { label: 'Catering', href: '/catering', note: 'Menus for every occasion' },
      { label: 'Restaurant', href: '/restaurant', note: 'Fine dining on site' },
      { label: 'Rates & Fees', href: '/rate-and-fees', note: 'Packages & pricing' },
      { label: 'Current Offers', href: '/current-offers', note: 'Seasonal deals' },
    ],
  },
  {
    label: 'Contact',
    items: [
      { label: 'Get in Touch', href: '/get-in-touch', note: 'Call, email or visit' },
      { label: 'Event Inquiries', href: '/event-inquiries', note: 'Tell us about your event' },
      { label: 'FAQ', href: '/faq', note: 'Quick answers' },
    ],
  },
]

export const heroSlides = [
  { src: img.heroPlatinum, caption: 'Platinum Hall' },
  { src: img.hallPlatinum2, caption: 'Banquet set-up' },
  { src: img.heroSkyline, caption: 'Views over Uttara' },
]

export const facts = [
  { value: 26000, suffix: '', unit: 'sq ft', label: 'of air-conditioned event space' },
  { value: 1700, suffix: '+', unit: 'guests', label: 'across two grand halls' },
  { value: 100, suffix: '+', unit: 'cars', label: 'dedicated parking on site' },
  { value: 24, suffix: '/7', unit: '', label: 'CCTV surveillance & security' },
]

export const halls = [
  {
    id: 'premium',
    index: 'Hall 01',
    name: 'Premium',
    sub: 'Duplex',
    href: '/hall/hall-1-premium-duplex',
    image: img.hallPremium,
    alt: 'Premium Hall with warm linear ceiling lights and floor-to-ceiling windows',
    text:
      'A spacious, fully air-conditioned venue with elegant modern interiors. Equally at home hosting a wedding reception or an annual general meeting.',
    specs: [
      ['Area', '10,000 sq ft'],
      ['Capacity', '700+ guests'],
      ['Ideal for', 'Weddings, AGMs, seminars, launches'],
    ],
  },
  {
    id: 'platinum',
    index: 'Hall 02',
    name: 'Platinum',
    sub: '13th floor',
    href: '/hall/hall-2-platinum',
    image: img.hallPlatinum,
    alt: 'Platinum Hall set for a banquet with a red carpet aisle and city views',
    text:
      'Our flagship hall on the 13th floor, with a main floor and mezzanine wrapped in glass and breathtaking views towards the airport.',
    specs: [
      ['Area', '16,000 sq ft'],
      ['Capacity', '1,000+ guests'],
      ['Layout', '10,000 main + 6,000 mezzanine'],
    ],
  },
]

export const occasions = [
  { title: 'Weddings & Receptions', note: 'Fully customisable, start to finish', image: img.weddingCouple, href: '/events/wedding' },
  { title: 'Holud Nights', note: 'Colour, music and marigolds', image: img.holud, href: '/events/holud-night' },
  { title: 'Corporate & AGM', note: 'Conferences, seminars, launches', image: img.corporate, href: '/events/corporate-agm' },
  { title: 'Fairs & Exhibitions', note: 'Layout, stalls and logistics', image: img.expo, href: '/events/fair-exhibitions' },
  { title: 'Birthday Celebrations', note: 'Intimate or grand', image: birthdayRooftop, href: '/events/birthday' },
]

export const principles = [
  { k: 'Client first', v: 'Everything we are is because of our guests. Every plan, every menu and every detail is shaped around how you want your day to feel, and every effort goes into serving you best.' },
  { k: 'Detail, always', v: 'We focus on the small things that make the biggest difference, from the first table setting to the last light of the evening, and we keep going until we see the smile on your face.' },
  { k: 'Seamless service', v: 'One dedicated team and one clear plan, from your first enquiry and site visit through the big day itself, right up to the moment the last guest leaves happy.' },
  { k: 'Safe & hygienic', v: 'Hygienic food and careful catering in a clean, healthy and secure building, watched over by CCTV around the clock, so you and your guests can simply relax and enjoy.' },
]

export const amenities = [
  { title: 'In-house catering', text: 'Wedding, holud and corporate menus with a focus on taste and hygiene.', image: img.cateringFull, href: '/catering' },
  { title: 'Sky Square Restaurant', text: 'Fine dining for family, friends and business guests.', image: img.restaurant, href: '/restaurant' },
  { title: '100+ parking spaces', text: 'Dedicated parking so your guests arrive without the hassle.', image: img.parking, href: '/venues' },
]

export const gallery = [
  img.weddingDecor, img.weddingCouple, img.banquetLights, img.entrance, img.weddingCandle,
  img.interiorTables, img.restaurant2, img.exteriorNight, img.aerial, img.heroSkyline,
]
