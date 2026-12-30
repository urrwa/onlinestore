import './index.css';
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './CartContext';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import GiftOffersPage from './pages/GiftOffersPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import TermsPage from './pages/TermsPage';
import AboutPage from './pages/AboutPage';

// Scrolls to the top of the page whenever the route changes
function ScrollOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Remounts the category page when its URL (incl. ?sub=) changes, so filters reset
function CategoryRoute() {
  const { pathname, search } = useLocation();
  return <CategoryPage key={pathname + search} />;
}

function App() {
  return (
    <CartProvider>
      <ScrollOnNavigate />
      <TopBar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/free-gifts" element={<GiftOffersPage />} />
          <Route path="/category/:slug" element={<CategoryRoute />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </CartProvider>
  );
}

export default App;
