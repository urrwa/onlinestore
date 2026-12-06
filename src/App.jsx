import './index.css';
import { CartProvider } from './CartContext';
import TopBar from './components/TopBar';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryRow from './components/CategoryRow';
import ProductSection from './components/ProductSection';
import PopularCategories from './components/PopularCategories';
import PulsesSection from './components/PulsesSection';
import HealthBeautySection from './components/HealthBeautySection';
import CategoryBannerSection from './components/CategoryBannerSection';
import BeveragesSection from './components/BeveragesSection';
import FrozenFoodSection from './components/FrozenFoodSection';
import TeaCoffeeSection from './components/TeaCoffeeSection';
import SnacksSection from './components/SnacksSection';
import DairySection from './components/DairySection';
import NewsletterSection from './components/NewsletterSection';
import ExploreMoreSection from './components/ExploreMoreSection';
import Footer from './components/Footer';
import NotificationPopup from './components/NotificationPopup';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <CartProvider>
      <TopBar />
      <Header />
      <main>
        <HeroBanner />
        <CategoryRow />
        <ProductSection />
        <PopularCategories />
        <PulsesSection />
        <HealthBeautySection />
        <CategoryBannerSection />
        <BeveragesSection />
        <FrozenFoodSection />
        <TeaCoffeeSection />
        <SnacksSection />
        <DairySection />
        <NewsletterSection />
        <ExploreMoreSection />
      </main>
      <Footer />
      <NotificationPopup />
      <ScrollToTop />
    </CartProvider>
  );
}

export default App;
