import { BigSection } from './ProductSection';

const products = [
  { id: 'bev1', name: 'Sprite Can 250ml', price: 99, imageURL: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg' },
  { id: 'bev2', name: 'Fanta Can 250ml', price: 99, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620874-0-M.jpg' },
  { id: 'bev3', name: 'Coca Cola Can 250 ML', price: 99, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
  { id: 'bev4', name: 'Shezan Mango 250ML x 24', price: 979, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg' },
  { id: 'bev5', name: 'Regal Siprus Mango Nectar', price: 455, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639972-0-M.jpg' },
  { id: 'bev6', name: 'Regal Siprus Pomegranate Nectar', price: 455, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12633161-0-M.jpg' },
  { id: 'bev7', name: 'Pepsi 1.5 Litre', price: 149, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
  { id: 'bev8', name: 'Nestle Pure Life Water 1.5L x6', price: 540, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639972-0-M.jpg' },
  { id: 'bev9', name: 'Sting Energy Drink 250ML', price: 85, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620874-0-M.jpg' },
  { id: 'bev10', name: 'Olfrut Apple Juice 250ML x6', price: 495, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12633161-0-M.jpg' },
  { id: 'bev11', name: 'Minute Maid Orange 400ML', price: 109, imageURL: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg' },
  { id: 'bev12', name: 'Red Bull Energy Drink 250ML', price: 299, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg' },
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
