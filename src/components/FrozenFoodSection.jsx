import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['frozen-food'];

export default function FrozenFoodSection() {
  return (
    <BigSection
      title="Frozen Food"
      sideImage="/banners/side-frozen.webp"
      seeMoreLink="/category/frozen-foods"
      products={products}
    />
  );
}
