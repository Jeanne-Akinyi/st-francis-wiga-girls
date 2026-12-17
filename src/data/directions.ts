export const directions = {
  fromMigori: {
    summary: 'About 22 km by road, roughly 40 minutes by car via the Migori–Muhuru Bay road (C13).',
    steps: [
      // Enable ONLY after the school confirms each line:
      // 'Board a matatu or taxi at the Migori Main Bus Park heading towards Masara.',
      // 'Tell the conductor you are going to St. Francis Wiga Girls and ask to alight at ____ .',
      // 'From there, take a boda boda (or walk) to the school gate.',
    ] as string[],
    fare: '', // add the confirmed final-leg fare
  },
  fromKisumu: {
    summary: 'About 197 km, roughly 4 hours by car. Public transport goes via Migori town.',
    routes: [
      'Via Kisii and Rongo: Kisumu → Katito → Sondu → Oyugis → Kisii → Rongo → Awendo → Migori.',
      'Via Homa Bay and Rongo: Kisumu → Katito → Kendu Bay → Homa Bay → Rodi Kopany → Rongo → Awendo → Migori.',
    ],
    steps: [
      'Travel to Migori town and alight at the main stage.',
      'Then continue as in “From Migori town”.',
    ],
    fare: 'Kisumu to Migori matatu fares are reported at about KSh 500–800 and change often. Confirm before travelling.',
  },
  landmarks: [] as string[],  // TODO
  roadNote: '', // e.g. 'The access road to the school is murram. It can be muddy after rain.' once confirmed
};
