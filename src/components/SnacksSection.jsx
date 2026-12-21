import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['snacks'];

export default function SnacksSection() {
  return (
    <BigSection
      title="Snacks"
      sideImage="/banners/side-snacks.webp"
      seeMoreLink="/category/snacks-confectionery"
      products={products}
    />
  );
}
