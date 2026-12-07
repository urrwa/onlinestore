import { BigSection } from './ProductSection';

const products = [
  { id: 'snk1', name: 'Peek Freans Sooper Snack Pack', price: 320, imageURL: 'https://prodimages.metro-online.pk/Products/324227.webp' },
  { id: 'snk2', name: 'Peek Freans Choco Lava Munch Pack', price: 398, imageURL: 'https://prodimages.metro-online.pk/Products/324201.webp' },
  { id: 'snk3', name: 'Peek Freans Sooper Ticky Pack', price: 354, imageURL: 'https://prodimages.metro-online.pk/Products/336708.jpg' },
  { id: 'snk4', name: 'Hilal Wispy Twin Chocolate Box', price: 236, imageURL: 'https://prodimages.metro-online.pk/Products/339516.webp' },
  { id: 'snk5', name: 'Hilal Wispy Twin Strawberry Box', price: 236, imageURL: 'https://prodimages.metro-online.pk/Products/339515.webp' },
  { id: 'snk6', name: 'Wah Moong Dal 200GM', price: 247, imageURL: 'https://prodimages.metro-online.pk/Products/1690903408045.jpg' },
  { id: 'snk7', name: 'Lays Classic Salted 34GM x12', price: 599, imageURL: 'https://prodimages.metro-online.pk/Products/324227.webp' },
  { id: 'snk8', name: 'Kurkure Masala Munch 55GM', price: 85, imageURL: 'https://prodimages.metro-online.pk/Products/324201.webp' },
  { id: 'snk9', name: 'Oreo Original Biscuit 137GM', price: 199, imageURL: 'https://prodimages.metro-online.pk/Products/336708.jpg' },
  { id: 'snk10', name: 'Bisconni Cocomo Family Pack', price: 285, imageURL: 'https://prodimages.metro-online.pk/Products/339516.webp' },
  { id: 'snk11', name: 'Kolson Slanty Jalapeno 95GM', price: 95, imageURL: 'https://prodimages.metro-online.pk/Products/339515.webp' },
  { id: 'snk12', name: 'Cadbury Dairy Milk 40GM', price: 165, imageURL: 'https://prodimages.metro-online.pk/Products/1690903408045.jpg' },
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
