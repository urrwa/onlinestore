import { BigSection } from './ProductSection';

// Health and Beauty — from Metro API (store=10)
const products = [
  { name: 'Hemani Hydra Fresh Foaming Facewash', price: 'Rs. 619', imageURL: 'https://prodimages.metro-online.pk/Products/330121.webp' },
  { name: 'Hemani Neem Anti Acne Foaming Facewash', price: 'Rs. 619', imageURL: 'https://prodimages.metro-online.pk/Products/330119.webp' },
  { name: 'Ponds Lotion Triple Vitamin 50ML', price: 'Rs. 245', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg' },
  { name: "Pond's Superlight Gel", price: 'Rs. 1,180', imageURL: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg' },
  { name: 'Fine Life Handwash Luxury', price: 'Rs. 499', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg' },
  { name: 'Fine Life Handwash Coconut', price: 'Rs. 499', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg' },
];

export default function HealthBeautySection() {
  return (
    <BigSection
      title="Health and Beauty"
      sideImage="https://v2.metro-online.pk/CMS/a85c483c-30d4-400a-b4ac-3bf227a59a13.jpeg"
      seeMoreLink="/category/health-and-beauty"
      products={products}
    />
  );
}
