import { readFileSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { strict as assert } from 'node:assert';

const site = resolve('public');
const html = readFileSync(join(site,'index.html'), 'utf8');
const css = readFileSync(join(site,'style.css'), 'utf8');
const files = new Set(['index.html', 'style.css']);
const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]));
function checkLink(path) {
  if (/^(?:https?:|mailto:|tel:|data:)/.test(path)) return;
  if (path.startsWith('#')) {
    assert(ids.has(path.slice(1)), 'Broken link: ' + path);
    return;
  }
  files.add(path.split(/[?#]/)[0]);
}
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) checkLink(match[1]);
for (const match of css.matchAll(/url\(["']?([^'")]+)["']?\)/g)) checkLink(match[1]);
for (const item of files) {
  const path=resolve(site,item);
  assert(path.startsWith(site + sep), 'Invalid public path: ' + item);
  const stat = statSync(path);
  assert(stat.isFile() && stat.size > 0,'Missing content: ' + item);
}
assert(readFileSync(join(site,'assets/Kavin_R_Resume.pdf')).subarray(0,5).toString()==='%PDF-');
console.log('Portfolio release ready. Checked ' + files.size + ' public files and internal links.');
