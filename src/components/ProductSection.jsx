import { useState } from 'react';
import ProductCard from './ProductCard';
import { freshFoodProducts } from '../data/products';

const sidebanners = [
  {
    emoji: '🥦',
    title: 'FRUITS\n& VEGETABLES',
    sub: 'Best Prices',
    cta: 'Buy Now',
    bg: 'linear-gradient(145deg, #1b5e20, #388e3c)',
    href: '/category/fruits-vegetables',
  },
  {
    emoji: '🥩',
    title: 'FRESH MEAT',
    sub: 'Best Prices',
    cta: 'Buy Now',
    bg: 'linear-gradient(145deg, #b71c1c, #e53935)',
    href: '/category/meat',
  },
];

export default function ProductSection() {
  const [sideBanner] = useState(0);

  return (
    <>
      <div className="prod-section">
        <div className="prod-inner">
          {/* Side Banner */}
          <div
            className="prod-side-banner"
            style={{ background: sidebanners[sideBanner].bg }}
          >
            <div className="side-banner-emoji">{sidebanners[sideBanner].emoji}</div>
            <div className="side-banner-title">
              {sidebanners[sideBanner].title.split('\n').map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
            <div className="side-banner-sub">{sidebanners[sideBanner].sub}</div>
            <a href={sidebanners[sideBanner].href} className="side-banner-cta">
              {sidebanners[sideBanner].cta}
            </a>
          </div>

          {/* Products Grid */}
          <div className="prod-grid-wrap">
            <div className="prod-grid">
              {freshFoodProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="prod-see-more">
              <a href="/category/fresh-food" className="see-more-btn">See More Fresh Food</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .prod-section {
          background: #fff;
          padding: 20px 0;
          border-bottom: 8px solid #f5f5f5;
        }
        .prod-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 16px;
          display: flex;
          gap: 16px;
        }
        .prod-side-banner {
          flex-shrink: 0;
          width: 150px;
          border-radius: 8px;
          padding: 20px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #fff;
          text-align: center;
          min-height: 240px;
        }
        .side-banner-emoji { font-size: 50px; }
        .side-banner-title {
          font-size: 18px;
          font-weight: 700;
          line-height: 1.2;
        }
        .side-banner-sub { font-size: 13px; opacity: 0.85; }
        .side-banner-cta {
          background: #fff;
          color: #1b5e20;
          font-size: 13px;
          font-weight: 700;
          padding: 7px 18px;
          border-radius: 4px;
          text-decoration: none;
          margin-top: 4px;
          display: inline-block;
          transition: transform 0.2s;
        }
        .side-banner-cta:hover { transform: scale(1.05); }
        .prod-grid-wrap { flex: 1; }
        .prod-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
          gap: 14px;
        }
        .prod-see-more {
          text-align: center;
          margin-top: 20px;
        }
        .see-more-btn {
          display: inline-block;
          padding: 10px 32px;
          border: 1.5px solid var(--metro-border);
          border-radius: 4px;
          font-size: 14px;
          color: #333;
          font-weight: 600;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
        }
        .see-more-btn:hover { border-color: var(--metro-blue); color: var(--metro-blue); }
        @media (max-width: 768px) {
          .prod-inner { flex-direction: column; }
          .prod-side-banner { width: 100%; min-height: 120px; flex-direction: row; justify-content: space-around; }
          .prod-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
