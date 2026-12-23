// Products from the store's own handwritten lists and shelf photos (Dec 2026).
//
// Structure: { categorySlug: { subcategorySlug: { company: [product, ...] } } }
// CategoryPage shows them as subcategory heading > company heading > product.
//
// `replaces` names a product in realProducts.js that is the same item; the
// old entry is hidden so the item isn't listed twice.

export const listProducts = {
  'beverages': {
    'tea': {
      'Lipton': [
        { id: 'lipton-yellow-label-tea-900-g', name: 'Lipton Yellow Label Tea', size: '900 g', price: 1845, image: '/products/list/lipton-yellow-label-tea-900-g.webp' },
      ],
      'Vital': [
        { id: 'vital-tea-with-free-mug-900-g', name: 'Vital Tea with Free Mug', size: '900 g', price: 1795, image: '/products/list/vital-tea-with-free-mug-900-g.webp' },
      ],
      'Imran Super Mart': [
        { id: 'dried-lemon-grass-100-g', name: 'Dried Lemon Grass', size: '100 g', price: 113, image: '/products/list/dried-lemon-grass-100-g.webp' },
      ],
    },
    'coffee': {
      'Beanies': [
        { id: 'beanies-almond-50-g', name: 'Beanies Almond', size: '50 g', price: 1295, image: '/products/list/beanies-almond-50-g.webp' },
        { id: 'beanies-hazelnut-50-g', name: 'Beanies Hazelnut', size: '50 g', price: 1295, image: '/products/list/beanies-hazelnut-50-g.webp' },
        { id: 'beanies-biscuit-50-g', name: 'Beanies Biscuit', size: '50 g', price: 1295, image: '/products/list/beanies-biscuit-50-g.webp' },
        { id: 'beanies-mocha-50-g', name: 'Beanies Mocha', size: '50 g', price: 1295, image: '/products/list/beanies-mocha-50-g.webp' },
        { id: 'beanies-double-chocolate-50-g', name: 'Beanies Double Chocolate', size: '50 g', price: 1295, image: '/products/list/beanies-double-chocolate-50-g.webp' },
        { id: 'beanies-irish-cream-50-g', name: 'Beanies Irish Cream', size: '50 g', price: 1295, image: '/products/list/beanies-irish-cream-50-g.webp' },
      ],
      'Nescafe': [
        { id: 'nescafe-gold-50-g', name: 'Nescafe Gold', size: '50 g', price: 1395, image: '/products/list/nescafe-gold-50-g.webp' },
        { id: 'nescafe-gold-200-g', name: 'Nescafe Gold', size: '200 g', price: 4295, image: '/products/list/nescafe-gold-200-g.webp' },
        { id: 'nescafe-classic-47-5-g', name: 'Nescafe Classic', size: '47.5 g', price: 1095, image: '/products/list/nescafe-classic-47-5-g.webp' },
        { id: 'nescafe-classic-50-g', name: 'Nescafe Classic', size: '50 g', price: 945, image: '/products/list/nescafe-classic-50-g.webp', replaces: 'Nescafe Classic Instant Coffee 50GM' },
        { id: 'nescafe-classic-100-g', name: 'Nescafe Classic', size: '100 g', price: 2095, image: '/products/list/nescafe-classic-100-g.webp', replaces: 'Nescafe Classic Instant Coffee 100GM' },
        { id: 'nescafe-classic-200-g', name: 'Nescafe Classic', size: '200 g', price: 3845, image: '/products/list/nescafe-classic-200-g.webp', replaces: 'Nescafe Coffee Jar 200GM' },
        { id: 'nescafe-matinal-100-g', name: 'Nescafe Matinal', size: '100 g', price: 1495, image: '/products/list/nescafe-matinal-100-g.webp' },
        { id: 'nescafe-matinal-200-g', name: 'Nescafe Matinal', size: '200 g', price: 2995, image: '/products/list/nescafe-matinal-200-g.webp' },
        { id: 'nescafe-original-extra-forte-100-g', name: 'Nescafe Original Extra Forte', size: '100 g', price: 1495, image: '/products/list/nescafe-original-extra-forte-100-g.webp' },
        { id: 'nescafe-original-extra-forte-200-g', name: 'Nescafe Original Extra Forte', size: '200 g', price: 2995, image: '/products/list/nescafe-original-extra-forte-200-g.webp' },
      ],
      'Indocafe': [
        { id: 'indocafe-fine-blend-50-g', name: 'Indocafe Fine Blend', size: '50 g', price: 675, image: '/products/list/indocafe-fine-blend-50-g.webp' },
      ],
      'Bon Aroma': [
        { id: 'bon-aroma-classic-50-g', name: 'Bon Aroma Classic', size: '50 g', price: 795, image: '/products/list/bon-aroma-classic-50-g.webp' },
        { id: 'bon-aroma-classic-100-g', name: 'Bon Aroma Classic', size: '100 g', price: 1445, image: '/products/list/bon-aroma-classic-100-g.webp' },
        { id: 'bon-aroma-classic-200-g', name: 'Bon Aroma Classic', size: '200 g', price: 2595, image: '/products/list/bon-aroma-classic-200-g.webp' },
        { id: 'bon-aroma-gold-blend-50-g', name: 'Bon Aroma Gold Blend', size: '50 g', price: 995, image: '/products/list/bon-aroma-gold-blend-50-g.webp' },
        { id: 'bon-aroma-gold-blend-100-g', name: 'Bon Aroma Gold Blend', size: '100 g', price: 1945, image: '/products/list/bon-aroma-gold-blend-100-g.webp' },
        { id: 'bon-aroma-gold-blend-200-g', name: 'Bon Aroma Gold Blend', size: '200 g', price: 3595, image: '/products/list/bon-aroma-gold-blend-200-g.webp' },
      ],
      'Nestle': [
        { id: 'nestle-coffee-mate-original-400-g', name: 'Nestle Coffee-Mate Original', size: '400 g', price: 1545, image: '/products/list/nestle-coffee-mate-original-400-g.webp' },
      ],
    },
    'hot-chocolate': {
      'Nestle': [
        { id: 'nestle-nesquik-chocolate-420-g', name: 'Nestle Nesquik Chocolate', size: '420 g', price: 1295, image: '/products/list/nestle-nesquik-chocolate-420-g.webp' },
        { id: 'nestle-milo-active-go-tin-400-g', name: 'Nestle Milo Active-Go Tin', size: '400 g', price: 1695, image: '/products/list/nestle-milo-active-go-tin-400-g.webp' },
      ],
      'Ovaltine': [
        { id: 'ovaltine-jar-100-g', name: 'Ovaltine Jar', size: '100 g', price: 675, image: '/products/list/ovaltine-jar-100-g.webp' },
      ],
      'Horlicks': [
        { id: 'horlicks-chocolate-pouch-200-g', name: 'Horlicks Chocolate Pouch', size: '200 g', price: 575, image: '/products/list/horlicks-chocolate-pouch-200-g.webp' },
      ],
    },
    'juices': {
      'Nestle Fruita Vitals': [
        { id: 'nestle-fruita-vitals-guava-1-litre', name: 'Nestle Fruita Vitals Guava', size: '1 litre', price: 375, image: '/products/list/nestle-fruita-vitals-guava-1-litre.webp' },
        { id: 'nestle-fruita-vitals-red-grape-1-litre', name: 'Nestle Fruita Vitals Red Grape', size: '1 litre', price: 465, image: '/products/list/nestle-fruita-vitals-red-grape-1-litre.webp' },
        { id: 'nestle-fruita-vitals-kinnow-1-litre', name: 'Nestle Fruita Vitals Kinnow', size: '1 litre', price: 375, image: '/products/list/nestle-fruita-vitals-kinnow-1-litre.webp' },
        { id: 'nestle-fruita-vitals-pomegranate-1-litre', name: 'Nestle Fruita Vitals Pomegranate', size: '1 litre', price: 465, image: '/products/list/nestle-fruita-vitals-pomegranate-1-litre.webp' },
        { id: 'nestle-fruita-vitals-chaunsa-mango-1-litre', name: 'Nestle Fruita Vitals Chaunsa Mango', size: '1 litre', price: 375, image: '/products/list/nestle-fruita-vitals-chaunsa-mango-1-litre.webp' },
        { id: 'nestle-fruita-vitals-pineapple-1-litre', name: 'Nestle Fruita Vitals Pineapple', size: '1 litre', price: 465, image: '/products/list/nestle-fruita-vitals-pineapple-1-litre.webp' },
      ],
      'Fruitien': [
        { id: 'fruitien-joy-mango-1-litre', name: 'Fruitien Joy Mango', size: '1 litre', price: 230, image: '/products/list/fruitien-joy-mango-1-litre.webp' },
        { id: 'fruitien-orange-100-1-litre', name: 'Fruitien Orange 100%', size: '1 litre', price: 375, image: '/products/list/fruitien-orange-100-1-litre.webp' },
        { id: 'fruitien-peach-nectar-1-litre', name: 'Fruitien Peach Nectar', size: '1 litre', price: 295, image: '/products/list/fruitien-peach-nectar-1-litre.webp' },
        { id: 'fruitien-joy-red-anaar-1-litre', name: 'Fruitien Joy Red Anaar', size: '1 litre', price: 230, image: '/products/list/fruitien-joy-red-anaar-1-litre.webp' },
        { id: 'fruitien-pomegranate-nectar-1-litre', name: 'Fruitien Pomegranate Nectar', size: '1 litre', price: 335, image: '/products/list/fruitien-pomegranate-nectar-1-litre.webp' },
        { id: 'fruitien-guava-nectar-1-litre', name: 'Fruitien Guava Nectar', size: '1 litre', price: 295, image: '/products/list/fruitien-guava-nectar-1-litre.webp' },
        { id: 'fruitien-chaunsa-mango-nectar-1-litre', name: 'Fruitien Chaunsa Mango Nectar', size: '1 litre', price: 295, image: '/products/list/fruitien-chaunsa-mango-nectar-1-litre.webp' },
        { id: 'fruitien-joy-cocktail-1-litre', name: 'Fruitien Joy Cocktail', size: '1 litre', price: 230, image: '/products/list/fruitien-joy-cocktail-1-litre.webp' },
        { id: 'fruitien-pineapple-nectar-1-litre', name: 'Fruitien Pineapple Nectar', size: '1 litre', price: 335, image: '/products/list/fruitien-pineapple-nectar-1-litre.webp' },
        { id: 'fruitien-red-grape-nectar-1-litre', name: 'Fruitien Red Grape Nectar', size: '1 litre', price: 295, image: '/products/list/fruitien-red-grape-nectar-1-litre.webp' },
        { id: 'fruitien-apple-nectar-1-litre', name: 'Fruitien Apple Nectar', size: '1 litre', price: 295, image: '/products/list/fruitien-apple-nectar-1-litre.webp' },
        { id: 'fruitien-joy-apple-1-litre', name: 'Fruitien Joy Apple', size: '1 litre', price: 230, image: '/products/list/fruitien-joy-apple-1-litre.webp' },
      ],
      'Shezan': [
        { id: 'shezan-apple-1-litre', name: 'Shezan Apple', size: '1 litre', price: 225, image: '/products/list/shezan-apple-1-litre.webp' },
        { id: 'shezan-mango-1-litre', name: 'Shezan Mango', size: '1 litre', price: 225, image: '/products/list/shezan-mango-1-litre.webp' },
        { id: 'shezan-fruit-punch-1-litre', name: 'Shezan Fruit Punch', size: '1 litre', price: 225, image: '/products/list/shezan-fruit-punch-1-litre.webp' },
      ],
    },
    'syrups': {
      'Monin': [
        { id: 'monin-caramel-syrup-1-litre', name: 'Monin Caramel Syrup', size: '1 litre', price: 4005, image: '/products/list/monin-caramel-syrup-1-litre.webp' },
        { id: 'monin-hazelnut-syrup-1-litre', name: 'Monin Hazelnut Syrup', size: '1 litre', price: 4005, image: '/products/list/monin-hazelnut-syrup-1-litre.webp' },
        { id: 'monin-roasted-hazelnut-syrup-1-litre', name: 'Monin Roasted Hazelnut Syrup', size: '1 litre', price: 4005, image: '/products/list/monin-roasted-hazelnut-syrup-1-litre.webp' },
        { id: 'monin-french-vanilla-syrup-1-litre', name: 'Monin French Vanilla Syrup', size: '1 litre', price: 4005, image: '/products/list/monin-french-vanilla-syrup-1-litre.webp' },
        { id: 'monin-peach-syrup-1-litre', name: 'Monin Peach Syrup', size: '1 litre', price: 4005, image: '/products/list/monin-peach-syrup-1-litre.webp' },
        { id: 'monin-green-apple-syrup-1-litre', name: 'Monin Green Apple Syrup', size: '1 litre', price: 4005, image: '/products/list/monin-green-apple-syrup-1-litre.webp' },
        { id: 'monin-syrup-pump-10-ml', name: 'Monin Syrup Pump', size: '10 ml', price: 1190, image: '/products/list/monin-syrup-pump-10-ml.webp' },
      ],
    },
  },
  'dairy-eggs': {
    'powder-milk': {
      'Nido': [
        { id: 'nido-nutrigrow-390-g', name: 'Nido NutriGrow', size: '390 g', price: 1095, image: '/products/list/nido-nutrigrow-390-g.webp' },
        { id: 'nido-nutrigrow-650-g', name: 'Nido NutriGrow', size: '650 g', price: 1845, image: '/products/list/nido-nutrigrow-650-g.webp' },
        { id: 'nido-nutrigrow-900-g', name: 'Nido NutriGrow', size: '900 g', price: 2445, image: '/products/list/nido-nutrigrow-900-g.webp' },
        { id: 'nido-full-cream-375-g', name: 'Nido Full Cream', size: '375 g', price: 965, image: '/products/list/nido-full-cream-375-g.webp' },
      ],
      'Nestle': [
        { id: 'nestle-bunyad-260-g', name: 'Nestle Bunyad', size: '260 g', price: 525, image: '/products/list/nestle-bunyad-260-g.webp' },
        { id: 'nestle-bunyad-600-g', name: 'Nestle Bunyad', size: '600 g', price: 1225, image: '/products/list/nestle-bunyad-600-g.webp' },
        { id: 'nestle-everyday-850-g', name: 'Nestle Everyday', size: '850 g', price: 1765, image: '/products/list/nestle-everyday-850-g.webp' },
        { id: 'nestle-everyday-1-8-kg', name: 'Nestle Everyday', size: '1.8 kg', price: 3645, image: '/products/list/nestle-everyday-1-8-kg.webp' },
        { id: 'nestle-cerelac-nature-s-selection-175-g', name: 'Nestle Cerelac Nature\'s Selection', size: '175 g', price: 635, image: '/products/list/nestle-cerelac-nature-s-selection-175-g.webp' },
        { id: 'nestle-cerelac-nature-s-selection-pomegranate-cherries-apple-350-g', name: 'Nestle Cerelac Nature\'s Selection Pomegranate, Cherries & Apple', size: '350 g', price: 1245, image: '/products/list/nestle-cerelac-nature-s-selection-pomegranate-cherries-apple-350-g.webp' },
      ],
      'Millac': [
        { id: 'tea-millac-390-g', name: 'Tea Millac', size: '390 g', price: 695, image: '/products/list/tea-millac-390-g.webp' },
        { id: 'tea-millac-850-g', name: 'Tea Millac', size: '850 g', price: 1495, image: '/products/list/tea-millac-850-g.webp' },
        { id: 'millac-milk-powder-910-g', name: 'Millac Milk Powder', size: '910 g', price: 2195, image: '/products/list/millac-milk-powder-910-g.webp' },
      ],
    },
    'milk': {
      'Nestle': [
        { id: 'nestle-milkpak-full-cream-milk-1-litre', name: 'Nestle MilkPak Full Cream Milk', size: '1 litre', price: 365, image: '/products/list/nestle-milkpak-full-cream-milk-1-litre.webp' },
        { id: 'nestle-milkpak-full-cream-milk-250-ml', name: 'Nestle MilkPak Full Cream Milk', size: '250 ml', price: 95, image: '/products/list/nestle-milkpak-full-cream-milk-250-ml.webp' },
        { id: 'nestle-milkpak-hi-calcium-low-fat-milk-1-litre', name: 'Nestle MilkPak Hi-Calcium Low Fat Milk', size: '1 litre', price: 395, image: '/products/list/nestle-milkpak-hi-calcium-low-fat-milk-1-litre.webp' },
      ],
      'Dayfresh': [
        { id: 'dayfresh-lactose-free-milk-1-litre', name: 'Dayfresh Lactose Free Milk', size: '1 litre', price: 410, image: '/products/list/dayfresh-lactose-free-milk-1-litre.webp' },
      ],
      'Nurpur': [
        { id: 'nurpur-full-cream-milk-1-5-litre', name: 'Nurpur Full Cream Milk', size: '1.5 litre', price: 510, image: '/products/list/nurpur-full-cream-milk-1-5-litre.webp' },
      ],
      'Haleeb': [
        { id: 'haleeb-asli-full-cream-milk-1-litre', name: 'Haleeb Asli Full Cream Milk', size: '1 litre', price: 305, image: '/products/list/haleeb-asli-full-cream-milk-1-litre.webp' },
      ],
      'Prema': [
        { id: 'prema-whole-milk-900-ml', name: 'Prema Whole Milk', size: '900 ml', price: 405, image: '/products/list/prema-whole-milk-900-ml.webp' },
      ],
    },
    'yogurt-cream': {
      'CremYum': [
        { id: 'cremyum-topping-cream-200-ml', name: 'CremYum Topping Cream', size: '200 ml', price: 150, image: '/products/list/cremyum-topping-cream-200-ml.webp' },
      ],
    },
  },
  'food-grocery': {
    'breakfast-spreads': {
      'Mingalz': [
        { id: 'mingalz-choco-bites-150-g', name: 'Mingalz Choco Bites', size: '150 g', price: 315, image: '/products/list/mingalz-choco-bites-150-g.webp' },
        { id: 'mingalz-chocolate-filled-150-g', name: 'Mingalz Chocolate Filled', size: '150 g', price: 315, image: '/products/list/mingalz-chocolate-filled-150-g.webp' },
      ],
    },
    'spices-seasonings': {
      'National': [
        { id: 'national-garlic-powder-50-g', name: 'National Garlic Powder', size: '50 g', price: 135, image: '/products/list/national-garlic-powder-50-g.webp' },
        { id: 'national-murghi-masala-43-g', name: 'National Murghi Masala', size: '43 g', price: 120, image: '/products/list/national-murghi-masala-43-g.webp' },
        { id: 'national-ginger-powder-50-g', name: 'National Ginger Powder', size: '50 g', price: 195, image: '/products/list/national-ginger-powder-50-g.webp' },
        { id: 'national-chicken-tandoori-40-g', name: 'National Chicken Tandoori', size: '40 g', price: 155, image: '/products/list/national-chicken-tandoori-40-g.webp' },
        { id: 'national-karahi-gosht-47-g', name: 'National Karahi Gosht', size: '47 g', price: 120, image: '/products/list/national-karahi-gosht-47-g.webp' },
        { id: 'national-bombay-biryani-70-g', name: 'National Bombay Biryani', size: '70 g', price: 155, image: '/products/list/national-bombay-biryani-70-g.webp' },
      ],
      'Imran Super Mart': [
        { id: 'white-pepper-powder-1-kg', name: 'White Pepper Powder', size: '1 kg', price: 3400, image: '/products/list/white-pepper-powder-1-kg.webp' },
        { id: 'garlic-powder-lehsan-1-kg', name: 'Garlic Powder (Lehsan)', size: '1 kg', price: 800, image: '/products/list/garlic-powder-lehsan-1-kg.webp' },
        { id: 'red-chilli-powder-laal-mirch-500-g', name: 'Red Chilli Powder (Laal Mirch)', size: '500 g', price: 360, image: '/products/list/red-chilli-powder-laal-mirch-500-g.webp' },
      ],
    },
    'rice-grains': {
      'Guard': [
        { id: 'guard-supreme-basmati-rice-2-kg', name: 'Guard Supreme Basmati Rice', size: '2 kg', price: 1045, image: '/products/list/guard-supreme-basmati-rice-2-kg.webp' },
        { id: 'guard-supreme-basmati-rice-5-kg', name: 'Guard Supreme Basmati Rice', size: '5 kg', price: 2595, image: '/products/list/guard-supreme-basmati-rice-5-kg.webp', replaces: 'Supreme Guard Basmati Rice 5 KG' },
        { id: 'guard-sella-rice-1-kg', name: 'Guard Sella Rice', size: '1 kg', price: 515, image: '/products/list/guard-sella-rice-1-kg.webp' },
        { id: 'guard-brown-rice-1-5-kg', name: 'Guard Brown Rice', size: '1.5 kg', price: 795, image: '/products/list/guard-brown-rice-1-5-kg.webp' },
        { id: 'guard-ultimate-basmati-rice-5-kg', name: 'Guard Ultimate Basmati Rice', size: '5 kg', price: 2695, image: '/products/list/guard-ultimate-basmati-rice-5-kg.webp' },
      ],
      'Imran Super Mart': [
        { id: 'basmati-rice-5-kg', name: 'Basmati Rice', size: '5 kg', price: 2295, image: '/products/list/basmati-rice-5-kg.webp' },
      ],
    },
    'baking-essentials': {
      'Imran Super Mart': [
        { id: 'coconut-powder-1-kg', name: 'Coconut Powder', size: '1 kg', price: 1500, image: '/products/list/coconut-powder-1-kg.webp' },
      ],
    },
  },
  'snacks-confectionery': {
    'nuts-dry-fruits': {
      'Imran Super Mart': [
        { id: 'cashew-nuts-kaju-1-kg', name: 'Cashew Nuts (Kaju)', size: '1 kg', price: 5400, image: '/products/list/cashew-nuts-kaju-1-kg.webp' },
      ],
    },
  },
  'home-kitchen': {
    'kitchen-accessories': {
      'Imran Super Mart': [
        { id: 'steel-shaker-bottle', name: 'Steel Shaker Bottle', size: '', price: 2250, image: '/products/list/steel-shaker-bottle.webp' },
      ],
    },
  },
};
