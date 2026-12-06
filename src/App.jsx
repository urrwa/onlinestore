import './index.css';
import TopBar from './components/TopBar';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryRow from './components/CategoryRow';
import ProductSection from './components/ProductSection';
import PopularCategories from './components/PopularCategories';
import PulsesSection from './components/PulsesSection';
import HealthBeautySection from './components/HealthBeautySection';
import LaundrySection from './components/LaundrySection';
import WhyMetro from './components/WhyMetro';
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
        <PulsesSection />
        <HealthBeautySection />
        <LaundrySection />
        <WhyMetro />
      </main>
      <Footer />
      <NotificationPopup />
      <ScrollToTop />
    </>
  );
}

export default App;
