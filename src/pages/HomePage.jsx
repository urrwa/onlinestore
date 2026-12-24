import HeroBanner from '../components/HeroBanner';
import CategoryRow from '../components/CategoryRow';
import GiftOffersSection from '../components/GiftOffersSection';
import PulsesSection from '../components/PulsesSection';
import HealthBeautySection from '../components/HealthBeautySection';
import BeveragesSection from '../components/BeveragesSection';
import FrozenFoodSection from '../components/FrozenFoodSection';
import TeaCoffeeSection from '../components/TeaCoffeeSection';
import SnacksSection from '../components/SnacksSection';
import DairySection from '../components/DairySection';
import ExploreMoreSection from '../components/ExploreMoreSection';

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryRow />
      <GiftOffersSection />
      <PulsesSection />
      <HealthBeautySection />
      <BeveragesSection />
      <FrozenFoodSection />
      <TeaCoffeeSection />
      <SnacksSection />
      <DairySection />
      <ExploreMoreSection />
    </>
  );
}
