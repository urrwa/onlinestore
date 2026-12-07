import { BigSection } from './ProductSection';

const products = [
  { id: 'dry1', name: 'Fine Life UHT Milk', price: 308, originalPrice: 355, weight: '1 Litre', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg' },
  { id: 'dry2', name: 'Fine Life UHT Milk 12 Pack', price: 3699, originalPrice: 4260, weight: '1L x12', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Misc/1780646139430.jpg' },
  { id: 'dry3', name: 'Milkfields UHT Milk', price: 336, originalPrice: 390, weight: '1 Litre', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639223-0-M.jpg' },
  { id: 'dry4', name: "Adam's Plain Yogurt", price: 250, originalPrice: 290, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
  { id: 'dry5', name: 'Haleeb Cream', price: 220, originalPrice: 260, weight: '200ml', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621241-0-M.jpg' },
  { id: 'dry6', name: 'Adam Cheddar Slices', price: 655, originalPrice: 750, weight: '200g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg' },
  { id: 'dry7', name: 'Nestle Nesquik Chocolate Milk', price: 419, originalPrice: 490, weight: '1 Litre', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg' },
  { id: 'dry8', name: 'Haleeb Full Cream Milk', price: 325, originalPrice: 375, weight: '1 Litre', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639223-0-M.jpg' },
  { id: 'dry9', name: 'Blue Band Butter', price: 749, originalPrice: 870, weight: '400g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621241-0-M.jpg' },
  { id: 'dry10', name: 'Olpers Cream x6', price: 749, originalPrice: 870, weight: '200ml x6', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/Misc/1780646139430.jpg' },
  { id: 'dry11', name: 'Britannia Cheese Slices', price: 585, originalPrice: 680, weight: '200g', stock: 'In Stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg' },
  { id: 'dry12', name: 'Desi Dahi Plain Yogurt', price: 189, originalPrice: 220, weight: '400g', stock: 'Many in stock', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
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
