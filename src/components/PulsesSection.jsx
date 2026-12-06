import { BigSection } from './ProductSection';

const products = [
  { id: 'pls1', name: 'Ok Red Lobia Whole', price: 198, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632953-0-M.jpg' },
  { id: 'pls2', name: 'Ok Daal Mong Washed Whole', price: 295, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg' },
  { id: 'pls3', name: 'Kainat Sella Rice Whole 5KG', price: 1749, imageURL: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg' },
  { id: 'pls4', name: 'Ok Lobia Red Whole', price: 399, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641355-0-M.jpg' },
  { id: 'pls5', name: 'Ok White Chana Big Whole', price: 285, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12642739-0-M.jpg' },
  { id: 'pls6', name: 'Ok Daal Chana Whole', price: 289, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg' },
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
