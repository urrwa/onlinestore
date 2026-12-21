import { BigSection } from './ProductSection';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['pulses'];

export default function PulsesSection() {
  return (
    <BigSection
      title="Commodities"
      sideImage="/banners/side-pulses.webp"
      seeMoreLink="/category/food-grocery"
      products={products}
    />
  );
}
