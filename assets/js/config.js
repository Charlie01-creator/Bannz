/* ===== Bannz Cafe: business configuration. Edit here; no other file needs touching for facts.
   confirmed:false = awaiting sign-off from the cafe. While false:
     phone.confirmed    false -> no number shown, no call links
     whatsapp.confirmed false -> WhatsApp ordering is switched off (cart still works as a preview)
     hours.confirmed    false -> hours are not published
   Values are also format-checked: a confirmed flag with a malformed number still keeps the feature off. ===== */
window.SITE = {
  name: 'Bannz Cafe',
  url: 'https://bannzcafe.example',            // run: node scripts/set-domain.js https://your-real-domain  (updates every file)
  phone: { display: '+256 754 849999', e164: '+256754849999', confirmed: false },   // e164 must look like +256XXXXXXXXX
  whatsapp: { number: '256754849999', confirmed: false },  // digits only, with country code. Set confirmed:true once the cafe verifies WhatsApp on this number
  address: { line: 'A109, Namagunga', country: 'Uganda' },
  maps: {
    listing: 'https://maps.app.goo.gl/ciVYn1HpbKQUcvzm7?g_st=ac',   // the cafe's Google Maps listing
    query: 'Bannz Cafe, A109, Namagunga, Uganda',                   // used for the embedded map and directions
    directionsUrl: ''                                               // optional: paste an exact https Google Maps directions link to override the search above
  },
  hours: { display: '', confirmed: false },  // e.g. 'Mon to Sun, 7am to 9pm'. Not published until confirmed:true
  social: {   // a link only appears when verified:true and the url is https
    instagram: { url: '', verified: false },
    facebook: { url: '', verified: false }
  },
  /* Images: set src to a file in assets/img/ (e.g. 'assets/img/exterior.webp') once the cafe authorises it. */
  images: {
    hero:  { src: 'assets/img/36.jpg', alt: 'Bannz Cafe, Namagunga', label: 'the cafe or a signature dish, wide landscape for the full-bleed hero' },
    about: { src: 'assets/img/31.jpg', alt: 'Inside Bannz Cafe', label: 'the cafe interior (portrait)' },
    about2:{ src: 'assets/img/33.jpg', alt: 'A dish at Bannz Cafe', label: 'a plated dish, close up (square)' },
    exp1:  { src: 'assets/img/35.jpg', alt: 'The space at Bannz Cafe', label: 'the space (portrait)' },
    exp2:  { src: 'assets/img/34.jpg', alt: 'A table at Bannz Cafe', label: 'a laid table (portrait)' },
    exp3:  { src: 'assets/img/21.jpg', alt: 'Details at Bannz Cafe', label: 'a detail: cup, counter or decor (portrait)' },
    m1: { src: 'assets/img/23.jpg', alt: 'The counter at Bannz Cafe', label: 'the counter' },
    m2: { src: 'assets/img/13.jpg', alt: 'A seat at Bannz Cafe', label: 'a favourite seat' },
    m3: { src: 'assets/img/10.jpg', alt: 'Light inside Bannz Cafe', label: 'light through a window' },
    m4: { src: 'assets/img/6.jpg', alt: 'A table at Bannz Cafe', label: 'a table, set' },
    m5: { src: 'assets/img/7.jpg', alt: 'Bannz Cafe in the evening', label: 'the cafe in the evening' },
    m6: { src: 'assets/img/14.jpg', alt: 'A detail at Bannz Cafe', label: 'a detail' },
    g1: { src: 'assets/img/17.jpg', alt: 'A main dish at Bannz Cafe', label: 'main dish' },
    g2: { src: 'assets/img/28.jpg', alt: 'Coffee at Bannz Cafe', label: 'coffee' },
    g3: { src: 'assets/img/29.jpg', alt: 'A cold drink at Bannz Cafe', label: 'cold drink' },
    g4: { src: 'assets/img/30.jpg', alt: 'A bake at Bannz Cafe', label: 'a bake or dessert' },
    g5: { src: 'assets/img/26.jpg', alt: 'Breakfast at Bannz Cafe', label: 'a breakfast plate' },
    g6: { src: 'assets/img/27.jpg', alt: 'A table setting at Bannz Cafe', label: 'table detail' },
    g7: { src: 'assets/img/18.jpg', alt: 'The atmosphere at Bannz Cafe', label: 'atmosphere (wide)' }
  }
};
