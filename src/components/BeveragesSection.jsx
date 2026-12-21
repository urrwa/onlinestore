import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['beverages'];

export default function BeveragesSection() {
  return (
    <BigSection
      title="Beverages"
      sideImage="/banners/side-beverages.webp"
      seeMoreLink="/category/beverages"
      products={products}
    />
  );
}
