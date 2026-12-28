import { BigSection } from './ProductSection';

const products = [
  { id: 'frz1', name: 'Panda Fries Straight Cut', price: 599, weight: '750g', imageURL: '/products/1705316160076.webp' },
  { id: 'frz2', name: 'Monsalwa Aloo Samosa', price: 425, weight: '400g', imageURL: '/products/12628366-0-M.webp' },
  { id: 'frz3', name: 'Menu Chicken Fries', price: 845, weight: '600g', imageURL: '/products/1739877608030.webp' },
  { id: 'frz4', name: 'Sabroso Saver Tikka Topping', price: 1085, weight: '500g', imageURL: '/products/308327.webp' },
  { id: 'frz5', name: 'Sufi Plain Paratha 20 Pcs', price: 940, weight: '20 pcs', imageURL: '/products/12640464-0-M.webp' },
  { id: 'frz6', name: 'Mon Salwa Paratha Lachydar', price: 210, weight: '5 pcs', imageURL: '/products/12624548-0-M.webp' },
  { id: 'frz8', name: "K&N's Chicken Nuggets", price: 505, weight: '270g', imageURL: '/products/pack/kn-chicken-nuggets.webp' },
  { id: 'frz11', name: 'Panda Fries Crinkle Cut', price: 695, weight: '1 KG', imageURL: '/products/pack/panda-crinkle-cut-fries.webp' },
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
