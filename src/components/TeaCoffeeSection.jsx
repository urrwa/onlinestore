import { BigSection } from './ProductSection';

const products = [
  { id: 'tc1', name: 'Lipton Black Tea Leaf', price: 1050, originalPrice: 1220, weight: '430g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1752220509792.jpg' },
  { id: 'tc2', name: 'Islamabad Tea Leaf Blend', price: 1819, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090356274.jpg' },
  { id: 'tc3', name: 'Vital Tea Leaves', price: 1819, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627514-0-M.jpg' },
  { id: 'tc4', name: 'Islamabad Tea Leaf 430g', price: 934, weight: '430g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090844257.jpg' },
  { id: 'tc5', name: 'Lipton Black Tea 900g', price: 1999, originalPrice: 2299, weight: '900g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1692957387188.jpg' },
  { id: 'tc6', name: 'Supreme Black Tea Leaf', price: 1850, weight: '900g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1752220629406.jpg' },
  { id: 'tc7', name: 'Nescafe Classic Coffee', price: 1499, originalPrice: 1750, weight: '100g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1752220509792.jpg' },
  { id: 'tc8', name: 'Tapal Danedar Tea', price: 1750, weight: '900g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627514-0-M.jpg' },
  { id: 'tc9', name: 'Nestle Milo Cocoa Malt', price: 899, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090844257.jpg' },
  { id: 'tc10', name: 'Lipton Green Tea 100 Bags', price: 749, weight: '100 bags', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1692957387188.jpg' },
  { id: 'tc11', name: 'Nescafe 3 in 1 Sachets', price: 549, weight: '10 sachets', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1752220629406.jpg' },
  { id: 'tc12', name: 'Supreme Tea', price: 499, weight: '190g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090356274.jpg' },
];

export default function TeaCoffeeSection() {
  return (
    <BigSection
      title="Tea and Coffee"
      sideImage="https://v2.metro-online.pk/CMS/f320b58d-1b1e-41b9-8d63-09525783a5f0.jpeg"
      seeMoreLink="/category/grocery/tea-and-coffee"
      products={products}
    />
  );
}
