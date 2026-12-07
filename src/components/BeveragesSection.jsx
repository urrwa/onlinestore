import { BigSection } from './ProductSection';

const products = [
  { id: 'bev1', name: 'Sprite Can', price: 99, originalPrice: 120, weight: '250ml', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg' },
  { id: 'bev2', name: 'Fanta Can', price: 99, originalPrice: 120, weight: '250ml', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620874-0-M.jpg' },
  { id: 'bev3', name: 'Coca Cola Can', price: 99, originalPrice: 120, weight: '250ml', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
  { id: 'bev4', name: 'Shezan Mango Juice x24', price: 979, originalPrice: 1150, weight: '250ml x24', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg' },
  { id: 'bev5', name: 'Regal Siprus Mango Nectar', price: 455, originalPrice: 520, weight: '1 Litre', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639972-0-M.jpg' },
  { id: 'bev6', name: 'Regal Siprus Pomegranate Nectar', price: 455, originalPrice: 520, weight: '1 Litre', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12633161-0-M.jpg' },
  { id: 'bev7', name: 'Pepsi Bottle', price: 149, originalPrice: 175, weight: '1.5 Litre', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
  { id: 'bev8', name: 'Nestle Pure Life Water x6', price: 540, originalPrice: 620, weight: '1.5L x6', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639972-0-M.jpg' },
  { id: 'bev9', name: 'Sting Energy Drink', price: 85, originalPrice: 100, weight: '250ml', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620874-0-M.jpg' },
  { id: 'bev10', name: 'Olfrut Apple Juice x6', price: 495, originalPrice: 570, weight: '250ml x6', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12633161-0-M.jpg' },
  { id: 'bev11', name: 'Minute Maid Orange', price: 109, originalPrice: 130, weight: '400ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg' },
  { id: 'bev12', name: 'Red Bull Energy Drink', price: 299, originalPrice: 350, weight: '250ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg' },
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
