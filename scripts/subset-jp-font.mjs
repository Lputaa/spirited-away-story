import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'src');
const fontsDir = path.join(root, 'public', 'fonts');
const fontsCssPath = path.join(root, 'src', 'styles', 'fonts.css');
fs.mkdirSync(fontsDir, { recursive: true });

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(astro|ts|tsx|js|mjs|md)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const chars = new Set();
for (const file of walk(srcDir)) {
  const txt = fs.readFileSync(file, 'utf8');
  for (const ch of txt) {
    const code = ch.codePointAt(0) ?? 0;
    const isJp =
      (code >= 0x3000 && code <= 0x30ff) ||
      (code >= 0x4e00 && code <= 0x9fff) ||
      (code >= 0xff00 && code <= 0xffef);
    if (isJp) chars.add(ch);
  }
}

const textParam = [...chars].sort().join('');
console.log(`Found ${chars.size} unique Japanese glyphs.`);

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const cssUrl = `https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&text=${encodeURIComponent(textParam)}&display=swap`;
const res = await fetch(cssUrl, { headers: { 'user-agent': UA } });
if (!res.ok) {
  console.error(`Failed Google Fonts CSS fetch: ${res.status}`);
  process.exitCode = 1;
} else {
  const css = await res.text();
  const blocks = css.match(/@font-face\s*{[^}]+}/g) || [];
  const jpFaces = [];

  for (const block of blocks) {
    const urlMatch = block.match(/url\(['"]?([^'")\s]+)['"]?\)\s*format\(['"]?(woff2|truetype)['"]?\)/i);
    const weightMatch = block.match(/font-weight:\s*([^;]+);/);
    const rangeMatch = block.match(/unicode-range:\s*([^;]+);/);
    if (!urlMatch || !weightMatch) continue;
    const weight = weightMatch[1].trim();
    const fmt = urlMatch[2].toLowerCase();
    const ext = fmt === 'truetype' ? 'ttf' : 'woff2';
    const fileName = `shippori-mincho-${weight}-jp.${ext}`;
    const buf = Buffer.from(await (await fetch(urlMatch[1], { headers: { 'user-agent': UA } })).arrayBuffer());
    fs.writeFileSync(path.join(fontsDir, fileName), buf);
    console.log(`Saved ${fileName} (${Math.round(buf.length / 1024)} KB)`);
    jpFaces.push(`@font-face {
  font-family: 'Shippori Mincho';
  src: url('/fonts/${fileName}') format('${fmt}');
  font-weight: ${weight};
  font-style: normal;
  font-display: swap;${rangeMatch ? `\n  unicode-range: ${rangeMatch[1].trim()};` : ''}
}`);
  }

  if (!jpFaces.length) {
    console.error('No Shippori Mincho font-face blocks matched.');
    process.exitCode = 1;
  } else {
    const latinFaces = `@font-face {
  font-family: 'Anton';
  src: url('/fonts/anton-400-normal.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('/fonts/plus-jakarta-sans-400_700-normal.woff2') format('woff2');
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}`;

    fs.writeFileSync(fontsCssPath, `${latinFaces}\n\n${jpFaces.join('\n\n')}\n`);
    console.log(`Updated ${fontsCssPath}`);
  }
}
