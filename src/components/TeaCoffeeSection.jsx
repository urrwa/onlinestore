import { BigSection } from './ProductSection';

const products = [
  { name: 'LIPTON BLACK TEA LEAF 430G', price: 'Rs. 1,050', imageURL: 'https://prodimages.metro-online.pk/Products/1752220509792.jpg' },
  { name: 'Islamabad Tea Leaf Blend 900GM', price: 'Rs. 1,819', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090356274.jpg?v=1781090356777' },
  { name: 'Vital Tea Leaves 900GM', price: 'Rs. 1,819', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627514-0-M.jpg' },
  { name: 'Islamabad Tea Leaf Blend 430GM', price: 'Rs. 934', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090844257.jpg?v=1781090844751' },
  { name: 'Lipton Black Tea Leaf', price: 'Rs. 1,999', imageURL: 'https://prodimages.metro-online.pk/Products/1692957387188.jpg' },
  { name: 'Supreme Black Tea Leaf 900GM CP', price: 'Rs. 1,850', imageURL: 'https://prodimages.metro-online.pk/Products/1752220629406.jpg' },
];

export default function TeaCoffeeSection() {
  return (
    <BigSection
      title="Tea and Coffee"
      sideImage="https://v2.metro-online.pk/CMS/f320b58d-1b1e-41b9-8d63-09525783a5f0.jpeg"
      seeMoreLink="https://www.metro-online.pk/category/grocery/tea-and-coffee"
      products={products}
    />
  );
}
