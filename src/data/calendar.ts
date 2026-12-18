// 2027 Senior & Secondary School Calendar, as supplied by the school's team. Confirm against the school's own calendar before launch.
// `term: true` rows are emphasised; holidays and half-terms are shown quieter.
export const calendar = {
  year: 2027,
  title: '2027 school calendar',
  rows: [
    { period: 'Term I', start: '4 January 2027', end: '2 April 2027', duration: '13 weeks', term: true },
    { period: 'Half-term (Term I)', start: '19 February 2027', end: '28 February 2027', duration: '10 days', term: false },
    { period: 'April holiday', start: '3 April 2027', end: '2 May 2027', duration: '4 weeks', term: false },
    { period: 'Term II', start: '3 May 2027', end: '30 July 2027', duration: '13 weeks', term: true },
    { period: 'Half-term (Term II)', start: '9 June 2027', end: '20 June 2027', duration: '12 days', term: false },
    { period: 'August holiday', start: '31 July 2027', end: '29 August 2027', duration: '4 weeks', term: false },
    { period: 'Term III', start: '30 August 2027', end: '5 November 2027', duration: '10 weeks', term: true },
    { period: 'KCSE 2027', start: '8 November 2027', end: '26 November 2027', duration: '3 weeks', term: true },
    { period: 'December holiday', start: '6 November 2027', end: '3 January 2028', duration: '8 weeks', term: false },
  ],
  note: 'Grade 10 reporting dates follow the placement announcement. Please contact the school to confirm your reporting date.',
};
