import { BigSection } from './ProductSection';

// Commodities — from Metro API (store=10)
const products = [
  { name: 'Ok Red Lobia Whole', price: 'Rs. 198', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632953-0-M.jpg' },
  { name: 'Ok Daal Mong Washed Whole', price: 'Rs. 295', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg' },
  { name: 'Metro Chef Kainat Sella Rice Whole 5KG', price: 'Rs. 1,749', imageURL: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg' },
  { name: 'Ok Lobia Red Whole', price: 'Rs. 399', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641355-0-M.jpg' },
  { name: 'Ok White Chana Big Whole', price: 'Rs. 285', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12642739-0-M.jpg' },
  { name: 'Ok Daal Chana Whole', price: 'Rs. 289', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg' },
];

export default function PulsesSection() {
  return (
    <BigSection
      title="Commodities"
      sideImage="https://v2.metro-online.pk/CMS/acc1f3f2-4490-4959-8080-13297f946dff.jpeg"
      seeMoreLink="/category/cooking-essentials/commodities"
      products={products}
    />
  );
}
