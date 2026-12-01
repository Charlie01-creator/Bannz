/* ===== Menu data. SAMPLE ONLY: none of these items or prices come from Bannz Cafe.
   Replace items with the real menu, then set isSample:false. price = UGX whole number.
   id: letters, numbers, - or _ only, unique. cat must match a category id. Invalid or duplicate items are skipped (see the browser console).
   available:false greys an item out and it cannot be added. image:'assets/img/x.jpg' is optional. ===== */
window.MENU = {
  isSample: true,
  categories: [
    { id: 'coffee', name: 'Coffee' }, { id: 'food', name: 'Food' },
    { id: 'bakes', name: 'Bakes' }, { id: 'cold', name: 'Cold drinks' }
  ],
  /* Each menu section on the page shows the categories listed here. */
  sections: [
    { id: 'menu', cats: ['food', 'bakes'] },
    { id: 'drinks', cats: ['coffee', 'cold'] }
  ],
  items: [
    { id: 'c1', cat: 'coffee', name: 'Espresso', desc: 'Sample item.', price: 5000, available: true },
    { id: 'c2', cat: 'coffee', name: 'Cappuccino', desc: 'Sample item.', price: 8000, available: true },
    { id: 'c3', cat: 'coffee', name: 'Latte', desc: 'Sample item.', price: 9000, available: true },
    { id: 'f1', cat: 'food', name: 'Breakfast plate', desc: 'Sample item. Served with a side.', price: 22000, available: true },
    { id: 'f2', cat: 'food', name: 'Club sandwich', desc: 'Sample item.', price: 20000, available: true },
    { id: 'f3', cat: 'food', name: 'Pancakes', desc: 'Sample item.', price: 15000, available: true },
    { id: 'b1', cat: 'bakes', name: 'Croissant', desc: 'Sample item.', price: 6000, available: true },
    { id: 'b2', cat: 'bakes', name: 'Cake slice', desc: 'Sample item. Flavour of the day.', price: 9000, available: false },
    { id: 'd1', cat: 'cold', name: 'Fresh juice', desc: 'Sample item. Fruit of the day.', price: 7000, available: true },
    { id: 'd2', cat: 'cold', name: 'Soda', desc: 'Sample item.', price: 3000, available: true }
  ]
};
