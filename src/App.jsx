import './index.css';
import { CartProvider } from './CartContext';
import { useState, useEffect, useRef } from 'react';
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
import ExploreMoreSection from './components/ExploreMoreSection';
import Footer from './components/Footer';
import NotificationPopup from './components/NotificationPopup';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const footerRef = useRef(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useEffect(() => {
    if (!footerRef.current) return;
    const ro = new ResizeObserver(() => {
      setFooterHeight(footerRef.current.offsetHeight);
    });
    ro.observe(footerRef.current);
    setFooterHeight(footerRef.current.offsetHeight);
    return () => ro.disconnect();
  }, []);

  return (
    <CartProvider>
      <div style={{ position: 'relative' }}>
        {/* Footer fixed at bottom — behind content, revealed on scroll */}
        <div ref={footerRef} style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 0,
        }}>
          <Footer />
        </div>

        {/* Main content sits on top with padding = footer height */}
        <div style={{ position: 'relative', zIndex: 1, paddingBottom: footerHeight }}>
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
            <ExploreMoreSection />
          </main>
        </div>

        <NotificationPopup />
        <ScrollToTop />
      </div>
    </CartProvider>
  );
}

export default App;
