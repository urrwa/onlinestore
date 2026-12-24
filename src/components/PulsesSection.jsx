import { BigSection } from './ProductSection';

const products = [
  { id: 'pls1', name: 'Ok Red Lobia Whole', price: 198, weight: '900g', imageURL: '/products/loose/red-lobia.webp' },
  { id: 'pls2', name: 'Ok Daal Mong Washed Whole', price: 295, weight: '900g', imageURL: '/products/loose/moong-dal.webp' },
  { id: 'pls3', name: 'Kainat Sella Rice 5KG', price: 1749, weight: '5 KG', imageURL: '/products/loose/sella-rice.webp' },
  { id: 'pls4', name: 'Ok Lobia Red Whole', price: 399, weight: '900g', imageURL: '/products/loose/red-lobia.webp' },
  { id: 'pls5', name: 'Ok White Chana Big Whole', price: 285, weight: '900g', imageURL: '/products/loose/white-chana.webp' },
  { id: 'pls6', name: 'Ok Daal Chana Whole', price: 289, weight: '900g', imageURL: '/products/loose/chana-dal.webp' },
  { id: 'pls7', name: 'Shangrila Basmati Rice 5KG', price: 1299, weight: '5 KG', imageURL: '/products/loose/basmati-rice.webp' },
  { id: 'pls8', name: 'Ok Daal Masoor Whole', price: 245, weight: '900g', imageURL: '/products/loose/brown-masoor-dal.webp' },
  { id: 'pls9', name: 'Ok Daal Moong Yellow', price: 275, weight: '900g', imageURL: '/products/loose/moong-dal.webp' },
  { id: 'pls10', name: 'Super Kernel Basmati Rice 1KG', price: 299, weight: '1 KG', imageURL: '/products/loose/basmati-rice.webp' },
  { id: 'pls11', name: 'Ok Daal Mash Whole', price: 319, weight: '900g', imageURL: '/products/loose/mash-dal.webp' },
  { id: 'pls12', name: 'National Chana Dal 500GM', price: 189, weight: '500g', imageURL: '/products/loose/chana-dal.webp' },
];

export default function PulsesSection() {
  return (
    <BigSection
      title="Commodities"
      sideImage="/banners/side-pulses.webp"
      seeMoreLink="/category/food-grocery"
      products={products}
    />
  );
}
