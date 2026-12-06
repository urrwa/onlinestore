import { BigSection } from './ProductSection';

// Frozen Food — from Metro API (store=10)
const products = [
  { name: 'Panda Fries Straight Cut', price: 'Rs. 599', imageURL: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg' },
  { name: 'Monsalwa Aloo Samosa', price: 'Rs. 425', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg' },
  { name: 'Menu Chicken Fries', price: 'Rs. 945', imageURL: 'https://prodimages.metro-online.pk/Products/1739877608030.jpg' },
  { name: 'Sabroso Saver Tikka Topping', price: 'Rs. 1,120', imageURL: 'https://prodimages.metro-online.pk/Products/308327.png' },
  { name: 'Sufi Plain Paratha 20 Pcs', price: 'Rs. 795', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12640464-0-M.jpg' },
  { name: 'Mon Salwa Paratha Lachydar', price: 'Rs. 599', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624548-0-M.jpg' },
];

export default function FrozenFoodSection() {
  return (
    <BigSection
      title="Frozen Food"
      sideImage="https://v2.metro-online.pk/CMS/a5080d0c-8fa7-47af-a054-094ec203c7cb.jpeg"
      seeMoreLink="/category/frozen-food"
      products={products}
    />
  );
}
