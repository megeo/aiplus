import { mkdir, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

const assets = [
  { url: 'https://aiplus.institute/assets/AI__logo_1751359684511-CbBbkYOt.png', dest: 'images/ai-plus-logo.png' },
  { url: 'https://aiplus.institute/assets/aipro-logo-26na6TNK.png', dest: 'images/aipro-logo.png' },
  { url: 'https://aiplus.institute/assets/Corporate_Knowledge_Workers_fbe03401-ySHm5ex3.png', dest: 'images/ai-manager-workplace.png' },
  { url: 'https://aiplus.institute/assets/igroup-logo-DnPzyQtm.png', dest: 'images/igroup-logo.png' },
  { url: 'https://aiplus.institute/assets/aiplus-labs-logo-Cbf33k65.png', dest: 'images/aiplus-labs-logo.png' },
  { url: 'https://aiplus.institute/favicon.ico', dest: 'seo/favicon.ico' },
  { url: 'https://aiplus.institute/icon-192.png', dest: 'seo/icon-192.png' },
  { url: 'https://aiplus.institute/icon-512.png', dest: 'seo/icon-512.png' },
  { url: 'https://aiplus.institute/apple-touch-icon.png', dest: 'seo/apple-touch-icon.png' },
];

async function download(url, dest) {
  const fullPath = join(publicDir, dest);
  await mkdir(dirname(fullPath), { recursive: true });
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`Failed: ${url} (${res.status})`);
      return;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(fullPath, buffer);
    console.log(`Downloaded: ${dest} (${buffer.length} bytes)`);
  } catch (err) {
    console.error(`Error: ${url}`, err.message);
  }
}

// Download 4 at a time
const chunks = [];
for (let i = 0; i < assets.length; i += 4) {
  chunks.push(assets.slice(i, i + 4));
}

for (const chunk of chunks) {
  await Promise.all(chunk.map(a => download(a.url, a.dest)));
}

console.log('Done!');
