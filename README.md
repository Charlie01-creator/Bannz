# Photo slots (put authorised Bannz Cafe photographs here)
Export as WebP (or JPG), 80% quality, under ~250 KB each. Then set the matching `src` in `assets/js/config.js`, e.g. `src: 'assets/img/exterior.webp'`.
| Slot | Where it appears | Shape |
|---|---|---|
| hero | Full-bleed hero | 16:9 landscape, 2400 px wide |
| about | About, large (arched crop) | 4:5 portrait |
| about2 | About, small | 1:1 |
| exp1, exp2, exp3 | Experience: space, table, details | 4:5 portrait |
| m1 to m6 | "Around the cafe" filmstrip (space, seats, light, details) | 4:5 portrait |
| g1 to g7 | Gallery | g1 landscape, others any |
| menu items | Menu tiles | add `image: 'assets/img/x.webp'` to the item in `menu-data.js` (4:5 or 16:10) |
| og.jpg | Social sharing image | 1200x630. Currently a typographic card; replace with a real photo |
Only use photos the cafe owns or has authorised. Never hotlink Google Maps or Tripadvisor images.
