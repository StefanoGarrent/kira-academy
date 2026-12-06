// Menyiapkan aset web dari folder referensi/ (sumber asli tidak di-commit).
// Jalankan: npm run assets
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'node:fs';

const MASTER = 'referensi/KIRA_Academy_HD_Master_Assets';
const FEED = 'referensi/KIRA_Academy_Instagram_Feed';
const SHEET = 'referensi/Images/KIRA Academy Brand Guideline Sheet.png'; // 1536×1024

// Potongan ilustrasi SEMENTARA dari brand guideline sheet — ganti dengan file asli dari desainer bila tersedia.
const CROP_CHARACTERS = { left: 1025, top: 462, width: 505, height: 156 };
const CROP_MASCOT = { left: 0, top: 735, width: 228, height: 205 };

for (const d of ['src/assets/brand', 'src/assets/feed', 'src/assets/illustrations', 'public']) mkdirSync(d, { recursive: true });

const resize = (src, out, width) => sharp(src).resize({ width }).png({ compressionLevel: 9 }).toFile(out);

await resize(`${MASTER}/KIRA_Academy_Logo_Horizontal_600DPI.png`, 'src/assets/brand/logo-horizontal.png', 1200);
await resize(`${MASTER}/KIRA_Academy_Logo_Negative_600DPI.png`, 'src/assets/brand/logo-negative.png', 1200);
await resize(`${MASTER}/KIRA_Academy_Symbol_600DPI.png`, 'src/assets/brand/symbol.png', 512);
await sharp(`${MASTER}/KIRA_Academy_Symbol_600DPI.png`)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile('public/favicon.png');

const feeds = readdirSync(FEED).filter((f) => /^0\d_.*\.png$/.test(f)).sort();
for (const [i, f] of feeds.entries()) {
  await resize(`${FEED}/${f}`, `src/assets/feed/feed-0${i + 1}.png`, 1080);
}

await sharp(SHEET).extract(CROP_CHARACTERS).png().toFile('src/assets/illustrations/characters.png');
await sharp(SHEET).extract(CROP_MASCOT).png().toFile('src/assets/illustrations/mascot.png');
console.log(`assets ok: ${feeds.length} feed`);
