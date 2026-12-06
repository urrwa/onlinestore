import './index.css';
import TopBar from './components/TopBar';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryRow from './components/CategoryRow';
import ProductSection from './components/ProductSection';
import PopularCategories from './components/PopularCategories';
import CategoryBannerSection from './components/CategoryBannerSection';
import PulsesSection from './components/PulsesSection';
import HealthBeautySection from './components/HealthBeautySection';
import TeaCoffeeSection from './components/TeaCoffeeSection';
import SnacksSection from './components/SnacksSection';
import BeveragesSection from './components/BeveragesSection';
import FrozenFoodSection from './components/FrozenFoodSection';
import DairySection from './components/DairySection';
import WhyMetro from './components/WhyMetro';
import ExploreMoreSection from './components/ExploreMoreSection';
import NewsletterSection from './components/NewsletterSection';
import SeoTextSections from './components/SeoTextSections';
import Footer from './components/Footer';
import NotificationPopup from './components/NotificationPopup';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <HeroBanner />
        <CategoryRow />
        <ProductSection />
        <PopularCategories />
        <CategoryBannerSection />
        <PulsesSection />
        <HealthBeautySection />
        <TeaCoffeeSection />
        <SnacksSection />
        <BeveragesSection />
        <FrozenFoodSection />
        <DairySection />
        <ExploreMoreSection />
        <WhyMetro />
        <NewsletterSection />
        <SeoTextSections />
      </main>
      <Footer />
      <NotificationPopup />
      <ScrollToTop />
    </>
  );
}

export default App;
