import './index.css';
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
    <>
      <TopBar />
      <Header />
      <main>
        {/* Exact Metro Online section order — verified from API (store=10) */}
        <HeroBanner />            {/* 1. banner_lg */}
        <CategoryRow />           {/* 2. usp_tiles */}
        <ProductSection />        {/* 4. big_section: Fresh Food */}
        <PopularCategories />     {/* 5. category_tile: Popular Categories */}
        <PulsesSection />         {/* 6. big_section: Commodities */}
        <HealthBeautySection />   {/* 7. big_section: Health and Beauty */}
        <CategoryBannerSection /> {/* 8. category_banner */}
        <BeveragesSection />      {/* 9. big_section: Beverages */}
        <FrozenFoodSection />     {/* 10. big_section: Frozen Food */}
        <TeaCoffeeSection />      {/* 11. big_section: Tea and Coffee */}
        <SnacksSection />         {/* 12. big_section: Snacks */}
        <DairySection />          {/* 13. big_section: Dairy */}
        <NewsletterSection />     {/* 14. newsletter */}
        <ExploreMoreSection />    {/* 15. explore_more */}
      </main>
      <Footer />
      <NotificationPopup />
      <ScrollToTop />
    </>
  );
}

export default App;
