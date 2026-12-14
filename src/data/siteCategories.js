// =============================================================================
// SINGLE SOURCE OF TRUTH — store category & subcategory structure
// =============================================================================
// Used by CategoryRow (home page nav) and CategoryPage (per-category page).
// `slug` is the URL path used at /category/:slug
//
// INVENTORY ORGANISATION RULES — apply these whenever a product is added:
//   1. Identify what the product is.
//   2. Assign it to the correct existing main category below.
//   3. Assign it to the correct subcategory below.
//   4. Keep category + subcategory linked on the product record
//      (e.g. category: 'beauty-personal-care', subcategory: 'nail-care').
//   5. Never leave a product uncategorised or place it randomly.
//   6. Never create a duplicate category/subcategory for something that
//      already has a home below — extend the matching one instead.
//   7. If a product genuinely doesn't fit any subcategory here, flag it for
//      review instead of guessing a placement.
//   8. Apply these rules the same way across inventory, listings, filters,
//      search and category pages — the structure below must stay the one
//      place everything else reads from.
//
// Notes on specific overlaps:
//   - Coffee beans, ground coffee, instant coffee, matcha powder and other
//     drink preparations → Beverages (not Food & Grocery).
//   - Nail polish, nail polish remover, nail care tools → Beauty & Personal
//     Care → Nail Care (NOT Accessories & More), unless a future item is a
//     purely decorative nail accessory with no care/polish function.
//   - Accessories & More is for small miscellaneous non-food/non-care items
//     (socks, keychains, hair accessories, novelty/gift items) — avoid
//     duplicating anything already placed under Beauty & Personal Care.
//
// There is no "Clothing" category — the store does not sell clothing, and
// none should be (re)introduced here, in the UI, or in product data.
// =============================================================================

export const siteCategories = [
  {
    slug: 'food-grocery',
    name: 'Food & Grocery',
    emoji: '🛒',
    twemoji: '1f6d2',
    image: '/icons/grocery-food.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'rice-grains', name: 'Rice & Grains' },
      { slug: 'flour-baking', name: 'Flour & Baking' },
      { slug: 'pulses-lentils', name: 'Pulses & Lentils' },
      { slug: 'cooking-oil-ghee', name: 'Cooking Oil & Ghee' },
      { slug: 'sugar-sweeteners', name: 'Sugar & Sweeteners' },
      { slug: 'spices-seasonings', name: 'Spices & Seasonings' },
      { slug: 'sauces-condiments', name: 'Sauces & Condiments' },
      { slug: 'pasta-noodles', name: 'Pasta & Noodles' },
      { slug: 'canned-packaged-food', name: 'Canned & Packaged Food' },
      { slug: 'breakfast-spreads', name: 'Breakfast & Spreads' },
      { slug: 'baking-essentials', name: 'Baking Essentials' },
    ],
  },
  {
    slug: 'dairy-eggs',
    name: 'Dairy & Eggs',
    emoji: '🥛',
    twemoji: '1f95b',
    image: '/icons/dairy-eggs.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'milk', name: 'Milk' },
      { slug: 'yogurt-cream', name: 'Yogurt & Cream' },
      { slug: 'butter-cheese', name: 'Butter & Cheese' },
      { slug: 'eggs', name: 'Eggs' },
      { slug: 'dairy-alternatives', name: 'Dairy Alternatives' },
    ],
  },
  {
    slug: 'bakery',
    name: 'Bakery',
    emoji: '🍞',
    twemoji: '1f35e',
    image: '/icons/bakery.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1759493297295.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12620057-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12620198-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'bread', name: 'Bread' },
      { slug: 'cakes-pastries', name: 'Cakes & Pastries' },
      { slug: 'biscuits-cookies', name: 'Biscuits & Cookies' },
      { slug: 'donuts-muffins', name: 'Donuts & Muffins' },
    ],
  },
  {
    slug: 'frozen-foods',
    name: 'Frozen Foods',
    emoji: '❄️',
    twemoji: '2744',
    image: '/icons/frozen-items.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg',
        'https://prodimages.metro-online.pk/Products/1739877608030.jpg',
      ],
    },
    subcategories: [
      { slug: 'frozen-vegetables', name: 'Frozen Vegetables' },
      { slug: 'frozen-snacks', name: 'Frozen Snacks' },
      { slug: 'nuggets-fries', name: 'Nuggets & Fries' },
      { slug: 'frozen-meals', name: 'Frozen Meals' },
      { slug: 'ice-cream', name: 'Ice Cream' },
    ],
  },
  {
    slug: 'beverages',
    name: 'Beverages',
    emoji: '🧃',
    twemoji: '1f9c3',
    image: '/icons/beverages.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'coffee', name: 'Coffee' },
      { slug: 'matcha-green-tea', name: 'Matcha & Green Tea' },
      { slug: 'tea', name: 'Tea' },
      { slug: 'juices', name: 'Juices' },
      { slug: 'soft-drinks', name: 'Soft Drinks' },
      { slug: 'mineral-water', name: 'Mineral Water' },
      { slug: 'energy-drinks', name: 'Energy Drinks' },
      { slug: 'hot-chocolate', name: 'Hot Chocolate' },
      { slug: 'instant-drinks', name: 'Instant Drinks' },
      { slug: 'cold-beverages', name: 'Cold Beverages' },
    ],
  },
  {
    slug: 'snacks-confectionery',
    name: 'Snacks & Confectionery',
    emoji: '🍿',
    twemoji: '1f37f',
    image: '/icons/snacks-confectionery.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/324227.webp',
      right: [
        'https://prodimages.metro-online.pk/Products/339516.webp',
        'https://prodimages.metro-online.pk/Products/1690903408045.jpg',
      ],
    },
    subcategories: [
      { slug: 'chips-crisps', name: 'Chips & Crisps' },
      { slug: 'chocolates', name: 'Chocolates' },
      { slug: 'candies-sweets', name: 'Candies & Sweets' },
      { slug: 'popcorn', name: 'Popcorn' },
      { slug: 'nuts-dry-fruits', name: 'Nuts & Dry Fruits' },
      { slug: 'snack-bars', name: 'Snack Bars' },
      { slug: 'crackers', name: 'Crackers' },
    ],
  },
  {
    slug: 'beauty-personal-care',
    name: 'Beauty & Personal Care',
    emoji: '🪥',
    twemoji: '1faa5',
    image: '/icons/personal-care.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/330121.webp',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg',
        'https://prodimages.metro-online.pk/Products/1732173702762.jpg',
      ],
    },
    subcategories: [
      { slug: 'skincare', name: 'Skincare' },
      { slug: 'haircare', name: 'Haircare' },
      { slug: 'body-care', name: 'Body Care' },
      { slug: 'bath-hygiene', name: 'Bath & Hygiene' },
      { slug: 'oral-care', name: 'Oral Care' },
      { slug: 'makeup-cosmetics', name: 'Makeup & Cosmetics' },
      { slug: 'nail-care', name: 'Nail Care' },
      { slug: 'fragrances-deodorants', name: 'Fragrances & Deodorants' },
      { slug: 'feminine-care', name: 'Feminine Care' },
      { slug: 'mens-grooming', name: "Men's Grooming" },
    ],
  },
  {
    slug: 'household-cleaning',
    name: 'Household & Cleaning',
    emoji: '🧴',
    twemoji: '1f9f4',
    image: '/icons/home-cleaning.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1704709253773.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12625283-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12623821-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'laundry-care', name: 'Laundry Care' },
      { slug: 'dishwashing', name: 'Dishwashing' },
      { slug: 'floor-surface-cleaners', name: 'Floor & Surface Cleaners' },
      { slug: 'bathroom-toilet-cleaners', name: 'Bathroom & Toilet Cleaners' },
      { slug: 'tissue-paper-products', name: 'Tissue & Paper Products' },
      { slug: 'garbage-bags', name: 'Garbage Bags' },
      { slug: 'cleaning-tools', name: 'Cleaning Tools' },
      { slug: 'air-fresheners', name: 'Air Fresheners' },
    ],
  },
  {
    slug: 'baby-care',
    name: 'Baby Care',
    emoji: '🍼',
    twemoji: '1f37c',
    image: '/icons/baby-care.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1713432707995.jpg',
      right: [
        'https://prodimages.metro-online.pk/Products/333253.webp',
        'https://prodimages.metro-online.pk/Products/325778.webp',
      ],
    },
    subcategories: [
      { slug: 'baby-food', name: 'Baby Food' },
      { slug: 'diapers', name: 'Diapers' },
      { slug: 'baby-wipes', name: 'Baby Wipes' },
      { slug: 'baby-skincare', name: 'Baby Skincare' },
      { slug: 'baby-bath-products', name: 'Baby Bath Products' },
      { slug: 'baby-accessories', name: 'Baby Accessories' },
    ],
  },
  {
    slug: 'home-kitchen',
    name: 'Home & Kitchen',
    emoji: '🍳',
    twemoji: '1f373',
    image: '/icons/home-kitchen.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1700561840887.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12629276-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12629346-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'kitchen-utensils', name: 'Kitchen Utensils' },
      { slug: 'cookware', name: 'Cookware' },
      { slug: 'crockery-tableware', name: 'Crockery & Tableware' },
      { slug: 'food-storage', name: 'Food Storage' },
      { slug: 'kitchen-accessories', name: 'Kitchen Accessories' },
      { slug: 'home-essentials', name: 'Home Essentials' },
      { slug: 'cleaning-accessories', name: 'Cleaning Accessories' },
    ],
  },
  {
    slug: 'stationery-school-supplies',
    name: 'Stationery & School Supplies',
    emoji: '✏️',
    twemoji: '270f',
    image: '/icons/stationery-school-supplies.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/products_images_new/12640504-0-M.jpg',
      right: [
        'https://prodimages.metro-online.pk/products_images_new/12640507-0-M.jpg',
        'https://prodimages.metro-online.pk/products_images_new/12634039-0-M.jpg',
      ],
    },
    subcategories: [
      { slug: 'notebooks-diaries', name: 'Notebooks & Diaries' },
      { slug: 'pens-pencils', name: 'Pens & Pencils' },
      { slug: 'art-craft-supplies', name: 'Art & Craft Supplies' },
      { slug: 'office-supplies', name: 'Office Supplies' },
      { slug: 'school-essentials', name: 'School Essentials' },
    ],
  },
  {
    slug: 'pet-supplies',
    name: 'Pet Supplies',
    emoji: '🐾',
    twemoji: '1f43e',
    image: '/icons/pet-supplies.png',
    heroImages: {
      left: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/0/1081279-1.jpg',
      right: [
        'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283852-1.jpg',
        'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373156-1.webp',
      ],
    },
    subcategories: [
      { slug: 'cat-food', name: 'Cat Food' },
      { slug: 'dog-food', name: 'Dog Food' },
      { slug: 'pet-treats', name: 'Pet Treats' },
      { slug: 'pet-hygiene', name: 'Pet Hygiene' },
      { slug: 'pet-accessories', name: 'Pet Accessories' },
      { slug: 'cat-litter', name: 'Cat Litter' },
    ],
  },
  {
    slug: 'tech-essentials',
    name: 'Tech Essentials',
    emoji: '🎧',
    twemoji: '1f3a7',
    image: '/icons/tech-essentials.png',
    heroImages: {
      left: 'https://prodimages.metro-online.pk/Products/1717591703300.jpg',
      right: [
        'https://prodimages.metro-online.pk/Products/331218.jpg',
        'https://prodimages.metro-online.pk/products_images_new/336792.jpeg',
      ],
    },
    subcategories: [
      { slug: 'batteries', name: 'Batteries' },
      { slug: 'chargers-adapters', name: 'Chargers & Adapters' },
      { slug: 'charging-cables', name: 'Charging Cables' },
      { slug: 'power-banks', name: 'Power Banks' },
      { slug: 'electrical-accessories', name: 'Electrical Accessories' },
      { slug: 'light-bulbs', name: 'Light Bulbs' },
    ],
  },
  {
    slug: 'accessories-more',
    name: 'Accessories & More',
    emoji: '👜',
    twemoji: '1f45c',
    image: '/icons/accessories-lifestyle.png',
    heroImages: {
      left: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1344202-1.jpg',
      right: [
        'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374702-1.webp',
        'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348685-1.jpg',
      ],
    },
    subcategories: [
      { slug: 'socks-hosiery', name: 'Socks & Hosiery' },
      { slug: 'fashion-accessories', name: 'Fashion Accessories' },
      { slug: 'keychains-charms', name: 'Keychains & Charms' },
      { slug: 'small-everyday-accessories', name: 'Small Everyday Accessories' },
      { slug: 'hair-accessories', name: 'Hair Accessories' },
      { slug: 'gift-novelty-items', name: 'Gift & Novelty Items' },
    ],
  },
];

export const getCategoryBySlug = (slug) =>
  siteCategories.find((c) => c.slug === slug);
