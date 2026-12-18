import { site } from './site';

// Principal's message. Add the Principal's name below when the school supplies it (empty means the name line is hidden).
export const principal = {
  name: '', // e.g. 'Mrs. A. B. Surname'. Empty hides the name line
  title: 'Principal',
  photo: {
    src: '/images/principal.webp', // head-and-shoulders crop made by scripts/optimize-extra-images.mjs
    alt: 'The Principal speaking into a microphone at a school event',
    width: 375,
    height: 500,
  },
  message: [
    `Welcome to ${site.name}! Our mission is simple: to empower young women through quality education, strong values, and a supportive boarding community.`,
    'We provide a safe and disciplined environment where every girl is encouraged to aim high, embrace her unique talents, and grow into a confident, responsible leader. Thank you for visiting our website. We look forward to partnering with you in shaping a bright future for our girls.',
  ],
};
