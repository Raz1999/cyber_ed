// Packs the built site (dist/) into one HTML file that opens without a server,
// so a version can be tried on any phone or computer before it is published.
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const out = process.argv[2] ?? path.join(dist, 'preview.html');
const read = file => fs.readFileSync(path.join(dist, file.replace(/^\/cyber_ed\//, '')));

let html = read('index.html').toString();
html = html.replace(/<link rel="(?:icon|apple-touch-icon)"[^>]*>/g, '');
html = html.replace(/<script src="([^"]+)" defer><\/script>/, (_, src) => {
  const js = read(src)
    .toString()
    .replace(/"(\/cyber_ed\/assets\/[^"]*(?:400Regular|700Bold|Feather)[^"]*\.ttf)"/g, (_m, font) =>
      `"data:font/ttf;base64,${read(font).toString('base64')}"`)
    .replace(/<\/script/g, '<\\/script');
  return `<script>${js}</script>`;
});
fs.writeFileSync(out, html);
console.log(`${out} (${(html.length / 1e6).toFixed(1)} MB)`);
