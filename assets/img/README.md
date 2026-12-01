# Bannz Cafe: single-page site
Static HTML/CSS/JS. No build step, no dependencies (only Google Fonts and the Google Maps embed load from the web). Deploys to Vercel as-is.

## What each config flag switches (assets/js/config.js)
| Flag | While `false` | When `true` (and the value is well formed) |
|---|---|---|
| `whatsapp.confirmed` | Ordering is OFF. The menu and cart still work as a preview, the send button is disabled, and a notice says online ordering is being prepared. No wa.me link exists anywhere. | The cart builds a message and opens WhatsApp. |
| `phone.confirmed` | The number is not shown and there are no call links. | Number and call links appear. |
| `hours.confirmed` | "Call us to confirm opening hours". | `hours.display` is published. |
| `social.*.verified` | Link hidden. | Link shown (https URLs only). |
A flag set to `true` with a malformed number (WhatsApp digits like `256754849999`, phone like `+256754849999`) still keeps the feature off.
While `MENU.isSample` is true every tile shows a "Sample" tag, and any order message is headed "TEST ORDER".

## Edit content
- Facts, phone, WhatsApp, map, social, photo paths: `assets/js/config.js`. Directions: change `maps.query`, or paste an exact link into `maps.directionsUrl`.
- Menu (UGX whole numbers): `assets/js/menu-data.js`. `sections` decides which categories appear under "The menu" and under "Drinks". Invalid or duplicate items are skipped with a console warning. Saved carts are re-validated on every load, so removing or repricing an item can never leave a broken cart.
- Photos: see `assets/img/README.md`. Logo: replace the `.logo` link contents in `index.html`.
- Structured data in `index.html` is deliberately minimal (name, address, map). Add `telephone` once the number is confirmed.

## Before launch
Run `node scripts/check-launch.js`. It lists every blocker and exits 1 until none remain.
1. Domain: `node scripts/set-domain.js https://your-real-domain` (updates index.html, sitemap.xml, robots.txt, config.js).
2. Confirm WhatsApp, phone, hours; replace the sample menu; add authorised photos, logo, a real `assets/img/og.jpg`.
3. Check the directions link on a phone lands on Bannz Cafe, A109, Namagunga.

## Deploy
GitHub: `git init && git add . && git commit -m "Bannz Cafe site"`, create an empty repo, then `git remote add origin <url> && git branch -M main && git push -u origin main`.
Vercel: vercel.com > Add New > Project > import the repo > Framework Preset "Other" > leave build command and output directory blank > Deploy. Add your domain under Settings > Domains.
`vercel.json` sets security headers including a Content-Security-Policy. If you ever embed another service (analytics, a video, a different map), add its host to that policy or the browser will block it.
