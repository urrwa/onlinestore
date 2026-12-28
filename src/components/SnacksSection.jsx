import { BigSection } from './ProductSection';

const products = [
  { id: 'snk1', name: 'Peek Freans Sooper Snack Pack', price: 320, weight: '100g', imageURL: '/products/324227.webp' },
  { id: 'snk2', name: 'Peek Freans Choco Lava Munch Pack', price: 398, weight: '126g', imageURL: '/products/324201.webp' },
  { id: 'snk3', name: 'Peek Freans Sooper Ticky Pack', price: 360, weight: '112g', imageURL: '/products/336708.webp' },
  { id: 'snk4', name: 'Hilal Wispy Twin Chocolate Box', price: 240, weight: '2 pcs', imageURL: '/products/339516.webp' },
  { id: 'snk5', name: 'Hilal Wispy Twin Strawberry Box', price: 240, weight: '2 pcs', imageURL: '/products/339515.webp' },
  { id: 'snk6', name: 'Wah Moong Dal', price: 247, weight: '200g', imageURL: '/products/1690903408045.webp' },
  { id: 'snk12', name: 'Cadbury Dairy Milk', price: 145, weight: '36g', imageURL: '/products/list/cadbury-dairy-milk-56-g.webp' },
];

export default function SnacksSection() {
  return (
    <BigSection
      title="Snacks"
      sideImage="/banners/side-snacks.webp"
      seeMoreLink="/category/snacks-confectionery"
      products={products}
    />
  );
}
