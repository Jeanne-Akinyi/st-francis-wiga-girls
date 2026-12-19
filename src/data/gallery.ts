// Optimized WebP files live in public/images/ (max 1600px, <300KB). Run scripts/optimize-images.mjs for new photos.
// ORDER MATTERS. The gallery page groups photos by `album` (in order of first appearance) and lays each group out as a
// mosaic: the 1st photo of a group is the big tile, so put the best wide photo first. Interleave colours and compositions.
// Groups of 3 or 9 photos fill the mosaic exactly (see src/pages/gallery.astro).
// `position` is a CSS object-position used when the photo is cropped (e.g. '50% 40%'). `caption` describes what is shown, never who.
export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  album?: string;
  width: number;
  height: number;
  position?: string;
}

export const gallery: GalleryImage[] = [
  // Events & transport. Cultural photos published without blur: consent confirmed by the school.
  { src: '/images/cultural-festival-1.webp', alt: 'People lined up in colourful outfits in front of a school building during the cultural festival', caption: 'Cultural festival', album: 'Events & transport', width: 1280, height: 716 },
  { src: '/images/cultural-festival-2.webp', alt: 'Participants and a teacher posing in front of a school building at the cultural festival', caption: 'Cultural festival', album: 'Events & transport', width: 1280, height: 716, position: '50% 22%' },
  { src: '/images/school-bus.webp', alt: 'Yellow school bus marked with the school name', caption: 'School bus', album: 'Events & transport', width: 1600, height: 1200, position: '50% 40%' },
  // Around the campus (9 photos fill the mosaic exactly)
  { src: '/images/admin-front.webp', alt: 'Front of the administration block with the school name on the gable and a blue iron-sheet roof', caption: 'Administration block', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/school-gate.webp', alt: 'School gate signboard reading St. Francis Wiga Girls Sec. School beside a painted water tank', caption: 'School gate', album: 'Around the campus', width: 1078, height: 485, position: '75% 50%' },
  { src: '/images/tuition-block.webp', alt: 'Yellow tuition block with a blue roof, flower hedge and rainwater tank', caption: 'Tuition block', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/office-path.webp', alt: 'Building with the school name on the gable, reached by a footpath across the lawn', caption: 'Footpath to the offices', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/classroom-wing.webp', alt: 'Long classroom wing with a blue and cream wall and the school logo', caption: 'Classroom wing', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/school-block.webp', alt: 'School block with a gabled porch, the school name above the entrance and a rainwater tank', caption: 'School block', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/classroom-blocks.webp', alt: 'Classroom blocks with grey walls and bright blue roofs on the school compound', caption: 'Classrooms', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/school-compound.webp', alt: 'Yellow school block with a blue roof across the lawn of the school compound', caption: 'School compound', album: 'Around the campus', width: 1078, height: 485 },
  { src: '/images/ongoing-construction.webp', alt: 'Stone walls of a new building going up on the school compound', caption: 'Ongoing construction', album: 'Around the campus', width: 1078, height: 485 },
];

export const galleryIntro = 'Photos from life at the school.';
export const galleryNote = 'Photos of people are published with consent. Where consent is not confirmed, people are blurred.';

// Homepage picks (looked up in `gallery` by src)
export const heroPhoto = { src: '/images/classroom-blocks.webp', position: '32% 50%' };
// Photos used only on the homepage strip (kept out of `gallery` so the gallery mosaic stays exactly filled).
export const homeOnly: GalleryImage[] = [
  { src: '/images/classroom-wing-2.webp', alt: 'Classroom wing with a blue and cream wall and the school logo, a grey block and water tank beyond', caption: 'Classroom wing', album: 'Campus', width: 1078, height: 485, position: '40% 50%' },
];
export const campusStrip = ['/images/classroom-wing-2.webp', '/images/school-bus.webp', '/images/tuition-block.webp'];
