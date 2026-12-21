import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['dairy'];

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
