// Usage: node scripts/check-launch.js
// Lists everything that still blocks a real launch. Exit code 1 if anything does.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(read('assets/js/config.js'), ctx); vm.runInContext(read('assets/js/menu-data.js'), ctx);
const S = ctx.window.SITE, M = ctx.window.MENU, blockers = [];
for (const f of ['index.html', 'sitemap.xml', 'robots.txt', 'assets/js/config.js']) if (read(f).includes('bannzcafe.example')) blockers.push(`Placeholder domain still in ${f} (run scripts/set-domain.js)`);
if (!S.phone.confirmed) blockers.push('Phone number not confirmed (phone.confirmed)');
if (!S.whatsapp.confirmed) blockers.push('WhatsApp number not confirmed (whatsapp.confirmed)');
if (!S.hours.confirmed) blockers.push('Opening hours not confirmed (hours.confirmed)');
if (M.isSample) blockers.push('Menu is sample data (menu-data.js isSample)');
for (const [k, v] of Object.entries(S.images)) if (!v.src && ['hero', 'about'].includes(k)) blockers.push(`No photo for "${k}"`);
if (!fs.existsSync(path.join(root, 'assets/img/og.jpg'))) blockers.push('assets/img/og.jpg missing');
console.log(blockers.length ? 'Launch blockers:\n - ' + blockers.join('\n - ') : 'No launch blockers found.');
process.exit(blockers.length ? 1 : 0);
