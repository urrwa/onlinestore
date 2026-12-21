import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['tea-coffee'];

export default function TeaCoffeeSection() {
  return (
    <BigSection
      title="Tea and Coffee"
      sideImage="/banners/side-tea-coffee.webp"
      seeMoreLink="/category/beverages"
      products={products}
    />
  );
}
