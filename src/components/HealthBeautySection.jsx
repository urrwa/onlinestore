import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['health-beauty'];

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
