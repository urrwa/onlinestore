import './index.css';
import TopBar from './components/TopBar';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryRow from './components/CategoryRow';
import ProductSection from './components/ProductSection';
import Footer from './components/Footer';
import NotificationPopup from './components/NotificationPopup';
import ScrollToTop from './components/ScrollToTop';
import ElectronicsBanner from './components/ElectronicsBanner';

function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <HeroBanner />
        <CategoryRow />
        <ProductSection />
      </main>
      <Footer />
      <NotificationPopup />
      <ScrollToTop />
      <ElectronicsBanner />
    </>
  );
}

export default App;
