import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Only these files belong in the deployed site.
const manifest = {
  '': ['index.html', 'style.css', 'intro.js', 'portfolio.js', 'orbit.js'],
  assets: ['Kavin_R_Resume.pdf', 'kavin-3d.webp', 'mark.svg'],
  fonts: ['display.woff', 'sans-400.woff', 'sans-700.woff', 'dm-sans-license.txt', 'space-grotesk-license.txt']
};

for (const [folder, files] of Object.entries(manifest)) {
  const target = join('public', folder);
  mkdirSync(target, { recursive: true });
  for (const file of files) copyFileSync(file, join(target, file));
}

await import('./check.mjs');
