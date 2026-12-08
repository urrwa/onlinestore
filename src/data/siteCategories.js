// Single source of truth for all store categories.
// Used by CategoryRow (home page nav) and CategoryPage (per-category page).
// `slug` is the URL path used at /category/:slug

export const siteCategories = [
  {
    slug: 'dairy-eggs',
    name: 'Dairy & Eggs',
    emoji: '🥛',
    twemoji: '1f95b',
    image: '/icons/dairy-eggs.png',
  },
  {
    slug: 'household-cleaning',
    name: 'Household & Cleaning',
    emoji: '🧴',
    twemoji: '1f9f4',
    image: '/icons/home-cleaning.png',
  },
  {
    slug: 'health-beauty',
    name: 'Health and Beauty',
    emoji: '🪥',
    twemoji: '1faa5',
    image: '/icons/personal-care.png',
  },
  {
    slug: 'frozen-items',
    name: 'Frozen Items',
    emoji: '❄️',
    twemoji: '2744',
    image: '/icons/frozen-items.png',
  },
  {
    slug: 'grocery-food',
    name: 'Grocery & Food',
    emoji: '🛒',
    twemoji: '1f6d2',
    image: '/icons/grocery-food.png',
  },
  {
    slug: 'bakery',
    name: 'Bakery',
    emoji: '🍞',
    twemoji: '1f35e',
    image: '/icons/bakery.png',
  },
  {
    slug: 'baby-care',
    name: 'Baby Care',
    emoji: '🍼',
    twemoji: '1f37c',
    image: '/icons/baby-care.png',
  },
  {
    slug: 'snacks-confectionery',
    name: 'Snacks & Confectionery',
    emoji: '🍿',
    twemoji: '1f37f',
    image: '/icons/snacks-confectionery.png',
  },
  {
    slug: 'beverages',
    name: 'Beverages',
    emoji: '🧃',
    twemoji: '1f9c3',
    image: '/icons/beverages.png',
  },
  {
    slug: 'home-kitchen',
    name: 'Home & Kitchen',
    emoji: '🍳',
    twemoji: '1f373',
    image: '/icons/home-kitchen.png',
  },
  {
    slug: 'stationery-school-supplies',
    name: 'Stationery & School Supplies',
    emoji: '✏️',
    twemoji: '270f',
    image: '/icons/stationery-school-supplies.png',
  },
  {
    slug: 'pet-supplies',
    name: 'Pet Supplies',
    emoji: '🐾',
    twemoji: '1f43e',
    image: '/icons/pet-supplies.png',
  },
  {
    slug: 'tech-essentials',
    name: 'Tech Essentials',
    emoji: '🎧',
    twemoji: '1f3a7',
    image: '/icons/tech-essentials.png',
  },
  {
    slug: 'accessories-lifestyle',
    name: 'Accessories & Lifestyle',
    emoji: '👜',
    twemoji: '1f45c',
    image: '/icons/accessories-lifestyle.png',
  },
];

export const getCategoryBySlug = (slug) =>
  siteCategories.find((c) => c.slug === slug);
