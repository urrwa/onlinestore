import { BigSection } from './ProductSection';

const products = [
  { id: 'frz1', name: 'Panda Fries Straight Cut', price: 599, originalPrice: 699, weight: '750g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg' },
  { id: 'frz2', name: 'Monsalwa Aloo Samosa', price: 425, originalPrice: 499, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg' },
  { id: 'frz3', name: 'Menu Chicken Fries', price: 945, originalPrice: 1099, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1739877608030.jpg' },
  { id: 'frz4', name: 'Sabroso Saver Tikka Topping', price: 1120, originalPrice: 1299, weight: '500g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/308327.png' },
  { id: 'frz5', name: 'Sufi Plain Paratha 20 Pcs', price: 795, originalPrice: 920, weight: '20 pcs', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12640464-0-M.jpg' },
  { id: 'frz6', name: 'Mon Salwa Paratha Lachydar', price: 599, originalPrice: 699, weight: '5 pcs', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624548-0-M.jpg' },
  { id: 'frz7', name: 'Monsalwa Spring Rolls 30 Pcs', price: 549, originalPrice: 650, weight: '30 pcs', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg' },
  { id: 'frz8', name: "K&N's Chicken Nuggets", price: 875, originalPrice: 1020, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1739877608030.jpg' },
  { id: 'frz9', name: 'Menu Zinger Burger Patty', price: 759, originalPrice: 899, weight: '4 pcs', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/308327.png' },
  { id: 'frz10', name: 'Shaan Frozen Seekh Kabab', price: 649, originalPrice: 750, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624548-0-M.jpg' },
  { id: 'frz11', name: 'Panda Fries Crinkle Cut', price: 749, originalPrice: 870, weight: '1 KG', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg' },
  { id: 'frz12', name: 'Country Range Frozen Pizza', price: 895, originalPrice: 1050, weight: '350g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12640464-0-M.jpg' },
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
