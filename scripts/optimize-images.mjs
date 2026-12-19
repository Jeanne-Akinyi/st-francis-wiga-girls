// One-off: node scripts/optimize-images.mjs
// Reads public/images/originals/*, writes optimized WebP (max 1600px) to public/images/,
// blurs identifiable people (child-privacy), and builds favicon / apple-touch-icon / og card from the badge.
import sharp from 'sharp';
import path from 'node:path';

const dir = 'public/images';
const orig = `${dir}/originals`;
const prefix = 'WhatsApp Image 2026-12-17 at ';

// original file -> output name (22(3) is a byte-identical duplicate of 22(2), so skipped)
const photos = {
  '14.06.21.jpeg': 'classroom-block',
  '14.06.21(1).jpeg': 'school-bus',
  // '14.06.21(2).jpeg' (admin-block) is now built from a retouched copy by scripts/retouch-admin-block.py + optimize-extra-images.mjs
  '14.06.22.jpeg': 'water-tank',
  '14.06.22(1).jpeg': 'dormitory',
  '14.06.22(2).jpeg': 'staff-house',
};

// Regions to blur, in pixels of the EXIF-corrected original: [left, top, right, bottom].
// These cover learners / staff so nobody can be identified (consent not yet confirmed),
// and stray personal contact details painted on walls.
const blur = {
  'classroom-block': [[2380, 1540, 3205, 2380], [3330, 1790, 3968, 2255]], // students at the veranda and on the path
  'water-tank': [[0, 1660, 460, 2370], [2320, 1690, 2976, 2090]], // students beside and behind the tank
  'dormitory': [[3590, 770, 3850, 950]], // handwritten personal name and phone numbers on the gable
  'staff-house': [[1390, 1225, 1550, 1305]], // small handwritten name under the sign
};

async function load(file, name) {
  const { data, info } = await sharp(path.join(orig, prefix + file)).rotate().toBuffer({ resolveWithObject: true });
  const regions = blur[name] ?? [];
  if (!regions.length) return sharp(data);
  const overlays = [];
  for (const [l, t, r, b] of regions) {
    const left = Math.max(0, l), top = Math.max(0, t);
    const width = Math.min(info.width, r) - left, height = Math.min(info.height, b) - top;
    const patch = await sharp(data).extract({ left, top, width, height }).blur(45).toBuffer();
    // feathered edge so the blur blends in
    const mask = Buffer.from(`<svg width="${width}" height="${height}"><defs><filter id="f"><feGaussianBlur stdDeviation="14"/></filter></defs><rect x="22" y="22" width="${width - 44}" height="${height - 44}" rx="30" fill="#fff" filter="url(#f)"/></svg>`);
    const masked = await sharp(patch).composite([{ input: await sharp(mask).png().toBuffer(), blend: 'dest-in' }]).png().toBuffer();
    overlays.push({ input: masked, left, top });
  }
  return sharp(await sharp(data).composite(overlays).toBuffer());
}

for (const [file, name] of Object.entries(photos)) {
  const out = path.join(dir, `${name}.webp`);
  const buf = await (await load(file, name)).toBuffer();
  const info = await sharp(buf)
    .resize({ width: name === 'dormitory' ? 1400 : 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 62 })
    .toFile(out);
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
  // smaller variants for srcset (phones/tablets)
  for (const w of [640, 1024]) {
    await sharp(buf).resize({ width: w }).webp({ quality: 66 }).toFile(path.join(dir, `${name}-${w}.webp`));
  }
}

// Badge: keep as PNG, trim to a clean square on white for icons
const badgeSrc = path.join(orig, 'badge-source.png');
await sharp(badgeSrc).png({ compressionLevel: 9 }).toFile(`${dir}/badge.png`);
// Small WebP for the header/footer (displayed ~45-62px wide; badge.png stays for schema.org logo and the og card)
await sharp(badgeSrc).resize({ height: 120 }).webp({ quality: 82, alphaQuality: 90 }).toFile(`${dir}/badge-136.webp`);
const icon = (size, file, pad) =>
  sharp(badgeSrc)
    .resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: '#ffffff' })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .png()
    .toFile(file);
await icon(48, 'public/favicon.png', 2);
await icon(180, 'public/apple-touch-icon.png', 12);
const b = await sharp(`${dir}/badge.png`).metadata();
console.log('badge.png', `${b.width}x${b.height}`);

// Social share card (1200x630): royal-blue gradient, badge on a white chip, school name in cream
const W = 1200, H = 630;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f1f5c"/><stop offset="1" stop-color="#2346b8"/></linearGradient>
  <pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#ffffff" fill-opacity=".14"/></pattern></defs>
  <rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#d)"/>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="#f5efe0"/>
  <rect x="80" y="80" width="300" height="300" rx="28" fill="#ffffff"/>
  <text x="430" y="190" font-family="Georgia, serif" font-size="64" font-weight="700" fill="#f5efe0">St. Francis Wiga</text>
  <text x="430" y="265" font-family="Georgia, serif" font-size="64" font-weight="700" fill="#f5efe0">Girls Senior School</text>
  <text x="430" y="330" font-family="Arial, sans-serif" font-size="32" fill="#dbe6fe">Aspire for Excellence</text>
  <text x="430" y="380" font-family="Arial, sans-serif" font-size="26" fill="#bfd1fd">Boarding &amp; Day · Suna West, Migori County</text>
</svg>`);
const badgeBuf = await sharp(badgeSrc).resize(260, 260, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toBuffer();
await sharp(bg).composite([{ input: badgeBuf, left: 100, top: 100 }]).png({ compressionLevel: 9 }).toFile(`${dir}/og-default.png`);
console.log('og-default.png written');
