// One-off: node scripts/optimize-extra-images.mjs
// Photos added after consent was confirmed (principal portrait, cultural festival) plus the retouched administration block.
// These are published WITHOUT blur. The principal portrait is cropped to head and shoulders so background audience members are not shown.
import sharp from 'sharp';
import path from 'node:path';

const dir = 'public/images';
const orig = `${dir}/originals`;

// Cultural festival group photo (1280x716): full frame, three sizes for srcset
const festival = sharp(path.join(orig, 'cultural-pic1.jpg'));
await festival.clone().webp({ quality: 80, smartSubsample: true }).toFile(`${dir}/cultural-festival-1.webp`);
for (const w of [640, 1024]) await festival.clone().resize({ width: w }).webp({ quality: 80, smartSubsample: true }).toFile(`${dir}/cultural-festival-1-${w}.webp`);

// Principal portrait (716x1280): crop [left, top, width, height] to head and shoulders, 3:4
const crop = { left: 195, top: 60, width: 375, height: 500 };
const out = await sharp(path.join(orig, 'principal-pic.jpg')).extract(crop).webp({ quality: 80 }).toFile(`${dir}/principal.webp`);
console.log('principal.webp', `${out.width}x${out.height}`);
console.log('cultural-festival-1.webp written');

// Administration block: the seated person and table were removed (retouched) with scripts/retouch-admin-block.py, so no blur is needed.
const admin = sharp(path.join(orig, 'admin-block-retouched.png'));
await admin.clone().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80, smartSubsample: true }).toFile(`${dir}/admin-block.webp`);
for (const w of [640, 1024]) await admin.clone().resize({ width: w }).webp({ quality: 80, smartSubsample: true }).toFile(`${dir}/admin-block-${w}.webp`);
console.log('admin-block.webp written (retouched)');
