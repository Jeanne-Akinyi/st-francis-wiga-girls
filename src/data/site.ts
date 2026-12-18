import { downloads } from './downloads';

export const site = {
  name: 'St. Francis Wiga Girls Senior School',
  short: 'St. Francis Wiga Girls',
  aka: 'Statehouse Girls of Migori',
  tagline: 'Nurturing girls to reach greater heights',
  category: 'Public C4 County Girls’ School',
  accommodation: 'Boarding & Day',
  knec: '44744132',
  uic: 'TZET',
  location: 'Wiga Ward, Suna West Sub-County, Migori County',
  // Structured address (used for JSON-LD). Matches poBox and location above.
  address: { poBox: '891', locality: 'Migori', region: 'Migori County', street: 'Wiga Ward, Suna West Sub-County', country: 'KE' },
  // Google Maps pin
  map: {
    lat: -1.02675,
    lng: 34.35513,
    plusCode: 'X9F4+83W',
    fullPlusCode: '6GCPX9F4+83W',
    listingName: 'Wiga girls high secondary', // name of the Google Maps listing
  },
  phone: '+254 141 522 526',
  phoneConfirmed: false, // README: confirm in writing, then set true to show call links on the site
  poBox: 'P.O. Box 891, Migori', // confirmed by the school
  email: 'wigagirls4@gmail.com',
  whatsapp: '', // TODO e.g. 254141522526 if the number has WhatsApp
  social: { facebook: '', youtube: '' },
  // Browser toolbar colour. A <meta> tag cannot use CSS variables, so keep this equal to --color-ink in global.css.
  themeColor: '#0f1f5c',
  googleVerification: '', // TODO paste the token from Google Search Console (HTML tag method)
};

export const stats = [
  { value: '381', label: 'Students' },
  { value: '350', label: 'Boarders' },
  { value: '6 acres', label: 'School land' },
  { value: '6.8', label: 'KCSE mean, 2025' },
];

// Static school facts (shown on About)
export const facts = [
  { label: 'Category', value: 'Public C4 Girls' },
  { label: 'Accommodation', value: site.accommodation },
  { label: 'KNEC code', value: site.knec },
  { label: 'County', value: 'Migori' },
];

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/academics', label: 'Academics' },
  { href: '/student-life', label: 'Student Life' },
  { href: '/news', label: 'News' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/downloads', label: 'Downloads' },
  { href: '/contact', label: 'Contact' },
].filter((n) => n.href !== '/downloads' || downloads.length > 0); // empty means hidden

export const pathways = [
  { title: 'STEM', icon: 'flask', text: 'Pure and applied sciences, mathematics and technology.' },
  { title: 'Social Sciences', icon: 'landmark', text: 'Languages, humanities and business studies.' },
  { title: 'Arts & Sports Science', icon: 'drama', text: 'Creative arts, sports and talent development.' },
];

export const kcse = [
  { year: 2022, mean: 3.6 },
  { year: 2023, mean: 5.5 },
  { year: 2024, mean: 4.9 },
  { year: 2025, mean: 6.8 },
];

export const needs = [
  { title: 'Additional dormitories', text: 'To properly accommodate our 350 boarders.' },
  { title: 'Computer laboratory', text: 'To support Competency Based Education.' },
  { title: 'Home Science laboratory', text: 'For practical learning under CBE.' },
  { title: 'Perimeter wall', text: 'To enhance the safety and security of the girls.' },
];
export const journey = [
  { title: 'Placement', text: 'Learners joining Grade 10 are placed through the national process.', icon: 'cap' },
  { title: 'Report', text: 'Report to the school with the documents listed.', icon: 'doc' },
  { title: 'Boarding or day', text: 'Choose boarding or day schooling when reporting.', icon: 'bed' },
  { title: 'Learn', text: 'Follow a Competency Based Education pathway.', icon: 'book' },
  { title: 'Excel', text: 'Grow in academics and co-curricular activities.', icon: 'trophy' },
];

// Homepage "Why families choose us" cards
export const boardingHighlight = { icon: 'bed', title: 'Safe boarding', text: 'A supervised boarding environment, with a second dormitory under construction.' };
export const beyondClass = {
  icon: 'award',
  title: 'Beyond class',
  items: [
    { icon: 'flask', label: 'National science fair', note: '2025' },
    { icon: 'music', label: 'Regional music qualifiers', note: '2025' },
  ],
};
