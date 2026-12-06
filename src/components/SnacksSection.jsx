import { BigSection } from './ProductSection';

// Snacks — from Metro API (store=10)
const products = [
  { name: 'Peek Freans Sooper Snack Pack', price: 'Rs. 320', imageURL: 'https://prodimages.metro-online.pk/Products/324227.webp' },
  { name: 'Peek Freans Choco Lava Munch Pack', price: 'Rs. 398', imageURL: 'https://prodimages.metro-online.pk/Products/324201.webp' },
  { name: 'Peek Freans Sooper Ticky Pack', price: 'Rs. 354', imageURL: 'https://prodimages.metro-online.pk/Products/336708.jpg' },
  { name: 'Hilal Wispy Twin Chocolate Box', price: 'Rs. 236', imageURL: 'https://prodimages.metro-online.pk/Products/339516.webp' },
  { name: 'Hilal Wispy Twin Strawberry Box', price: 'Rs. 236', imageURL: 'https://prodimages.metro-online.pk/Products/339515.webp' },
  { name: 'Wah Moong Dal 200GM', price: 'Rs. 247', imageURL: 'https://prodimages.metro-online.pk/Products/1690903408045.jpg' },
];

export default function SnacksSection() {
  return (
    <BigSection
      title="Snacks"
      sideImage="https://v2.metro-online.pk/CMS/f908dde2-7eaf-4279-aa66-98b4375b3fcd.jpeg"
      seeMoreLink="/category/grocery/snacks"
      products={products}
    />
  );
}
