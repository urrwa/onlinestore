// The store's own price list, built from the same data files the website
// shows. The order function uses it so an order email always carries the
// real name and price of each product, whatever the browser sent.
import { realProducts } from '../../src/data/realProducts.js';
import { homeProducts } from '../../src/data/homeProducts.js';
import { siteCategories } from '../../src/data/siteCategories.js';

let catalog = null;

function build() {
  const map = new Map();

  // Homepage sections (Fresh Food, Beverages, …): ids like "bev1".
  for (const items of Object.values(homeProducts)) {
    for (const p of items) map.set(String(p.id), { name: p.name, price: p.price });
  }

  // Category pages: ids like "food-grocery-rice-grains-0", plus the
  // placeholder items CategoryPage.jsx shows for subcategories that have no
  // real products yet ("…-ph-0" to "…-ph-3", priced 150 + i × 65).
  for (const category of siteCategories) {
    const subs = category.subcategories?.length
      ? category.subcategories
      : [{ slug: 'general', name: category.name }];
    const real = realProducts[category.slug] || {};
    for (const sub of subs) {
      const items = real[sub.slug];
      if (items?.length) {
        items.forEach((p, i) => map.set(`${category.slug}-${sub.slug}-${i}`, { name: p.name, price: p.price }));
      } else {
        for (let i = 0; i < 4; i++) {
          map.set(`${category.slug}-${sub.slug}-ph-${i}`, { name: `${sub.name} Item ${i + 1}`, price: 150 + i * 65 });
        }
      }
    }
  }
  return map;
}

export function findProduct(id) {
  if (!catalog) catalog = build();
  return catalog.get(String(id)) || null;
}
