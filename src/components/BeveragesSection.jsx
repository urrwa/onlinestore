import { BigSection } from './ProductSection';

// Beverages — from Metro API (store=10)
const products = [
  { name: 'Sprite Can 250ml', price: 'Rs. 99', imageURL: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg' },
  { name: 'Fanta Can 250ml', price: 'Rs. 99', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620874-0-M.jpg' },
  { name: 'Coca Cola Can 250 ML', price: 'Rs. 99', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
  { name: 'Shezan Mango 250ML x 24', price: 'Rs. 979', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg' },
  { name: 'Regal Siprus Mango Nectar', price: 'Rs. 455', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639972-0-M.jpg' },
  { name: 'Regal Siprus Pomegranate Nectar', price: 'Rs. 455', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12633161-0-M.jpg' },
];

export default function BeveragesSection() {
  return (
    <BigSection
      title="Beverages"
      sideImage="https://v2.metro-online.pk/CMS/9580c189-6b40-4b05-8ca1-7f91e6e00463.jpeg"
      seeMoreLink="/category/beverages"
      products={products}
    />
  );
}
