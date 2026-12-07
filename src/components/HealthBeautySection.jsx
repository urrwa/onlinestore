import { BigSection } from './ProductSection';

const products = [
  { id: 'hb1', name: 'Hemani Hydra Fresh Foaming Facewash', price: 619, originalPrice: 720, weight: '100ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/330121.webp' },
  { id: 'hb2', name: 'Hemani Neem Anti Acne Foaming Facewash', price: 619, originalPrice: 720, weight: '100ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/330119.webp' },
  { id: 'hb3', name: 'Ponds Lotion Triple Vitamin', price: 245, originalPrice: 285, weight: '50ml', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg' },
  { id: 'hb4', name: "Pond's Superlight Gel", price: 1180, originalPrice: 1350, weight: '75ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg' },
  { id: 'hb5', name: 'Fine Life Handwash Luxury', price: 499, originalPrice: 570, weight: '500ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg' },
  { id: 'hb6', name: 'Fine Life Handwash Coconut', price: 499, originalPrice: 570, weight: '500ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg' },
  { id: 'hb7', name: 'Sunsilk Shampoo Soft & Smooth', price: 599, originalPrice: 680, weight: '320ml', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg' },
  { id: 'hb8', name: 'Head & Shoulders Anti Dandruff', price: 549, originalPrice: 625, weight: '185ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/330119.webp' },
  { id: 'hb9', name: 'Palmolive Body Wash Luminous Oils', price: 799, originalPrice: 920, weight: '500ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg' },
  { id: 'hb10', name: 'Lifebuoy Total 10 Soap x3', price: 285, originalPrice: 330, weight: '135g x3', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/330121.webp' },
  { id: 'hb11', name: 'Colgate Total Toothpaste', price: 349, originalPrice: 399, weight: '150g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg' },
  { id: 'hb12', name: 'Dettol Original Soap x4', price: 395, originalPrice: 460, weight: '115g x4', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg' },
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
