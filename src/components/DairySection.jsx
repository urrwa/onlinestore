import { BigSection } from './ProductSection';

// Dairy — from Metro API (store=10)
const products = [
  { name: 'Fine Life UHT Milk 1L', price: 'Rs. 308', imageURL: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg' },
  { name: 'Fine Life UHT Milk 12 Pack', price: 'Rs. 3,699', imageURL: 'https://prodimages.metro-online.pk/Misc/1780646139430.jpg' },
  { name: 'MILKFIELDS UHT MILK 1L', price: 'Rs. 336', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639223-0-M.jpg' },
  { name: "Adam's Plain Yogurt", price: 'Rs. 250', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
  { name: 'Haleeb Cream', price: 'Rs. 220', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621241-0-M.jpg' },
  { name: 'Adam Cheddar Slices', price: 'Rs. 655', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg' },
];

export default function DairySection() {
  return (
    <BigSection
      title="Dairy"
      sideImage="https://v2.metro-online.pk/CMS/f8f63bd7-398a-4922-be57-ec1d4d063d50.jpeg"
      seeMoreLink="/category/dairy"
      products={products}
    />
  );
}
