import { BigSection } from './ProductSection';

const products = [
  { id: 'pls1', name: 'Ok Red Lobia Whole', price: 198, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632953-0-M.jpg' },
  { id: 'pls2', name: 'Ok Daal Mong Washed Whole', price: 295, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg' },
  { id: 'pls3', name: 'Kainat Sella Rice 5KG', price: 1749, originalPrice: 1950, weight: '5 KG', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg' },
  { id: 'pls4', name: 'Ok Lobia Red Whole', price: 399, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641355-0-M.jpg' },
  { id: 'pls5', name: 'Ok White Chana Big Whole', price: 285, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12642739-0-M.jpg' },
  { id: 'pls6', name: 'Ok Daal Chana Whole', price: 289, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg' },
  { id: 'pls7', name: 'Shangrila Basmati Rice 5KG', price: 1299, originalPrice: 1499, weight: '5 KG', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg' },
  { id: 'pls8', name: 'Ok Daal Masoor Whole', price: 245, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg' },
  { id: 'pls9', name: 'Ok Daal Moong Yellow', price: 275, originalPrice: 310, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg' },
  { id: 'pls10', name: 'Super Kernel Basmati Rice 1KG', price: 299, weight: '1 KG', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12642739-0-M.jpg' },
  { id: 'pls11', name: 'Ok Daal Mash Whole', price: 319, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641355-0-M.jpg' },
  { id: 'pls12', name: 'National Chana Dal 500GM', price: 189, originalPrice: 220, weight: '500g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632953-0-M.jpg' },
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
