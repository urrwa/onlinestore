// Products from the store's own handwritten lists and shelf photos (Dec 2026).
//
// Structure: { categorySlug: { subcategorySlug: { company: [product, ...] } } }
// CategoryPage shows them as subcategory heading > company heading > product.
//
// `replaces` names a product in realProducts.js that is the same item; the
// old entry is hidden so the item isn't listed twice.

export const listProducts = {
  'food-grocery': {
    'spices-seasonings': {
      'Shan': [
        { id: 'shan-kunna-matka-gosht-masala-1-kg', name: 'Shan Kunna Matka Gosht Masala', size: '1 kg', price: 1590, image: '/products/list/shan-kunna-matka-gosht-masala-1-kg.webp' },
        { id: 'shan-achar-gosht-masala-1-kg', name: 'Shan Achar Gosht Masala', size: '1 kg', price: 1590, image: '/products/list/shan-achar-gosht-masala-1-kg.webp' },
        { id: 'shan-tandoori-masala-1-kg', name: 'Shan Tandoori Masala', size: '1 kg', price: 1590, image: '/products/list/shan-tandoori-masala-1-kg.webp' },
        { id: 'shan-chicken-tikka-masala-1-kg', name: 'Shan Chicken Tikka Masala', size: '1 kg', price: 1590, image: '/products/list/shan-chicken-tikka-masala-1-kg.webp' },
        { id: 'shan-karahi-masala-1-kg', name: 'Shan Karahi Masala', size: '1 kg', price: 1590, image: '/products/list/shan-karahi-masala-1-kg.webp' },
        { id: 'shan-paya-masala-1-kg', name: 'Shan Paya Masala', size: '1 kg', price: 1590, image: '/products/list/shan-paya-masala-1-kg.webp' },
        { id: 'shan-curry-powder-1-kg', name: 'Shan Curry Powder', size: '1 kg', price: 1590, image: '/products/list/shan-curry-powder-1-kg.webp' },
        { id: 'shan-chaat-masala-1-kg', name: 'Shan Chaat Masala', size: '1 kg', price: 1200, image: '/products/list/shan-chaat-masala-1-kg.webp' },
        { id: 'shan-khushbudar-lehsan-garlic-powder-1-kg', name: 'Shan Khushbudar Lehsan (Garlic) Powder', size: '1 kg', price: 1590, image: '/products/list/shan-khushbudar-lehsan-garlic-powder-1-kg.webp' },
        { id: 'shan-karara-zeera-cumin-powder-1-kg', name: 'Shan Karara Zeera (Cumin) Powder', size: '1 kg', price: 3760, image: '/products/list/shan-karara-zeera-cumin-powder-1-kg.webp' },
        { id: 'shan-kurkura-zeera-whole-cumin-800-g', name: 'Shan Kurkura Zeera (Whole Cumin)', size: '800 g', price: 3010, image: '/products/list/shan-kurkura-zeera-whole-cumin-800-g.webp' },
        { id: 'shan-white-pepper-powder-1-kg', name: 'Shan White Pepper Powder', size: '1 kg', price: 3600, image: '/products/list/shan-white-pepper-powder-1-kg.webp' },
      ],
      'National': [
        { id: 'national-garlic-powder-1-kg', name: 'National Garlic Powder', size: '1 kg', price: 2195, image: '/products/list/national-garlic-powder-1-kg.webp' },
        { id: 'national-ginger-powder-1-kg', name: 'National Ginger Powder', size: '1 kg', price: 1570, image: '/products/list/national-ginger-powder-1-kg.webp' },
        { id: 'national-murghi-masala-1-kg', name: 'National Murghi Masala', size: '1 kg', price: 1520, image: '/products/list/national-murghi-masala-1-kg.webp' },
        { id: 'national-tandoori-masala-1-kg', name: 'National Tandoori Masala', size: '1 kg', price: 1570, image: '/products/list/national-tandoori-masala-1-kg.webp' },
        { id: 'national-karahi-gosht-masala-1-kg', name: 'National Karahi Gosht Masala', size: '1 kg', price: 1520, image: '/products/list/national-karahi-gosht-masala-1-kg.webp' },
        { id: 'national-bombay-biryani-masala-1-kg', name: 'National Bombay Biryani Masala', size: '1 kg', price: 1520, image: '/products/list/national-bombay-biryani-masala-1-kg.webp' },
        { id: 'national-kasuri-methi-fenugreek-200-g', name: 'National Kasuri Methi (Fenugreek)', size: '200 g', price: 291, image: '/products/list/national-kasuri-methi-fenugreek-200-g.webp' },
      ],
      'Pakistan Spices': [
        { id: 'pakistan-spices-kali-mirch-black-pepper-1-kg', name: 'Pakistan Spices Kali Mirch (Black Pepper)', size: '1 kg', price: 1650, image: '/products/list/pakistan-spices-kali-mirch-black-pepper-1-kg.webp' },
        { id: 'pakistan-spices-haldi-turmeric-1-kg', name: 'Pakistan Spices Haldi (Turmeric)', size: '1 kg', price: 1650, image: '/products/list/pakistan-spices-haldi-turmeric-1-kg.webp' },
        { id: 'pakistan-spices-garam-masala-1-kg', name: 'Pakistan Spices Garam Masala', size: '1 kg', price: 1650, image: '/products/list/pakistan-spices-garam-masala-1-kg.webp' },
        { id: 'pakistan-spices-garlic-powder-1-kg', name: 'Pakistan Spices Garlic Powder', size: '1 kg', price: 1650, image: '/products/list/pakistan-spices-garlic-powder-1-kg.webp' },
      ],
      'Bayara': [
        { id: 'bayara-cayenne-chilli-powder-1-kg', name: 'Bayara Cayenne Chilli Powder', size: '1 kg', price: 1650, image: '/products/list/bayara-cayenne-chilli-powder-1-kg.webp' },
        { id: 'bayara-thyme-500-g', name: 'Bayara Thyme', size: '500 g', price: 1060, image: '/products/list/bayara-thyme-500-g.webp' },
      ],
      'Imran Super Mart': [
        { id: 'white-pepper-powder-1-kg', name: 'White Pepper Powder', size: '1 kg', price: 3400, image: '/products/list/white-pepper-powder-1-kg.webp' },
        { id: 'garlic-powder-lehsan-1-kg', name: 'Garlic Powder (Lehsan)', size: '1 kg', price: 800, image: '/products/list/garlic-powder-lehsan-1-kg.webp' },
        { id: 'red-chilli-powder-laal-mirch-500-g', name: 'Red Chilli Powder (Laal Mirch)', size: '500 g', price: 360, image: '/products/list/red-chilli-powder-laal-mirch-500-g.webp' },
      ],
    },
  },
};
