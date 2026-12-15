import { BigSection } from './ProductSection';

const products = [
  { id: 'frz1', name: 'Panda Fries Straight Cut', price: 599, originalPrice: 699, weight: '750g', stock: 'In Stock', imageURL: '/products/1705316160076.webp' },
  { id: 'frz2', name: 'Monsalwa Aloo Samosa', price: 425, weight: '400g', stock: 'In Stock', imageURL: '/products/12628366-0-M.webp' },
  { id: 'frz3', name: 'Menu Chicken Fries', price: 945, weight: '400g', stock: 'In Stock', imageURL: '/products/1739877608030.webp' },
  { id: 'frz4', name: 'Sabroso Saver Tikka Topping', price: 1120, weight: '500g', stock: 'In Stock', imageURL: '/products/308327.webp' },
  { id: 'frz5', name: 'Sufi Plain Paratha 20 Pcs', price: 795, originalPrice: 920, weight: '20 pcs', stock: 'Many in stock', imageURL: '/products/12640464-0-M.webp' },
  { id: 'frz6', name: 'Mon Salwa Paratha Lachydar', price: 599, weight: '5 pcs', stock: 'In Stock', imageURL: '/products/12624548-0-M.webp' },
  { id: 'frz7', name: 'Monsalwa Spring Rolls 30 Pcs', price: 549, weight: '30 pcs', stock: 'In Stock', imageURL: '/products/12628366-0-M.webp' },
  { id: 'frz8', name: "K&N's Chicken Nuggets", price: 875, originalPrice: 1020, weight: '400g', stock: 'In Stock', imageURL: '/products/1739877608030.webp' },
  { id: 'frz9', name: 'Menu Zinger Burger Patty', price: 759, weight: '4 pcs', stock: 'In Stock', imageURL: '/products/308327.webp' },
  { id: 'frz10', name: 'Shaan Frozen Seekh Kabab', price: 649, weight: '400g', stock: 'In Stock', imageURL: '/products/12624548-0-M.webp' },
  { id: 'frz11', name: 'Panda Fries Crinkle Cut', price: 749, weight: '1 KG', stock: 'In Stock', imageURL: '/products/1705316160076.webp' },
  { id: 'frz12', name: 'Country Range Frozen Pizza', price: 895, weight: '350g', stock: 'In Stock', imageURL: '/products/12640464-0-M.webp' },
];

export default function FrozenFoodSection() {
  return (
    <BigSection
      title="Frozen Food"
      sideImage="/banners/side-frozen.webp"
      seeMoreLink="/category/frozen-foods"
      products={products}
    />
  );
}
