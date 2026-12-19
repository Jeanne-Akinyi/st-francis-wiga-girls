// node scripts/make-og-card.mjs
// Social share card (1200x630 JPEG, <300KB for WhatsApp/Facebook): school photo, badge chip, name over a dark fade.
import sharp from 'sharp';

const dir = 'public/images';
const W = 1200, H = 630;
const photo = await sharp(`${dir}/classroom-blocks.webp`).resize(W, H, { fit: 'cover', position: 'left' }).toBuffer();
const badge = await sharp(`${dir}/badge.png`).resize({ height: 104 }).toBuffer();
const bm = await sharp(badge).metadata();

const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.28" stop-color="#0f1f5c" stop-opacity="0"/>
    <stop offset="0.62" stop-color="#0f1f5c" stop-opacity="0.78"/>
    <stop offset="1" stop-color="#0f1f5c" stop-opacity="0.96"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect x="40" y="36" width="${bm.width + 32}" height="136" rx="22" fill="#ffffff"/>
  <text x="60" y="446" font-family="Georgia, serif" font-size="60" font-weight="700" fill="#f5efe0">St. Francis Wiga Girls</text>
  <text x="60" y="516" font-family="Georgia, serif" font-size="60" font-weight="700" fill="#f5efe0">Senior School</text>
  <text x="60" y="570" font-family="Arial, sans-serif" font-size="28" fill="#dbe6fe">Aspire for Excellence · Boarding &amp; Day · Suna West, Migori County</text>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="#f5b800"/>
</svg>`);

const out = `${dir}/og-default.jpg`;
const info = await sharp(photo)
  .composite([{ input: overlay }, { input: badge, left: 56, top: 52 }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out);
console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
