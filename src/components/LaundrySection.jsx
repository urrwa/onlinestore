import ProductCard from './ProductCard';

const laundryProducts = [
  {
    id: 1,
    name: 'Ariel Detergent Powder Original 2.5KG',
    price: 1399,
    href: 'https://www.metro-online.pk/detail/laundry-and-cleaning/laundry/laundry-detergents/ariel-detergent-powder-original-2.5kg/12620001',
    image: 'https://prodimages.metro-online.pk/products_images_new/12620001-0-M.jpg',
  },
  {
    id: 2,
    name: 'Surf Excel Automatic Detergent 3KG',
    price: 1549,
    href: 'https://www.metro-online.pk/detail/laundry-and-cleaning/laundry/laundry-detergents/surf-excel-automatic-3kg/12620010',
    image: 'https://prodimages.metro-online.pk/products_images_new/12620010-0-M.jpg',
  },
  {
    id: 3,
    name: 'Harpic Toilet Cleaner Original 500ML',
    price: 349,
    href: 'https://www.metro-online.pk/detail/laundry-and-cleaning/cleaning-products/toilet-cleaners/harpic-toilet-cleaner-original-500ml/12621500',
    image: 'https://prodimages.metro-online.pk/products_images_new/12621500-0-M.jpg',
  },
  {
    id: 4,
    name: 'Dettol Surface Cleaner Citrus 500ML',
    price: 349,
    href: 'https://www.metro-online.pk/detail/laundry-and-cleaning/cleaning-products/multi-surface-cleaners/dettol-surface-cleaner-citrus-500ml/12622100',
    image: 'https://prodimages.metro-online.pk/products_images_new/12622100-0-M.jpg',
  },
  {
    id: 5,
    name: 'Comfort Fabric Conditioner Blue Sky 1L',
    price: 449,
    href: 'https://www.metro-online.pk/detail/laundry-and-cleaning/laundry/fabric-conditioners/comfort-fabric-conditioner-blue-sky-1l/12623200',
    image: 'https://prodimages.metro-online.pk/products_images_new/12623200-0-M.jpg',
  },
  {
    id: 6,
    name: 'Scotch Brite Scrub Pad Large',
    price: 185,
    href: 'https://www.metro-online.pk/detail/laundry-and-cleaning/cleaning-products/scrubbers-and-brushes/scotch-brite-scrub-pad-large/12624000',
    image: 'https://prodimages.metro-online.pk/products_images_new/12624000-0-M.jpg',
  },
];

export default function LaundrySection() {
  return (
    <div className="ps-wrapper" style={{ background: '#fff', padding: '12px 16px' }}>
      <div className="ps-inner">
        {/* Side Banner */}
        <a href="https://www.metro-online.pk/category/laundry-and-cleaning" className="ps-side-banner">
          <img
            src="https://v2.metro-online.pk/CMS/1cf2362d-bd26-4924-bc64-c37cd064b950.jpeg"
            alt="House Cleaning"
            className="ps-side-img"
          />
          <div className="ps-side-overlay" style={{ background: 'linear-gradient(0deg, rgba(10,60,120,0.78) 0%, rgba(0,0,0,0) 100%)' }}>
            <div className="ps-side-title">HOUSE CLEANING</div>
            <div className="ps-side-sub">Best Prices</div>
            <button className="ps-side-btn" style={{ color: '#1565c0' }}>Buy Now</button>
          </div>
        </a>

        {/* Products Grid */}
        <div className="ps-right">
          <div className="ps-header">
            <h2 className="ps-title">Laundry and Cleaning solutions</h2>
            <a href="https://www.metro-online.pk/category/laundry-and-cleaning" className="ps-see-more">See More Laundry and Cleaning ›</a>
          </div>
          <div className="ps-grid">
            {laundryProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
