import { BigSection } from './ProductSection';

const products = [
  { id: 'tc1', name: 'Lipton Black Tea Leaf', price: 1015, weight: '430g', imageURL: '/products/1752220509792.webp' },
  { id: 'tc2', name: 'Islamabad Tea Leaf Blend', price: 1819, weight: '900g', imageURL: '/products/1781090356274.webp' },
  { id: 'tc3', name: 'Vital Tea Leaves', price: 1795, weight: '900g', imageURL: '/products/12627514-0-M.webp' },
  { id: 'tc4', name: 'Islamabad Tea Leaf 430g', price: 934, weight: '430g', imageURL: '/products/1781090844257.webp' },
  { id: 'tc5', name: 'Lipton Black Tea 900g', price: 1945, weight: '900g', imageURL: '/products/1692957387188.webp' },
  { id: 'tc6', name: 'Supreme Black Tea Leaf', price: 1795, weight: '900g', imageURL: '/products/1752220629406.webp' },
  { id: 'tc7', name: 'Nescafe Classic Coffee', price: 2095, weight: '100g', imageURL: '/products/list/nescafe-classic-100-g.webp' },
  { id: 'tc8', name: 'Tapal Danedar Tea', price: 1755, weight: '900g', imageURL: '/products/12631638-0-M.webp' },
  { id: 'tc9', name: 'Nestle Milo Cocoa Malt', price: 1695, weight: '400g', imageURL: '/products/list/nestle-milo-active-go-tin-400-g.webp' },
  { id: 'tc12', name: 'Supreme Tea', price: 399, weight: '170g', imageURL: '/products/list/supreme-tea-170-g.webp' },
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
