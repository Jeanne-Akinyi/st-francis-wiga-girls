// Site-wide banner shown under the header. To hide it when stale, set `show: false`
// or let it hide itself after `hideAfter` (checked at build time).
export const announcement = {
  show: false,
  hideAfter: '2027-02-28', // ISO date; remove to keep the banner until `show` is set to false
  label: 'January 2027 Grade 10 placement',
  status: 'Awaiting announcement',
  checked: '18 December 2026',
  text: 'Admission letters and joining instructions will be issued through the official placement portal.',
  link: { href: '/admissions', label: 'Admissions' },
};
