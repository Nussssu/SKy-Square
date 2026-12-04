import img from '../assets/images.js'
import heroBanquet from '../assets/img/hero-banquet.webp'
import heroGallery from '../assets/img/hero-gallery.webp'
import birthdayRooftop from '../assets/img/birthday-rooftop.webp'

/*
 * Content for the inner pages. Every fact here comes from the current site
 * (skysquareconventionhall.com) or the site data already used on the home page;
 * nothing about prices, offers or openings is invented.
 */

export const photos = { ...img, heroBanquet, heroGallery }

// ───────── About ─────────
export const about = {
  overview: [
    'Sky Square Convention Hall is a grand venue in the heart of Uttara, Dhaka: two fully air-conditioned halls, an in-house catering team and a restaurant, all under one roof at Uttara Square Shopping Mall.',
    'We believe the space sets the mood of a moment, so every hall is designed to lift your occasion, from a wedding reception or a holud night to an annual general meeting, a seminar or a product launch.',
  ],
  mandate: 'To deliver memorable events and warm, professional hospitality to every guest.',
  vision: "To be one of Asia's top-performing convention centres.",
  mission: [
    'To create experiences our guests remember for a lifetime, with warm, attentive hospitality at every step.',
    'To serve hygienic, carefully prepared food and catering, in a clean, safe and secure environment for everyone who walks through our doors.',
  ],
  values: 'Everything we do is client-centric and built on trust. We work with our guests as one team, because when we win, we win together.',
  team: [
    { name: 'Muieed Ashik Chisty', role: 'Proprietor', photo: 'https://skysquareconventionhall.com/storage/team/16E1RjhyEOzpjxhLw19H6adI8fRIu2AeaZDFslMp.jpg' },
    { name: 'Md. Mujibur Rahman Choudhury', role: 'Managing Director', photo: 'https://skysquareconventionhall.com/storage/team/sZYZ0nxxQaJX0obh4HnMPLrXcqejByFyuQxYNGF4.jpg' },
    { name: 'Shahnawaz Md. Abdun Nur Khan', role: 'Director', photo: 'https://skysquareconventionhall.com/storage/team/W1gce4nyZphozf2ETJxDQTajQO7RV8XCEFxrAd27.jpg' },
    { name: 'Faisal Ahmed', role: 'General Manager', photo: 'https://skysquareconventionhall.com/storage/team/PvbmWjeQmUu3ytTYLY22NFlmbyObvTLJcWXHlpFW.png' },
    { name: 'Abdullah Bari', role: 'Assistant General Manager', photo: 'https://skysquareconventionhall.com/storage/team/WaRIf1JshtMvLmnp29qfrAnvqx5vSHto9s2WSODy.jpg' },
    { name: 'Md. Shahjahan', role: 'Executive Chef', photo: 'https://skysquareconventionhall.com/storage/team/tpZjtObArBvHCPHr5yNV4edcjlPpkeMW4JQ14Lgx.jpg' },
    { name: 'Md Nurnobi', role: 'Manager, F&B Operation', photo: 'https://skysquareconventionhall.com/storage/team/MYp4XNMheJl89D1VO0uEuf8EHWnKNSCRF7VhrwhO.jpg' },
    { name: 'Anuwar Hossain', role: 'Chief IT Officer', photo: 'https://skysquareconventionhall.com/storage/team/8FwAYSKHtJoXDDaM32bxDkseTimy4FtZE8Rrvjut.jpg' },
  ],
}

// ───────── Halls (details beyond the home page's hall data) ─────────
export const hallPages = {
  premium: {
    slug: '/hall/hall-1-premium-duplex',
    hero: img.hallPremium,
    story:
      'A spacious, fully air-conditioned venue with elegant modern interiors, Premium Hall seats 700+ guests across 10,000 sq ft. It is as much at home with a wedding reception as with an annual general meeting.',
    uses: ['Weddings & receptions', 'Annual general meetings', 'Conferences & seminars', 'Business meetings', 'Product launches', 'Social celebrations'],
    photos: [img.hallPremium, img.heroCeiling, img.interiorTables],
    rent: 'Contact us for rates',
  },
  platinum: {
    slug: '/hall/hall-2-platinum',
    hero: img.heroPlatinum,
    story:
      'Our flagship hall on the 13th floor: 16,000 sq ft, fully air-conditioned, with a 10,000 sq ft main floor and a 6,000 sq ft mezzanine wrapped in glass, and views towards the airport. It welcomes 1,000+ guests.',
    uses: ['Weddings & receptions', 'Holud nights', 'Conferences', 'Annual general meetings', 'Gala dinners', 'Celebrations'],
    photos: [img.hallPlatinum, img.hallPlatinum2, img.heroSkyline],
    rent: 'Contact us for rates',
  },
}

// ───────── Events ─────────
export const eventPages = {
  wedding: {
    slug: '/events/wedding',
    title: 'Weddings',
    hero: img.weddingCouple,
    lead: 'The venue of choice',
    story:
      'Sky Square Convention Hall is a graceful place for weddings, receptions and holud nights. The venue is fully customisable and equipped with modern amenities, so your ceremony feels impressive and memorable.',
    bandTitle: 'Atmosphere and decor',
    bandText:
      'From large galas to small banquets, Sky Square welcomes your special events with care and professionalism.',
    bandImage: img.weddingDecor,
    features: [
      { title: 'Wedding & reception', text: 'Two grand halls for up to 1,700 guests, dressed the way you dream it.', image: img.banquetLights },
      { title: 'Holud night', text: 'Colour, music and marigolds, with menus made for the night.', image: img.holud },
      { title: 'In-house catering', text: 'Wedding and holud menus with a focus on taste and hygiene.', image: img.catering, href: '/catering' },
    ],
  },
  fair: {
    slug: '/events/fair-exhibitions',
    title: 'Fair & Exhibitions',
    hero: img.expo,
    lead: 'The venue of choice',
    story:
      'Our halls are well suited to fairs, expos and exhibitions. Talk to us and we will help you arrange the layout, stalls and logistics that suit your show.',
    bandTitle: 'Room to show',
    bandText: 'Up to 16,000 sq ft of air-conditioned floor in Platinum Hall, with parking for 100+ cars on site.',
    bandImage: img.hallPlatinum2,
    features: [
      { title: 'Fairs & expos', text: 'Open floors that take stalls, stages and footfall with ease.', image: img.expo },
      { title: 'Corporate events', text: 'Conferences, AGMs, seminars and product launches.', image: img.corporate },
      { title: 'Easy arrival', text: '100+ dedicated parking spaces and 24/7 CCTV security.', image: img.parking },
    ],
  },
  holud: {
    slug: '/events/holud-night',
    title: 'Holud Nights',
    hero: img.weddingCandle,
    lead: 'Colour, music and marigolds',
    story:
      'Sky Square Convention Hall is a graceful place for holud nights as well as weddings and receptions. Bring the colour, the music and the marigolds; the hall is yours to dress, and our in-house team takes care of the food.',
    bandTitle: 'A night in colour',
    bandText:
      'The venue is fully customisable and equipped with modern amenities, so your holud feels every bit as joyful as you imagined.',
    bandImage: img.weddingDecor,
    features: [
      { title: 'Holud night', text: 'Colour, music and marigolds, with a stage and seating set the way you want.', image: img.holud },
      { title: 'Lights and decor', text: 'A hall dressed in your colours, from the stage to the last table.', image: img.banquetLights },
      { title: 'Holud menus', text: 'Menus made for the night, with a focus on taste and hygiene.', image: img.catering, href: '/catering' },
    ],
  },
  corporate: {
    slug: '/events/corporate-agm',
    title: 'Corporate & AGM',
    hero: img.hallPremium,
    lead: 'Built for business',
    story:
      'Combining contemporary design, spacious arrangements and premium hospitality, Sky Square provides the right setting for corporate events: conferences, AGMs, seminars and product launches.',
    bandTitle: 'Room for everyone',
    bandText:
      'Premium Hall seats 700+ guests across 10,000 sq ft; Platinum Hall welcomes 1,000+ on 16,000 sq ft. Both are fully air-conditioned.',
    bandImage: img.hallPlatinum2,
    features: [
      { title: 'Conferences & AGMs', text: 'Theatre or banquet seating for shareholders, members and teams.', image: img.corporate },
      { title: 'Seminars & launches', text: 'A polished room for talks, trainings and product launches.', image: img.interiorTables },
      { title: 'Catering for the day', text: 'Corporate menus from our in-house team, served on time.', image: img.catering, href: '/catering' },
    ],
  },
  birthday: {
    slug: '/events/birthday',
    title: 'Birthday Celebrations',
    hero: birthdayRooftop,
    lead: 'Intimate or grand',
    story:
      'From an intimate dinner to a grand party, Sky Square has a room for every birthday. Our catering team serves food and beverages for all kinds of functions, birthdays included, and the restaurant is ready for smaller gatherings.',
    bandTitle: 'Make a wish',
    bandText:
      'Two fully air-conditioned halls, an in-house catering team and a restaurant, all under one roof at Uttara Square Shopping Mall.',
    bandImage: img.banquetLights,
    features: [
      { title: 'Birthday parties', text: 'Cake, music and everyone you love, in a hall set for the occasion.', image: img.birthday },
      { title: 'Sky Square Restaurant', text: 'Fine dining for a smaller birthday with family and friends.', image: img.restaurant, href: '/restaurant' },
      { title: 'In-house catering', text: 'Party menus from our catering team, with a focus on taste and hygiene.', image: img.catering, href: '/catering' },
    ],
  },
}

// ───────── Gallery ─────────
export const galleryGroups = [
  { id: 'wedding', label: 'Wedding', photos: [img.weddingCouple, img.weddingDecor, img.weddingCandle, img.banquetLights, img.heroPlatinum] },
  { id: 'holud', label: 'Holud', photos: [img.holud, img.weddingCandle, img.catering] },
  { id: 'birthday', label: 'Birthday', photos: [img.birthday, img.interiorTables, img.restaurant2] },
  { id: 'corporate', label: 'Corporate Events', photos: [img.corporate, img.expo, img.hallPremium, img.hallPlatinum2] },
  { id: 'venue', label: 'The Venue', photos: [img.hallPlatinum, img.heroSkyline, img.entrance, img.exteriorNight, img.aerial, img.heroCeiling] },
]

// ───────── Enquiries ─────────
export const eventNatures = [
  'Wedding',
  'Fair & Exhibitions',
  'Corporate Events',
  'Cultural Events',
  'Exams',
  'Trainings & Seminars',
  'Convocations',
  'Fashion Shows',
  'Others',
]
export const heardFrom = ['From Friends', 'From TV', 'From News Paper', 'From FaceBook', 'From YouTube', 'Others']

// ───────── FAQ (answers drawn only from facts on the site) ─────────
export const faqs = [
  {
    q: 'Where is Sky Square Convention Hall?',
    a: 'Plot 39 & 41, Uttara Square Shopping Mall, Sonargaon Janapath Road, Sector 13, Uttara, Dhaka 1230, Bangladesh.',
  },
  {
    q: 'When does Sky Square open?',
    a: 'Our grand opening is on 16 December 2026. You can already enquire and reserve dates.',
  },
  {
    q: 'How many guests can the halls hold?',
    a: 'Premium Hall seats 700+ guests across 10,000 sq ft. Platinum Hall, on the 13th floor, welcomes 1,000+ guests across 16,000 sq ft (a 10,000 sq ft main floor and a 6,000 sq ft mezzanine).',
  },
  {
    q: 'What kinds of events do you host?',
    a: 'Weddings, receptions and holud nights, fairs and exhibitions, corporate events, cultural events, exams, trainings and seminars, convocations, fashion shows and more.',
  },
  {
    q: 'Do you provide catering?',
    a: 'Yes. Sky Square Catering is our in-house team, with wedding and holud menus and food for corporate events and birthdays, focused on taste and hygiene.',
  },
  {
    q: 'Is there parking?',
    a: 'Yes, there are 100+ dedicated parking spaces on site.',
  },
  {
    q: 'How is security handled?',
    a: 'The building is covered by advanced CCTV surveillance 24/7.',
  },
  {
    q: 'How much does a hall cost?',
    a: 'Hall rent depends on the hall, the date and what your event needs. Send us an enquiry or call +880 1733-356770 and we will share rates for your date.',
  },
  {
    q: 'How do I book?',
    a: 'Fill in the event enquiry form, call +880 1733-356770 or email info.skysquare@gmail.com. We will come back with dates, layouts and a plan.',
  },
]
