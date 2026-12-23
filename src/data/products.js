export const categories = [
  { id: 3, name: 'Tea & Coffee', slug: 'tea-coffee', emoji: '☕', badge: null },
  { id: 4, name: 'Flour, Rice and Pulses', slug: 'flour-rice-pulses', emoji: '🌾', badge: null },
  { id: 5, name: 'Beverages', slug: 'beverages', emoji: '🥤', badge: null },
  { id: 6, name: 'Snacks', slug: 'snacks', emoji: '🍟', badge: null },
  { id: 7, name: 'Frozen Snacks', slug: 'frozen-snacks', emoji: '🧊', badge: null },
  { id: 8, name: 'Health and Beauty', slug: 'health-beauty', emoji: '💄', badge: null },
  { id: 9, name: 'Laundry & Cleaning', slug: 'laundry-cleaning', emoji: '🧺', badge: null },
  { id: 10, name: 'Toiletries', slug: 'toiletries', emoji: '🧴', badge: null },
  { id: 11, name: 'Dairy', slug: 'dairy', emoji: '🥛', badge: null },
  { id: 12, name: 'Electronics', slug: 'electronics', emoji: '📺', badge: null, special: true },
];

export const freshFoodProducts = [
  {
    id: 1,
    name: 'Chicken Mince (Qeema) Per 250GM',
    price: 293,
    image: '/icons.svg',
    category: 'meat',
    unit: '250g',
  },
  {
    id: 2,
    name: 'Mutton Mince (Qeema) Per 250GM',
    price: 813,
    image: '/icons.svg',
    category: 'meat',
    unit: '250g',
  },
  {
    id: 3,
    name: 'Mutton Mix per 250GM',
    price: 813,
    image: '/icons.svg',
    category: 'meat',
    unit: '250g',
  },
  {
    id: 4,
    name: 'Red Snapper Fish Per KG Piece (2-4 KG Approx)',
    price: 1649,
    image: '/icons.svg',
    category: 'meat',
    unit: 'per kg',
  },
  {
    id: 5,
    name: 'Queen Fish per KG',
    price: 949,
    image: '/icons.svg',
    category: 'meat',
    unit: 'per kg',
  },
  {
    id: 6,
    name: 'Oranges (Fruiter) Per 250GM',
    price: 30,
    image: '/icons.svg',
    category: 'fruits-vegetables',
    unit: '250g',
  },
];

export const footerLinks = {
  myAccount: [
    { label: 'My Profile', href: '/profile' },
    { label: 'My Orders', href: '/orders' },
    { label: 'Saved Cart', href: '/saved-cart' },
    { label: 'Wishlist', href: '/wishlist' },
    { label: 'Store Location', href: '/stores' },
    { label: 'Brand List', href: '/brands' },
  ],
  information: [
    { label: 'About Us', href: '/about' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Return Policy', href: '/returns' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'VOC', href: '/voc' },
    { label: 'Open Box Delivery', href: '/delivery' },
  ],
};
