// Optimized WebP files live in public/images/ (max 1600px, <300KB). Run scripts/optimize-images.mjs for new photos.
// ORDER MATTERS: the first photo is shown large (featured). Use a wide photo that survives a 16/10 crop. Interleave colours
// and compositions so similar yellow building fronts are not side by side. Keep the water tank last.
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
  // Published without blur: consent confirmed by the school. Wide group photo, so it is featured (16/10) and not cropped to 4/3.
  { src: '/images/cultural-festival.webp', alt: 'People lined up in colourful outfits in front of a school building during the cultural festival', caption: 'Cultural festival', album: 'Events', width: 1280, height: 716 },
  { src: '/images/school-bus.webp', alt: 'Yellow school bus marked with the school name', caption: 'School bus', album: 'Transport', width: 1600, height: 1200, position: '50% 40%' },
  { src: '/images/dormitory.webp', alt: 'Entrance of the girls’ dormitory with a blue double door and covered porch', caption: 'Girls’ dormitory entrance', album: 'Facilities', width: 1400, height: 1050 },
  { src: '/images/classroom-block.webp', alt: 'Classroom block with a blue and yellow painted wall and a veranda', caption: 'Classroom block', album: 'Campus', width: 1600, height: 1200 },
  { src: '/images/admin-block.webp', alt: 'Front of the school administration block with a covered veranda', caption: 'Administration block', album: 'Facilities', width: 1600, height: 1200, position: '50% 55%' },
  { src: '/images/staff-house.webp', alt: 'Staff house with a checkered tiled veranda and blue roof', caption: 'Staff house', album: 'Facilities', width: 1600, height: 1200 },
  // Last on purpose: donor lettering and blurred figures. Cropped to the lower half of the tank so no painted words are cut in half.
  { src: '/images/water-tank.webp', alt: 'Large black water storage tank on a concrete base between school buildings', caption: 'Water storage tank', album: 'Campus', width: 1200, height: 1600, position: '50% 100%' },
];

export const galleryIntro = 'Photos from life at the school.';
export const galleryNote = 'Photos of people are published with consent. Where consent is not confirmed, people are blurred.';

// Homepage picks (looked up in `gallery` by src)
export const heroPhoto = { src: '/images/admin-block.webp', position: '50% 55%' };
export const campusStrip = ['/images/dormitory.webp', '/images/school-bus.webp', '/images/staff-house.webp'];
