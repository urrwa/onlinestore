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

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setFooterHeight(entry.contentRect.height);
      }
    });

    observer.observe(footerRef.current);
    setFooterHeight(footerRef.current.offsetHeight);

    return () => observer.disconnect();
  }, []);

  return (
    <CartProvider>
      {/* Footer fixed behind — revealed as content scrolls away */}
      <div ref={footerRef} style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 0,
      }}>
        <Footer />
      </div>

      {/* Main content on top — scrolls up revealing footer underneath */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        background: '#fff',
        paddingBottom: footerHeight > 0 ? `${footerHeight}px` : '400px',
      }}>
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
    </CartProvider>
  );
}

export default App;
