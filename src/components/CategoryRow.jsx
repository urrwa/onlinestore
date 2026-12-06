export default function CategoryRow() {
  const categories = [
    {
      name: 'Electronics Gala',
      href: '/nf_shopping/campaign/category/electronics-gala',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Electronics%20Gala.webp',
      special: true,
    },
    {
      name: 'Fruits & Vegetables',
      href: '/category/fresh-food/fruits-and-vegetables',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Fruits%20and%20Vegetables.webp',
    },
    {
      name: 'Meat',
      href: '/category/fresh-food/meat',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Meat.webp',
    },
    {
      name: 'Tea & Coffee',
      href: '/category/grocery/tea-and-coffee',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Tea%20and%20Coffee.webp',
    },
    {
      name: 'Flour Rice & Pulses',
      href: '/category/cooking-essentials/commodities',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Flour%20Rice%20and%20Pulses.webp',
    },
    {
      name: 'Beverages',
      href: '/category/beverages',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Beverages.webp',
    },
    {
      name: 'Snacks',
      href: '/category/grocery/snacks',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Snacks.webp',
    },
    {
      name: 'Frozen Snacks',
      href: '/category/frozen-food/frozen-ready-to-cook',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Frozen%20Snacks.webp',
    },
    {
      name: 'Health & Beauty',
      href: '/category/health-and-beauty',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Health%20and%20Beauty.webp',
    },
    {
      name: 'Laundry & Cleaning',
      href: '/category/household/laundry',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Laundry%20and%20Cleaning.webp',
    },
    {
      name: 'Toiletries',
      href: '/store/health-and-beauty/toiletries/women-care',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Toiletries.webp',
    },
    {
      name: 'Dairy',
      href: '/category/dairy',
      img: 'https://www.metro-online.pk/cdn/images/banners/Category%20Row/Dairy.webp',
    },
  ];

  return (
    <>
      <div className="cat-row">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href={`https://www.metro-online.pk${cat.href}`}
            className={`cat-tile${cat.special ? ' cat-tile--special' : ''}`}
          >
            <div className="cat-img-wrap">
              <img
                src={cat.img}
                alt={cat.name}
                className="cat-img"
                onError={(e) => {
                  // fallback: colored box with emoji
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="cat-fallback" style={{ display: 'none' }}>
                {cat.special ? '⚡' : '🛒'}
              </div>
              {cat.special && <div className="cat-badge">40% OFF</div>}
            </div>
            <span className="cat-name">{cat.name}</span>
          </a>
        ))}
      </div>

      <style>{`
        .cat-row {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0;
          border-top: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
          background: #fff;
        }
        .cat-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-decoration: none;
          padding: 10px 6px;
          border-right: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
          transition: background 0.15s;
          cursor: pointer;
        }
        .cat-tile:last-child { border-right: none; }
        .cat-tile:nth-child(6) { border-right: none; }
        .cat-tile:nth-child(n+7) { border-bottom: none; }
        .cat-tile:hover { background: #f5f8ff; }
        .cat-img-wrap {
          position: relative;
          width: 100%;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cat-img {
          width: 100%;
          height: 70px;
          object-fit: contain;
        }
        .cat-fallback {
          font-size: 36px;
          align-items: center;
          justify-content: center;
        }
        .cat-tile--special {
          background: linear-gradient(135deg, #0d1b3e, #1a3a6e, #0057B8);
          position: relative;
          overflow: hidden;
        }
        .cat-tile--special .cat-name { color: #FFC107; font-weight: 700; }
        .cat-tile--special:hover { background: linear-gradient(135deg, #0d1b3e, #1a3a6e, #0068d6); }
        .cat-badge {
          position: absolute;
          top: 4px;
          right: 4px;
          background: #D32F2F;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 5px;
          border-radius: 3px;
          letter-spacing: 0.3px;
        }
        .cat-name {
          margin-top: 6px;
          font-size: 11px;
          font-weight: 700;
          text-align: center;
          color: #333;
          line-height: 1.2;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        @media (max-width: 768px) {
          .cat-row { grid-template-columns: repeat(3, 1fr); }
          .cat-tile:nth-child(3n) { border-right: none; }
          .cat-tile:nth-child(6) { border-right: none; border-bottom: 1px solid #e8e8e8; }
        }
        @media (max-width: 480px) {
          .cat-row { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
