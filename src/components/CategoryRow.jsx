export default function CategoryRow() {
  const categories = [
    { name: 'Electronics\nGala', href: '/nf_shopping/campaign/category/electronics-gala', isSpecial: true, label: 'Electronics Gala' },
    { name: 'Fruits &\nVegetables', href: '/category/fresh-food/fruits-and-vegetables', emoji: '🥦', color: '#e8f5e9' },
    { name: 'Meat', href: '/category/fresh-food/meat', emoji: '🥩', color: '#fce4ec' },
    { name: 'Tea & Coffee', href: '/category/grocery/tea-and-coffee', emoji: '☕', color: '#fff3e0' },
    { name: 'Flour, Rice &\nPulses', href: '/category/cooking-essentials/commodities', emoji: '🌾', color: '#fff8e1' },
    { name: 'Beverages', href: '/category/beverages', emoji: '🥤', color: '#e3f2fd' },
    { name: 'Snacks', href: '/category/grocery/snacks', emoji: '🍟', color: '#fafafa' },
    { name: 'Frozen\nSnacks', href: '/category/frozen-food/frozen-ready-to-cook', emoji: '❄️', color: '#e1f5fe' },
    { name: 'Health &\nBeauty', href: '/category/health-and-beauty', emoji: '💄', color: '#fce4ec' },
    { name: 'Laundry &\nCleaning', href: '/category/household/laundry', emoji: '🧺', color: '#e8eaf6' },
    { name: 'Toiletries', href: '/store/health-and-beauty/toiletries/women-care', emoji: '🧴', color: '#f3e5f5' },
    { name: 'Dairy', href: '/category/dairy', emoji: '🥛', color: '#e3f2fd' },
  ];

  return (
    <>
      <div className="cat-wrapper">
        <div className="cat-row">
          {categories.map((cat, i) => (
            <a
              key={i}
              href={cat.href}
              className={`cat-tile${cat.isSpecial ? ' cat-tile--special' : ''}`}
            >
              <div className="cat-img-wrap" style={cat.isSpecial ? {} : { background: cat.color }}>
                {cat.isSpecial ? (
                  <div className="special-inner">
                    <div className="special-badge">40%<br/>OFF</div>
                    <div className="special-text">
                      <div className="special-title">METRO</div>
                      <div className="special-title2">ELECTRONICS</div>
                      <div className="special-title3">GALA</div>
                      <div className="special-sub">YAAR BOHAT AALA!</div>
                    </div>
                  </div>
                ) : (
                  <span className="cat-emoji">{cat.emoji}</span>
                )}
              </div>
              <span className="cat-name">{cat.name}</span>
            </a>
          ))}
        </div>
        <a href="/nf_shopping" className="electronics-link">
          <span>Electronics</span>
          <span className="el-arrow">›</span>
        </a>
      </div>

      <style>{`
        .cat-wrapper {
          position: relative;
          background: #fff;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
        }
        .cat-row {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0;
          max-width: 1300px;
          margin: 0 auto;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .cat-row::-webkit-scrollbar { display: none; }
        .cat-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 12px 8px;
          text-decoration: none;
          color: #333;
          border-right: 1px solid #f0f0f0;
          border-bottom: 1px solid #f0f0f0;
          transition: background 0.15s;
          cursor: pointer;
          min-width: 100px;
        }
        .cat-tile:hover { background: #f7faff; }
        .cat-tile:last-child { border-right: none; }
        .cat-img-wrap {
          width: 72px;
          height: 72px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }
        .cat-emoji {
          font-size: 36px;
          line-height: 1;
        }
        .cat-tile--special .cat-img-wrap {
          background: linear-gradient(135deg, #0d2b5a 0%, #1a4f8a 50%, #0057B8 100%);
          width: 72px;
          height: 72px;
        }
        .special-inner {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          width: 100%;
          height: 100%;
        }
        .special-badge {
          background: #FFC107;
          color: #000;
          font-size: 10px;
          font-weight: 900;
          line-height: 1.1;
          padding: 2px 3px;
          border-radius: 3px;
          text-align: center;
          flex-shrink: 0;
        }
        .special-text {
          color: #fff;
          text-align: left;
        }
        .special-title { font-size: 8px; font-weight: 900; letter-spacing: 0.5px; }
        .special-title2 { font-size: 6px; font-weight: 700; letter-spacing: 0.3px; }
        .special-title3 { font-size: 8px; font-weight: 900; letter-spacing: 0.5px; }
        .special-sub { font-size: 5px; color: #FFC107; font-weight: 600; }
        .cat-name {
          font-size: 11px;
          color: #444;
          text-align: center;
          line-height: 1.3;
          white-space: pre-line;
          font-weight: 500;
        }
        .electronics-link {
          display: none;
          align-items: center;
          gap: 4px;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 600;
          color: #0057B8;
          text-decoration: none;
          white-space: nowrap;
          border-left: 1px solid #eee;
          flex-shrink: 0;
        }
        .el-arrow { font-size: 18px; }
        @media (max-width: 1024px) {
          .cat-row {
            grid-template-columns: repeat(6, minmax(100px, 1fr));
          }
        }
        @media (max-width: 700px) {
          .cat-row {
            grid-template-columns: repeat(4, minmax(80px, 1fr));
          }
          .cat-img-wrap, .cat-tile--special .cat-img-wrap {
            width: 56px;
            height: 56px;
          }
          .cat-emoji { font-size: 28px; }
        }
      `}</style>
    </>
  );
}
