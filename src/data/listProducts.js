// Products from the store's own handwritten lists and shelf photos (Dec 2026).
//
// Structure: { categorySlug: { subcategorySlug: { company: [product, ...] } } }
// CategoryPage shows them as subcategory heading > company heading > product.
//
// `freeGift` names the gift packed with the product. Those products also show in
// the Free Gifts category and home page section (see giftOffers.js).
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
        { id: 'bayara-parsley-250-g', name: 'Bayara Parsley', size: '250 g', price: 1150, image: '/products/list/bayara-parsley-250-g.webp' },
      ],
      'Imran Super Mart': [
        { id: 'white-pepper-powder-1-kg', name: 'White Pepper Powder', size: '1 kg', price: 3400, image: '/products/list/white-pepper-powder-1-kg.webp' },
        { id: 'garlic-powder-lehsan-1-kg', name: 'Garlic Powder (Lehsan)', size: '1 kg', price: 800, image: '/products/list/garlic-powder-lehsan-1-kg.webp' },
        { id: 'red-chilli-powder-laal-mirch-500-g', name: 'Red Chilli Powder (Laal Mirch)', size: '500 g', price: 360, image: '/products/list/red-chilli-powder-laal-mirch-500-g.webp' },
        { id: 'red-chilli-flakes-250-g', name: 'Red Chilli Flakes', size: '250 g', price: 195, image: '/products/list/red-chilli-flakes-250-g.webp' },
        { id: 'chicken-powder-150-g', name: 'Chicken Powder', size: '150 g', price: 275, image: '/products/list/chicken-powder-150-g.webp' },
        { id: 'black-sesame-seeds-kala-til-70-g', name: 'Black Sesame Seeds (Kala Til)', size: '70 g', price: 190, image: '/products/list/black-sesame-seeds-kala-til-70-g.webp' },
      ],
    },
    'breakfast-spreads': {
      'Mingalz': [
        { id: 'mingalz-choco-bites-150-g', name: 'Mingalz Choco Bites', size: '150 g', price: 315, image: '/products/list/mingalz-choco-bites-150-g.webp' },
        { id: 'mingalz-chocolate-filled-150-g', name: 'Mingalz Chocolate Filled', size: '150 g', price: 315, image: '/products/list/mingalz-chocolate-filled-150-g.webp' },
        { id: 'mingalz-chocolate-filled-330-g', name: 'Mingalz Chocolate Filled', size: '330 g', price: 575, image: '/products/list/mingalz-chocolate-filled-330-g.webp' },
        { id: 'mingalz-choco-balls-330-g', name: 'Mingalz Choco Balls', size: '330 g', price: 575, image: '/products/list/mingalz-choco-balls-330-g.webp' },
        { id: 'mingalz-choco-bites-330-g', name: 'Mingalz Choco Bites', size: '330 g', price: 575, image: '/products/list/mingalz-choco-bites-330-g.webp' },
      ],
      'Nestle': [
        { id: 'nestle-koko-krunch-duo-300-g', name: 'Nestle Koko Krunch Duo', size: '300 g', price: 1335, image: '/products/list/nestle-koko-krunch-duo-300-g.webp' },
        { id: 'nestle-milo-cereal-150-g', name: 'Nestle Milo Cereal', size: '150 g', price: 735, image: '/products/list/nestle-milo-cereal-150-g.webp' },
      ],
      'Alba': [
        { id: 'alba-krispy-cereo-250-g', name: 'Alba Krispy Cereo', size: '250 g', price: 945, image: '/products/list/alba-krispy-cereo-250-g.webp' },
      ],
      'Fauji': [
        { id: 'fauji-corn-flakes-500-g', name: 'Fauji Corn Flakes', size: '500 g', price: 855, image: '/products/list/fauji-corn-flakes-500-g.webp' },
        { id: 'fauji-wheat-porridge-1-kg', name: 'Fauji Wheat Porridge', size: '1 kg', price: 610, image: '/products/list/fauji-wheat-porridge-1-kg.webp' },
        { id: 'fauji-barley-porridge-1-kg', name: 'Fauji Barley Porridge', size: '1 kg', price: 900, image: '/products/list/fauji-barley-porridge-1-kg.webp' },
      ],
      'Nature\'s Own': [
        { id: 'nature-s-own-white-oats-1-kg', name: 'Nature\'s Own White Oats', size: '1 kg', price: 845, image: '/products/list/nature-s-own-white-oats-1-kg.webp' },
        { id: 'nature-s-own-white-oats-200-g', name: 'Nature\'s Own White Oats', size: '200 g', price: 215, image: '/products/list/nature-s-own-white-oats-200-g.webp' },
        { id: 'nature-s-own-swiss-style-muesli-fruit-nut-425-g', name: 'Nature\'s Own Swiss Style Muesli Fruit & Nut', size: '425 g', price: 895, image: '/products/list/nature-s-own-swiss-style-muesli-fruit-nut-425-g.webp' },
        { id: 'nature-s-own-granola-classic-oat-clusters-380-g', name: 'Nature\'s Own Granola Classic Oat Clusters', size: '380 g', price: 1245, image: '/products/list/nature-s-own-granola-classic-oat-clusters-380-g.webp' },
        { id: 'nature-s-own-granola-fruit-nut-seed-380-g', name: 'Nature\'s Own Granola Fruit, Nut & Seed', size: '380 g', price: 1695, image: '/products/list/nature-s-own-granola-fruit-nut-seed-380-g.webp' },
        { id: 'nature-s-own-jumbo-rolled-oats-500-g', name: 'Nature\'s Own Jumbo Rolled Oats', size: '500 g', price: 495, image: '/products/list/nature-s-own-jumbo-rolled-oats-500-g.webp' },
      ],
    },
    'rice-grains': {
      'Guard': [
        { id: 'guard-supreme-basmati-rice-2-kg', name: 'Guard Supreme Basmati Rice', size: '2 kg', price: 1045, image: '/products/list/guard-supreme-basmati-rice-2-kg.webp' },
        { id: 'guard-supreme-basmati-rice-5-kg', name: 'Guard Supreme Basmati Rice', size: '5 kg', price: 2595, image: '/products/list/guard-supreme-basmati-rice-5-kg.webp', replaces: 'Supreme Guard Basmati Rice 5 KG' },
        { id: 'guard-sella-rice-1-kg', name: 'Guard Sella Rice', size: '1 kg', price: 515, image: '/products/list/guard-sella-rice-1-kg.webp' },
        { id: 'guard-brown-rice-1-5-kg', name: 'Guard Brown Rice', size: '1.5 kg', price: 795, image: '/products/list/guard-brown-rice-1-5-kg.webp' },
        { id: 'guard-ultimate-basmati-rice-5-kg', name: 'Guard Ultimate Basmati Rice', size: '5 kg', price: 2695, image: '/products/list/guard-ultimate-basmati-rice-5-kg.webp' },
        { id: 'guard-super-kernel-basmati-rice-1-kg', name: 'Guard Super Kernel Basmati Rice', size: '1 kg', price: 510, image: '/products/list/guard-super-kernel-basmati-rice-1-kg.webp' },
      ],
      'Imran Super Mart': [
        { id: 'basmati-rice-5-kg', name: 'Basmati Rice', size: '5 kg', price: 2295, image: '/products/list/basmati-rice-5-kg.webp' },
      ],
    },
    'baking-essentials': {
      'Imran Super Mart': [
        { id: 'coconut-powder-1-kg', name: 'Coconut Powder', size: '1 kg', price: 1500, image: '/products/list/coconut-powder-1-kg.webp' },
        { id: 'meetha-soda-100-g', name: 'Meetha Soda', size: '100 g', price: 25, image: '/products/list/meetha-soda-100-g.webp' },
        { id: 'cocoa-powder-80-g', name: 'Cocoa Powder', size: '80 g', price: 410, image: '/products/list/cocoa-powder-80-g.webp' },
      ],
      'Eka': [
        { id: 'eka-300-bread-improver-500-g', name: 'Eka-300 Bread Improver', size: '500 g', price: 685, image: '/products/list/eka-300-bread-improver-500-g.webp' },
      ],
    },
    'pasta-noodles': {
      'Bake Parlor': [
        { id: 'bake-parlor-macaroni-400-g', name: 'Bake Parlor Macaroni', size: '400 g', price: 215, image: '/products/list/bake-parlor-macaroni-400-g.webp' },
        { id: 'bake-parlor-spaghetti-500-g', name: 'Bake Parlor Spaghetti', size: '500 g', price: 275, image: '/products/list/bake-parlor-spaghetti-500-g.webp' },
      ],
    },
    'canned-packaged-food': {
      'Imran Super Mart': [
        { id: 'dried-black-mushroom-200-g', name: 'Dried Black Mushroom', size: '200 g', price: 895, image: '/products/list/dried-black-mushroom-200-g.webp' },
      ],
      'Jazaa': [
        { id: 'jazaa-fried-onion-400-g', name: 'Jazaa Fried Onion', size: '400 g', price: 400, image: '/products/list/jazaa-fried-onion-400-g.webp' },
      ],
    },
    'sugar-sweeteners': {
      'Chashnik': [
        { id: 'chashnik-white-sugar-100-sachets-500-g', name: 'Chashnik White Sugar 100 Sachets', size: '500 g', price: 240, image: '/products/list/chashnik-white-sugar-100-sachets-500-g.webp' },
      ],
      'Sugarie': [
        { id: 'sugarie-granulated-brown-sugar-500-g', name: 'Sugarie Granulated Brown Sugar', size: '500 g', price: 209, image: '/products/list/sugarie-granulated-brown-sugar-500-g.webp' },
        { id: 'sugarie-granulated-brown-sugar-1-kg', name: 'Sugarie Granulated Brown Sugar', size: '1 kg', price: 399, image: '/products/list/sugarie-granulated-brown-sugar-1-kg.webp' },
      ],
    },
  },
  'beverages': {
    'tea': {
      'Lipton': [
        { id: 'lipton-yellow-label-tea-900-g', name: 'Lipton Yellow Label Tea', size: '900 g', price: 1845, image: '/products/list/lipton-yellow-label-tea-900-g.webp' },
        { id: 'lipton-yellow-label-tea-430-g', name: 'Lipton Yellow Label Tea', size: '430 g', price: 945, image: '/products/list/lipton-yellow-label-tea-430-g.webp' },
        { id: 'lipton-danedar-tea-430-g', name: 'Lipton Danedar Tea', size: '430 g', price: 875, image: '/products/list/lipton-danedar-tea-430-g.webp' },
        { id: 'lipton-elaichi-chai-3-in-1-sachet-20-g', name: 'Lipton Elaichi Chai 3-in-1 Sachet', size: '20 g', price: 95, image: '/products/list/lipton-elaichi-chai-3-in-1-sachet-20-g.webp' },
        { id: 'lipton-yellow-label-tea-170-g', name: 'Lipton Yellow Label Tea', size: '170 g', price: 420, image: '/products/list/lipton-yellow-label-tea-170-g.webp' },
        { id: 'lipton-english-breakfast-25-tea-bags', name: 'Lipton English Breakfast', size: '25 tea bags', price: 480, image: '/products/list/lipton-english-breakfast-25-tea-bags.webp' },
        { id: 'lipton-earl-grey-25-tea-bags', name: 'Lipton Earl Grey', size: '25 tea bags', price: 480, image: '/products/list/lipton-earl-grey-25-tea-bags.webp' },
        { id: 'lipton-chamomile-infusion-20-tea-bags', name: 'Lipton Chamomile Infusion', size: '20 tea bags', price: 895, image: '/products/list/lipton-chamomile-infusion-20-tea-bags.webp' },
        { id: 'lipton-lemon-ginger-infusion-20-tea-bags', name: 'Lipton Lemon & Ginger Infusion', size: '20 tea bags', price: 895, image: '/products/list/lipton-lemon-ginger-infusion-20-tea-bags.webp' },
        { id: 'lipton-hibiscus-infusion-20-tea-bags', name: 'Lipton Hibiscus Infusion', size: '20 tea bags', price: 895, image: '/products/list/lipton-hibiscus-infusion-20-tea-bags.webp' },
        { id: 'lipton-mint-infusion-20-tea-bags', name: 'Lipton Mint Infusion', size: '20 tea bags', price: 895, image: '/products/list/lipton-mint-infusion-20-tea-bags.webp' },
      ],
      'Vital': [
        { id: 'vital-tea-with-free-mug-900-g', name: 'Vital Tea with Free Mug', size: '900 g', price: 1795, image: '/products/list/vital-tea-with-free-mug-900-g.webp', freeGift: 'Vital mug' },
        { id: 'vital-tea-350-g', name: 'Vital Tea', size: '350 g', price: 695, image: '/products/list/vital-tea-350-g.webp' },
        { id: 'vital-tea-85-g', name: 'Vital Tea', size: '85 g', price: 197, image: '/products/list/vital-tea-85-g.webp' },
        { id: 'vital-tea-170-g', name: 'Vital Tea', size: '170 g', price: 375, image: '/products/list/vital-tea-170-g.webp' },
        { id: 'vital-tea-430-g', name: 'Vital Tea', size: '430 g', price: 895, image: '/products/list/vital-tea-430-g.webp' },
      ],
      'Imran Super Mart': [
        { id: 'dried-lemon-grass-100-g', name: 'Dried Lemon Grass', size: '100 g', price: 113, image: '/products/list/dried-lemon-grass-100-g.webp' },
        { id: 'peshawari-kahwa-85-g', name: 'Peshawari Kahwa', size: '85 g', price: 595, image: '/products/list/peshawari-kahwa-85-g.webp' },
      ],
      'Deer': [
        { id: 'deer-tea-extreme-850-g', name: 'Deer Tea Extreme', size: '850 g', price: 1750, image: '/products/list/deer-tea-extreme-850-g.webp' },
        { id: 'deer-tea-value-pack-410-g', name: 'Deer Tea Value Pack', size: '410 g', price: 820, image: '/products/list/deer-tea-value-pack-410-g.webp' },
        { id: 'deer-tea-tezpatti-karakdana-with-free-mug-850-g', name: 'Deer Tea Tezpatti Karakdana with Free Mug', size: '850 g', price: 1750, image: '/products/list/deer-tea-tezpatti-karakdana-with-free-mug.webp', freeGift: 'Ceramic mug' },
        { id: 'deer-tea-tezpatti-karakdana-170-g', name: 'Deer Tea Tezpatti Karakdana', size: '170 g', price: 370, image: '/products/list/deer-tea-tezpatti-karakdana-170-g.webp' },
        { id: 'deer-tea-extreme-170-g', name: 'Deer Tea Extreme', size: '170 g', price: 375, image: '/products/list/deer-tea-extreme-170-g.webp' },
      ],
      'Nestea': [
        { id: 'nestea-cardamom-chai-500-g', name: 'Nestea Cardamom Chai', size: '500 g', price: 1340, image: '/products/list/nestea-cardamom-chai-500-g.webp' },
        { id: 'nestea-peach-iced-tea-500-g', name: 'Nestea Peach Iced Tea', size: '500 g', price: 1469, image: '/products/list/nestea-peach-iced-tea-500-g.webp' },
        { id: 'nestea-lemonade-powder-500-g', name: 'Nestea Lemonade Powder', size: '500 g', price: 1567, image: '/products/list/nestea-lemonade-powder-500-g.webp' },
      ],
      'Tapal': [
        { id: 'tapal-danedar-tea-430-g', name: 'Tapal Danedar Tea', size: '430 g', price: 945, image: '/products/list/tapal-danedar-tea-430-g.webp' },
        { id: 'tapal-danedar-tea-170-g', name: 'Tapal Danedar Tea', size: '170 g', price: 395, image: '/products/list/tapal-danedar-tea-170-g.webp' },
        { id: 'tapal-danedar-round-tea-bags-16-tea-bags', name: 'Tapal Danedar Round Tea Bags', size: '16 tea bags', price: 245, image: '/products/list/tapal-danedar-round-tea-bags-16-tea-bags.webp' },
        { id: 'tapal-family-mixture-170-g', name: 'Tapal Family Mixture', size: '170 g', price: 395, image: '/products/list/tapal-family-mixture-170-g.webp' },
        { id: 'tapal-family-mixture-900-g', name: 'Tapal Family Mixture', size: '900 g', price: 1845, image: '/products/list/tapal-family-mixture-900-g.webp' },
        { id: 'tapal-tezdum-430-g', name: 'Tapal Tezdum', size: '430 g', price: 945, image: '/products/list/tapal-tezdum-430-g.webp' },
        { id: 'tapal-tezdum-170-g', name: 'Tapal Tezdum', size: '170 g', price: 395, image: '/products/list/tapal-tezdum-170-g.webp' },
      ],
      'Supreme': [
        { id: 'supreme-tea-85-g', name: 'Supreme Tea', size: '85 g', price: 195, image: '/products/list/supreme-tea-85-g.webp' },
        { id: 'supreme-tea-160-g', name: 'Supreme Tea', size: '160 g', price: 399, image: '/products/list/supreme-tea-160-g.webp' },
        { id: 'supreme-tea-170-g', name: 'Supreme Tea', size: '170 g', price: 399, image: '/products/list/supreme-tea-170-g.webp' },
        { id: 'supreme-tea-430-g', name: 'Supreme Tea', size: '430 g', price: 925, image: '/products/list/supreme-tea-430-g.webp' },
      ],
      'Hemani': [
        { id: 'hemani-slim-plus-herbal-tea-20-tea-bags', name: 'Hemani Slim Plus Herbal Tea', size: '20 tea bags', price: 395, image: '/products/list/hemani-slim-plus-herbal-tea-20-tea-bags.webp' },
      ],
      'Ahmad Tea': [
        { id: 'ahmad-tea-immune-lemon-ginger-turmeric-20-tea-bags', name: 'Ahmad Tea Immune (Lemon, Ginger & Turmeric)', size: '20 tea bags', price: 845, image: '/products/list/ahmad-tea-immune-lemon-ginger-turmeric-20-tea-bags.webp' },
        { id: 'ahmad-tea-slim-lemon-mate-matcha-20-tea-bags', name: 'Ahmad Tea Slim (Lemon, Mate & Matcha)', size: '20 tea bags', price: 845, image: '/products/list/ahmad-tea-slim-lemon-mate-matcha-20-tea-bags.webp' },
        { id: 'ahmad-tea-sleep-camomile-honey-lavender-20-tea-bags', name: 'Ahmad Tea Sleep (Camomile, Honey & Lavender)', size: '20 tea bags', price: 845, image: '/products/list/ahmad-tea-sleep-camomile-honey-lavender-20-tea-bags.webp' },
      ],
      'Sliming Herb': [
        { id: 'sliming-herb-tea-50-tea-bags-41-g', name: 'Sliming Herb Tea', size: '50 tea bags, 41 g', price: 995, image: '/products/list/sliming-herb-tea-50-tea-bags-41-g.webp' },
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
        { id: 'nescafe-gold-95-g', name: 'Nescafe Gold', size: '95 g', price: 2195, image: '/products/list/nescafe-gold-95-g.webp' },
        { id: 'nescafe-chilled-mocha-bottle-210-ml', name: 'Nescafe Chilled Mocha Bottle', size: '210 ml', price: 140, image: '/products/list/nescafe-chilled-mocha-bottle-210-ml.webp' },
        { id: 'nescafe-chilled-latte-bottle-220-ml', name: 'Nescafe Chilled Latte Bottle', size: '220 ml', price: 145, image: '/products/list/nescafe-chilled-latte-bottle-220-ml.webp' },
        { id: 'nescafe-matinal-160-g', name: 'Nescafe Matinal', size: '160 g', price: 2495, image: '/products/list/nescafe-matinal-160-g.webp' },
        { id: 'nescafe-gold-190-g', name: 'Nescafe Gold', size: '190 g', price: 3995, image: '/products/list/nescafe-gold-190-g.webp' },
      ],
      'Indocafe': [
        { id: 'indocafe-fine-blend-50-g', name: 'Indocafe Fine Blend', size: '50 g', price: 675, image: '/products/list/indocafe-fine-blend-50-g.webp' },
        { id: 'indocafe-special-blend-200-g', name: 'Indocafe Special Blend', size: '200 g', price: 2595, image: '/products/list/indocafe-special-blend-200-g.webp' },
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
      'Imran Super Mart': [
        { id: 'coffee-beans-500-g', name: 'Coffee Beans', size: '500 g', price: 3995, image: '/products/list/coffee-beans-500-g.webp' },
      ],
      'Klassno': [
        { id: 'klassno-vietnamese-iced-coffee-can-235-ml', name: 'Klassno Vietnamese Iced Coffee Can', size: '235 ml', price: 249, image: '/products/list/klassno-vietnamese-iced-coffee-can-235-ml.webp' },
        { id: 'klassno-vietnamese-iced-3-in-1-sachet-24-g', name: 'Klassno Vietnamese Iced 3-in-1 Sachet', size: '24 g', price: 125, image: '/products/list/klassno-vietnamese-iced-3-in-1-sachet-24-g.webp' },
        { id: 'klassno-2-in-1-sugar-free-sachet-12-g', name: 'Klassno 2-in-1 Sugar Free Sachet', size: '12 g', price: 65, image: '/products/list/klassno-2-in-1-sugar-free-sachet-12-g.webp' },
        { id: 'klassno-gold-freeze-dried-coffee-50-g', name: 'Klassno Gold Freeze Dried Coffee', size: '50 g', price: 1145, image: '/products/list/klassno-gold-freeze-dried-coffee-50-g.webp' },
      ],
      'Private Club': [
        { id: 'private-club-hazelnut-coffee-50-g', name: 'Private Club Hazelnut Coffee', size: '50 g', price: 745, image: '/products/list/private-club-hazelnut-coffee-50-g.webp' },
        { id: 'private-club-hazelnut-coffee-100-g', name: 'Private Club Hazelnut Coffee', size: '100 g', price: 1495, image: '/products/list/private-club-hazelnut-coffee-100-g.webp' },
        { id: 'private-club-espresso-coffee-50-g', name: 'Private Club Espresso Coffee', size: '50 g', price: 745, image: '/products/list/private-club-espresso-coffee-50-g.webp' },
        { id: 'private-club-espresso-coffee-100-g', name: 'Private Club Espresso Coffee', size: '100 g', price: 1495, image: '/products/list/private-club-espresso-coffee-100-g.webp' },
        { id: 'private-club-caramel-coffee-50-g', name: 'Private Club Caramel Coffee', size: '50 g', price: 745, image: '/products/list/private-club-caramel-coffee-50-g.webp' },
        { id: 'private-club-caramel-coffee-100-g', name: 'Private Club Caramel Coffee', size: '100 g', price: 1495, image: '/products/list/private-club-caramel-coffee-100-g.webp' },
        { id: 'private-club-mocha-coffee-50-g', name: 'Private Club Mocha Coffee', size: '50 g', price: 745, image: '/products/list/private-club-mocha-coffee-50-g.webp' },
        { id: 'private-club-mocha-coffee-100-g', name: 'Private Club Mocha Coffee', size: '100 g', price: 1495, image: '/products/list/private-club-mocha-coffee-100-g.webp' },
        { id: 'private-club-almond-coffee-50-g', name: 'Private Club Almond Coffee', size: '50 g', price: 745, image: '/products/list/private-club-almond-coffee-50-g.webp' },
      ],
      'Jacobs': [
        { id: 'jacobs-kronung-100-g', name: 'Jacobs Kronung', size: '100 g', price: 1980, image: '/products/list/jacobs-kronung-100-g.webp' },
        { id: 'jacobs-gold-100-g', name: 'Jacobs Gold', size: '100 g', price: 2650, image: '/products/list/jacobs-gold-100-g.webp' },
        { id: 'jacobs-monarch-95-g', name: 'Jacobs Monarch', size: '95 g', price: 2199, image: '/products/list/jacobs-monarch-95-g.webp' },
        { id: 'jacobs-monarch-47-5-g', name: 'Jacobs Monarch', size: '47.5 g', price: 1495, image: '/products/list/jacobs-monarch-47-5-g.webp' },
      ],
      'Segafredo': [
        { id: 'segafredo-al-volo-granulated-coffee-100-g', name: 'Segafredo Al Volo Granulated Coffee', size: '100 g', price: 1890, image: '/products/list/segafredo-al-volo-granulated-coffee-100-g.webp' },
        { id: 'segafredo-gold-freeze-dried-coffee-100-g', name: 'Segafredo Gold Freeze Dried Coffee', size: '100 g', price: 2390, image: '/products/list/segafredo-gold-freeze-dried-coffee-100-g.webp' },
      ],
      'Davidoff': [
        { id: 'davidoff-fine-aroma-90-g', name: 'Davidoff Fine Aroma', size: '90 g', price: 2895, image: '/products/list/davidoff-fine-aroma-90-g.webp' },
        { id: 'davidoff-espresso-57-90-g', name: 'Davidoff Espresso 57', size: '90 g', price: 2895, image: '/products/list/davidoff-espresso-57-90-g.webp' },
        { id: 'davidoff-rich-aroma-90-g', name: 'Davidoff Rich Aroma', size: '90 g', price: 2895, image: '/products/list/davidoff-rich-aroma-90-g.webp' },
      ],
      'Lavazza': [
        { id: 'lavazza-decaffeinato-ground-coffee-250-g', name: 'Lavazza Decaffeinato Ground Coffee', size: '250 g', price: 3695, image: '/products/list/lavazza-decaffeinato-ground-coffee-250-g.webp' },
      ],
      'Bean & Beyond': [
        { id: 'bean-beyond-vietnam-instant-coffee-100-g', name: 'Bean & Beyond Vietnam Instant Coffee', size: '100 g', price: 1995, image: '/products/list/bean-beyond-vietnam-instant-coffee-100-g.webp' },
        { id: 'bean-beyond-premium-blend-decaffeinated-instant-coffee-100-g', name: 'Bean & Beyond Premium Blend Decaffeinated Instant Coffee', size: '100 g', price: 2095, image: '/products/list/bean-beyond-premium-blend-decaffeinated-instant-coffee-100-g.webp' },
      ],
    },
    'hot-chocolate': {
      'Nestle': [
        { id: 'nestle-nesquik-chocolate-420-g', name: 'Nestle Nesquik Chocolate', size: '420 g', price: 1295, image: '/products/list/nestle-nesquik-chocolate-420-g.webp' },
        { id: 'nestle-milo-active-go-tin-400-g', name: 'Nestle Milo Active-Go Tin', size: '400 g', price: 1695, image: '/products/list/nestle-milo-active-go-tin-400-g.webp' },
      ],
      'Ovaltine': [
        { id: 'ovaltine-jar-100-g', name: 'Ovaltine Jar', size: '100 g', price: 675, image: '/products/list/ovaltine-jar-100-g.webp' },
        { id: 'ovaltine-malted-chocolate-jar-400-g', name: 'Ovaltine Malted Chocolate Jar', size: '400 g', price: 1395, image: '/products/list/ovaltine-malted-chocolate-jar-400-g.webp' },
      ],
      'Horlicks': [
        { id: 'horlicks-chocolate-pouch-200-g', name: 'Horlicks Chocolate Pouch', size: '200 g', price: 575, image: '/products/list/horlicks-chocolate-pouch-200-g.webp' },
      ],
      'Cadbury': [
        { id: 'cadbury-hot-chocolate-original-250-g', name: 'Cadbury Hot Chocolate Original', size: '250 g', price: 1395, image: '/products/list/cadbury-hot-chocolate-original-250-g.webp' },
        { id: 'cadbury-cocoa-powder-125-g', name: 'Cadbury Cocoa Powder', size: '125 g', price: 1745, image: '/products/list/cadbury-cocoa-powder-125-g.webp' },
      ],
      'Complan': [
        { id: 'complan-chocolate-flavour-200-g', name: 'Complan Chocolate Flavour', size: '200 g', price: 695, image: '/products/list/complan-chocolate-flavour-200-g.webp' },
        { id: 'complan-chocolate-flavour-400-g', name: 'Complan Chocolate Flavour', size: '400 g', price: 1395, image: '/products/list/complan-chocolate-flavour-400-g.webp' },
        { id: 'complan-strawberry-flavour-200-g', name: 'Complan Strawberry Flavour', size: '200 g', price: 695, image: '/products/list/complan-strawberry-flavour-200-g.webp' },
        { id: 'complan-strawberry-flavour-400-g', name: 'Complan Strawberry Flavour', size: '400 g', price: 1395, image: '/products/list/complan-strawberry-flavour-400-g.webp' },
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
        { id: 'nestle-fruita-vitals-red-grape-200-ml', name: 'Nestle Fruita Vitals Red Grape', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-red-grape-200-ml.webp' },
        { id: 'nestle-fruita-vitals-royal-mangoes-200-ml', name: 'Nestle Fruita Vitals Royal Mangoes', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-royal-mangoes-200-ml.webp' },
        { id: 'nestle-fruita-vitals-chaunsa-mango-200-ml', name: 'Nestle Fruita Vitals Chaunsa Mango', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-chaunsa-mango-200-ml.webp' },
        { id: 'nestle-fruita-vitals-peach-200-ml', name: 'Nestle Fruita Vitals Peach', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-peach-200-ml.webp' },
        { id: 'nestle-fruita-vitals-apple-200-ml', name: 'Nestle Fruita Vitals Apple', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-apple-200-ml.webp' },
        { id: 'nestle-fruita-vitals-guava-200-ml', name: 'Nestle Fruita Vitals Guava', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-guava-200-ml.webp' },
        { id: 'nestle-fruita-vitals-kinnow-200-ml', name: 'Nestle Fruita Vitals Kinnow', size: '200 ml', price: 75, image: '/products/list/nestle-fruita-vitals-kinnow-200-ml.webp' },
        { id: 'nestle-fruita-vitals-sparkling-apple-can-250-ml', name: 'Nestle Fruita Vitals Sparkling Apple Can', size: '250 ml', price: 140, image: '/products/list/nestle-fruita-vitals-sparkling-apple-can-250-ml.webp' },
        { id: 'nestle-fruita-vitals-sparkling-peach-can-250-ml', name: 'Nestle Fruita Vitals Sparkling Peach Can', size: '250 ml', price: 140, image: '/products/list/nestle-fruita-vitals-sparkling-peach-can-250-ml.webp' },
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
        { id: 'shezan-mango-glass-bottle-225-ml', name: 'Shezan Mango Glass Bottle', size: '225 ml', price: 120, image: '/products/list/shezan-mango-glass-bottle-225-ml.webp' },
        { id: 'shezan-lychee-glass-bottle-250-ml', name: 'Shezan Lychee Glass Bottle', size: '250 ml', price: 120, image: '/products/list/shezan-lychee-glass-bottle-250-ml.webp' },
        { id: 'shezan-lemon-barley-glass-bottle-250-ml', name: 'Shezan Lemon Barley Glass Bottle', size: '250 ml', price: 120, image: '/products/list/shezan-lemon-barley-glass-bottle-250-ml.webp' },
        { id: 'shezan-fruit-punch-glass-bottle-250-ml', name: 'Shezan Fruit Punch Glass Bottle', size: '250 ml', price: 120, image: '/products/list/shezan-fruit-punch-glass-bottle-250-ml.webp' },
        { id: 'shezan-pomegranate-glass-bottle-250-ml', name: 'Shezan Pomegranate Glass Bottle', size: '250 ml', price: 120, image: '/products/list/shezan-pomegranate-glass-bottle-250-ml.webp' },
      ],
      'Fresher': [
        { id: 'fresher-mango-nectar-250-ml', name: 'Fresher Mango Nectar', size: '250 ml', price: 95, image: '/products/list/fresher-mango-nectar-250-ml.webp' },
        { id: 'fresher-mango-juice-500-ml', name: 'Fresher Mango Juice', size: '500 ml', price: 135, image: '/products/list/fresher-mango-juice-500-ml.webp' },
      ],
      'Cappy': [
        { id: 'cappy-pulpy-orange-350-ml', name: 'Cappy Pulpy Orange', size: '350 ml', price: 120, image: '/products/list/cappy-pulpy-orange-350-ml.webp' },
      ],
      'Nestle': [
        { id: 'nestle-nesfruta-apple-200-ml', name: 'Nestle Nesfruta Apple', size: '200 ml', price: 50, image: '/products/list/nestle-nesfruta-apple-200-ml.webp' },
      ],
      'Fruti Float': [
        { id: 'fruti-float-peach-can-240-ml', name: 'Fruti Float Peach Can', size: '240 ml', price: 120, image: '/products/list/fruti-float-peach-can-240-ml.webp' },
      ],
      'Co Fresh': [
        { id: 'co-fresh-coconut-milk-drink-melon-290-ml', name: 'Co Fresh Coconut Milk Drink Melon', size: '290 ml', price: 375, image: '/products/list/co-fresh-coconut-milk-drink-melon-290-ml.webp' },
        { id: 'co-fresh-coconut-milk-drink-rose-290-ml', name: 'Co Fresh Coconut Milk Drink Rose', size: '290 ml', price: 350, image: '/products/list/co-fresh-coconut-milk-drink-rose-290-ml.webp' },
      ],
      'Alraji': [
        { id: 'alraji-mango-juice-1-litre', name: 'Alraji Mango Juice', size: '1 litre', price: 338, image: '/products/list/alraji-mango-juice-1-litre.webp' },
        { id: 'alraji-pineapple-juice-1-litre', name: 'Alraji Pineapple Juice', size: '1 litre', price: 338, image: '/products/list/alraji-pineapple-juice-1-litre.webp' },
        { id: 'alraji-peach-juice-1-litre', name: 'Alraji Peach Juice', size: '1 litre', price: 338, image: '/products/list/alraji-peach-juice-1-litre.webp' },
        { id: 'alraji-cocktail-juice-1-litre', name: 'Alraji Cocktail Juice', size: '1 litre', price: 338, image: '/products/list/alraji-cocktail-juice-1-litre.webp' },
        { id: 'alraji-pomegranate-juice-1-litre', name: 'Alraji Pomegranate Juice', size: '1 litre', price: 338, image: '/products/list/alraji-pomegranate-juice-1-litre.webp' },
        { id: 'alraji-apple-juice-1-litre', name: 'Alraji Apple Juice', size: '1 litre', price: 338, image: '/products/list/alraji-apple-juice-1-litre.webp' },
      ],
      'Aylo': [
        { id: 'aylo-mango-nectar-2-litre', name: 'Aylo Mango Nectar', size: '2 litre', price: 425, image: '/products/list/aylo-mango-nectar-2-litre.webp' },
        { id: 'aylo-peach-nectar-2-litre', name: 'Aylo Peach Nectar', size: '2 litre', price: 425, image: '/products/list/aylo-peach-nectar-2-litre.webp' },
        { id: 'aylo-apple-nectar-2-litre', name: 'Aylo Apple Nectar', size: '2 litre', price: 425, image: '/products/list/aylo-apple-nectar-2-litre.webp' },
        { id: 'aylo-pomegranate-nectar-2-litre', name: 'Aylo Pomegranate Nectar', size: '2 litre', price: 425, image: '/products/list/aylo-pomegranate-nectar-2-litre.webp' },
        { id: 'aylo-lychee-nectar-2-litre', name: 'Aylo Lychee Nectar', size: '2 litre', price: 395, image: '/products/list/aylo-lychee-nectar-2-litre.webp' },
        { id: 'aylo-guava-nectar-2-litre', name: 'Aylo Guava Nectar', size: '2 litre', price: 395, image: '/products/list/aylo-guava-nectar-2-litre.webp' },
      ],
      'Tropico': [
        { id: 'tropico-chaunsa-mango-fruit-drink-200-ml', name: 'Tropico Chaunsa Mango Fruit Drink', size: '200 ml', price: 45, image: '/products/list/tropico-chaunsa-mango-fruit-drink-200-ml.webp' },
      ],
    },
    'syrups': {
      '1883': [
        { id: '1883-kiwi-syrup-1-litre', name: '1883 Kiwi Syrup', size: '1 litre', price: 4100, image: '/products/list/1883-kiwi-syrup-1-litre.webp' },
        { id: '1883-iced-peach-syrup-1-litre', name: '1883 Iced Peach Syrup', size: '1 litre', price: 4500, image: '/products/list/1883-iced-peach-syrup-1-litre.webp' },
        { id: '1883-strawberry-syrup-1-litre', name: '1883 Strawberry Syrup', size: '1 litre', price: 4500, image: '/products/list/1883-strawberry-syrup-1-litre.webp' },
        { id: '1883-lime-syrup-1-litre', name: '1883 Lime Syrup', size: '1 litre', price: 3690, image: '/products/list/1883-lime-syrup-1-litre.webp' },
        { id: '1883-caramel-syrup-1-litre', name: '1883 Caramel Syrup', size: '1 litre', price: 3690, image: '/products/list/1883-caramel-syrup-1-litre.webp' },
        { id: '1883-hazelnut-syrup-1-litre', name: '1883 Hazelnut Syrup', size: '1 litre', price: 3690, image: '/products/list/1883-hazelnut-syrup-1-litre.webp' },
      ],
    },
    'soft-drinks': {
      'Coca-Cola': [
        { id: 'coca-cola-can-250-ml', name: 'Coca-Cola Can', size: '250 ml', price: 95, image: '/products/list/coca-cola-can-250-ml.webp', replaces: 'Coca Cola Can 250 ML' },
        { id: 'coca-cola-bottle-500-ml', name: 'Coca-Cola Bottle', size: '500 ml', price: 85, image: '/products/list/coca-cola-bottle-500-ml.webp' },
        { id: 'coca-cola-zero-bottle-1-5-litre', name: 'Coca-Cola Zero Bottle', size: '1.5 litre', price: 165, image: '/products/list/coca-cola-zero-bottle-1-5-litre.webp', replaces: 'Coca Cola Zero Sugar 1.5 Litre' },
      ],
      'Sprite': [
        { id: 'sprite-can-250-ml', name: 'Sprite Can', size: '250 ml', price: 95, image: '/products/list/sprite-can-250-ml.webp' },
        { id: 'sprite-bottle-500-ml', name: 'Sprite Bottle', size: '500 ml', price: 85, image: '/products/list/sprite-bottle-500-ml.webp' },
        { id: 'sprite-bottle-1-5-litre', name: 'Sprite Bottle', size: '1.5 litre', price: 165, image: '/products/list/sprite-bottle-1-5-litre.webp' },
        { id: 'sprite-zero-bottle-500-ml', name: 'Sprite Zero Bottle', size: '500 ml', price: 85, image: '/products/list/sprite-zero-bottle-500-ml.webp' },
        { id: 'sprite-zero-bottle-1-5-litre', name: 'Sprite Zero Bottle', size: '1.5 litre', price: 165, image: '/products/list/sprite-zero-bottle-1-5-litre.webp' },
      ],
      'Fanta': [
        { id: 'fanta-orange-can-250-ml', name: 'Fanta Orange Can', size: '250 ml', price: 95, image: '/products/list/fanta-orange-can-250-ml.webp' },
        { id: 'fanta-orange-bottle-500-ml', name: 'Fanta Orange Bottle', size: '500 ml', price: 85, image: '/products/list/fanta-orange-bottle-500-ml.webp' },
        { id: 'fanta-orange-bottle-1-5-litre', name: 'Fanta Orange Bottle', size: '1.5 litre', price: 165, image: '/products/list/fanta-orange-bottle-1-5-litre.webp' },
        { id: 'fanta-pomegranate-bottle-500-ml', name: 'Fanta Pomegranate Bottle', size: '500 ml', price: 85, image: '/products/list/fanta-pomegranate-bottle-500-ml.webp' },
      ],
      'Pepsi': [
        { id: 'pepsi-can-250-ml', name: 'Pepsi Can', size: '250 ml', price: 100, image: '/products/list/pepsi-can-250-ml.webp' },
        { id: 'pepsi-zero-can-250-ml', name: 'Pepsi Zero Can', size: '250 ml', price: 100, image: '/products/list/pepsi-zero-can-250-ml.webp' },
      ],
      '7UP': [
        { id: '7up-can-250-ml', name: '7UP Can', size: '250 ml', price: 100, image: '/products/list/7up-can-250-ml.webp' },
        { id: '7up-zero-sugar-can-250-ml', name: '7UP Zero Sugar Can', size: '250 ml', price: 100, image: '/products/list/7up-zero-sugar-can-250-ml.webp' },
        { id: '7up-bottle-500-ml', name: '7UP Bottle', size: '500 ml', price: 90, image: '/products/list/7up-bottle-500-ml.webp' },
        { id: '7up-bottle-1-5-litre', name: '7UP Bottle', size: '1.5 litre', price: 160, image: '/products/list/7up-bottle-1-5-litre.webp' },
        { id: '7up-jumbo-bottle-2-25-litre', name: '7UP Jumbo Bottle', size: '2.25 litre', price: 230, image: '/products/list/7up-jumbo-bottle-2-25-litre.webp' },
      ],
      'Mirinda': [
        { id: 'mirinda-can-250-ml', name: 'Mirinda Can', size: '250 ml', price: 100, image: '/products/list/mirinda-can-250-ml.webp' },
        { id: 'mirinda-bottle-500-ml', name: 'Mirinda Bottle', size: '500 ml', price: 90, image: '/products/list/mirinda-bottle-500-ml.webp' },
      ],
      'Mountain Dew': [
        { id: 'mountain-dew-bottle-500-ml', name: 'Mountain Dew Bottle', size: '500 ml', price: 90, image: '/products/list/mountain-dew-bottle-500-ml.webp' },
      ],
      'Next': [
        { id: 'next-cola-bottle-1-5-litre', name: 'Next Cola Bottle', size: '1.5 litre', price: 140, image: '/products/list/next-cola-bottle-1-5-litre.webp' },
        { id: 'next-fizz-up-bottle-1-5-litre', name: 'Next Fizz Up Bottle', size: '1.5 litre', price: 140, image: '/products/list/next-fizz-up-bottle-1-5-litre.webp' },
      ],
      'Schweppes': [
        { id: 'schweppes-dry-ginger-ale-can-330-ml', name: 'Schweppes Dry Ginger Ale Can', size: '330 ml', price: 335, image: '/products/list/schweppes-dry-ginger-ale-can-330-ml.webp' },
      ],
      'Murree Brewery': [
        { id: 'murree-brewery-lemon-malt-bottle-250-ml', name: 'Murree Brewery Lemon Malt Bottle', size: '250 ml', price: 85, image: '/products/list/murree-brewery-lemon-malt-bottle-250-ml.webp' },
        { id: 'murree-brewery-malt-79-bottle-250-ml', name: 'Murree Brewery Malt 79 Bottle', size: '250 ml', price: 85, image: '/products/list/murree-brewery-malt-79-bottle-250-ml.webp' },
        { id: 'murree-brewery-malt-79-can-250-ml', name: 'Murree Brewery Malt 79 Can', size: '250 ml', price: 85, image: '/products/list/murree-brewery-malt-79-can-250-ml.webp' },
        { id: 'murree-brewery-blitz-malt-250-ml', name: 'Murree Brewery Blitz Malt', size: '250 ml', price: 85, image: '/products/list/murree-brewery-blitz-malt-250-ml.webp' },
        { id: 'murree-brewery-bigg-apple-bottle-500-ml', name: 'Murree Brewery Bigg Apple Bottle', size: '500 ml', price: 80, image: '/products/list/murree-brewery-bigg-apple-bottle-500-ml.webp' },
        { id: 'murree-brewery-bigg-apple-bottle-1-5-litre', name: 'Murree Brewery Bigg Apple Bottle', size: '1.5 litre', price: 155, image: '/products/list/murree-brewery-bigg-apple-bottle-1-5-litre.webp' },
        { id: 'murree-brewery-bigg-lychee-bottle-500-ml', name: 'Murree Brewery Bigg Lychee Bottle', size: '500 ml', price: 80, image: '/products/list/murree-brewery-bigg-lychee-bottle-500-ml.webp' },
        { id: 'murree-brewery-bigg-lychee-bottle-1-5-litre', name: 'Murree Brewery Bigg Lychee Bottle', size: '1.5 litre', price: 155, image: '/products/list/murree-brewery-bigg-lychee-bottle-1-5-litre.webp' },
        { id: 'murree-brewery-zeera-drink-bottle-250-ml', name: 'Murree Brewery Zeera Drink Bottle', size: '250 ml', price: 80, image: '/products/list/murree-brewery-zeera-drink-bottle-250-ml.webp' },
      ],
      'Moussy': [
        { id: 'moussy-classic-malt-drink-330-ml', name: 'Moussy Classic Malt Drink', size: '330 ml', price: 485, image: '/products/list/moussy-classic-malt-drink-330-ml.webp' },
        { id: 'moussy-lemon-mint-malt-drink-330-ml', name: 'Moussy Lemon Mint Malt Drink', size: '330 ml', price: 485, image: '/products/list/moussy-lemon-mint-malt-drink-330-ml.webp' },
        { id: 'moussy-strawberry-malt-drink-330-ml', name: 'Moussy Strawberry Malt Drink', size: '330 ml', price: 485, image: '/products/list/moussy-strawberry-malt-drink-330-ml.webp' },
        { id: 'moussy-peach-malt-drink-330-ml', name: 'Moussy Peach Malt Drink', size: '330 ml', price: 485, image: '/products/list/moussy-peach-malt-drink-330-ml.webp' },
      ],
      'Barbican': [
        { id: 'barbican-pineapple-malt-drink-330-ml', name: 'Barbican Pineapple Malt Drink', size: '330 ml', price: 295, image: '/products/list/barbican-pineapple-malt-drink-330-ml.webp' },
        { id: 'barbican-pomegranate-malt-drink-330-ml', name: 'Barbican Pomegranate Malt Drink', size: '330 ml', price: 295, image: '/products/list/barbican-pomegranate-malt-drink-330-ml.webp' },
        { id: 'barbican-lemon-malt-drink-330-ml', name: 'Barbican Lemon Malt Drink', size: '330 ml', price: 295, image: '/products/list/barbican-lemon-malt-drink-330-ml.webp' },
      ],
    },
    'energy-drinks': {
      'Red Bull': [
        { id: 'red-bull-energy-drink-250-ml', name: 'Red Bull Energy Drink', size: '250 ml', price: 460, image: '/products/list/red-bull-energy-drink-250-ml.webp', replaces: 'Redbull Stimulant Drink 250ML' },
      ],
      'Predator': [
        { id: 'predator-peach-energy-drink-250-ml', name: 'Predator Peach Energy Drink', size: '250 ml', price: 55, image: '/products/list/predator-peach-energy-drink-250-ml.webp' },
      ],
      'Gatorade': [
        { id: 'gatorade-blue-bolt-500-ml', name: 'Gatorade Blue Bolt', size: '500 ml', price: 105, image: '/products/list/gatorade-blue-bolt-500-ml.webp' },
        { id: 'gatorade-tropical-fruit-500-ml', name: 'Gatorade Tropical Fruit', size: '500 ml', price: 105, image: '/products/list/gatorade-tropical-fruit-500-ml.webp' },
      ],
      'Revive': [
        { id: 'revive-lemonade-twist-300-ml', name: 'Revive Lemonade Twist', size: '300 ml', price: 50, image: '/products/list/revive-lemonade-twist-300-ml.webp' },
      ],
      'Booster': [
        { id: 'booster-stimulant-drink-250-ml', name: 'Booster Stimulant Drink', size: '250 ml', price: 86, image: '/products/list/booster-stimulant-drink-250-ml.webp' },
      ],
    },
    'mineral-water': {
      'Aquafina': [
        { id: 'aquafina-drinking-water-500-ml', name: 'Aquafina Drinking Water', size: '500 ml', price: 45, image: '/products/list/aquafina-drinking-water-500-ml.webp' },
      ],
      'Dasani': [
        { id: 'dasani-drinking-water-500-ml', name: 'Dasani Drinking Water', size: '500 ml', price: 45, image: '/products/list/dasani-drinking-water-500-ml.webp' },
        { id: 'dasani-drinking-water-1-5-litre', name: 'Dasani Drinking Water', size: '1.5 litre', price: 75, image: '/products/list/dasani-drinking-water-1-5-litre.webp' },
      ],
      'Nestle': [
        { id: 'nestle-pure-life-water-500-ml', name: 'Nestle Pure Life Water', size: '500 ml', price: 65, image: '/products/list/nestle-pure-life-water-500-ml.webp' },
        { id: 'nestle-pure-life-water-1-5-litre', name: 'Nestle Pure Life Water', size: '1.5 litre', price: 95, image: '/products/list/nestle-pure-life-water-1-5-litre.webp' },
      ],
      'Murree Brewery': [
        { id: 'murree-brewery-sparkletts-water-1-5-litre', name: 'Murree Brewery Sparkletts Water', size: '1.5 litre', price: 85, image: '/products/list/murree-brewery-sparkletts-water-1-5-litre.webp' },
        { id: 'murree-brewery-sparkletts-sparkling-water-330-ml', name: 'Murree Brewery Sparkletts Sparkling Water', size: '330 ml', price: 90, image: '/products/list/murree-brewery-sparkletts-sparkling-water-330-ml.webp' },
      ],
    },
    'matcha-green-tea': {
      'Tapal': [
        { id: 'tapal-green-tea-selection-pack-32-tea-bags', name: 'Tapal Green Tea Selection Pack', size: '32 tea bags', price: 285, image: '/products/list/tapal-green-tea-selection-pack-32-tea-bags.webp' },
        { id: 'tapal-green-tea-mango-30-tea-bags', name: 'Tapal Green Tea Mango', size: '30 tea bags', price: 240, image: '/products/list/tapal-green-tea-mango-30-tea-bags.webp' },
        { id: 'tapal-green-tea-strawberry-bliss-30-tea-bags', name: 'Tapal Green Tea Strawberry Bliss', size: '30 tea bags', price: 265, image: '/products/list/tapal-green-tea-strawberry-bliss-30-tea-bags.webp' },
        { id: 'tapal-green-tea-ginger-honey-30-tea-bags', name: 'Tapal Green Tea Ginger Honey', size: '30 tea bags', price: 265, image: '/products/list/tapal-green-tea-ginger-honey-30-tea-bags.webp' },
        { id: 'tapal-green-tea-tropical-peach-30-tea-bags', name: 'Tapal Green Tea Tropical Peach', size: '30 tea bags', price: 265, image: '/products/list/tapal-green-tea-tropical-peach-30-tea-bags.webp' },
        { id: 'tapal-green-tea-moroccan-mint-30-tea-bags', name: 'Tapal Green Tea Moroccan Mint', size: '30 tea bags', price: 265, image: '/products/list/tapal-green-tea-moroccan-mint-30-tea-bags.webp' },
        { id: 'tapal-green-tea-jasmine-30-tea-bags', name: 'Tapal Green Tea Jasmine', size: '30 tea bags', price: 265, image: '/products/list/tapal-green-tea-jasmine-30-tea-bags.webp' },
        { id: 'tapal-green-tea-pure-green-30-tea-bags', name: 'Tapal Green Tea Pure Green', size: '30 tea bags', price: 265, image: '/products/list/tapal-green-tea-pure-green-30-tea-bags.webp' },
        { id: 'tapal-green-tea-lemon-grass-jar-100-g', name: 'Tapal Green Tea Lemon Grass Jar', size: '100 g', price: 300, image: '/products/list/tapal-green-tea-lemon-grass-jar-100-g.webp' },
        { id: 'tapal-green-tea-jasmine-jar-100-g', name: 'Tapal Green Tea Jasmine Jar', size: '100 g', price: 300, image: '/products/list/tapal-green-tea-jasmine-jar-100-g.webp' },
        { id: 'tapal-green-tea-orange-30-tea-bags', name: 'Tapal Green Tea Orange', size: '30 tea bags', price: 240, image: '/products/list/tapal-green-tea-orange-30-tea-bags.webp' },
        { id: 'tapal-green-tea-pineapple-30-tea-bags', name: 'Tapal Green Tea Pineapple', size: '30 tea bags', price: 240, image: '/products/list/tapal-green-tea-pineapple-30-tea-bags.webp' },
      ],
      'Lipton': [
        { id: 'lipton-green-tea-zesty-lemon-honey-25-tea-bags', name: 'Lipton Green Tea Zesty Lemon & Honey', size: '25 tea bags', price: 295, image: '/products/list/lipton-green-tea-zesty-lemon-honey-25-tea-bags.webp' },
        { id: 'lipton-green-tea-luscious-mixed-berries-25-tea-bags', name: 'Lipton Green Tea Luscious Mixed Berries', size: '25 tea bags', price: 245, image: '/products/list/lipton-green-tea-luscious-mixed-berries-25-tea-bags.webp' },
      ],
      'Vital': [
        { id: 'vital-jasmine-green-tea-30-tea-bags', name: 'Vital Jasmine Green Tea', size: '30 tea bags', price: 220, image: '/products/list/vital-jasmine-green-tea-30-tea-bags.webp' },
        { id: 'vital-natural-green-tea-30-tea-bags', name: 'Vital Natural Green Tea', size: '30 tea bags', price: 220, image: '/products/list/vital-natural-green-tea-30-tea-bags.webp' },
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
        { id: 'nestle-cerelac-three-fruits-wheat-175-g', name: 'Nestle Cerelac Three Fruits & Wheat', size: '175 g', price: 455, image: '/products/list/nestle-cerelac-three-fruits-wheat-175-g.webp' },
        { id: 'nestle-cerelac-red-fruits-175-g', name: 'Nestle Cerelac Red Fruits', size: '175 g', price: 545, image: '/products/list/nestle-cerelac-red-fruits-175-g.webp' },
        { id: 'nestle-cerelac-yellow-fruits-175-g', name: 'Nestle Cerelac Yellow Fruits', size: '175 g', price: 545, image: '/products/list/nestle-cerelac-yellow-fruits-175-g.webp' },
      ],
      'Millac': [
        { id: 'tea-millac-390-g', name: 'Tea Millac', size: '390 g', price: 695, image: '/products/list/tea-millac-390-g.webp' },
        { id: 'tea-millac-850-g', name: 'Tea Millac', size: '850 g', price: 1495, image: '/products/list/tea-millac-850-g.webp' },
        { id: 'millac-milk-powder-910-g', name: 'Millac Milk Powder', size: '910 g', price: 2195, image: '/products/list/millac-milk-powder-910-g.webp' },
      ],
      'Comelle': [
        { id: 'comelle-full-cream-milk-powder-800-g', name: 'Comelle Full Cream Milk Powder', size: '800 g', price: 2045, image: '/products/list/comelle-full-cream-milk-powder-800-g.webp' },
      ],
    },
    'milk': {
      'Nestle': [
        { id: 'nestle-milkpak-full-cream-milk-1-litre', name: 'Nestle MilkPak Full Cream Milk', size: '1 litre', price: 365, image: '/products/list/nestle-milkpak-full-cream-milk-1-litre.webp' },
        { id: 'nestle-milkpak-full-cream-milk-250-ml', name: 'Nestle MilkPak Full Cream Milk', size: '250 ml', price: 95, image: '/products/list/nestle-milkpak-full-cream-milk-250-ml.webp' },
        { id: 'nestle-milkpak-hi-calcium-low-fat-milk-1-litre', name: 'Nestle MilkPak Hi-Calcium Low Fat Milk', size: '1 litre', price: 395, image: '/products/list/nestle-milkpak-hi-calcium-low-fat-milk-1-litre.webp' },
        { id: 'nestle-milo-chocolate-malt-drink-180-ml', name: 'Nestle Milo Chocolate Malt Drink', size: '180 ml', price: 95, image: '/products/list/nestle-milo-chocolate-malt-drink-180-ml.webp' },
        { id: 'nestle-nesvita-move-plus-low-fat-milk-200-ml', name: 'Nestle Nesvita Move Plus Low Fat Milk', size: '200 ml', price: 100, image: '/products/list/nestle-nesvita-move-plus-low-fat-milk-200-ml.webp' },
      ],
      'Dayfresh': [
        { id: 'dayfresh-lactose-free-milk-1-litre', name: 'Dayfresh Lactose Free Milk', size: '1 litre', price: 410, image: '/products/list/dayfresh-lactose-free-milk-1-litre.webp' },
        { id: 'dayfresh-flavoured-milk-banana-225-ml', name: 'Dayfresh Flavoured Milk Banana', size: '225 ml', price: 105, image: '/products/list/dayfresh-flavoured-milk-banana-225-ml.webp' },
        { id: 'dayfresh-flavoured-milk-chocolate-225-ml', name: 'Dayfresh Flavoured Milk Chocolate', size: '225 ml', price: 105, image: '/products/list/dayfresh-flavoured-milk-chocolate-225-ml.webp', replaces: 'Day Fresh Flavored Milk Chocolate 225 ML' },
        { id: 'dayfresh-flavoured-milk-strawberry-225-ml', name: 'Dayfresh Flavoured Milk Strawberry', size: '225 ml', price: 105, image: '/products/list/dayfresh-flavoured-milk-strawberry-225-ml.webp' },
        { id: 'dayfresh-flavoured-milk-zafran-pista-225-ml', name: 'Dayfresh Flavoured Milk Zafran Pista', size: '225 ml', price: 105, image: '/products/list/dayfresh-flavoured-milk-zafran-pista-225-ml.webp' },
        { id: 'dayfresh-flavoured-milk-belgian-chocolate-225-ml', name: 'Dayfresh Flavoured Milk Belgian Chocolate', size: '225 ml', price: 160, image: '/products/list/dayfresh-flavoured-milk-belgian-chocolate-225-ml.webp' },
        { id: 'dayfresh-flavoured-milk-salted-caramel-225-ml', name: 'Dayfresh Flavoured Milk Salted Caramel', size: '225 ml', price: 160, image: '/products/list/dayfresh-flavoured-milk-salted-caramel-225-ml.webp' },
        { id: 'dayfresh-lactose-free-milk-200-ml', name: 'Dayfresh Lactose Free Milk', size: '200 ml', price: 105, image: '/products/list/dayfresh-lactose-free-milk-200-ml.webp' },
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
      'Olpers': [
        { id: 'olpers-full-cream-milk-1-litre', name: 'Olpers Full Cream Milk', size: '1 litre', price: 350, image: '/products/list/olpers-full-cream-milk-1-litre.webp' },
        { id: 'olpers-full-cream-milk-1-5-litre', name: 'Olpers Full Cream Milk', size: '1.5 litre', price: 515, image: '/products/list/olpers-full-cream-milk-1-5-litre.webp', replaces: 'Olpers UHT Milk 1.5L' },
        { id: 'olpers-full-cream-milk-250-ml', name: 'Olpers Full Cream Milk', size: '250 ml', price: 93, image: '/products/list/olpers-full-cream-milk-250-ml.webp' },
        { id: 'olpers-nutribrain-vanilla-milk-180-ml', name: 'Olpers Nutribrain Vanilla Milk', size: '180 ml', price: 98, image: '/products/list/olpers-nutribrain-vanilla-milk-180-ml.webp' },
      ],
      'Dairy Omung': [
        { id: 'dairy-omung-milk-1-litre', name: 'Dairy Omung Milk', size: '1 litre', price: 310, image: '/products/list/dairy-omung-milk-1-litre.webp' },
        { id: 'dairy-omung-milk-1-5-litre', name: 'Dairy Omung Milk', size: '1.5 litre', price: 405, image: '/products/list/dairy-omung-milk-1-5-litre.webp' },
        { id: 'dairy-omung-milk-225-ml', name: 'Dairy Omung Milk', size: '225 ml', price: 65, image: '/products/list/dairy-omung-milk-225-ml.webp' },
      ],
    },
    'yogurt-cream': {
      'CremYum': [
        { id: 'cremyum-topping-cream-200-ml', name: 'CremYum Topping Cream', size: '200 ml', price: 150, image: '/products/list/cremyum-topping-cream-200-ml.webp' },
      ],
      'Olpers': [
        { id: 'olpers-cream-200-ml', name: 'Olpers Cream', size: '200 ml', price: 225, image: '/products/list/olpers-cream-200-ml.webp' },
      ],
      'Dairy Omung': [
        { id: 'dairy-omung-dobala-cream-200-ml', name: 'Dairy Omung Dobala Cream', size: '200 ml', price: 150, image: '/products/list/dairy-omung-dobala-cream-200-ml.webp' },
      ],
      'Prema': [
        { id: 'prema-natural-yogurt-375-g', name: 'Prema Natural Yogurt', size: '375 g', price: 260, image: '/products/list/prema-natural-yogurt-375-g.webp' },
      ],
      'Nestle': [
        { id: 'nestle-sweet-tasty-yogurt-400-g', name: 'Nestle Sweet & Tasty Yogurt', size: '400 g', price: 270, image: '/products/list/nestle-sweet-tasty-yogurt-400-g.webp' },
      ],
    },
    'dairy-alternatives': {
      'Orasi': [
        { id: 'orasi-barista-almond-drink-1-litre', name: 'Orasi Barista Almond Drink', size: '1 litre', price: 1590, image: '/products/list/orasi-barista-almond-drink-1-litre.webp' },
        { id: 'orasi-barista-oat-drink-1-litre', name: 'Orasi Barista Oat Drink', size: '1 litre', price: 1590, image: '/products/list/orasi-barista-oat-drink-1-litre.webp' },
        { id: 'orasi-barista-coconut-drink-1-litre', name: 'Orasi Barista Coconut Drink', size: '1 litre', price: 1590, image: '/products/list/orasi-barista-coconut-drink-1-litre.webp' },
      ],
    },
  },
  'snacks-confectionery': {
    'nuts-dry-fruits': {
      'Imran Super Mart': [
        { id: 'cashew-nuts-kaju-1-kg', name: 'Cashew Nuts (Kaju)', size: '1 kg', price: 5400, image: '/products/list/cashew-nuts-kaju-1-kg.webp' },
      ],
    },
    'chocolates': {
      'Cadbury': [
        { id: 'cadbury-dairy-milk-26-g', name: 'Cadbury Dairy Milk', size: '26 g', price: 99, image: '/products/list/cadbury-dairy-milk-26-g.webp' },
        { id: 'cadbury-dairy-milk-56-g', name: 'Cadbury Dairy Milk', size: '56 g', price: 245, image: '/products/list/cadbury-dairy-milk-56-g.webp' },
        { id: 'cadbury-dairy-milk-90-g', name: 'Cadbury Dairy Milk', size: '90 g', price: 495, image: '/products/list/cadbury-dairy-milk-90-g.webp' },
      ],
    },
  },
  'home-kitchen': {
    'kitchen-accessories': {
      'Imran Super Mart': [
        { id: 'steel-shaker-bottle', name: 'Steel Shaker Bottle', size: '', price: 2250, image: '/products/list/steel-shaker-bottle.webp' },
        { id: 'steel-muddler', name: 'Steel Muddler', size: '', price: 1450, image: '/products/list/steel-muddler.webp' },
      ],
    },
    'home-essentials': {
      'Imran Super Mart': [
        { id: 'phitkari-alum-100-g', name: 'Phitkari (Alum)', size: '100 g', price: 40, image: '/products/list/phitkari-alum-100-g.webp' },
      ],
    },
  },
};
