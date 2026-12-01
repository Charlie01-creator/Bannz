// Usage: node scripts/set-domain.js https://your-real-domain.com
// Replaces the placeholder domain in every file that carries it.
const fs = require('fs'), path = require('path');
const to = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[^/\s]+$/.test(to)) { console.error('Give a full https domain, e.g. https://bannzcafe.com'); process.exit(1); }
const root = path.join(__dirname, '..');
for (const f of ['index.html', 'sitemap.xml', 'robots.txt', 'assets/js/config.js']) {
  const p = path.join(root, f), s = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, s.split('https://bannzcafe.example').join(to)); console.log('updated', f);
}
