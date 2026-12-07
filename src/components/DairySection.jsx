import { BigSection } from './ProductSection';

const products = [
  { id: 'dry1', name: 'Fine Life UHT Milk 1L', price: 308, imageURL: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg' },
  { id: 'dry2', name: 'Fine Life UHT Milk 12 Pack', price: 3699, imageURL: 'https://prodimages.metro-online.pk/Misc/1780646139430.jpg' },
  { id: 'dry3', name: 'MILKFIELDS UHT MILK 1L', price: 336, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639223-0-M.jpg' },
  { id: 'dry4', name: "Adam's Plain Yogurt", price: 250, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
  { id: 'dry5', name: 'Haleeb Cream', price: 220, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621241-0-M.jpg' },
  { id: 'dry6', name: 'Adam Cheddar Slices', price: 655, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg' },
  { id: 'dry7', name: 'Nestle Nesquik Chocolate Milk 1L', price: 419, imageURL: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg' },
  { id: 'dry8', name: 'Haleeb Full Cream Milk 1L', price: 325, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639223-0-M.jpg' },
  { id: 'dry9', name: 'Blue Band Butter 400GM', price: 749, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621241-0-M.jpg' },
  { id: 'dry10', name: 'Olpers Cream 200ML x6', price: 749, imageURL: 'https://prodimages.metro-online.pk/Misc/1780646139430.jpg' },
  { id: 'dry11', name: 'Britannia Cheese Slices 200GM', price: 585, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg' },
  { id: 'dry12', name: 'Desi Dahi Plain Yogurt 400GM', price: 189, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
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
