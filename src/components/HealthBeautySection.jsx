import { BigSection } from './ProductSection';

const products = [
  { id: 'hb1', name: 'Hemani Hydra Fresh Foaming Facewash', price: 619, weight: '100ml', imageURL: '/products/330121.webp' },
  { id: 'hb2', name: 'Hemani Neem Anti Acne Foaming Facewash', price: 619, weight: '100ml', imageURL: '/products/330119.webp' },
  { id: 'hb3', name: 'Ponds Lotion Triple Vitamin', price: 245, weight: '50ml', imageURL: '/products/12632491-0-M.webp' },
  { id: 'hb4', name: "Pond's Superlight Gel", price: 1180, weight: '75ml', imageURL: '/products/1732173702762.webp' },
  { id: 'hb5', name: 'Hand Wash Luxury', price: 499, weight: '500ml', imageURL: '/products/plain/handwash-green.webp' },
  { id: 'hb6', name: 'Hand Wash Coconut', price: 499, weight: '500ml', imageURL: '/products/plain/handwash-white.webp' },
  { id: 'hb7', name: 'Sunsilk Shampoo Soft & Smooth', price: 845, weight: '320ml', imageURL: '/products/pack/sunsilk-smooth.webp' },
  { id: 'hb8', name: 'Head & Shoulders Anti Dandruff', price: 549, weight: '185ml', imageURL: '/products/pack/head-shoulders-classic-clean.webp' },
  { id: 'hb9', name: 'Palmolive Body Wash Luminous Oils', price: 799, weight: '500ml', imageURL: '/products/palmolive-body-wash-500ml.webp' },
  { id: 'hb10', name: 'Lifebuoy Total 10 Soap x3', price: 380, weight: '135g x3', imageURL: '/products/pack/lifebuoy-total-soap.webp' },
  { id: 'hb11', name: 'Colgate Total Toothpaste', price: 495, weight: '150g', imageURL: '/products/colgate-total-150g.webp' },
  { id: 'hb12', name: 'Dettol Original Soap x4', price: 395, weight: '115g x4', imageURL: '/products/pack/dettol-original-soap.webp' },
];

export default function HealthBeautySection() {
  return (
    <BigSection
      title="Health and Beauty"
      sideImage="/banners/side-health-beauty.webp"
      seeMoreLink="/category/beauty-personal-care"
      products={products}
    />
  );
}
