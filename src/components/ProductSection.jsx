import ProductCard from './ProductCard';

const freshFoodProducts = [
  {
    id: 1,
    name: 'Chicken Mince (Qeema) Per 250GM',
    price: 287,
    href: '/detail/fresh-food/meat/chicken/chicken-mince-(qeema)-per-250gm/12620195',
    image: 'https://www.metro-online.pk/cdn/images/products/12620195/main_image.jpg',
  },
  {
    id: 2,
    name: 'Mutton Mince (Qeema) Per 250GM',
    price: 750,
    href: '/detail/fresh-food/meat/mutton/mutton-mince-(qeema)-per-250gm/12620063',
    image: 'https://www.metro-online.pk/cdn/images/products/12620063/main_image.jpg',
  },
  {
    id: 3,
    name: 'Mutton Mix per 250GM',
    price: 675,
    href: '/detail/fresh-food/meat/mutton/mutton-mix-per-250gm/12621010',
    image: 'https://www.metro-online.pk/cdn/images/products/12621010/main_image.jpg',
  },
  {
    id: 4,
    name: 'Red Snapper Fish Per KG Piece (2-4 KG Approx)',
    price: 1649,
    href: '/detail/fresh-food/seafood/fish/red-snapper-fish-per-kg-piece-(2-4-kg-approx)/12624598',
    image: 'https://www.metro-online.pk/cdn/images/products/12624598/main_image.jpg',
  },
  {
    id: 5,
    name: 'Queen Fish per KG',
    price: 949,
    href: '/detail/fresh-food/seafood/fish/queen-fish-per-kg/12630965',
    image: 'https://www.metro-online.pk/cdn/images/products/12630965/main_image.jpg',
  },
  {
    id: 6,
    name: 'Oranges (Fruiter) Per 250GM',
    price: 30,
    href: '/detail/fresh-food/fruits-and-vegetables/fresh-fruits/oranges-(fruiter)-per-250gm/12620602',
    image: 'https://www.metro-online.pk/cdn/images/products/12620602/main_image.jpg',
  },
];

export default function ProductSection() {
  return (
    <>
      <div className="ps-wrapper">
        <div className="ps-inner">
          {/* Side Banner */}
          <a href="/category/fresh-food" className="ps-side-banner">
            <div className="ps-side-content">
              <div className="ps-side-title">FRUITS</div>
              <div className="ps-side-title">&amp; VEGETABLES</div>
              <div className="ps-side-sub">Best Prices</div>
              <button className="ps-side-btn">Buy Now</button>
            </div>
          </a>

          {/* Products Grid */}
          <div className="ps-right">
            <div className="ps-header">
              <h2 className="ps-title">Fresh Food</h2>
              <a href="/category/fresh-food" className="ps-see-more">See More Fresh Food ›</a>
            </div>
            <div className="ps-grid">
              {freshFoodProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ps-wrapper {
          background: #f5f5f5;
          padding: 16px;
        }
        .ps-inner {
          display: flex;
          gap: 12px;
          max-width: 1300px;
          margin: 0 auto;
          align-items: flex-start;
        }
        .ps-side-banner {
          flex-shrink: 0;
          width: 150px;
          min-height: 320px;
          background: linear-gradient(180deg, #2e7d32 0%, #4caf50 50%, #81c784 100%);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: opacity 0.2s;
          background-image: url('https://www.metro-online.pk/cdn/images/banners/side-banner-fresh.jpg');
          background-size: cover;
          background-position: center;
          position: relative;
          overflow: hidden;
        }
        .ps-side-banner::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,100,0,0.6) 0%, rgba(0,60,0,0.4) 100%);
        }
        .ps-side-content {
          position: relative;
          text-align: center;
          padding: 20px 10px;
        }
        .ps-side-title {
          font-size: 18px;
          font-weight: 900;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 1px;
          line-height: 1.2;
          text-shadow: 0 1px 3px rgba(0,0,0,0.5);
        }
        .ps-side-sub {
          font-size: 13px;
          color: #fff;
          margin: 8px 0 16px;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }
        .ps-side-btn {
          background: #fff;
          color: #2e7d32;
          border: none;
          border-radius: 20px;
          padding: 7px 16px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .ps-right { flex: 1; min-width: 0; }
        .ps-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .ps-title {
          font-size: 18px;
          font-weight: 700;
          color: #333;
        }
        .ps-see-more {
          font-size: 13px;
          color: #0057B8;
          text-decoration: none;
          font-weight: 600;
        }
        .ps-see-more:hover { text-decoration: underline; }
        .ps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(165px, 1fr));
          gap: 10px;
        }
        @media (max-width: 768px) {
          .ps-side-banner { display: none; }
          .ps-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
        }
        @media (max-width: 480px) {
          .ps-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
