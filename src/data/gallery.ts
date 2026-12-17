// Optimized WebP files live in public/images/ (max 1600px, <300KB). Run scripts/optimize-images.mjs for new photos.
export const gallery: { src: string; alt: string; album?: string; width: number; height: number }[] = [
  { src: '/images/admin-block.webp', alt: 'Front of the school administration block with a covered veranda', album: 'Facilities', width: 1600, height: 1200 },
  { src: '/images/dormitory.webp', alt: 'Entrance of the girls’ dormitory with a blue double door and covered porch', album: 'Facilities', width: 1400, height: 1050 },
  { src: '/images/classroom-block.webp', alt: 'Classroom block with a blue and yellow painted wall and a veranda', album: 'Campus', width: 1600, height: 1200 },
  { src: '/images/staff-house.webp', alt: 'Staff house with a checkered tiled veranda and blue roof', album: 'Facilities', width: 1600, height: 1200 },
  { src: '/images/water-tank.webp', alt: 'Large black rainwater storage tank on a concrete base between school buildings', album: 'Campus', width: 1200, height: 1600 },
  { src: '/images/school-bus.webp', alt: 'Yellow school bus marked with the school name', album: 'Transport', width: 1600, height: 1200 },
];
