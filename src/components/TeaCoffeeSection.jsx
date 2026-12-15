import { BigSection } from './ProductSection';

const products = [
  { id: 'tc1', name: 'Lipton Black Tea Leaf', price: 1050, originalPrice: 1220, weight: '430g', stock: 'Many in stock', imageURL: '/products/1752220509792.webp' },
  { id: 'tc2', name: 'Islamabad Tea Leaf Blend', price: 1819, weight: '900g', stock: 'In Stock', imageURL: '/products/1781090356274.webp' },
  { id: 'tc3', name: 'Vital Tea Leaves', price: 1819, weight: '900g', stock: 'In Stock', imageURL: '/products/12627514-0-M.webp' },
  { id: 'tc4', name: 'Islamabad Tea Leaf 430g', price: 934, weight: '430g', stock: 'In Stock', imageURL: '/products/1781090844257.webp' },
  { id: 'tc5', name: 'Lipton Black Tea 900g', price: 1999, originalPrice: 2299, weight: '900g', stock: 'Many in stock', imageURL: '/products/1692957387188.webp' },
  { id: 'tc6', name: 'Supreme Black Tea Leaf', price: 1850, weight: '900g', stock: 'In Stock', imageURL: '/products/1752220629406.webp' },
  { id: 'tc7', name: 'Nescafe Classic Coffee', price: 1499, originalPrice: 1750, weight: '100g', stock: 'In Stock', imageURL: '/products/1752220509792.webp' },
  { id: 'tc8', name: 'Tapal Danedar Tea', price: 1750, weight: '900g', stock: 'Many in stock', imageURL: '/products/12627514-0-M.webp' },
  { id: 'tc9', name: 'Nestle Milo Cocoa Malt', price: 899, weight: '400g', stock: 'In Stock', imageURL: '/products/1781090844257.webp' },
  { id: 'tc10', name: 'Lipton Green Tea 100 Bags', price: 749, weight: '100 bags', stock: 'In Stock', imageURL: '/products/1692957387188.webp' },
  { id: 'tc11', name: 'Nescafe 3 in 1 Sachets', price: 549, weight: '10 sachets', stock: 'Many in stock', imageURL: '/products/1752220629406.webp' },
  { id: 'tc12', name: 'Supreme Tea', price: 499, weight: '190g', stock: 'In Stock', imageURL: '/products/1781090356274.webp' },
];

export default function TeaCoffeeSection() {
  return (
    <BigSection
      title="Tea and Coffee"
      sideImage="/banners/side-tea-coffee.webp"
      seeMoreLink="/category/beverages"
      products={products}
    />
  );
}
