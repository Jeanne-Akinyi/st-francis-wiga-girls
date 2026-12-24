// One-off: node scripts/optimize-campus-images.mjs
// Dec 19 batch of campus photos (1078x485 originals) plus the second cultural photo (1280x716).
// Writes name.webp + name-640 / name-1024 variants. Sources are small, so the full-size file is NOT upscaled.
import sharp from 'sharp';
import path from 'node:path';

const dir = 'public/images';
const wa = (n) => `WhatsApp Image 2026-12-19 at ${n}.jpeg`;
const photos = {
  [wa('11.35.49 (3)')]: 'admin-front',
  'school gate.jpeg': 'school-gate',
  'tuition block.jpeg': 'tuition-block',
  [wa('11.35.48 (3)')]: 'office-path',
  [wa('11.35.46 (2)')]: 'classroom-wing',
  [wa('11.35.49 (1)')]: 'school-block',
  [wa('11.35.49 (4)')]: 'classroom-blocks',
  'school compound.jpeg': 'school-compound',
  'ongoing school constructions.jpeg': 'ongoing-construction',
  'cultural photo2.jpg': 'cultural-festival-2',
};
for (const [file, name] of Object.entries(photos)) {
  const src = path.join(dir, 'originals', file);
  const full = await sharp(src).rotate().webp({ quality: 80, smartSubsample: true }).toFile(path.join(dir, `${name}.webp`));
  console.log(name, `${full.width}x${full.height}`, `${Math.round(full.size / 1024)}KB`);
  for (const w of [640, 1024]) await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, smartSubsample: true }).toFile(path.join(dir, `${name}-${w}.webp`));
}

// Homepage "Around the school" strip only (not in the gallery page)
{
  const name = 'classroom-wing-2';
  const src = path.join(dir, 'originals', wa('11.35.46 (3)'));
  const full = await sharp(src).rotate().webp({ quality: 80, smartSubsample: true }).toFile(path.join(dir, `${name}.webp`));
  console.log(name, `${full.width}x${full.height}`, `${Math.round(full.size / 1024)}KB`);
  for (const w of [640, 1024]) await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, smartSubsample: true }).toFile(path.join(dir, `${name}-${w}.webp`));
}
