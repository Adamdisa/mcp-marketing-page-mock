// node build.js
//   index.html        the page as one standalone file: double-click it to open it in a browser.
//   dist/artifact.html the same page without the document wrapper (for hosts that add their own).
const fs = require('fs');
const path = require('path');
const d = __dirname + path.sep;
let s = fs.readFileSync(d + 'src.html', 'utf8');
const logos = fs.readFileSync(d + 'logos.json', 'utf8');
const photos = {};
for (const f of fs.readdirSync(d + 'photos')) if (f.endsWith('.jpg')) photos[f.replace('.jpg', '')] = 'data:image/jpeg;base64,' + fs.readFileSync(d + 'photos/' + f).toString('base64');
const wix = fs.readFileSync(d + 'assets/wix_logo.svg', 'utf8').replace(/fill="black"/g, 'fill="currentColor"').replace(/<svg width="166" height="64"/, '<svg viewBox="0 0 166 64"').replace(/clip0_14809_9463/g, 'wixc');
s = s.replace('__LOGOS__', () => logos).replace('__PHOTOS__', () => JSON.stringify(photos)).replace('__WIXLOGO__', () => wix);
fs.mkdirSync(d + 'dist', { recursive: true });
fs.writeFileSync(d + 'dist/artifact.html', s);
const head = '<!doctype html><html lang="en"><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n';
fs.writeFileSync(d + 'index.html', head + s + '\n</body></html>\n');
console.log('index.html written,', (head.length + s.length) + ' bytes');
