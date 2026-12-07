import { BigSection } from './ProductSection';

const products = [
  { id: 'hb1', name: 'Hemani Hydra Fresh Foaming Facewash', price: 619, imageURL: 'https://prodimages.metro-online.pk/Products/330121.webp' },
  { id: 'hb2', name: 'Hemani Neem Anti Acne Foaming Facewash', price: 619, imageURL: 'https://prodimages.metro-online.pk/Products/330119.webp' },
  { id: 'hb3', name: 'Ponds Lotion Triple Vitamin 50ML', price: 245, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg' },
  { id: 'hb4', name: "Pond's Superlight Gel", price: 1180, imageURL: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg' },
  { id: 'hb5', name: 'Fine Life Handwash Luxury', price: 499, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg' },
  { id: 'hb6', name: 'Fine Life Handwash Coconut', price: 499, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg' },
  { id: 'hb7', name: 'Sunsilk Shampoo Soft & Smooth 320ML', price: 599, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg' },
  { id: 'hb8', name: 'Head & Shoulders Anti Dandruff 185ML', price: 549, imageURL: 'https://prodimages.metro-online.pk/Products/330119.webp' },
  { id: 'hb9', name: 'Palmolive Body Wash Luminous Oils 500ML', price: 799, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg' },
  { id: 'hb10', name: 'Lifebuoy Total 10 Soap 135GM x3', price: 285, imageURL: 'https://prodimages.metro-online.pk/Products/330121.webp' },
  { id: 'hb11', name: 'Colgate Total Toothpaste 150GM', price: 349, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg' },
  { id: 'hb12', name: 'Dettol Original Soap 115GM x4', price: 395, imageURL: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg' },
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
