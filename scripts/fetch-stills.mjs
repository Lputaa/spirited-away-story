import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const stillsDir = path.resolve(__dirname, '../src/assets/stills');

const STILL_NUMBERS = [
  '001', '004', '007', '008', '009', '010', '013', '014',
  '016', '019', '021', '024', '027',
  '030', '033', '036', '039', '041',
  '043', '045', '047', '049', '050',
];

async function downloadStill(num) {
  const filename = `chihiro${num}.jpg`;
  const target = path.join(stillsDir, filename);

  try {
    const stat = await fs.stat(target);
    if (stat.size > 0) {
      return { num, status: 'skipped', size: stat.size };
    }
  } catch {
    // File does not exist yet
  }

  const url = `https://www.ghibli.jp/gallery/${filename}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length === 0) {
    throw new Error(`Empty response for ${url}`);
  }
  await fs.writeFile(target, buffer);
  return { num, status: 'downloaded', size: buffer.length };
}

async function main() {
  await fs.mkdir(stillsDir, { recursive: true });
  const results = [];
  for (const num of STILL_NUMBERS) {
    const info = await downloadStill(num);
    results.push(info);
    console.log(`[${info.status}] chihiro${info.num}.jpg (${info.size} bytes)`);
  }
  console.log(`Done: ${results.length} official Studio Ghibli stills ready.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
