import { BigSection } from './ProductSection';

const products = [
  { id: 'tc1', name: 'Lipton Black Tea Leaf', price: 945, weight: '430g', imageURL: '/products/1752220509792.webp' },
  { id: 'tc2', name: 'Islamabad Tea Leaf Blend', price: 1819, weight: '900g', imageURL: '/products/1781090356274.webp' },
  { id: 'tc3', name: 'Vital Tea Leaves', price: 1795, weight: '900g', imageURL: '/products/12627514-0-M.webp' },
  { id: 'tc4', name: 'Islamabad Tea Leaf 430g', price: 934, weight: '430g', imageURL: '/products/1781090844257.webp' },
  { id: 'tc5', name: 'Lipton Black Tea 900g', price: 1845, weight: '900g', imageURL: '/products/1692957387188.webp' },
  { id: 'tc6', name: 'Supreme Black Tea Leaf', price: 1795, weight: '900g', imageURL: '/products/1752220629406.webp' },
  { id: 'tc7', name: 'Nescafe Classic Coffee', price: 1395, weight: '100g', imageURL: '/products/list/nescafe-classic-100-g.webp' },
  { id: 'tc8', name: 'Tapal Danedar Tea', price: 1845, weight: '900g', imageURL: '/products/12631638-0-M.webp' },
  { id: 'tc9', name: 'Nestle Milo Cocoa Malt', price: 1695, weight: '400g', imageURL: '/products/list/nestle-milo-active-go-tin-400-g.webp' },
  { id: 'tc10', name: 'Lipton Green Tea 100 Bags', price: 749, weight: '100 bags', imageURL: '/products/pack/lipton-green-tea.webp' },
  { id: 'tc11', name: 'Nescafe 3 in 1 Sachets', price: 549, weight: '10 sachets', imageURL: '/products/pack/nescafe-3-in-1.webp' },
  { id: 'tc12', name: 'Supreme Tea', price: 499, weight: '190g', imageURL: '/products/list/supreme-tea-170-g.webp' },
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
