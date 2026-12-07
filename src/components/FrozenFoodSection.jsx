import { BigSection } from './ProductSection';

const products = [
  { id: 'frz1', name: 'Panda Fries Straight Cut', price: 599, imageURL: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg' },
  { id: 'frz2', name: 'Monsalwa Aloo Samosa', price: 425, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg' },
  { id: 'frz3', name: 'Menu Chicken Fries', price: 945, imageURL: 'https://prodimages.metro-online.pk/Products/1739877608030.jpg' },
  { id: 'frz4', name: 'Sabroso Saver Tikka Topping', price: 1120, imageURL: 'https://prodimages.metro-online.pk/Products/308327.png' },
  { id: 'frz5', name: 'Sufi Plain Paratha 20 Pcs', price: 795, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12640464-0-M.jpg' },
  { id: 'frz6', name: 'Mon Salwa Paratha Lachydar', price: 599, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624548-0-M.jpg' },
  { id: 'frz7', name: 'Monsalwa Spring Rolls 30 Pcs', price: 549, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg' },
  { id: 'frz8', name: 'K&Ns Chicken Nuggets 400GM', price: 875, imageURL: 'https://prodimages.metro-online.pk/Products/1739877608030.jpg' },
  { id: 'frz9', name: 'Menu Zinger Burger Patty 4Pcs', price: 759, imageURL: 'https://prodimages.metro-online.pk/Products/308327.png' },
  { id: 'frz10', name: 'Shaan Frozen Seekh Kabab 400GM', price: 649, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624548-0-M.jpg' },
  { id: 'frz11', name: 'Panda Fries Crinkle Cut 1KG', price: 749, imageURL: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg' },
  { id: 'frz12', name: 'Country Range Frozen Pizza 350GM', price: 895, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12640464-0-M.jpg' },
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
