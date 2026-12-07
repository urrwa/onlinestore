import './index.css';
import { CartProvider } from './CartContext';
import TopBar from './components/TopBar';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryRow from './components/CategoryRow';
import PulsesSection from './components/PulsesSection';
import HealthBeautySection from './components/HealthBeautySection';
import BeveragesSection from './components/BeveragesSection';
import FrozenFoodSection from './components/FrozenFoodSection';
import TeaCoffeeSection from './components/TeaCoffeeSection';
import SnacksSection from './components/SnacksSection';
import DairySection from './components/DairySection';
import ExploreMoreSection from './components/ExploreMoreSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <CartProvider>
      <TopBar />
      <Header />
      <main>
        <HeroBanner />
        <CategoryRow />
        <PulsesSection />
        <HealthBeautySection />
        <BeveragesSection />
        <FrozenFoodSection />
        <TeaCoffeeSection />
        <SnacksSection />
        <DairySection />
        <ExploreMoreSection />
      </main>
      <Footer />
      <ScrollToTop />
    </CartProvider>
  );
}

export default App;
