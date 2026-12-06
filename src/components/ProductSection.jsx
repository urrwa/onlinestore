import ProductCard from './ProductCard';

// Fresh Food - Fruits & Vegetables + Meat + Fish section
const freshFoodProducts = [
  {
    id: 1,
    name: 'Chicken Mince (Qeema) Per 250GM',
    price: 287,
    href: 'https://www.metro-online.pk/detail/fresh-food/meat/chicken/chicken-mince-(qeema)-per-250gm/12620195',
    image: 'https://prodimages.metro-online.pk/products_images_new/12620195-0-M.jpg',
  },
  {
    id: 2,
    name: 'Mutton Mince (Qeema) Per 250GM',
    price: 750,
    href: 'https://www.metro-online.pk/detail/fresh-food/meat/mutton/mutton-mince-(qeema)-per-250gm/12620063',
    image: 'https://prodimages.metro-online.pk/products_images_new/12620063-0-M.jpg',
  },
  {
    id: 3,
    name: 'Mutton Mix per 250GM',
    price: 675,
    href: 'https://www.metro-online.pk/detail/fresh-food/meat/mutton/mutton-mix-per-250gm/12621010',
    image: 'https://prodimages.metro-online.pk/products_images_new/12621010-0-M.jpg',
  },
  {
    id: 4,
    name: 'Red Snapper Fish Per KG Piece (2-4 KG Approx)',
    price: 1649,
    href: 'https://www.metro-online.pk/detail/fresh-food/seafood/fish/red-snapper-fish-per-kg-piece-(2-4-kg-approx)/12624598',
    image: 'https://prodimages.metro-online.pk/products_images_new/12624598-0-M.jpg',
  },
  {
    id: 5,
    name: 'Queen Fish per KG',
    price: 949,
    href: 'https://www.metro-online.pk/detail/fresh-food/seafood/fish/queen-fish-per-kg/12630965',
    image: 'https://prodimages.metro-online.pk/products_images_new/12630965-0-M.jpg',
  },
  {
    id: 6,
    name: 'Oranges (Fruiter) Per 250GM',
    price: 30,
    href: 'https://www.metro-online.pk/detail/fresh-food/fruits-and-vegetables/fresh-fruits/oranges-(fruiter)-per-250gm/12620602',
    image: 'https://prodimages.metro-online.pk/Products/1701951396755.jpg',
  },
];

export default function ProductSection() {
  return (
    <>
      <div className="ps-wrapper">
        <div className="ps-inner">
          {/* Side Banner */}
          <a href="https://www.metro-online.pk/category/fresh-food" className="ps-side-banner">
            <img
              src="https://v2.metro-online.pk/CMS/a6be8b0b-125d-4493-a332-4959bfc101a9.webp"
              alt="Fruits & Vegetables"
              className="ps-side-img"
            />
            <div className="ps-side-overlay">
              <div className="ps-side-title">FRUITS</div>
              <div className="ps-side-title">&amp; VEGETABLES</div>
              <div className="ps-side-sub">Best Prices</div>
              <button className="ps-side-btn">Buy Now</button>
            </div>
          </a>

          {/* Products Grid */}
          <div className="ps-right">
            <div className="ps-header">
              <h2 className="ps-title">Fruits and Vegetables</h2>
              <a href="https://www.metro-online.pk/category/fresh-food" className="ps-see-more">See More Fresh Food ›</a>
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
          padding: 12px 16px;
        }
        .ps-inner {
          display: flex;
          gap: 10px;
          max-width: 1300px;
          margin: 0 auto;
          align-items: flex-start;
        }
        .ps-side-banner {
          flex-shrink: 0;
          width: 145px;
          min-height: 310px;
          border-radius: 6px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          text-decoration: none;
          position: relative;
          overflow: hidden;
        }
        .ps-side-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ps-side-overlay {
          position: relative;
          text-align: center;
          padding: 12px 10px 16px;
          width: 100%;
          background: linear-gradient(0deg, rgba(0,60,0,0.75) 0%, rgba(0,0,0,0) 100%);
        }
        .ps-side-title {
          font-size: 15px;
          font-weight: 900;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          line-height: 1.1;
          text-shadow: 0 1px 3px rgba(0,0,0,0.6);
        }
        .ps-side-sub {
          font-size: 11px;
          color: #fff;
          margin: 5px 0 10px;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }
        .ps-side-btn {
          background: #fff;
          color: #2e7d32;
          border: none;
          border-radius: 20px;
          padding: 5px 14px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .ps-right { flex: 1; min-width: 0; }
        .ps-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .ps-title {
          font-size: 16px;
          font-weight: 700;
          color: #333;
          margin: 0;
        }
        .ps-see-more {
          font-size: 12px;
          color: #0057B8;
          text-decoration: none;
          font-weight: 600;
        }
        .ps-see-more:hover { text-decoration: underline; }
        .ps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
          gap: 8px;
        }
        @media (max-width: 768px) {
          .ps-side-banner { display: none; }
          .ps-grid { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); }
        }
        @media (max-width: 480px) {
          .ps-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
