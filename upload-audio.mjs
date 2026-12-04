import { put } from '@vercel/blob';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const TOKEN = 'vercel_blob_rw_Pqftev3IXYCCQZ09_PHSkdoU2OeEZ2B13ugWi4wg0yrOMWY';
const AUDIO_DIR = 'D:\\Clients\\Developers-After-Dark\\Episodes\\audio';

function parseEpNumber(filename) {
  const match = filename.match(/^Ep\.?\s*(\d+)/i);
  return match ? parseInt(match[1], 10) : null;
}

const files = readdirSync(AUDIO_DIR)
  .filter(f => f.endsWith('.mp3'))
  .sort((a, b) => parseEpNumber(a) - parseEpNumber(b));

const results = {};

for (const filename of files) {
  const epNum = parseEpNumber(filename);
  if (!epNum) { console.log(`Skipping: ${filename}`); continue; }

  const paddedNum = String(epNum).padStart(3, '0');
  const blobName = `episodes/vol1/ep-${paddedNum}.mp3`;
  const filePath = join(AUDIO_DIR, filename);

  console.log(`Uploading ep-${paddedNum} — ${filename}`);

  try {
    const fileBuffer = readFileSync(filePath);
    const blob = await put(blobName, fileBuffer, {
      access: 'public',
      token: TOKEN,
      contentType: 'audio/mpeg',
    });
    results[epNum] = blob.url;
    console.log(`  ✓ ${blob.url}`);
  } catch (err) {
    console.error(`  ✗ Failed: ${err.message}`);
  }
}

console.log('\n--- URL MAP ---');
console.log(JSON.stringify(results, null, 2));
