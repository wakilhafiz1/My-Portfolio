const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 1. Beautiful SVG definition for "WH"
// Dark background #020618 with rounded corners (rx="112" out of 512, ~22%), subtle dark border, and crisp white bold "WH"
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050B1E" />
      <stop offset="100%" stop-color="#020618" />
    </linearGradient>
  </defs>
  <!-- Squircle Background -->
  <rect width="512" height="512" rx="115" fill="url(#bg)" />
  <rect width="510" height="510" x="1" y="1" rx="114" fill="none" stroke="#1E293B" stroke-width="2" opacity="0.6" />
  <!-- Bold White WH Typography -->
  <text 
    x="256" 
    y="332" 
    font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" 
    font-weight="900" 
    font-size="228" 
    fill="#FFFFFF" 
    text-anchor="middle" 
    letter-spacing="-8"
  >WH</text>
</svg>`;

async function main() {
  const root = path.resolve(__dirname, '..');
  const publicDir = path.join(root, 'public');
  const appDir = path.join(root, 'app');

  // Save SVG
  fs.writeFileSync(path.join(publicDir, 'icon.svg'), svg);
  fs.writeFileSync(path.join(appDir, 'icon.svg'), svg);
  console.log('Saved icon.svg');

  // Render PNGs at various resolutions
  const sizes = [
    { size: 16, name: 'icon-16.png' },
    { size: 32, name: 'icon-32.png' },
    { size: 48, name: 'icon-48.png' },
    { size: 180, name: 'apple-touch-icon.png' },
    { size: 180, name: 'apple-icon.png' },
    { size: 192, name: 'icon-192.png' },
    { size: 512, name: 'icon-512.png' },
    { size: 32, name: 'icon.png' },
  ];

  const pngBuffers = {};

  for (const s of sizes) {
    const buf = await sharp(Buffer.from(svg))
      .resize(s.size, s.size)
      .png()
      .toBuffer();
    pngBuffers[s.size] = buf;
    fs.writeFileSync(path.join(publicDir, s.name), buf);
  }

  // Also write to app directory for Next.js App router conventions
  fs.writeFileSync(path.join(appDir, 'icon.png'), pngBuffers[32]);
  fs.writeFileSync(path.join(appDir, 'apple-icon.png'), pngBuffers[180]);
  console.log('Saved PNG icons');

  // Create standard multi-image ICO file (contains 16x16, 32x32, 48x48)
  const icoSizes = [16, 32, 48];
  const icoBuffers = icoSizes.map(sz => pngBuffers[sz]);
  
  // ICO Header: 6 bytes
  // 0-1: Reserved (0)
  // 2-3: Type (1 = ICO)
  // 4-5: Count of images
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icoSizes.length, 4);

  // Directory entries: 16 bytes each
  const dirEntrySize = 16;
  const entries = [];
  let offset = 6 + (dirEntrySize * icoSizes.length);

  for (let i = 0; i < icoSizes.length; i++) {
    const sz = icoSizes[i];
    const imgBuf = icoBuffers[i];
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(sz >= 256 ? 0 : sz, 0); // width
    entry.writeUInt8(sz >= 256 ? 0 : sz, 1); // height
    entry.writeUInt8(0, 2); // color count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(imgBuf.length, 8); // size of image data
    entry.writeUInt32LE(offset, 12); // offset of image data
    entries.push(entry);
    offset += imgBuf.length;
  }

  const icoBuffer = Buffer.concat([header, ...entries, ...icoBuffers]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  fs.writeFileSync(path.join(appDir, 'favicon.ico'), icoBuffer);
  console.log('Created multi-size favicon.ico (16x16, 32x32, 48x48)');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
