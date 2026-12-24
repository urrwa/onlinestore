import { BigSection } from './ProductSection';

const products = [
  { id: 'dry1', name: 'UHT Milk', price: 308, weight: '1 Litre', imageURL: '/products/plain/milk-carton.webp' },
  { id: 'dry2', name: 'UHT Milk (Carton of 12)', price: 3699, weight: '1L x12', imageURL: '/products/plain/milk-case.webp' },
  { id: 'dry3', name: 'Milkfields UHT Milk', price: 335, weight: '1 Litre', imageURL: '/products/12639223-0-M.webp' },
  { id: 'dry4', name: "Adam's Plain Yogurt", price: 250, weight: '400g', imageURL: '/products/12620955-0-M.webp' },
  { id: 'dry5', name: 'Haleeb Cream', price: 205, weight: '200ml', imageURL: '/products/12621241-0-M.webp' },
  { id: 'dry6', name: 'Adam Cheddar Slices', price: 645, weight: '200g', imageURL: '/products/12622529-0-M.webp' },
  { id: 'dry7', name: 'Nestle Nesquik Chocolate Milk', price: 419, weight: '1 Litre', imageURL: '/products/serving/chocolate-milk.webp' },
  { id: 'dry8', name: 'Haleeb Full Cream Milk', price: 335, weight: '1 Litre', imageURL: '/products/list/haleeb-asli-full-cream-milk-1-litre.webp' },
  { id: 'dry9', name: 'Blue Band Butter', price: 749, weight: '400g', imageURL: '/products/pack/blue-band.webp' },
  { id: 'dry10', name: 'Olpers Cream x6', price: 1350, weight: '200ml x6', imageURL: '/products/olpers-cream-200ml.webp' },
  { id: 'dry11', name: 'Britannia Cheese Slices', price: 585, weight: '200g', imageURL: '/products/serving/cheese-slices.webp' },
  { id: 'dry12', name: 'Desi Dahi Plain Yogurt', price: 189, weight: '400g', imageURL: '/products/serving/desi-dahi.webp' },
];

export default function DairySection() {
  return (
    <BigSection
      title="Dairy"
      sideImage="/banners/side-dairy.webp"
      seeMoreLink="/category/dairy-eggs"
      products={products}
    />
  );
}
