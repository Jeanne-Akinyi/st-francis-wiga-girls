// Admission requirements, uniform prices and fees. Source: the school's admission pack (fee structure 2026-2027).
// Keep wording close to the school's documents. Update here when the school issues a new pack.

export const documents: { text: string; file?: string; fileLabel?: string }[] = [
  { text: 'The original admission letter' },
  { text: 'Photocopy of your certified school leaving certificate' },
  { text: 'Photocopy of your certified KJSEA result slip' },
  { text: 'Photocopy of your own birth certificate' },
  { text: 'Duly filled medical form from a government health institution', file: '/docs/medical-form.pdf', fileLabel: 'Medical form' },
  { text: 'Duly filled NEMIS form', file: '/docs/nemis-form.pdf', fileLabel: 'NEMIS form' },
];

// All items below are mandatory on the reporting day, as stated in the school's pack.
export const generalRequirements = [
  'KNEC mathematical tables, seventh edition',
  'Oxford Advanced Learner’s Dictionary, 9th edition',
  'Kamusi ya Karne ya 21, toleo jipya (Longhorn) or Kamusi Sanifu',
  'Geometrical set (Oxford)',
  'English Bible (R.S.V.)',
  '2 new spring files',
  'Atlas 360°',
  'A pair of black low-heeled leather shoes',
  'A pair of sports shoes or rubber shoes',
  'At least 2 padlocks',
  'A plate, spoon and cup',
  '13 exercise books (200 pages)',
];

export const boardingRequirements = [
  'Mattress 2.5" × 6\'',
  '2 blankets',
  'A pair of pink bed sheets',
  'Night dress',
  'Red or blue Bata slippers (no plastic sandals)',
  'One basin and one bucket with a lid',
  'One towel',
];

export const personalItems = [
  'Sanitary pads (at least 4 packets)',
  'Enough washing soap and bathing soap',
  'Enough body oil',
  '3 petticoats (white or black)',
  'Shoe polish and shoe brush',
  'Mosquito net (a must)',
  'Enough toilet paper rolls',
  'At least 3 braziers or tops (strictly black or white)',
  'Toothbrush and toothpaste',
  'At least 6 pants',
  'Comb',
  'Gumboots (a must)',
];

export const uniform = {
  file: '/docs/uniform-requirements.pdf',
  note: 'The school uniform is available at the school.',
  // price in KSh; boarding is null when the item is not for day scholars, and vice versa
  items: [
    { name: 'Two skirts', boarding: 2000, day: 2000 },
    { name: 'Two blouses', boarding: 1200, day: 1200 },
    { name: 'One sweater', boarding: 1300, day: 1300 },
    { name: 'One windbreaker', boarding: 1200, day: 1200 },
    { name: 'One necktie', boarding: 200, day: 200 },
    { name: '2 pairs of socks', boarding: 300, day: 300 },
    { name: 'Tracksuit', boarding: 2500, day: 2500 },
    { name: 'Weekend dress', boarding: 1000, day: null },
    { name: 'A bedcover', boarding: 1000, day: null },
    { name: 'Jumper', boarding: 2500, day: 2500 },
    { name: 'ID', boarding: 300, day: 300 },
    { name: 'Labelling', boarding: 300, day: 300 },
  ] as { name: string; boarding: number | null; day: number | null }[],
  totals: { boarding: 13800, day: 11500 },
};

export const fees = {
  year: '2026-2027',
  file: '/docs/fee-structure-2026-2027.pdf',
  // Parents' levy per term, in KSh
  rows: [
    { who: 'Day scholars', terms: [6000, 4500, 3000], total: 13500 },
    { who: 'Boarding students', terms: [20000, 12000, 8000], total: 40000 },
  ],
  note: 'All fees must be paid into the school’s bank account. No cash payment is allowed at school. The bank details are on the fee structure.',
};
