import { BigSection } from './ProductSection';

const products = [
  { id: 'bev1', name: 'Sprite Can', price: 99, weight: '250ml', imageURL: '/products/1711519012118.webp' },
  { id: 'bev2', name: 'Fanta Can', price: 99, weight: '250ml', imageURL: '/products/12620874-0-M.webp' },
  { id: 'bev3', name: 'Coca Cola Can', price: 99, weight: '250ml', imageURL: '/products/12635520-0-M.webp' },
  { id: 'bev4', name: 'Shezan Mango Juice x24', price: 979, originalPrice: 1150, weight: '250ml x24', imageURL: '/products/12620540-0-M.webp' },
  { id: 'bev5', name: 'Regal Siprus Mango Nectar', price: 455, weight: '1 Litre', imageURL: '/products/12639972-0-M.webp' },
  { id: 'bev6', name: 'Regal Siprus Pomegranate Nectar', price: 455, weight: '1 Litre', imageURL: '/products/12633161-0-M.webp' },
  { id: 'bev7', name: 'Pepsi Bottle', price: 149, originalPrice: 175, weight: '1.5 Litre', imageURL: '/products/12635520-0-M.webp' },
  { id: 'bev8', name: 'Nestle Pure Life Water x6', price: 540, weight: '1.5L x6', imageURL: '/products/12639972-0-M.webp' },
  { id: 'bev9', name: 'Sting Energy Drink', price: 85, weight: '250ml', imageURL: '/products/12620874-0-M.webp' },
  { id: 'bev10', name: 'Olfrut Apple Juice x6', price: 495, originalPrice: 570, weight: '250ml x6', imageURL: '/products/12633161-0-M.webp' },
  { id: 'bev11', name: 'Minute Maid Orange', price: 109, weight: '400ml', imageURL: '/products/1711519012118.webp' },
  { id: 'bev12', name: 'Red Bull Energy Drink', price: 299, weight: '250ml', imageURL: '/products/12620540-0-M.webp' },
];

export default function BeveragesSection() {
  return (
    <BigSection
      title="Beverages"
      sideImage="/banners/side-beverages.webp"
      seeMoreLink="/category/beverages"
      products={products}
    />
  );
}
