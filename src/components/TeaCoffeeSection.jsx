import { BigSection } from './ProductSection';

const products = [
  { id: 'tc1', name: 'LIPTON BLACK TEA LEAF 430G', price: 1050, imageURL: 'https://prodimages.metro-online.pk/Products/1752220509792.jpg' },
  { id: 'tc2', name: 'Islamabad Tea Leaf Blend 900GM', price: 1819, imageURL: 'https://prodimages.metro-online.pk/Misc/1781090356274.jpg' },
  { id: 'tc3', name: 'Vital Tea Leaves 900GM', price: 1819, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627514-0-M.jpg' },
  { id: 'tc4', name: 'Islamabad Tea Leaf Blend 430GM', price: 934, imageURL: 'https://prodimages.metro-online.pk/Misc/1781090844257.jpg' },
  { id: 'tc5', name: 'Lipton Black Tea Leaf', price: 1999, imageURL: 'https://prodimages.metro-online.pk/Products/1692957387188.jpg' },
  { id: 'tc6', name: 'Supreme Black Tea Leaf 900GM CP', price: 1850, imageURL: 'https://prodimages.metro-online.pk/Products/1752220629406.jpg' },
  { id: 'tc7', name: 'Nescafe Classic Coffee 100GM', price: 1499, imageURL: 'https://prodimages.metro-online.pk/Products/1752220509792.jpg' },
  { id: 'tc8', name: 'Tapal Danedar Tea 900GM', price: 1750, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627514-0-M.jpg' },
  { id: 'tc9', name: 'Nestle Milo Cocoa Malt 400GM', price: 899, imageURL: 'https://prodimages.metro-online.pk/Misc/1781090844257.jpg' },
  { id: 'tc10', name: 'Lipton Green Tea 100 Bags', price: 749, imageURL: 'https://prodimages.metro-online.pk/Products/1692957387188.jpg' },
  { id: 'tc11', name: 'Nescafe 3 in 1 Sachets x10', price: 549, imageURL: 'https://prodimages.metro-online.pk/Products/1752220629406.jpg' },
  { id: 'tc12', name: 'Supreme Tea 190GM', price: 499, imageURL: 'https://prodimages.metro-online.pk/Misc/1781090356274.jpg' },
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
