// =============================================================================
// REAL PRODUCT DATA — sourced from metro-online.pk (Lahore/Canal store) search
// results: real product names, real prices (PKR) and real product photos
// (hotlinked from prodimages.metro-online.pk, the same convention already used
// across this codebase for category icons and hero images).
//
// Structure: { [categorySlug]: { [subcategorySlug]: [ {name, price, image}, ... ] } }
//
// A subcategory not present here (or an empty array) falls back to the
// generic placeholder products in CategoryPage.jsx — this covers a handful of
// niche subcategories (pet supplies, some accessories) where Metro's catalog
// doesn't carry a clean matching real product.
// =============================================================================

export const realProducts = {
  'food-grocery': {
    'rice-grains': [
      { name: 'Ok Awami Rice Whole 5KG', price: 1199, image: 'https://prodimages.metro-online.pk/Misc/1781069410830.jpg' },
      { name: 'Super Guard Kernel Basmati Rice 5 KG', price: 2449, image: 'https://prodimages.metro-online.pk/products_images_new/12621500-0-M.jpg' },
      { name: 'Guard Awami Basmati Rice 5KG', price: 1499, image: 'https://prodimages.metro-online.pk/products_images_new/12633413-0-M.jpg' },
      { name: 'Supreme Guard Basmati Rice 5 KG', price: 2749, image: 'https://prodimages.metro-online.pk/products_images_new/12620461-0-M.jpg' },
    ],
    'flour-baking': [
      { name: 'Maida (White Flour) Per KG', price: 209, image: 'https://prodimages.metro-online.pk/products_images_new/12620282-0-M.jpg' },
      { name: 'Rafhan Corn Flour 275GM', price: 189, image: 'https://prodimages.metro-online.pk/products_images_new/12620371-0-M.jpg' },
      { name: 'Super Grain All Purpose Flour 1KG', price: 819, image: 'https://prodimages.metro-online.pk/products_images_new/12635936-0-M.jpg' },
    ],
    'pulses-lentils': [
      { name: 'Ok Daal Chana Whole 1KG', price: 289, image: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg' },
      { name: 'Ok Daal Masoor Washed Whole 1KG', price: 235, image: 'https://prodimages.metro-online.pk/products_images_new/12641896-0-M.jpg' },
      { name: 'Ok Daal Mong Washed Whole 1KG', price: 299, image: 'https://prodimages.metro-online.pk/Products/1708024972429.jpg' },
    ],
    'cooking-oil-ghee': [
      { name: 'Dalda Canola Oil 1L x 5', price: 3120, image: 'https://prodimages.metro-online.pk/products_images_new/12620212-0-M.jpg' },
      { name: 'Dalda Cooking Oil 1LTR', price: 619, image: 'https://prodimages.metro-online.pk/products_images_new/12620877-0-M.jpg' },
      { name: 'Ok Cooking Oil (North) 1L', price: 530, image: 'https://prodimages.metro-online.pk/products_images_new/12620931-0-M.jpg' },
      { name: 'Habib Cooking Oil 1L x 5', price: 2895, image: 'https://prodimages.metro-online.pk/Products/1689153286905.jpg' },
    ],
    'sugar-sweeteners': [
      { name: 'White Sugar per 500GM', price: 72, image: 'https://prodimages.metro-online.pk/products_images_new/12633510-0-M.jpg' },
      { name: 'Fine Life White Sugar 1KG', price: 165, image: 'https://prodimages.metro-online.pk/products_images_new/12620264-0-M.jpg' },
      { name: 'Fine Life White Sugar 2KG', price: 325, image: 'https://prodimages.metro-online.pk/products_images_new/12620079-0-M.jpg' },
    ],
    'spices-seasonings': [
      { name: 'National Biryani Masala 39GM', price: 149, image: 'https://prodimages.metro-online.pk/products_images_new/12620343-0-M.jpg' },
      { name: 'Shan Shahi Haleem Mix 300 GM', price: 349, image: 'https://prodimages.metro-online.pk/products_images_new/12621549-0-M.jpg' },
      { name: 'National Chaat Masala 100 GM', price: 179, image: 'https://prodimages.metro-online.pk/products_images_new/12620139-0-M.jpg' },
      { name: 'National Qorma Masala 43G', price: 149, image: 'https://prodimages.metro-online.pk/products_images_new/12620541-0-M.jpg' },
    ],
    'sauces-condiments': [
      { name: 'Shangrila Chinese Sauce Trio Pack 275ML', price: 449, image: 'https://prodimages.metro-online.pk/products_images_new/12620527-0-M.jpg' },
      { name: 'Salman Pizza Sauce 385GM', price: 455, image: 'https://prodimages.metro-online.pk/products_images_new/12633751-0-M.jpg' },
      { name: 'Shangrila Trio Pack 800 ML', price: 760, image: 'https://prodimages.metro-online.pk/products_images_new/12621245-0-M.jpg' },
      { name: 'Shangrila Worcestershire Sauce 300 ML', price: 189, image: 'https://prodimages.metro-online.pk/products_images_new/12639963-0-M.jpg' },
    ],
    'pasta-noodles': [
      { name: 'Crispo Macaroni Twist 400 GM', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12621455-0-M.jpg' },
      { name: 'Crispo Spaghetti 500 GM', price: 255, image: 'https://prodimages.metro-online.pk/products_images_new/12620383-0-M.jpg' },
      { name: 'Arbella Fetuccine Pasta 500GM', price: 445, image: 'https://prodimages.metro-online.pk/products_images_new/12625811-0-M.jpg' },
      { name: 'Crispo Macaroni Riggi 400 GM', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12621258-0-M.jpg' },
    ],
    'canned-packaged-food': [
      { name: 'Mitchells Chick Peas 800GM', price: 679, image: 'https://prodimages.metro-online.pk/products_images_new/12625770-0-M.jpg' },
      { name: 'Dewdrop Sweet Corn 425GM', price: 280, image: 'https://prodimages.metro-online.pk/products_images_new/12624667-0-M.jpg' },
      { name: 'Delmonte Kernel Corn Whole 410 GM', price: 669, image: 'https://prodimages.metro-online.pk/products_images_new/12622904-0-M.jpg' },
      { name: 'American Garden Whole Kernel Sweet Corn 340GM', price: 635, image: 'https://prodimages.metro-online.pk/products_images_new/12639773-0-M.jpg' },
    ],
    'breakfast-spreads': [
      { name: 'Qarshi Jam-e-Shireen 800ML', price: 509, image: 'https://prodimages.metro-online.pk/products_images_new/12637641-0-M.jpg' },
      { name: 'Shezan Jam Strawberry 440GM', price: 295, image: 'https://prodimages.metro-online.pk/products_images_new/12621307-0-M.jpg' },
      { name: 'National Jam Mango 440 GM', price: 339, image: 'https://prodimages.metro-online.pk/products_images_new/12620840-0-M.jpg' },
    ],
    'baking-essentials': [
      { name: 'Bakea Baking Soda 100g', price: 99, image: 'https://prodimages.metro-online.pk/products_images_new/12639917-0-M.jpg' },
      { name: 'Bakea Baking Powder 100g', price: 139, image: 'https://prodimages.metro-online.pk/products_images_new/12639916-0-M.jpg' },
      { name: 'Rossmoor Baking Powder 100 GM', price: 159, image: 'https://prodimages.metro-online.pk/products_images_new/12621073-0-M.jpg' },
    ],
  },

  'dairy-eggs': {
    'milk': [
      { name: 'Dairy Pure Milk 1000ML', price: 280, image: 'https://prodimages.metro-online.pk/products_images_new/12620421-0-M.jpg' },
      { name: 'Day Fresh Flavored Milk Chocolate 225 ML', price: 105, image: 'https://prodimages.metro-online.pk/products_images_new/12625727-0-M.jpg' },
      { name: 'Olpers UHT Milk 1.5L', price: 535, image: 'https://prodimages.metro-online.pk/Products/1713870386761.jpg' },
      { name: 'Dairy Pure Milk 250ML', price: 70, image: 'https://prodimages.metro-online.pk/products_images_new/12622516-0-M.jpg' },
    ],
    'yogurt-cream': [
      { name: "Nestle Sweet Tasty Yogurt 220GM", price: 170, image: 'https://prodimages.metro-online.pk/Products/194908.png' },
      { name: "Adam's Plain Yogurt 400G", price: 250, image: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
      { name: 'Prema Yogurt Pouch Value Pack 500GM', price: 220, image: 'https://prodimages.metro-online.pk/products_images_new/12636484-0-M.jpg' },
      { name: 'Prema Yogurt Plain 400GM', price: 255, image: 'https://prodimages.metro-online.pk/products_images_new/12621665-0-M.jpg' },
    ],
    'butter-cheese': [
      { name: 'Happy Cow Cheese Slices Cheddar 200 GM', price: 1385, image: 'https://prodimages.metro-online.pk/products_images_new/12620958-0-M.jpg' },
      { name: 'Adams Cheese Cheddar Block 200 GM', price: 655, image: 'https://prodimages.metro-online.pk/products_images_new/12621056-0-M.jpg' },
      { name: 'Adams Cheese Pizza 200 GM', price: 725, image: 'https://prodimages.metro-online.pk/products_images_new/12621460-0-M.jpg' },
    ],
    'eggs': [
      { name: 'Ok Eggs White - North x 30', price: 915, image: 'https://prodimages.metro-online.pk/products_images_new/12620325-0-M.jpg' },
      { name: 'Wahdat Protein White Eggs 12', price: 396, image: 'https://prodimages.metro-online.pk/products_images_new/12620543-0-M.jpg' },
      { name: 'Menu Eggs 12', price: 396, image: 'https://prodimages.metro-online.pk/products_images_new/12625075-0-M.jpg' },
    ],
    'dairy-alternatives': [
      { name: 'V.Natural Soy Milk Chocolate 300ml', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1281553-1.jpg' },
      { name: 'V.Natural Soy Milk Vanilla 300ml', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1281549-1.jpg' },
      { name: 'V.Natural Soy Milk Banana 300ml', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1281551-1.jpg' },
    ],
  },

  bakery: {
    bread: [
      { name: 'Dawn Bread Bran Standard 400 GM', price: 180, image: 'https://prodimages.metro-online.pk/products_images_new/12629648-0-M.jpg' },
      { name: 'Metro Chef Plain Bread Large', price: 299, image: 'https://prodimages.metro-online.pk/products_images_new/12620001-0-M.jpg' },
      { name: 'Dawn Wheat Bread Large 775 GM', price: 240, image: 'https://prodimages.metro-online.pk/products_images_new/12629647-0-M.jpg' },
      { name: 'Fine Life Plain Bread Small', price: 149, image: 'https://prodimages.metro-online.pk/products_images_new/12620057-0-M.jpg' },
    ],
    'cakes-pastries': [
      { name: 'Fine Life Plain Cake Rusk 250GM', price: 479, image: 'https://prodimages.metro-online.pk/products_images_new/12620215-0-M.jpg' },
      { name: 'Peek Freans Smile Donut Cake Strawberry', price: 355, image: 'https://prodimages.metro-online.pk/products_images_new/12640615-0-M.jpg' },
      { name: 'Puff Pastry 400g', price: 300, image: 'https://prodimages.metro-online.pk/products_images_new/12641509-0-M.jpg' },
    ],
    'biscuits-cookies': [
      { name: 'Bisconni Daydream Biscuits', price: 295, image: 'https://prodimages.metro-online.pk/Products/1714806828608.jpg' },
      { name: 'LU Candi Original Snack Pack', price: 464, image: 'https://prodimages.metro-online.pk/Products/1713522227906.jpg' },
      { name: 'LU Wheatable High Fibre Family Pack', price: 98, image: 'https://prodimages.metro-online.pk/Products/1692944939700.jpg' },
      { name: 'Innovative Choc n Chip Biscuits Ticky Pack Box', price: 236, image: 'https://prodimages.metro-online.pk/products_images_new/12642652-0-M.jpg' },
    ],
    'donuts-muffins': [
      { name: 'Fine Life Chocolate Muffin Pack of 6', price: 699, image: 'https://prodimages.metro-online.pk/Products/1759493297295.jpg' },
      { name: 'Fine Life Assorted Muffin Pack of 6', price: 699, image: 'https://prodimages.metro-online.pk/products_images_new/12620473-0-M.jpg' },
      { name: 'Peek Freans Smile Chocolate Donut', price: 363, image: 'https://prodimages.metro-online.pk/products_images_new/12639359-0-M.jpg' },
      { name: 'Fine Life Chocolate Chip Muffin Pack of 6', price: 699, image: 'https://prodimages.metro-online.pk/Products/1759493361024.jpg' },
    ],
  },

  'frozen-foods': {
    'frozen-vegetables': [
      { name: 'Opa! Peas 1KG', price: 719, image: 'https://prodimages.metro-online.pk/products_images_new/12640611-0-M.jpg' },
      { name: 'OPA Peas 500GM', price: 375, image: 'https://prodimages.metro-online.pk/products_images_new/12638304-0-M.jpg' },
      { name: 'Metro Chef Peas 1KG', price: 845, image: 'https://prodimages.metro-online.pk/products_images_new/12633635-0-M.jpg' },
    ],
    'frozen-snacks': [
      { name: 'PK Chicken Samosa 24 Pieces', price: 995, image: 'https://prodimages.metro-online.pk/Products/1739876150812.jpg' },
      { name: 'Menu Chicken Samosa PP 1000GM', price: 1485, image: 'https://prodimages.metro-online.pk/products_images_new/12640923-0-M.jpg' },
      { name: 'Dawn Chicken Samosa 480gm', price: 995, image: 'https://prodimages.metro-online.pk/products_images_new/12635260-0-M.jpg' },
      { name: 'Dawn Aloo Samosa 480gm', price: 660, image: 'https://prodimages.metro-online.pk/products_images_new/12635261-0-M.jpg' },
    ],
    'nuggets-fries': [
      { name: 'Menu Nuggets Polypack 1KG', price: 699, image: 'https://prodimages.metro-online.pk/products_images_new/12624766-0-M.jpg' },
      { name: 'Metro Chef Chicken Nuggets 1KG', price: 890, image: 'https://prodimages.metro-online.pk/products_images_new/12624382-0-M.jpg' },
      { name: 'Mack Frozen Fries 6*6MM 2.5Kg', price: 1450, image: 'https://prodimages.metro-online.pk/Products/1690788982587.jpg' },
      { name: 'Mack Fries 9*9 MM 2.5Kg', price: 1450, image: 'https://prodimages.metro-online.pk/Products/1690789002168.jpg' },
    ],
    'frozen-meals': [
      { name: "K&N's Wings 1 KG", price: 970, image: 'https://prodimages.metro-online.pk/products_images_new/12624515-0-M.jpg' },
      { name: 'Combo Wings 850GM', price: 1295, image: 'https://prodimages.metro-online.pk/products_images_new/12623682-0-M.jpg' },
    ],
    'ice-cream': [
      { name: 'Hico Ice Cream Kulfa 1.5LTR', price: 1245, image: 'https://prodimages.metro-online.pk/Products/1701761657714.jpg' },
      { name: 'Hico Ice Cream Vanilla 1.5LTR', price: 1165, image: 'https://prodimages.metro-online.pk/Products/1702548043706.jpg' },
      { name: 'Walls Magnum Classic Ice Cream', price: 299, image: 'https://prodimages.metro-online.pk/Products/1726811568315.jpg' },
      { name: 'Walls Magnum Almond Ice Cream', price: 299, image: 'https://prodimages.metro-online.pk/Products/1726811875176.jpg' },
    ],
  },

  beverages: {
    coffee: [
      { name: 'Nescafe Classic Instant Coffee 50GM', price: 1100, image: 'https://prodimages.metro-online.pk/Products/114779.png' },
      { name: 'Nescafe Classic Instant Coffee 100GM', price: 2090, image: 'https://prodimages.metro-online.pk/Products/114781.png' },
      { name: 'Nescafe Coffee Jar 200GM', price: 3785, image: 'https://prodimages.metro-online.pk/Products/1769577907818.jpg' },
      { name: 'Klassno Coffee Original 3 In 1 Box 20 Sachets', price: 1376, image: 'https://prodimages.metro-online.pk/Products/1731059094204.jpg' },
    ],
    'matcha-green-tea': [
      { name: 'Tapal Green Tea Lemon Teabags 30pcs', price: 278, image: 'https://prodimages.metro-online.pk/products_images_new/12621048-0-M.jpg' },
    ],
    tea: [
      { name: 'Tapal Danedar Black Tea 900GM', price: 1813, image: 'https://prodimages.metro-online.pk/products_images_new/12631638-0-M.jpg' },
      { name: 'Tapal Danedar Black Tea Leaves Teabag 25 PCS', price: 246, image: 'https://prodimages.metro-online.pk/products_images_new/12622102-0-M.jpg' },
      { name: 'Lipton Yellow Label Black Tea 25 Teabags', price: 295, image: 'https://prodimages.metro-online.pk/Products/1763636853561.jpg' },
      { name: 'Lipton Yellow Label Black Tea 50 Tea Bags', price: 590, image: 'https://prodimages.metro-online.pk/Products/1763636938013.jpg' },
    ],
    juices: [
      { name: 'Nestle Nesfruta Mango Juice 200ML', price: 49, image: 'https://prodimages.metro-online.pk/Products/198781.png' },
      { name: 'Nestle Nesfruta Juice Mango 1 Ltr', price: 243, image: 'https://prodimages.metro-online.pk/Products/157192.png' },
      { name: 'Shezan Juice Lychee 300ML', price: 119, image: 'https://prodimages.metro-online.pk/products_images_new/12622640-0-M.jpg' },
      { name: 'Nestle Fruita Vital Pure Orange Juice 1L', price: 509, image: 'https://prodimages.metro-online.pk/Products/290769.png' },
    ],
    'soft-drinks': [
      { name: 'Coca Cola Zero 500ML', price: 89, image: 'https://prodimages.metro-online.pk/products_images_new/12640723-0-M.jpg' },
      { name: 'Coca Cola Can 250 ML', price: 99, image: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
      { name: 'Coca Cola Zero Sugar 1.5 Litre', price: 179, image: 'https://prodimages.metro-online.pk/products_images_new/12631663-0-M.jpg' },
      { name: 'Coca Cola Zero Sugar 500ML X 12', price: 1020, image: 'https://prodimages.metro-online.pk/Products/1707742054806.jpg' },
    ],
    'mineral-water': [
      { name: 'Aquafina Mineral Water 1.5L x6', price: 459, image: 'https://prodimages.metro-online.pk/products_images_new/12624203-0-M.jpg' },
      { name: 'Aquafina Mineral Water 500 ML X 12', price: 560, image: 'https://prodimages.metro-online.pk/products_images_new/12624202-0-M.jpg' },
    ],
    'energy-drinks': [
      { name: 'Redbull Stimulant Drink 250ML x 4', price: 1930, image: 'https://prodimages.metro-online.pk/Misc/1685517456068.jpg' },
      { name: 'Redbull Stimulant Drink 250ML', price: 485, image: 'https://prodimages.metro-online.pk/products_images_new/12620402-0-M.jpg' },
    ],
    'hot-chocolate': [
      { name: 'Milo All in One 25G', price: 76, image: 'https://prodimages.metro-online.pk/Products/1711695366167.jpg' },
      { name: 'Milo Pet Bottle 220ml', price: 155, image: 'https://prodimages.metro-online.pk/products_images_new/12641607-0-M.jpg' },
      { name: 'Nestle Milo Activ-Go Powder 500GM', price: 1549, image: 'https://prodimages.metro-online.pk/Products/307686.png' },
    ],
    'instant-drinks': [
      { name: 'Tang Mango 375GM', price: 350, image: 'https://prodimages.metro-online.pk/products_images_new/12620290-0-M.jpg' },
      { name: 'Tang Mango 750GM', price: 815, image: 'https://prodimages.metro-online.pk/products_images_new/12622265-0-M.jpg' },
      { name: 'Tang Lemon Pepper 375GM', price: 350, image: 'https://prodimages.metro-online.pk/products_images_new/12620309-0-M.jpg' },
      { name: 'Tang Pineapple 375GM', price: 350, image: 'https://prodimages.metro-online.pk/products_images_new/12620202-0-M.jpg' },
    ],
    'cold-beverages': [
      { name: 'Pepsi 2.25L x6', price: 1438, image: 'https://prodimages.metro-online.pk/products_images_new/12622932-0-M.jpg' },
      { name: 'Pepsi 500 ML x12', price: 1031, image: 'https://prodimages.metro-online.pk/products_images_new/12622264-0-M.jpg' },
    ],
  },

  'snacks-confectionery': {
    'chips-crisps': [
      { name: 'Cheetos Ketchup 28GM', price: 19, image: 'https://prodimages.metro-online.pk/products_images_new/12620823-0-M.jpg' },
      { name: 'Lays Wavy BBQ 45GM', price: 65, image: 'https://prodimages.metro-online.pk/products_images_new/12620173-0-M.jpg' },
      { name: 'Lays Salt 30GM', price: 46, image: 'https://prodimages.metro-online.pk/Products/1730979032328.jpg' },
      { name: 'Lays French Cheese 30GM', price: 46, image: 'https://prodimages.metro-online.pk/Products/1730979479930.jpg' },
    ],
    chocolates: [
      { name: 'Bubbly 40G', price: 246, image: 'https://prodimages.metro-online.pk/products_images_new/12629439-0-M.jpg' },
      { name: 'Cadbury Dairy Milk Bite Size Chocolate Pouch 144GM', price: 786, image: 'https://prodimages.metro-online.pk/products_images_new/12629441-0-M.jpg' },
    ],
    'candies-sweets': [
      { name: 'Hilal Hajmola Candy 25 PCS', price: 86, image: 'https://prodimages.metro-online.pk/products_images_new/12628966-0-M.jpg' },
      { name: 'Hilal Hajmola Candy Box', price: 172, image: 'https://prodimages.metro-online.pk/products_images_new/12632959-0-M.jpg' },
      { name: 'Yums Sour Candy X18', price: 236, image: 'https://prodimages.metro-online.pk/products_images_new/12640742-0-M.jpg' },
      { name: 'Candyland Chilli Milli Jelly Box', price: 236, image: 'https://prodimages.metro-online.pk/products_images_new/12635163-0-M.jpg' },
    ],
    popcorn: [
      { name: 'KernelPops Cheese Popcorn 3in1 80GM', price: 486, image: 'https://prodimages.metro-online.pk/products_images_new/12622036-0-M.jpg' },
      { name: 'KernelPop Butter Popcorn 3in1 80GM', price: 486, image: 'https://prodimages.metro-online.pk/products_images_new/12621291-0-M.jpg' },
      { name: 'KernelPop Natural Popcorn 80GM', price: 108, image: 'https://prodimages.metro-online.pk/products_images_new/12632499-0-M.jpg' },
      { name: 'KernelPop 12 in 1 Cheese 90gm', price: 170, image: 'https://prodimages.metro-online.pk/products_images_new/12622252-0-M.jpg' },
    ],
    'nuts-dry-fruits': [
      { name: 'Fine Life Almonds American 1KG', price: 4955, image: 'https://prodimages.metro-online.pk/products_images_new/12623920-0-M.jpg' },
      { name: 'Fine Life Almonds American 250GM', price: 1297, image: 'https://prodimages.metro-online.pk/products_images_new/12623143-0-M.jpg' },
      { name: 'Almonds American 250GM', price: 1328, image: 'https://prodimages.metro-online.pk/products_images_new/12623371-0-M.jpg' },
      { name: 'Fine Life American Roasted Almonds 500GM', price: 2831, image: 'https://prodimages.metro-online.pk/products_images_new/12623352-0-M.jpg' },
    ],
    'snack-bars': [
      { name: 'Reload Honey Cardamom & Almond Granola Bar 40g', price: 225, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1292251-1.jpg' },
      { name: 'Reload Cranberry & Almond Granola Bar 40g', price: 225, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1224393-rpl-1.jpg' },
      { name: 'Reload Salted Caramel & Almond Granola Bar 40g', price: 225, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1237185-rpl-1.jpg' },
    ],
    crackers: [
      { name: 'Fish Cracker 80 GM', price: 125, image: 'https://prodimages.metro-online.pk/products_images_new/12625569-0-M.jpg' },
      { name: 'Ok Chana Mix Nimko 500GM', price: 525, image: 'https://prodimages.metro-online.pk/products_images_new/12622718-0-M.jpg' },
      { name: 'Ok Lahori Super Nimko 1KG', price: 1022, image: 'https://prodimages.metro-online.pk/products_images_new/12621448-0-M.jpg' },
      { name: 'Mong Papad 100 GM', price: 155, image: 'https://prodimages.metro-online.pk/products_images_new/12622064-0-M.jpg' },
    ],
  },

  'beauty-personal-care': {
    skincare: [
      { name: 'Ponds Face Wash Bright Beauty 100 GM', price: 510, image: 'https://prodimages.metro-online.pk/products_images_new/12620270-0-M.jpg' },
      { name: 'Ponds Pure Detox Face Wash 100GM', price: 510, image: 'https://prodimages.metro-online.pk/products_images_new/12621197-0-M.jpg' },
      { name: 'Ponds Lotion Triple Vitamin 200ML', price: 637, image: 'https://prodimages.metro-online.pk/products_images_new/12620518-0-M.jpg' },
      { name: 'Ponds Face Wash Pure White 50GM', price: 299, image: 'https://prodimages.metro-online.pk/products_images_new/12634140-0-M.jpg' },
    ],
    haircare: [
      { name: 'Sunsilk Shampoo Hairfall 680 ML', price: 1375, image: 'https://prodimages.metro-online.pk/products_images_new/12620486-0-M.jpg' },
      { name: 'Dove Shampoo Intense Repair 700ML', price: 1620, image: 'https://prodimages.metro-online.pk/products_images_new/12621819-0-M.jpg' },
      { name: 'Sunsilk Shampoo Thick and Long 680ML', price: 1375, image: 'https://prodimages.metro-online.pk/products_images_new/12622162-0-M.jpg' },
      { name: 'Sunsilk Shampoo Thick and Long 185ML', price: 490, image: 'https://prodimages.metro-online.pk/products_images_new/12621994-0-M.jpg' },
    ],
    'body-care': [
      { name: 'Fair & Lovely Lotion 100ML', price: 325, image: 'https://prodimages.metro-online.pk/products_images_new/12639982-0-M.jpg' },
      { name: 'Nivea Body Lotion Sensual Musk 400ML', price: 1845, image: 'https://prodimages.metro-online.pk/products_images_new/12635430-0-M.jpg' },
      { name: 'Nivea Body Lotion Express Hydration 250ML', price: 1525, image: 'https://prodimages.metro-online.pk/products_images_new/12635306-0-M.jpg' },
    ],
    'bath-hygiene': [
      { name: 'Capri Soap Green 120GM', price: 145, image: 'https://prodimages.metro-online.pk/products_images_new/12621553-0-M.jpg' },
      { name: 'Capri Soap Blue 120GM', price: 145, image: 'https://prodimages.metro-online.pk/products_images_new/12621153-0-M.jpg' },
      { name: 'Capri Soap White 150GM', price: 165, image: 'https://prodimages.metro-online.pk/products_images_new/12624379-0-M.jpg' },
      { name: 'Lux Soap Velvet Touch 50GM', price: 70, image: 'https://prodimages.metro-online.pk/Products/1717481144317.jpg' },
    ],
    'oral-care': [
      { name: 'Maxfresh ND 75G Blue', price: 225, image: 'https://prodimages.metro-online.pk/products_images_new/12620810-0-M.jpg' },
      { name: 'Colgate Toothpaste Regular 150GM', price: 344, image: 'https://prodimages.metro-online.pk/products_images_new/12632278-0-M.jpg' },
      { name: 'Colgate Herbal 200G', price: 410, image: 'https://prodimages.metro-online.pk/products_images_new/12620488-0-M.jpg' },
      { name: 'Colgate GRF 100G', price: 236, image: 'https://prodimages.metro-online.pk/products_images_new/12620960-0-M.jpg' },
    ],
    'makeup-cosmetics': [
      { name: 'Golden Rose Longstay Liquid Matte Lipstick 18', price: 2250, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/1/1182008-1.jpg' },
      { name: 'SJ Kimocco Unicorn Topper Lipstick Ferozi', price: 396, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1377856-1.webp' },
      { name: 'Luscious Icon Blurred Matte Lipstick 10 Cosmic Pop', price: 1820, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1375306-1.webp' },
      { name: 'Maybelline New York Lifter Glaze Oil Balm 005 Peach Quench', price: 2499, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/p/e/peach-quench.jpg' },
    ],
    'nail-care': [
      { name: 'Rimmel Super Gel Nail Polish 052 Blue Base 12ml', price: 803, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373648-1.webp' },
      { name: 'Rivaj UK Fashion Fit Nail Color 45', price: 207, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1364361-1.jpg' },
      { name: 'Flormar Maxi Brush Nail Enamel 412 Sea Foam 11ml', price: 524, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1361086-1.jpg' },
      { name: 'Sweet Face Quick Dry Nail Polish 819 9ml', price: 240, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1357049-1.jpg' },
    ],
    'fragrances-deodorants': [
      { name: 'Nivea Roll-on Deodorant Cool Kick 50ML', price: 1475, image: 'https://prodimages.metro-online.pk/products_images_new/12624830-0-M.jpg' },
      { name: 'Krone Noir Deodorant 120ML', price: 640, image: 'https://prodimages.metro-online.pk/Products/1708671376120.jpg' },
      { name: 'Hemani Deodorant Cricket', price: 390, image: 'https://prodimages.metro-online.pk/Products/1719483514582.jpg' },
    ],
    'feminine-care': [
      { name: 'Butterfly Ultra Thin Economy Sanitary Pads Extra Large', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12639862-0-M.jpg' },
      { name: 'Butterfly Ultra Thin Cottony Sanitary Pads Large', price: 299, image: 'https://prodimages.metro-online.pk/products_images_new/12639857-0-M.jpg' },
      { name: 'Butterfly Maxi Cotton XL', price: 290, image: 'https://prodimages.metro-online.pk/products_images_new/12639852-0-M.jpg' },
      { name: 'Butterfly Ultra Thin Cottony Sanitary Pads Extra Long 10Pcs', price: 375, image: 'https://prodimages.metro-online.pk/products_images_new/12639858-0-M.jpg' },
    ],
    'mens-grooming': [
      { name: 'BIC Metal Disposable Razor For Men, 5-Pack', price: 575, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1374721-1.webp' },
      { name: 'Nivea Men Hydro Care 3X Care Effect Shaving Gel 200ml', price: 1800, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1372041-1.webp' },
      { name: 'Gillette Mach3 Turbo 3D Razor 1 + 1 Cartridge', price: 3300, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373775-1.webp' },
      { name: 'Nivea Men Sensitive Instant Comfort Shaving Cream 100ml', price: 1400, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1365982-1.jpg' },
    ],
  },

  'household-cleaning': {
    'laundry-care': [
      { name: 'Breeo Detergent Powder 500GM', price: 285, image: 'https://prodimages.metro-online.pk/products_images_new/12639662-0-M.jpg' },
      { name: 'Express Power Detergent Powder 1KG', price: 509, image: 'https://prodimages.metro-online.pk/products_images_new/12625531-0-M.jpg' },
      { name: 'Sufi Super Detergent Powder 1000GM', price: 585, image: 'https://prodimages.metro-online.pk/Products/1713782624009.jpg' },
      { name: 'Surf Excel Washing Detergent 180GM', price: 98, image: 'https://prodimages.metro-online.pk/Products/1711100509780.jpg' },
    ],
    dishwashing: [
      { name: 'Vim Lemon Dishwash 750 ML', price: 540, image: 'https://prodimages.metro-online.pk/products_images_new/12624740-0-M.jpg' },
      { name: 'Max Dishwash Liquid 275ML', price: 175, image: 'https://prodimages.metro-online.pk/products_images_new/12621625-0-M.jpg' },
      { name: 'Vim Liquid Lemon Dishwash 500 ML', price: 440, image: 'https://prodimages.metro-online.pk/products_images_new/12620732-0-M.jpg' },
      { name: 'Max Lemon Dishwash Pouch 790 GM', price: 175, image: 'https://prodimages.metro-online.pk/products_images_new/12620328-0-M.jpg' },
    ],
    'floor-surface-cleaners': [
      { name: 'Fine Life Phenyle Perfumed 2.75L', price: 249, image: 'https://prodimages.metro-online.pk/Products/1714739489832.jpg' },
      { name: 'Finis Diluted Phenyl 2.75L', price: 450, image: 'https://prodimages.metro-online.pk/products_images_new/12620226-0-M.jpg' },
    ],
    'bathroom-toilet-cleaners': [
      { name: 'Harpic Power Plus Toilet Cleaner Original 750ML', price: 935, image: 'https://prodimages.metro-online.pk/products_images_new/12626668-0-M.jpg' },
      { name: 'Harpic Toilet Bowl Cleaner Original 450ML', price: 490, image: 'https://prodimages.metro-online.pk/products_images_new/12620152-0-M.jpg' },
      { name: 'Harpic Toilet Bowl Cleaner Original 1L', price: 1176, image: 'https://prodimages.metro-online.pk/products_images_new/12640035-0-M.jpg' },
      { name: 'Harpic Toilet Bowl Cleaner Lavender 900ML', price: 1180, image: 'https://prodimages.metro-online.pk/products_images_new/12638455-0-M.jpg' },
    ],
    'tissue-paper-products': [
      { name: 'Ok Facial Tissue 150Pcs', price: 220, image: 'https://prodimages.metro-online.pk/Products/1706265682999.jpg' },
      { name: 'Rose Petal Pop Up Tissue', price: 264, image: 'https://prodimages.metro-online.pk/products_images_new/12624885-0-M.jpg' },
      { name: 'Ok Party Tissue Pink 500Pcs', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12623753-0-M.jpg' },
      { name: 'Tulip Party Pack Pink 300', price: 185, image: 'https://prodimages.metro-online.pk/Products/1705561007598.jpg' },
    ],
    'cleaning-tools': [
      { name: 'Kentucky Mop 450G', price: 2199, image: 'https://prodimages.metro-online.pk/Products/325719.jpg' },
      { name: 'Refill Mop Fibre Spontex Flat x1', price: 2099, image: 'https://prodimages.metro-online.pk/products_images_new/12639417-0-M.jpg' },
      { name: 'Mop Set Microfiber', price: 4099, image: 'https://prodimages.metro-online.pk/products_images_new/12639415-0-M.jpg' },
    ],
    'garbage-bags': [
      { name: 'Tid Eaz Garbage Bags No. 28 Medium 24x30 Inches', price: 750, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1241362-1.jpg' },
      { name: 'Wipes Trash Bags Medium 20x30 50L 30-Pack', price: 375, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/1/1144528-1_1.jpg' },
      { name: 'Wipes Trash Bags Large 24x36 Inches 20-Pack', price: 375, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/0/1038546-1_1.jpg' },
    ],
    'air-fresheners': [
      { name: 'Air Way Oud Spray Refill Air Freshener 250ml', price: 875, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365937-1.jpg' },
      { name: 'Air Way Blue De World Spray Refill Air Freshener 250ml', price: 875, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365936-1.jpg' },
      { name: 'Air Way VIP Spray Refill Air Freshener 250ml', price: 875, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365940-1.jpg' },
    ],
  },

  'baby-care': {
    'baby-food': [
      { name: 'Nestle Cerelac Rice 175 GM', price: 469, image: 'https://prodimages.metro-online.pk/Products/154583.jpg' },
      { name: 'Nestle Cerelac Apple, Strawberry and Pear 175 GM', price: 560, image: 'https://prodimages.metro-online.pk/Products/154575.jpg' },
      { name: 'Nestle Cerelac Wheat 175 GM', price: 469, image: 'https://prodimages.metro-online.pk/Products/154579.jpg' },
      { name: 'Nestle Cerelac Wheat 350GM', price: 899, image: 'https://prodimages.metro-online.pk/Products/154577.jpg' },
    ],
    diapers: [
      { name: 'Molfix Jumbo Pack S4', price: 2775, image: 'https://prodimages.metro-online.pk/products_images_new/12632446-0-M.jpg' },
      { name: 'Molfix Jumbo Pack S6 38 Pieces', price: 2775, image: 'https://prodimages.metro-online.pk/Products/1728377226683.jpg' },
      { name: 'Molfix Diaper S5 Megapack', price: 3795, image: 'https://prodimages.metro-online.pk/Products/1730197738022.jpg' },
      { name: 'Fine Life Diaper S4 64Pcs + Cotton Wool Free', price: 1850, image: 'https://prodimages.metro-online.pk/Products/1759493677001.jpg' },
    ],
    'baby-wipes': [
      { name: 'Ok Multi-Purpose Wipes 80Pcs', price: 259, image: 'https://prodimages.metro-online.pk/products_images_new/12627732-0-M.jpg' },
      { name: 'Nexton Baby Wipes Mild 64Pcs', price: 590, image: 'https://prodimages.metro-online.pk/Products/333254.webp' },
      { name: 'Mothercare Shea Butter Wipes 80s', price: 365, image: 'https://prodimages.metro-online.pk/Products/341717.jpeg' },
    ],
    'baby-skincare': [
      { name: 'Nexton Baby Powder 100Gm', price: 320, image: 'https://prodimages.metro-online.pk/Products/1714393339395.jpg' },
      { name: 'Nexton Baby Rash Powder 200G', price: 520, image: 'https://prodimages.metro-online.pk/Products/1714393553752.jpg' },
      { name: 'Nexton Baby Lotion 250Ml', price: 885, image: 'https://prodimages.metro-online.pk/Products/1731933179068.jpg' },
      { name: 'Nexton Baby Oil 125Ml', price: 615, image: 'https://prodimages.metro-online.pk/Products/1714385475201.jpg' },
    ],
    'baby-bath-products': [
      { name: 'Nexton Baby Soap 100GM', price: 295, image: 'https://prodimages.metro-online.pk/Products/1693994725124.jpg' },
      { name: 'Nexton Baby Shampoo 250ML', price: 785, image: 'https://prodimages.metro-online.pk/Products/1732600300548.jpg' },
    ],
    'baby-accessories': [
      { name: 'Camera New-Safe Decorated Feeding Bottle 250ml Red', price: 625, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/1/1177738-1.webp' },
      { name: 'Camera New-Safe Decorated Feeding Bottle 250ml Blue', price: 625, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/1/1159502-1.webp' },
      { name: 'Baby World Contra Colic Wide Neck Feeding Bottle 240ml Pink', price: 1100, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1307488-1.jpg' },
    ],
  },

  'home-kitchen': {
    'kitchen-utensils': [
      { name: 'Rice Strainer', price: 629, image: 'https://prodimages.metro-online.pk/products_images_new/12629276-0-M.jpg' },
      { name: 'Import Quality Salad Bowl Stainless Steel 8"', price: 251, image: 'https://prodimages.metro-online.pk/products_images_new/12629255-0-M.jpg' },
      { name: 'Import Quality Bowl Stainless Steel 5.5"', price: 209, image: 'https://prodimages.metro-online.pk/products_images_new/12629270-0-M.jpg' },
    ],
    cookware: [
      { name: 'Majestic Non-Stick Fry Pan 26 cm (2 mm)', price: 2615, image: 'https://prodimages.metro-online.pk/Products/1728373583463.jpg' },
      { name: 'Non-Stick Fry Pan 26CM', price: 3399, image: 'https://prodimages.metro-online.pk/products_images_new/12634437-0-M.jpg' },
      { name: 'Non-Stick Fry Pan 22CM', price: 2635, image: 'https://prodimages.metro-online.pk/products_images_new/12634436-0-M.jpg' },
      { name: 'Domestic Non Stick Egg Pan 12CM', price: 1114, image: 'https://prodimages.metro-online.pk/Products/1738241228453.jpg' },
    ],
    'crockery-tableware': [
      { name: 'Import Quality Dinner Plate Stainless Steel 8" (23G)', price: 251, image: 'https://prodimages.metro-online.pk/products_images_new/12629254-0-M.jpg' },
      { name: 'Import Quality Dinner Plate Stainless Steel 7" (23G)', price: 209, image: 'https://prodimages.metro-online.pk/products_images_new/12629245-0-M.jpg' },
      { name: 'Melamine Tray Flower X Large', price: 1449, image: 'https://prodimages.metro-online.pk/products_images_new/12629346-0-M.jpg' },
    ],
    'food-storage': [
      { name: 'Appollo Crisper Food Container Plastic (Orange) Small (3 Pcs)', price: 649, image: 'https://prodimages.metro-online.pk/products_images_new/12629236-0-M.jpg' },
      { name: 'Metro Pro Aluminium Container with Lid Large', price: 399, image: 'https://prodimages.metro-online.pk/products_images_new/12623867-0-M.jpg' },
      { name: 'Import Quality Center Lock Jar (Rose)', price: 429, image: 'https://prodimages.metro-online.pk/products_images_new/12629221-0-M.jpg' },
    ],
    'kitchen-accessories': [
      { name: 'Rice Strainer', price: 629, image: 'https://prodimages.metro-online.pk/products_images_new/12629276-0-M.jpg' },
      { name: 'Melamine Tray Flower X Large', price: 1449, image: 'https://prodimages.metro-online.pk/products_images_new/12629346-0-M.jpg' },
    ],
    'home-essentials': [
      { name: 'Broom With Handle Spontex X1', price: 1332, image: 'https://prodimages.metro-online.pk/Products/1706168033707.jpg' },
      { name: 'Philips Iron Steam GC 1740 2000W', price: 9590, image: 'https://prodimages.metro-online.pk/Products/320886.jpg' },
    ],
    'cleaning-accessories': [
      { name: 'Max Scrub Scouring Pad with Sponge 3 in1 Large', price: 290, image: 'https://prodimages.metro-online.pk/products_images_new/12639155-0-M.jpg' },
      { name: 'Max Scrub Nail Saver Sponge (Single)', price: 122, image: 'https://prodimages.metro-online.pk/Products/1722599942822.jpg' },
      { name: 'Max Scrub Scouring Pad With Sponge Regular', price: 76, image: 'https://prodimages.metro-online.pk/products_images_new/12639159-0-M.jpg' },
    ],
  },

  'stationery-school-supplies': {
    'notebooks-diaries': [
      { name: 'Deli Sticky Notes 3x2 Inches Yellow', price: 140, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1304270-1.jpg' },
      { name: 'D Diary Fairy Theme Butterfly', price: 1295, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/0/1028234-1.jpg' },
    ],
    'pens-pencils': [
      { name: 'Piano Crystal Ballpoint Pen Blue 10', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12628238-0-M.jpg' },
      { name: 'Piano Crystal Ballpoint Pen Black 10', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12628237-0-M.jpg' },
      { name: 'Piano Ballpoint Pen Blue 10', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12628241-0-M.jpg' },
      { name: 'Piano Ballpoint Pen Black 10', price: 199, image: 'https://prodimages.metro-online.pk/products_images_new/12628240-0-M.jpg' },
    ],
    'art-craft-supplies': [
      { name: 'Dollar My Pencil Metallic Body Colours 12-Pack', price: 220, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374677-1.webp' },
      { name: 'Dollar My Pencil With Eraser Assorted Colors 12-Pack', price: 235, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1289208-1.jpg' },
    ],
    'office-supplies': [
      { name: 'Deli Lineum Gel Bullet Tip Pen 0.7mm Black', price: 65, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1355140-1.jpg' },
      { name: 'Deli Lineum Gel Bullet Tip Pen 0.7mm Blue', price: 65, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1355139-1.jpg' },
      { name: 'Dollar Correction Pen', price: 50, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1346389-1.jpg' },
    ],
    'school-essentials': [
      { name: 'Walkeaze Kids Iron Man School Bag Navy Blue', price: 4280, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1313884-1.webp' },
      { name: 'SJ Kids Bag Purple KBP-208', price: 3160, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348855-1.jpg' },
      { name: 'SJ Kids Bag Blue 777-6FB', price: 4140, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348850-1.jpg' },
    ],
  },

  'tech-essentials': {
    batteries: [
      { name: 'Energizer Alkaline Battery Max AA x4+2', price: 1423, image: 'https://prodimages.metro-online.pk/products_images_new/12639714-0-M.jpg' },
      { name: 'Battery Alk Energizer AAx8', price: 2736, image: 'https://prodimages.metro-online.pk/products_images_new/12626056-0-M.jpg' },
      { name: 'Battery Alk Energizer AAAx8', price: 2736, image: 'https://prodimages.metro-online.pk/products_images_new/12626059-0-M.jpg' },
    ],
    'chargers-adapters': [
      { name: 'Dany Charger Rapid R-20', price: 900, image: 'https://prodimages.metro-online.pk/products_images_new/331647.jpeg' },
      { name: 'Faster Charger FAC 950 Type-C', price: 1759, image: 'https://prodimages.metro-online.pk/Products/1700724931448.jpg' },
    ],
    'charging-cables': [
      { name: 'Faster Cable O3 Type-C', price: 349, image: 'https://prodimages.metro-online.pk/products_images_new/12642137-0-M.jpg' },
      { name: 'Faster Cable FC-08 Type C', price: 519, image: 'https://prodimages.metro-online.pk/Products/329325.jpg' },
      { name: 'Faster Cable FAC 400 Type C', price: 299, image: 'https://prodimages.metro-online.pk/Products/1700725762570.jpg' },
    ],
    'electrical-accessories': [
      { name: 'Extension Cable 3 Gang V1030', price: 1599, image: 'https://prodimages.metro-online.pk/products_images_new/12642158-0-M.jpg' },
    ],
    'light-bulbs': [
      { name: 'Osaka 18W LED Bulb Eco E27 DL', price: 314, image: 'https://prodimages.metro-online.pk/products_images_new/12626948-0-M.jpg' },
      { name: 'Osaka 18W LED Bulb Eco B22 DL', price: 314, image: 'https://prodimages.metro-online.pk/products_images_new/12626961-0-M.jpg' },
      { name: 'Osaka 18W LED Bulb Eco E27 WW', price: 314, image: 'https://prodimages.metro-online.pk/products_images_new/12626947-0-M.jpg' },
      { name: 'Osaka 12W LED Bulb B22 DL', price: 174, image: 'https://prodimages.metro-online.pk/products_images_new/12626926-0-M.jpg' },
    ],
    'power-banks': [
      { name: 'Joyroom 22.5W Fast Charging 10000mAh Power Bank White', price: 5700, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1266787-1.jpg' },
      { name: 'Pisen Power Bank 10000mAh 22.5W QC3.0', price: 7800, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1243405-1.jpg' },
      { name: 'Zero Core-X Fast Charging Wireless Power Bank 10000mAh Titanium Silver', price: 8648, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1373955-1.webp' },
    ],
  },

  // The two blocks below are sourced from naheed.pk instead of Metro — Metro's
  // catalog has no pet or fashion-accessory stock at all (confirmed by
  // exhaustive brand/term searches), while Naheed carries both.
  'pet-supplies': {
    'cat-food': [
      { name: 'Zimbo Cat Food Beef Flavour, For All Stages, 1KG', price: 1099, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373156-1.webp' },
    ],
    'dog-food': [
      { name: 'Target Adult Dog Beef & Milk Dog Food, 1KG', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283852-1.jpg' },
      { name: 'Target Adult Dog Chicken & Egg Dog Food, 1KG', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283850-1.jpg' },
      { name: 'Target Adult Dog Smoked Liver Dog Food, 1KG', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283848-1.jpg' },
    ],
    'pet-treats': [
      { name: 'Faenbie Pet Snack Tuna Fresh Meat Jelly Cat Food, 85g', price: 350, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373960-1.webp' },
      { name: 'Faenbie Tuna & Fish Roe Creamy Bar Cat Food, 15g', price: 450, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373959-1.webp' },
    ],
    'pet-hygiene': [
      { name: 'Pet King Cat Premium Steel Brush, For Cats & Dogs, Large', price: 1199, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1307433-1.jpg' },
      { name: 'Linten Pet Hair Lint Roller with Extra Sticky Sheets', price: 750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1288795-1.jpg' },
      { name: 'Scotch Brite Pet Hair Roller', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/0/1036739-1.jpg' },
    ],
    'pet-accessories': [
      { name: 'Pet King Cat Playing Stick Spring, For Cats & Dogs', price: 525, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1292778-1.jpg' },
    ],
    'cat-litter': [
      { name: 'Royalist Activated Carbon Cat Litter, 5 Liters', price: 1280, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/0/1081279-1.jpg' },
      { name: 'Mano Bentonite Cat Litter Rose, For All Cats Breeds, 10 Liters', price: 1950, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1309266-1.jpg' },
      { name: 'Paw & Tail Cat Litter Lemon Scented Granules, 5 Liters', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1303604-1.jpg' },
    ],
  },

  'accessories-more': {
    'socks-hosiery': [
      { name: "HM Men's Fashion Short Length Socks, Light Grey", price: 300, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374702-1.webp' },
      { name: "HM Men's Fashion Short Length Socks, Grey", price: 300, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374700-1.webp' },
      { name: "HM Men's Unforgetable Socks, Grey", price: 200, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374698-1.webp' },
    ],
    'fashion-accessories': [
      { name: "SJ Women's Earring Jewellery, Golden Ruby, ER 00861", price: 1836, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1344202-1.jpg' },
      { name: "SJ Women's Earring Jewellery, Golden Blue, ER 00860", price: 1836, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1344201-1.jpg' },
      { name: 'TG Kids Center Cap, Blue Turtle, 5-Pack', price: 1600, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365196-1.jpg' },
    ],
    'keychains-charms': [
      { name: 'Cufflinks For Men, Golden, CZ-6', price: 2916, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1252953-1.jpg' },
    ],
    'small-everyday-accessories': [
      { name: "Walkeaze Women's Bracelet Jewelry, 004396J Silver, Small", price: 3680, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1349702-1.jpg' },
      { name: "Walkeaze Women's Bracelet Jewelry, 004395J Silver, Small", price: 3280, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1349701-1.jpg' },
      { name: "SJ Women's Bracelet Jewellery, Golden White, BR00582", price: 4476, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1337175-1.jpg' },
    ],
    'gift-novelty-items': [
      { name: 'AJF Portable Jewelry Storage Organizer Box, Grey, BA-3', price: 1550, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348685-1.jpg' },
      { name: 'AJF Portable Jewelry Storage Organizer Box, Aqua Blue, BA-3', price: 1240, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1309333-1.jpg' },
    ],
    'hair-accessories': [
      { name: "SJ Women's Hair Clip, Blue, SC-00658", price: 344, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1348112-1.jpg' },
      { name: "SJ Women's Hair Clip, Pink, SC-00677", price: 292, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1348128-1.jpg' },
      { name: "SJ Women's Hair Clip, Lite Brown, SC-00630", price: 368, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1348091-1.jpg' },
    ],
  },
};
