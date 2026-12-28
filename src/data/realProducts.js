// =============================================================================
// REAL PRODUCT DATA — real Pakistani retail products and prices
// results: real product names, real prices (PKR) and real product photos
// (stored locally in public/products).
//
// Structure: { [categorySlug]: { [subcategorySlug]: [ {name, price, image}, ... ] } }
//
// Prices come only from alfatah.pk, or metro-online.pk where Alfatah lacks the
// item. An item in neither shop gets `hidden: true` and is not shown. Do not
// delete or reorder rows: product ids use the position, and saved carts use
// the ids.
// =============================================================================

export const realProducts = {
  'food-grocery': {
    'rice-grains': [
      { name: 'Awami Rice 5KG', price: 1225, image: '/products/loose/white-rice.webp' },
      { name: 'Super Guard Kernel Basmati Rice 5 KG', price: 2449, image: '/products/12621500-0-M.webp' },
      { name: 'Guard Awami Basmati Rice 5KG', price: 1499, image: '/products/12633413-0-M.webp' },
      { name: 'Supreme Guard Basmati Rice 5 KG', price: 2595, image: '/products/12620461-0-M.webp' },
    ],
    'flour-baking': [
      { name: 'Maida (White Flour) Per KG', price: 230, image: '/products/loose/maida.webp' },
      { name: 'Rafhan Corn Flour 275GM', price: 190, image: '/products/12620371-0-M.webp' },
      { name: 'Super Grain All Purpose Flour 1KG', price: 819, image: '/products/12635936-0-M.webp' },
    ],
    'pulses-lentils': [
      { name: 'Daal Chana 1KG', price: 289, image: '/products/loose/chana-dal.webp' },
      { name: 'Daal Masoor (Washed) 1KG', price: 235, image: '/products/loose/red-masoor-dal.webp' },
      { name: 'Daal Moong (Washed) 1KG', price: 299, image: '/products/loose/moong-dal.webp' },
    ],
    'cooking-oil-ghee': [
      { name: 'Dalda Canola Oil 1L x 5', price: 3150, image: '/products/12620212-0-M.webp' },
      { name: 'Dalda Cooking Oil 1LTR', price: 620, image: '/products/12620877-0-M.webp' },
      { name: 'Cooking Oil 1L', price: 530, image: '/products/plain/cooking-oil.webp', hidden: true },
      { name: 'Habib Cooking Oil 1L x 5', price: 2975, image: '/products/1689153286905.webp' },
    ],
    'sugar-sweeteners': [
      { name: 'White Sugar 500GM', price: 75, image: '/products/loose/white-sugar.webp' },
      { name: 'White Sugar 1KG', price: 165, image: '/products/loose/white-sugar.webp' },
      { name: 'White Sugar 2KG', price: 325, image: '/products/loose/white-sugar.webp' },
    ],
    'spices-seasonings': [
      { name: 'National Biryani Masala 39GM', price: 125, image: '/products/12620343-0-M.webp' },
      { name: 'Shan Shahi Haleem Mix 300 GM', price: 350, image: '/products/12621549-0-M.webp' },
      { name: 'National Chaat Masala 100 GM', price: 179, image: '/products/12620139-0-M.webp' },
      { name: 'National Qorma Masala 43G', price: 125, image: '/products/12620541-0-M.webp' },
    ],
    'sauces-condiments': [
      { name: 'Shangrila Chinese Sauce Trio Pack 275ML', price: 395, image: '/products/12620527-0-M.webp' },
      { name: 'Salman Pizza Sauce 385GM', price: 415, image: '/products/12633751-0-M.webp' },
      { name: 'Shangrila Trio Pack 800 ML', price: 695, image: '/products/12621245-0-M.webp' },
      { name: 'Shangrila Worcestershire Sauce 300 ML', price: 165, image: '/products/12639963-0-M.webp' },
    ],
    'pasta-noodles': [
      { name: 'Crispo Macaroni Twist 400 GM', price: 199, image: '/products/12621455-0-M.webp' },
      { name: 'Crispo Spaghetti 500 GM', price: 255, image: '/products/12620383-0-M.webp' },
      { name: 'Arbella Fetuccine Pasta 500GM', price: 365, image: '/products/12625811-0-M.webp' },
      { name: 'Crispo Macaroni Riggi 400 GM', price: 199, image: '/products/12621258-0-M.webp' },
    ],
    'canned-packaged-food': [
      { name: 'Mitchells Chick Peas 800GM', price: 595, image: '/products/12625770-0-M.webp' },
      { name: 'Dewdrop Sweet Corn 425GM', price: 280, image: '/products/12624667-0-M.webp' },
      { name: 'Delmonte Kernel Corn Whole 410 GM', price: 595, image: '/products/12622904-0-M.webp' },
      { name: 'American Garden Whole Kernel Sweet Corn 340GM', price: 515, image: '/products/12639773-0-M.webp' },
    ],
    'breakfast-spreads': [
      { name: 'Qarshi Jam-e-Shireen 800ML', price: 499, image: '/products/12637641-0-M.webp' },
      { name: 'Shezan Jam Strawberry 440GM', price: 285, image: '/products/12621307-0-M.webp' },
      { name: 'National Jam Mango 440 GM', price: 285, image: '/products/12620840-0-M.webp' },
    ],
    'baking-essentials': [
      { name: 'Bakea Baking Soda 100g', price: 90, image: '/products/12639917-0-M.webp' },
      { name: 'Bakea Baking Powder 100g', price: 130, image: '/products/12639916-0-M.webp' },
      { name: 'Rossmoor Baking Powder 100 GM', price: 125, image: '/products/12621073-0-M.webp' },
    ],
  },

  'dairy-eggs': {
    'milk': [
      { name: 'Dairy Pure Milk 1000ML', price: 310, image: '/products/12620421-0-M.webp' },
      { name: 'Day Fresh Flavored Milk Chocolate 225 ML', price: 105, image: '/products/12625727-0-M.webp' },
      { name: 'Olpers UHT Milk 1.5L', price: 515, image: '/products/1713870386761.webp' },
      { name: 'Dairy Pure Milk 250ML', price: 70, image: '/products/12622516-0-M.webp' },
    ],
    'yogurt-cream': [
      { name: "Nestle Sweet Tasty Yogurt 220GM", price: 170, image: '/products/194908.webp' },
      { name: "Adam's Plain Yogurt 400G", price: 250, image: '/products/12620955-0-M.webp' },
      { name: 'Prema Yogurt Pouch Value Pack 500GM', price: 225, image: '/products/12636484-0-M.webp' },
      { name: 'Prema Yogurt Plain 400GM', price: 255, image: '/products/12621665-0-M.webp' },
    ],
    'butter-cheese': [
      { name: 'Happy Cow Cheese Slices Cheddar 200 GM', price: 1395, image: '/products/12620958-0-M.webp' },
      { name: 'Adams Cheese Cheddar Block 200 GM', price: 645, image: '/products/12621056-0-M.webp' },
      { name: 'Adams Cheese Pizza 200 GM', price: 710, image: '/products/12621460-0-M.webp' },
      { name: 'Happy Cow Cheese Big Pack 24 Portions 360 GM', price: 2295, image: '/products/cheese-happy-cow-big-pack-24-portions-360g.webp' },
      { name: 'Prema Cream Cheese 200 GM', price: 635, image: '/products/cheese-prema-cream-cheese-200g.webp' },
      { name: 'Almarai Feta Cheese Full Fat 200 GM', price: 1345, image: '/products/cheese-almarai-feta-full-fat-200g.webp' },
      { name: 'Puck Cream Cheese 200 GM', price: 1195, image: '/products/cheese-puck-cream-cheese-200g.webp' },
      { name: 'Adams Burger Cheese Slices 10 Slices 200 GM', price: 695, image: '/products/cheese-adams-burger-slices-200g.webp' },
      { name: 'Adams Singles Cheddar Cheese Slices 10 Slices 200 GM', price: 645, image: '/products/cheese-adams-singles-cheddar-slices-200g.webp' },
      { name: 'Adams Mozzarella Cheese Slices 10 Slices 200 GM', price: 720, image: '/products/cheese-adams-mozzarella-slices-200g.webp' },
      { name: 'Adams Sandwich Cheese Slices 10 Slices 200 GM', price: 665, image: '/products/cheese-adams-sandwich-slices-200g.webp' },
      { name: 'Adams Toast Cheese Slices 10 Slices 200 GM', price: 665, image: '/products/cheese-adams-toast-slices-200g.webp' },
      { name: 'Adams Buffalo Mozzarella Cheese 200 GM', price: 720, image: '/products/cheese-adams-buffalo-mozzarella-200g.webp' },
      { name: 'Adams Burger Cheese Slices Catering Pack 1 KG', price: 2195, image: '/products/cheese-adams-burger-slices-1kg.webp' },
      { name: 'Adams Singles Cheddar Cheese Slices Catering Pack 1 KG', price: 2095, image: '/products/cheese-adams-singles-cheddar-slices-1kg.webp' },
      { name: 'Adams Processed Cheddar Cheese 2 KG', price: 3895, image: '/products/cheese-adams-processed-cheddar-2kg.webp' },
      { name: 'Adams Buffalo Mozzarella Cheese 2 KG', price: 5195, image: '/products/cheese-adams-buffalo-mozzarella-2kg.webp' },
      { name: 'Achha Classic Mozzarella Shredded Cheese 2 KG', price: 3200, image: '/products/cheese-achha-classic-mozzarella-shredded-2kg.webp', hidden: true },
      { name: 'Achha Shredded Pizza Cheese Mozzarella & Cheddar 2 KG', price: 2950, image: '/products/cheese-achha-shredded-mozzarella-cheddar-2kg.webp', hidden: true },
    ],
    'eggs': [
      { name: 'White Eggs (Tray of 30)', price: 860, image: '/products/12620325-0-M.webp' },
      { name: 'Wahdat Protein White Eggs 12', price: 396, image: '/products/12620543-0-M.webp' },
      { name: 'Menu Eggs 12', price: 396, image: '/products/12625075-0-M.webp' },
    ],
    'dairy-alternatives': [
      { name: 'V.Natural Soy Milk Chocolate 300ml', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1281553-1.jpg', hidden: true },
      { name: 'V.Natural Soy Milk Vanilla 300ml', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1281549-1.jpg', hidden: true },
      { name: 'V.Natural Soy Milk Banana 300ml', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1281551-1.jpg', hidden: true },
    ],
  },

  bakery: {
    bread: [
      { name: 'Dawn Bread Bran Standard 400 GM', price: 180, image: '/products/12629648-0-M.webp' },
      { name: 'Dawn Wheat Bread Large 775 GM', price: 250, image: '/products/12629647-0-M.webp' },
      { name: 'Plain Bread Small', price: 149, image: '/products/plain/plain-bread.webp' },
    ],
    'cakes-pastries': [
      { name: 'Plain Cake Rusk 250GM', price: 479, image: '/products/12620215-0-M.webp' },
      { name: 'Peek Freans Smile Donut Cake Strawberry', price: 355, image: '/products/12640615-0-M.webp' },
      { name: 'Puff Pastry 400g', price: 300, image: '/products/12641509-0-M.webp' },
    ],
    'biscuits-cookies': [
      { name: 'Bisconni Daydream Biscuits', price: 250, image: '/products/1714806828608.webp' },
      { name: 'LU Candi Original Snack Pack', price: 320, image: '/products/1713522227906.webp' },
      { name: 'LU Wheatable High Fibre Family Pack', price: 100, image: '/products/1692944939700.webp' },
      { name: 'Innovative Choc n Chip Biscuits Ticky Pack Box', price: 236, image: '/products/12642652-0-M.webp' },
    ],
    'donuts-muffins': [
      { name: 'Chocolate Muffins (Pack of 6)', price: 699, image: '/products/1759493297295.webp' },
      { name: 'Assorted Muffins (Pack of 6)', price: 699, image: '/products/12620473-0-M.webp' },
      { name: 'Peek Freans Smile Chocolate Donut', price: 363, image: '/products/12639359-0-M.webp' },
      { name: 'Chocolate Chip Muffins (Pack of 6)', price: 699, image: '/products/1759493361024.webp' },
    ],
  },

  'frozen-foods': {
    'frozen-vegetables': [
      { name: 'Opa! Peas 1KG', price: 855, image: '/products/12640611-0-M.webp' },
      { name: 'OPA Peas 500GM', price: 440, image: '/products/12638304-0-M.webp' },
    ],
    'frozen-snacks': [
      { name: 'PK Chicken Samosa 24 Pieces', price: 995, image: '/products/1739876150812.webp' },
      { name: 'Menu Chicken Samosa PP 1000GM', price: 1485, image: '/products/12640923-0-M.webp' },
      { name: 'Dawn Chicken Samosa 480gm', price: 1040, image: '/products/12635260-0-M.webp' },
      { name: 'Dawn Aloo Samosa 480gm', price: 660, image: '/products/12635261-0-M.webp' },
    ],
    'nuggets-fries': [
      { name: 'Menu Nuggets Polypack 1KG', price: 1260, image: '/products/12624766-0-M.webp' },
      { name: 'Mack Frozen Fries 6*6MM 2.5Kg', price: 1450, image: '/products/1690788982587.webp' },
      { name: 'Mack Fries 9*9 MM 2.5Kg', price: 1695, image: '/products/1690789002168.webp' },
    ],
    'frozen-meals': [
      { name: "K&N's Wings 1 KG", price: 825, image: '/products/12624515-0-M.webp' },
      { name: 'Combo Wings 850GM', price: 1295, image: '/products/12623682-0-M.webp' },
    ],
    'ice-cream': [
      { name: 'Hico Ice Cream Kulfa 1.5LTR', price: 1225, image: '/products/1701761657714.webp' },
      { name: 'Hico Ice Cream Vanilla 1.5LTR', price: 1165, image: '/products/1702548043706.webp' },
      { name: 'Walls Magnum Classic Ice Cream', price: 299, image: '/products/1726811568315.webp' },
      { name: 'Walls Magnum Almond Ice Cream', price: 299, image: '/products/1726811875176.webp' },
    ],
  },

  beverages: {
    coffee: [
      { name: 'Nescafe Classic Instant Coffee 50GM', price: 945, image: '/products/114779.webp' },
      { name: 'Nescafe Classic Instant Coffee 100GM', price: 2095, image: '/products/114781.webp' },
      { name: 'Nescafe Coffee Jar 200GM', price: 3845, image: '/products/1769577907818.webp' },
      { name: 'Klassno Coffee Original 3 In 1 Box 20 Sachets', price: 1376, image: '/products/1731059094204.webp' },
    ],
    'matcha-green-tea': [
      { name: 'Tapal Green Tea Lemon Teabags 30pcs', price: 265, image: '/products/12621048-0-M.webp' },
    ],
    tea: [
      { name: 'Tapal Danedar Black Tea 900GM', price: 1755, image: '/products/12631638-0-M.webp' },
      { name: 'Tapal Danedar Black Tea Leaves Teabag 25 PCS', price: 240, image: '/products/12622102-0-M.webp' },
      { name: 'Lipton Yellow Label Black Tea 25 Teabags', price: 295, image: '/products/1763636853561.webp' },
      { name: 'Lipton Yellow Label Black Tea 50 Tea Bags', price: 575, image: '/products/1763636938013.webp' },
    ],
    juices: [
      { name: 'Nestle Nesfruta Mango Juice 200ML', price: 50, image: '/products/198781.webp' },
      { name: 'Nestle Nesfruta Juice Mango 1 Ltr', price: 250, image: '/products/157192.webp' },
      { name: 'Shezan Juice Lychee 300ML', price: 120, image: '/products/12622640-0-M.webp' },
      { name: 'Nestle Fruita Vital Pure Orange Juice 1L', price: 465, image: '/products/290769.webp' },
    ],
    'soft-drinks': [
      { name: 'Coca Cola Zero 500ML', price: 85, image: '/products/12640723-0-M.webp' },
      { name: 'Coca Cola Can 250 ML', price: 95, image: '/products/12635520-0-M.webp' },
      { name: 'Coca Cola Zero Sugar 1.5 Litre', price: 165, image: '/products/12631663-0-M.webp' },
      { name: 'Coca Cola Zero Sugar 500ML X 12', price: 1020, image: '/products/1707742054806.webp' },
    ],
    'mineral-water': [
      { name: 'Aquafina Mineral Water 1.5L x6', price: 510, image: '/products/12624203-0-M.webp' },
      { name: 'Aquafina Mineral Water 500 ML X 12', price: 540, image: '/products/12624202-0-M.webp' },
    ],
    'energy-drinks': [
      { name: 'Redbull Stimulant Drink 250ML x 4', price: 1840, image: '/products/1685517456068.webp' },
      { name: 'Redbull Stimulant Drink 250ML', price: 460, image: '/products/12620402-0-M.webp' },
    ],
    'hot-chocolate': [
      { name: 'Milo All in One 25G', price: 75, image: '/products/1711695366167.webp' },
      { name: 'Milo Pet Bottle 220ml', price: 155, image: '/products/12641607-0-M.webp' },
      { name: 'Nestle Milo Activ-Go Powder 500GM', price: 1545, image: '/products/307686.webp' },
    ],
    'instant-drinks': [
      { name: 'Tang Mango 375GM', price: 345, image: '/products/12620290-0-M.webp' },
      { name: 'Tang Mango 750GM', price: 810, image: '/products/12622265-0-M.webp' },
      { name: 'Tang Lemon Pepper 375GM', price: 345, image: '/products/12620309-0-M.webp' },
      { name: 'Tang Pineapple 375GM', price: 345, image: '/products/12620202-0-M.webp' },
    ],
    'cold-beverages': [
      { name: 'Pepsi 2.25L x6', price: 1380, image: '/products/12622932-0-M.webp' },
      { name: 'Pepsi 500 ML x12', price: 1020, image: '/products/12622264-0-M.webp' },
    ],
  },

  'snacks-confectionery': {
    'chips-crisps': [
      { name: 'Cheetos Ketchup 28GM', price: 19, image: '/products/12620823-0-M.webp' },
      { name: 'Lays Wavy BBQ 45GM', price: 70, image: '/products/12620173-0-M.webp' },
      { name: 'Lays Salt 30GM', price: 50, image: '/products/1730979032328.webp' },
      { name: 'Lays French Cheese 30GM', price: 50, image: '/products/1730979479930.webp' },
    ],
    chocolates: [
      { name: 'Bubbly 40G', price: 245, image: '/products/12629439-0-M.webp' },
      { name: 'Cadbury Dairy Milk Bite Size Chocolate Pouch 144GM', price: 775, image: '/products/12629441-0-M.webp' },
    ],
    'candies-sweets': [
      { name: 'Hilal Hajmola Candy 25 PCS', price: 86, image: '/products/12628966-0-M.webp' },
      { name: 'Hilal Hajmola Candy Box', price: 172, image: '/products/12632959-0-M.webp' },
      { name: 'Yums Sour Candy X18', price: 236, image: '/products/12640742-0-M.webp' },
      { name: 'Candyland Chilli Milli Jelly Box', price: 236, image: '/products/12635163-0-M.webp' },
    ],
    popcorn: [
      { name: 'KernelPops Cheese Popcorn 3in1 80GM', price: 465, image: '/products/12622036-0-M.webp' },
      { name: 'KernelPop Butter Popcorn 3in1 80GM', price: 465, image: '/products/12621291-0-M.webp' },
      { name: 'KernelPop Natural Popcorn 80GM', price: 105, image: '/products/12632499-0-M.webp' },
      { name: 'KernelPop 12 in 1 Cheese 90gm', price: 160, image: '/products/12622252-0-M.webp' },
    ],
    'nuts-dry-fruits': [
      { name: 'American Almonds (Badam) 1KG', price: 4955, image: '/products/loose/almonds.webp' },
      { name: 'American Almonds (Badam) 250GM', price: 1100, image: '/products/loose/almonds.webp' },
      { name: 'American Almonds 250GM', price: 1100, image: '/products/loose/almonds.webp' },
      { name: 'Roasted American Almonds 500GM', price: 2831, image: '/products/loose/almonds.webp' },
    ],
    'snack-bars': [
      { name: 'Reload Honey Cardamom & Almond Granola Bar 40g', price: 195, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1292251-1.jpg' },
      { name: 'Reload Cranberry & Almond Granola Bar 40g', price: 195, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1224393-rpl-1.jpg' },
      { name: 'Reload Salted Caramel & Almond Granola Bar 40g', price: 195, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1237185-rpl-1.jpg' },
    ],
    crackers: [
      { name: 'Fish Cracker 80 GM', price: 125, image: '/products/12625569-0-M.webp', hidden: true },
      { name: 'Chana Mix Nimko 500GM', price: 525, image: '/products/loose/chana-mix-nimko.webp' },
      { name: 'Lahori Nimko 1KG', price: 1022, image: '/products/loose/lahori-nimko.webp' },
      { name: 'Mong Papad 100 GM', price: 145, image: '/products/12622064-0-M.webp' },
    ],
  },

  'beauty-personal-care': {
    skincare: [
      { name: 'Ponds Face Wash Bright Beauty 100 GM', price: 456, image: '/products/12620270-0-M.webp' },
      { name: 'Ponds Pure Detox Face Wash 100GM', price: 460, image: '/products/12621197-0-M.webp' },
      { name: 'Ponds Lotion Triple Vitamin 200ML', price: 553, image: '/products/12620518-0-M.webp' },
      { name: 'Ponds Face Wash Pure White 50GM', price: 290, image: '/products/12634140-0-M.webp' },
    ],
    haircare: [
      { name: 'Sunsilk Shampoo Hairfall 680 ML', price: 1375, image: '/products/12620486-0-M.webp' },
      { name: 'Dove Shampoo Intense Repair 700ML', price: 1620, image: '/products/12621819-0-M.webp' },
      { name: 'Sunsilk Shampoo Thick and Long 680ML', price: 1375, image: '/products/12622162-0-M.webp' },
      { name: 'Sunsilk Shampoo Thick and Long 185ML', price: 490, image: '/products/12621994-0-M.webp' },
    ],
    'body-care': [
      { name: 'Fair & Lovely Lotion 100ML', price: 298, image: '/products/12639982-0-M.webp' },
      { name: 'Nivea Body Lotion Sensual Musk 400ML', price: 1855, image: '/products/12635430-0-M.webp' },
      { name: 'Nivea Body Lotion Express Hydration 250ML', price: 1576, image: '/products/12635306-0-M.webp' },
    ],
    'bath-hygiene': [
      { name: 'Capri Soap Green 120GM', price: 150, image: '/products/12621553-0-M.webp' },
      { name: 'Capri Soap Blue 120GM', price: 145, image: '/products/12621153-0-M.webp' },
      { name: 'Capri Soap White 150GM', price: 180, image: '/products/12624379-0-M.webp' },
      { name: 'Lux Soap Velvet Touch 50GM', price: 70, image: '/products/1717481144317.webp' },
    ],
    'oral-care': [
      { name: 'Maxfresh ND 75G Blue', price: 225, image: '/products/12620810-0-M.webp' },
      { name: 'Colgate Toothpaste Regular 150GM', price: 344, image: '/products/12632278-0-M.webp' },
      { name: 'Colgate Herbal 200G', price: 415, image: '/products/12620488-0-M.webp' },
      { name: 'Colgate GRF 100G', price: 230, image: '/products/12620960-0-M.webp' },
    ],
    'makeup-cosmetics': [
      { name: 'Golden Rose Longstay Liquid Matte Lipstick 18', price: 2250, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/1/1182008-1.jpg', hidden: true },
      { name: 'SJ Kimocco Unicorn Topper Lipstick Ferozi', price: 396, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1377856-1.webp', hidden: true },
      { name: 'Luscious Icon Blurred Matte Lipstick 10 Cosmic Pop', price: 1820, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1375306-1.webp', hidden: true },
      { name: 'Maybelline New York Lifter Glaze Oil Balm 005 Peach Quench', price: 1499, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/p/e/peach-quench.jpg' },
    ],
    'nail-care': [
      { name: 'Rimmel Super Gel Nail Polish 052 Blue Base 12ml', price: 749, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373648-1.webp' },
      { name: 'Rivaj UK Fashion Fit Nail Color 45', price: 186, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1364361-1.jpg' },
      { name: 'Flormar Maxi Brush Nail Enamel 412 Sea Foam 11ml', price: 525, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1361086-1.jpg' },
      { name: 'Sweet Face Quick Dry Nail Polish 819 9ml', price: 240, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1357049-1.jpg', hidden: true },
    ],
    'fragrances-deodorants': [
      { name: 'Nivea Roll-on Deodorant Cool Kick 50ML', price: 1195, image: '/products/12624830-0-M.webp' },
      { name: 'Krone Noir Deodorant 120ML', price: 645, image: '/products/1708671376120.webp' },
      { name: 'Hemani Deodorant Cricket', price: 395, image: '/products/1719483514582.webp' },
    ],
    'feminine-care': [
      { name: 'Butterfly Ultra Thin Economy Sanitary Pads Extra Large', price: 199, image: '/products/12639862-0-M.webp' },
      { name: 'Butterfly Ultra Thin Cottony Sanitary Pads Large', price: 305, image: '/products/12639857-0-M.webp' },
      { name: 'Butterfly Maxi Cotton XL', price: 305, image: '/products/12639852-0-M.webp' },
      { name: 'Butterfly Ultra Thin Cottony Sanitary Pads Extra Long 10Pcs', price: 375, image: '/products/12639858-0-M.webp' },
    ],
    'mens-grooming': [
      { name: 'BIC Metal Disposable Razor For Men, 5-Pack', price: 575, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1374721-1.webp', hidden: true },
      { name: 'Nivea Men Hydro Care 3X Care Effect Shaving Gel 200ml', price: 1800, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1372041-1.webp', hidden: true },
      { name: 'Gillette Mach3 Turbo 3D Razor 1 + 1 Cartridge', price: 3300, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373775-1.webp', hidden: true },
      { name: 'Nivea Men Sensitive Instant Comfort Shaving Cream 100ml', price: 1400, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1365982-1.jpg', hidden: true },
    ],
  },

  'household-cleaning': {
    'laundry-care': [
      { name: 'Breeo Detergent Powder 500GM', price: 250, image: '/products/12639662-0-M.webp' },
      { name: 'Express Power Detergent Powder 1KG', price: 495, image: '/products/12625531-0-M.webp' },
      { name: 'Sufi Super Detergent Powder 1000GM', price: 535, image: '/products/1713782624009.webp' },
      { name: 'Surf Excel Washing Detergent 180GM', price: 98, image: '/products/1711100509780.webp' },
    ],
    dishwashing: [
      { name: 'Vim Lemon Dishwash 750 ML', price: 540, image: '/products/12624740-0-M.webp' },
      { name: 'Max Dishwash Liquid 275ML', price: 175, image: '/products/12621625-0-M.webp' },
      { name: 'Vim Liquid Lemon Dishwash 500 ML', price: 440, image: '/products/12620732-0-M.webp' },
      { name: 'Max Lemon Dishwash Pouch 790 GM', price: 175, image: '/products/12620328-0-M.webp' },
    ],
    'floor-surface-cleaners': [
      { name: 'Perfumed Phenyl 2.75L', price: 249, image: '/products/plain/phenyl.webp' },
      { name: 'Finis Diluted Phenyl 2.75L', price: 525, image: '/products/12620226-0-M.webp' },
    ],
    'bathroom-toilet-cleaners': [
      { name: 'Harpic Power Plus Toilet Cleaner Original 750ML', price: 695, image: '/products/12626668-0-M.webp' },
      { name: 'Harpic Toilet Bowl Cleaner Original 450ML', price: 495, image: '/products/12620152-0-M.webp' },
      { name: 'Harpic Toilet Bowl Cleaner Original 1L', price: 1176, image: '/products/12640035-0-M.webp' },
      { name: 'Harpic Toilet Bowl Cleaner Lavender 900ML', price: 1195, image: '/products/12638455-0-M.webp' },
    ],
    'tissue-paper-products': [
      { name: 'Facial Tissue Box 150 Pcs', price: 239, image: '/products/plain/tissue-box.webp' },
      { name: 'Rose Petal Pop Up Tissue', price: 265, image: '/products/12624885-0-M.webp' },
      { name: 'Pink Party Tissue 500 Pcs', price: 199, image: '/products/plain/party-tissue.webp' },
      { name: 'Tulip Party Pack Pink 300', price: 185, image: '/products/1705561007598.webp' },
    ],
    'cleaning-tools': [
      { name: 'Kentucky Mop 450G', price: 2199, image: '/products/325719.webp' },
      { name: 'Refill Mop Fibre Spontex Flat x1', price: 1845, image: '/products/12639417-0-M.webp' },
      { name: 'Mop Set Microfiber', price: 4099, image: '/products/12639415-0-M.webp' },
    ],
    'garbage-bags': [
      { name: 'Tid Eaz Garbage Bags No. 28 Medium 24x30 Inches', price: 435, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1241362-1.jpg' },
      { name: 'Wipes Trash Bags Medium 20x30 50L 30-Pack', price: 375, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/1/1144528-1_1.jpg', hidden: true },
      { name: 'Wipes Trash Bags Large 24x36 Inches 20-Pack', price: 375, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/0/1038546-1_1.jpg', hidden: true },
    ],
    'air-fresheners': [
      { name: 'Air Way Oud Spray Refill Air Freshener 250ml', price: 695, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365937-1.jpg', hidden: true },
      { name: 'Air Way Blue De World Spray Refill Air Freshener 250ml', price: 695, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365936-1.jpg', hidden: true },
      { name: 'Air Way VIP Spray Refill Air Freshener 250ml', price: 695, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365940-1.jpg', hidden: true },
    ],
  },

  'baby-care': {
    'baby-food': [
      { name: 'Nestle Cerelac Rice 175 GM', price: 460, image: '/products/154583.webp' },
      { name: 'Nestle Cerelac Apple, Strawberry and Pear 175 GM', price: 545, image: '/products/154575.webp' },
      { name: 'Nestle Cerelac Wheat 175 GM', price: 455, image: '/products/154579.webp' },
      { name: 'Nestle Cerelac Wheat 350GM', price: 865, image: '/products/154577.webp' },
    ],
    diapers: [
      { name: 'Molfix Jumbo Pack S4', price: 2750, image: '/products/12632446-0-M.webp' },
      { name: 'Molfix Jumbo Pack S6 38 Pieces', price: 2750, image: '/products/1728377226683.webp' },
      { name: 'Molfix Diaper S5 Megapack', price: 3760, image: '/products/1730197738022.webp' },
      { name: 'Baby Diapers Size 4 (64 Pcs)', price: 1850, image: '/products/plain/diapers.webp', hidden: true },
    ],
    'baby-wipes': [
      { name: 'Multi-Purpose Wipes 80 Pcs', price: 259, image: '/products/plain/wipes.webp' },
      { name: 'Nexton Baby Wipes Mild 64Pcs', price: 416, image: '/products/333254.webp' },
      { name: 'Mothercare Shea Butter Wipes 80s', price: 365, image: '/products/341717.webp' },
    ],
    'baby-skincare': [
      { name: 'Nexton Baby Powder 100Gm', price: 320, image: '/products/1714393339395.webp', hidden: true },
      { name: 'Nexton Baby Rash Powder 200G', price: 520, image: '/products/1714393553752.webp' },
      { name: 'Nexton Baby Lotion 250Ml', price: 745, image: '/products/1731933179068.webp' },
      { name: 'Nexton Baby Oil 125Ml', price: 435, image: '/products/1714385475201.webp' },
    ],
    'baby-bath-products': [
      { name: 'Nexton Baby Soap 100GM', price: 235, image: '/products/1693994725124.webp' },
      { name: 'Nexton Baby Shampoo 250ML', price: 645, image: '/products/1732600300548.webp' },
    ],
    'baby-accessories': [
      { name: 'Camera New-Safe Decorated Feeding Bottle 250ml Red', price: 625, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/1/1177738-1.webp', hidden: true },
      { name: 'Camera New-Safe Decorated Feeding Bottle 250ml Blue', price: 625, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/1/1159502-1.webp', hidden: true },
      { name: 'Baby World Contra Colic Wide Neck Feeding Bottle 240ml Pink', price: 1100, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1307488-1.jpg', hidden: true },
    ],
  },

  'home-kitchen': {
    'kitchen-utensils': [
      { name: 'Rice Strainer', price: 629, image: '/products/12629276-0-M.webp' },
      { name: 'Import Quality Salad Bowl Stainless Steel 8"', price: 251, image: '/products/12629255-0-M.webp' },
      { name: 'Import Quality Bowl Stainless Steel 5.5"', price: 209, image: '/products/12629270-0-M.webp' },
    ],
    cookware: [
      { name: 'Majestic Non-Stick Fry Pan 26 cm (2 mm)', price: 2615, image: '/products/1728373583463.webp' },
      { name: 'Non-Stick Fry Pan 26CM', price: 1695, image: '/products/12634437-0-M.webp' },
      { name: 'Non-Stick Fry Pan 22CM', price: 1245, image: '/products/12634436-0-M.webp' },
      { name: 'Domestic Non Stick Egg Pan 12CM', price: 1114, image: '/products/1738241228453.webp' },
    ],
    'crockery-tableware': [
      { name: 'Import Quality Dinner Plate Stainless Steel 8" (23G)', price: 251, image: '/products/12629254-0-M.webp' },
      { name: 'Import Quality Dinner Plate Stainless Steel 7" (23G)', price: 209, image: '/products/12629245-0-M.webp' },
      { name: 'Melamine Tray Flower X Large', price: 1449, image: '/products/12629346-0-M.webp' },
    ],
    'food-storage': [
      { name: 'Appollo Crisper Food Container Plastic (Orange) Small (3 Pcs)', price: 649, image: '/products/12629236-0-M.webp' },
      { name: 'Import Quality Center Lock Jar (Rose)', price: 429, image: '/products/12629221-0-M.webp' },
    ],
    'kitchen-accessories': [
      { name: 'Rice Strainer', price: 629, image: '/products/12629276-0-M.webp' },
      { name: 'Melamine Tray Flower X Large', price: 1449, image: '/products/12629346-0-M.webp' },
    ],
    'home-essentials': [
      { name: 'Broom With Handle Spontex X1', price: 1332, image: '/products/1706168033707.webp' },
      { name: 'Philips Iron Steam GC 1740 2000W', price: 9405, image: '/products/320886.webp' },
    ],
    'cleaning-accessories': [
      { name: 'Max Scrub Scouring Pad with Sponge 3 in1 Large', price: 290, image: '/products/12639155-0-M.webp' },
      { name: 'Max Scrub Nail Saver Sponge (Single)', price: 120, image: '/products/1722599942822.webp' },
      { name: 'Max Scrub Scouring Pad With Sponge Regular', price: 76, image: '/products/12639159-0-M.webp' },
    ],
  },

  'stationery-school-supplies': {
    'notebooks-diaries': [
      { name: 'Deli Sticky Notes 3x2 Inches Yellow', price: 140, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1304270-1.jpg', hidden: true },
      { name: 'D Diary Fairy Theme Butterfly', price: 1295, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/0/1028234-1.jpg', hidden: true },
    ],
    'pens-pencils': [
      { name: 'Piano Crystal Ballpoint Pen Blue 10', price: 199, image: '/products/12628238-0-M.webp' },
      { name: 'Piano Crystal Ballpoint Pen Black 10', price: 199, image: '/products/12628237-0-M.webp' },
      { name: 'Piano Ballpoint Pen Blue 10', price: 199, image: '/products/12628241-0-M.webp' },
      { name: 'Piano Ballpoint Pen Black 10', price: 199, image: '/products/12628240-0-M.webp' },
    ],
    'art-craft-supplies': [
      { name: 'Dollar My Pencil Metallic Body Colours 12-Pack', price: 235, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374677-1.webp' },
      { name: 'Dollar My Pencil With Eraser Assorted Colors 12-Pack', price: 235, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1289208-1.jpg' },
    ],
    'office-supplies': [
      { name: 'Deli Lineum Gel Bullet Tip Pen 0.7mm Black', price: 65, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1355140-1.jpg', hidden: true },
      { name: 'Deli Lineum Gel Bullet Tip Pen 0.7mm Blue', price: 65, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1355139-1.jpg', hidden: true },
      { name: 'Dollar Correction Pen', price: 25, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1346389-1.jpg' },
    ],
    'school-essentials': [
      { name: 'Walkeaze Kids Iron Man School Bag Navy Blue', price: 4280, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1313884-1.webp', hidden: true },
      { name: 'SJ Kids Bag Purple KBP-208', price: 3160, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348855-1.jpg', hidden: true },
      { name: 'SJ Kids Bag Blue 777-6FB', price: 4140, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348850-1.jpg', hidden: true },
    ],
  },

  'tech-essentials': {
    batteries: [
      { name: 'Energizer Alkaline Battery Max AA x4+2', price: 1423, image: '/products/12639714-0-M.webp' },
      { name: 'Battery Alk Energizer AAx8', price: 2079, image: '/products/12626056-0-M.webp' },
      { name: 'Battery Alk Energizer AAAx8', price: 2036, image: '/products/12626059-0-M.webp' },
    ],
    'chargers-adapters': [
      { name: 'Dany Charger Rapid R-20', price: 900, image: '/products/331647.webp' },
      { name: 'Faster Charger FAC 950 Type-C', price: 1759, image: '/products/1700724931448.webp', hidden: true },
    ],
    'charging-cables': [
      { name: 'Faster Cable O3 Type-C', price: 349, image: '/products/12642137-0-M.webp', hidden: true },
      { name: 'Faster Cable FC-08 Type C', price: 519, image: '/products/329325.webp', hidden: true },
      { name: 'Faster Cable FAC 400 Type C', price: 299, image: '/products/1700725762570.webp', hidden: true },
    ],
    'electrical-accessories': [
      { name: 'Extension Cable 3 Gang V1030', price: 1349, image: '/products/12642158-0-M.webp' },
    ],
    'light-bulbs': [
      { name: 'Osaka 18W LED Bulb Eco E27 DL', price: 425, image: '/products/12626948-0-M.webp' },
      { name: 'Osaka 18W LED Bulb Eco B22 DL', price: 425, image: '/products/12626961-0-M.webp' },
      { name: 'Osaka 18W LED Bulb Eco E27 WW', price: 425, image: '/products/12626947-0-M.webp' },
      { name: 'Osaka 12W LED Bulb B22 DL', price: 220, image: '/products/12626926-0-M.webp' },
    ],
    'power-banks': [
      { name: 'Joyroom 22.5W Fast Charging 10000mAh Power Bank White', price: 5700, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1266787-1.jpg', hidden: true },
      { name: 'Pisen Power Bank 10000mAh 22.5W QC3.0', price: 7800, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/2/1243405-1.jpg', hidden: true },
      { name: 'Zero Core-X Fast Charging Wireless Power Bank 10000mAh Titanium Silver', price: 8648, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1373955-1.webp', hidden: true },
    ],
  },

  // Pet supplies and fashion accessories.
  'pet-supplies': {
    'cat-food': [
      { name: 'Zimbo Cat Food Beef Flavour, For All Stages, 1KG', price: 1099, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373156-1.webp', hidden: true },
    ],
    'dog-food': [
      { name: 'Target Adult Dog Beef & Milk Dog Food, 1KG', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283852-1.jpg', hidden: true },
      { name: 'Target Adult Dog Chicken & Egg Dog Food, 1KG', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283850-1.jpg', hidden: true },
      { name: 'Target Adult Dog Smoked Liver Dog Food, 1KG', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1283848-1.jpg', hidden: true },
    ],
    'pet-treats': [
      { name: 'Faenbie Pet Snack Tuna Fresh Meat Jelly Cat Food, 85g', price: 350, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373960-1.webp', hidden: true },
      { name: 'Faenbie Tuna & Fish Roe Creamy Bar Cat Food, 15g', price: 450, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1373959-1.webp', hidden: true },
    ],
    'pet-hygiene': [
      { name: 'Pet King Cat Premium Steel Brush, For Cats & Dogs, Large', price: 1199, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1307433-1.jpg', hidden: true },
      { name: 'Linten Pet Hair Lint Roller with Extra Sticky Sheets', price: 395, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1288795-1.jpg' },
      { name: 'Scotch Brite Pet Hair Roller', price: 1750, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/0/1036739-1.jpg', hidden: true },
    ],
    'pet-accessories': [
      { name: 'Pet King Cat Playing Stick Spring, For Cats & Dogs', price: 525, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1292778-1.jpg', hidden: true },
    ],
    'cat-litter': [
      { name: 'Royalist Activated Carbon Cat Litter, 5 Liters', price: 1280, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/0/1081279-1.jpg', hidden: true },
      { name: 'Mano Bentonite Cat Litter Rose, For All Cats Breeds, 10 Liters', price: 1595, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1309266-1.jpg' },
      { name: 'Paw & Tail Cat Litter Lemon Scented Granules, 5 Liters', price: 950, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1303604-1.jpg', hidden: true },
    ],
  },

  'accessories-more': {
    'socks-hosiery': [
      { name: "HM Men's Fashion Short Length Socks, Light Grey", price: 300, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374702-1.webp', hidden: true },
      { name: "HM Men's Fashion Short Length Socks, Grey", price: 300, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374700-1.webp', hidden: true },
      { name: "HM Men's Unforgetable Socks, Grey", price: 200, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1374698-1.webp', hidden: true },
    ],
    'fashion-accessories': [
      { name: "SJ Women's Earring Jewellery, Golden Ruby, ER 00861", price: 1836, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1344202-1.jpg', hidden: true },
      { name: "SJ Women's Earring Jewellery, Golden Blue, ER 00860", price: 1836, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/a/b/ab1344201-1.jpg', hidden: true },
      { name: 'TG Kids Center Cap, Blue Turtle, 5-Pack', price: 1600, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1365196-1.jpg', hidden: true },
    ],
    'keychains-charms': [
      { name: 'Cufflinks For Men, Golden, CZ-6', price: 2916, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/2/1252953-1.jpg', hidden: true },
    ],
    'small-everyday-accessories': [
      { name: "Walkeaze Women's Bracelet Jewelry, 004396J Silver, Small", price: 3680, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1349702-1.jpg', hidden: true },
      { name: "Walkeaze Women's Bracelet Jewelry, 004395J Silver, Small", price: 3280, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1349701-1.jpg', hidden: true },
      { name: "SJ Women's Bracelet Jewellery, Golden White, BR00582", price: 4476, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1337175-1.jpg', hidden: true },
    ],
    'gift-novelty-items': [
      { name: 'AJF Portable Jewelry Storage Organizer Box, Grey, BA-3', price: 1550, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1348685-1.jpg', hidden: true },
      { name: 'AJF Portable Jewelry Storage Organizer Box, Aqua Blue, BA-3', price: 1240, image: 'https://media.naheed.pk/catalog/product/cache/754dff3e738e3f57a8aa525bf976194b/1/3/1309333-1.jpg', hidden: true },
    ],
    'hair-accessories': [
      { name: "SJ Women's Hair Clip, Blue, SC-00658", price: 344, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1348112-1.jpg', hidden: true },
      { name: "SJ Women's Hair Clip, Pink, SC-00677", price: 292, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1348128-1.jpg', hidden: true },
      { name: "SJ Women's Hair Clip, Lite Brown, SC-00630", price: 368, image: 'https://media.naheed.pk/catalog/product/cache/f69f58396c302047f779d3a7206e314c/1/3/1348091-1.jpg', hidden: true },
    ],
  },
};
