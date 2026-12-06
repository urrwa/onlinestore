import ProductCard from './ProductCard';

const healthProducts = [
  {
    id: 1,
    name: 'Hemani Hydra Fresh Foaming Facewash',
    price: 619,
    href: 'https://www.metro-online.pk/detail/health-and-beauty/skin-care/hemani-hydra-fresh-foaming-facewash/40244738',
    image: 'https://prodimages.metro-online.pk/Products/330121.webp',
  },
  {
    id: 2,
    name: 'Hemani Neem Anti Acne Foaming Facewash',
    price: 619,
    href: 'https://www.metro-online.pk/detail/health-and-beauty/skin-care/hemani-neem-anti-acne-foaming-facewash/40244741',
    image: 'https://prodimages.metro-online.pk/Products/330119.webp',
  },
  {
    id: 3,
    name: 'Ponds Lotion Triple Vitamin 50ML',
    price: 245,
    href: 'https://www.metro-online.pk/detail/health-and-beauty/skin-care/lotions-and-sunscreen/ponds-lotion-triple-vitamin-50ml/12632491',
    image: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg',
  },
  {
    id: 4,
    name: "Pond's Superlight Gel 50 GM",
    price: 1180,
    href: "https://www.metro-online.pk/detail/health-and-beauty/skin-care/creams/pond's-superlight-gel-50-gm/73574608",
    image: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg',
  },
  {
    id: 5,
    name: 'Fine Life Handwash Luxury 500ML',
    price: 499,
    href: 'https://www.metro-online.pk/detail/health-and-beauty/bath-and-soap/hand-and-body-washes/fine-life-handwash-luxury-500ml/12622346',
    image: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg',
  },
  {
    id: 6,
    name: 'Fine Life Handwash Coconut 500ML',
    price: 499,
    href: 'https://www.metro-online.pk/detail/health-and-beauty/bath-and-soap/hand-and-body-washes/fine-life-handwash-coconut-500ml/12623750',
    image: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg',
  },
];

export default function HealthBeautySection() {
  return (
    <div className="ps-wrapper" style={{ background: '#f5f5f5', padding: '12px 16px' }}>
      <div className="ps-inner">
        {/* Side Banner */}
        <a href="https://www.metro-online.pk/category/health-and-beauty" className="ps-side-banner">
          <img
            src="https://v2.metro-online.pk/CMS/a85c483c-30d4-400a-b4ac-3bf227a59a13.jpeg"
            alt="Toiletries"
            className="ps-side-img"
          />
          <div className="ps-side-overlay" style={{ background: 'linear-gradient(0deg, rgba(80,20,80,0.75) 0%, rgba(0,0,0,0) 100%)' }}>
            <div className="ps-side-title">TOILETRIES</div>
            <div className="ps-side-sub">Best Prices</div>
            <button className="ps-side-btn" style={{ color: '#6a1b9a' }}>Buy Now</button>
          </div>
        </a>

        {/* Products Grid */}
        <div className="ps-right">
          <div className="ps-header">
            <h2 className="ps-title">Laundry and Cleaning solutions</h2>
            <a href="https://www.metro-online.pk/category/health-and-beauty" className="ps-see-more">See More Health and Beauty ›</a>
          </div>
          <div className="ps-grid">
            {healthProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
