import { BigSection } from './ProductSection';

const products = [
  { id: 'snk1', name: 'Peek Freans Sooper Snack Pack', price: 320, originalPrice: 375, weight: '100g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/324227.webp' },
  { id: 'snk2', name: 'Peek Freans Choco Lava Munch Pack', price: 398, originalPrice: 460, weight: '126g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/324201.webp' },
  { id: 'snk3', name: 'Peek Freans Sooper Ticky Pack', price: 354, originalPrice: 410, weight: '112g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/336708.jpg' },
  { id: 'snk4', name: 'Hilal Wispy Twin Chocolate Box', price: 236, originalPrice: 275, weight: '2 pcs', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/339516.webp' },
  { id: 'snk5', name: 'Hilal Wispy Twin Strawberry Box', price: 236, originalPrice: 275, weight: '2 pcs', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/339515.webp' },
  { id: 'snk6', name: 'Wah Moong Dal', price: 247, originalPrice: 290, weight: '200g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1690903408045.jpg' },
  { id: 'snk7', name: 'Lays Classic Salted x12', price: 599, originalPrice: 700, weight: '34g x12', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/324227.webp' },
  { id: 'snk8', name: 'Kurkure Masala Munch', price: 85, originalPrice: 100, weight: '55g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/324201.webp' },
  { id: 'snk9', name: 'Oreo Original Biscuit', price: 199, originalPrice: 235, weight: '137g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/336708.jpg' },
  { id: 'snk10', name: 'Bisconni Cocomo Family Pack', price: 285, originalPrice: 335, weight: '310g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/339516.webp' },
  { id: 'snk11', name: 'Kolson Slanty Jalapeno', price: 95, originalPrice: 115, weight: '95g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/339515.webp' },
  { id: 'snk12', name: 'Cadbury Dairy Milk', price: 165, originalPrice: 199, weight: '40g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1690903408045.jpg' },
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
