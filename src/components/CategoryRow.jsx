// Fluent Emoji Flat icons — Microsoft style flat illustrated (same as Walmart/Amazon)
// Using Iconify API CDN — loads in browser, no server fetch needed
// v2 — force rebuild

const categories = [
  {
    name: 'Dairy & Eggs',
    href: '#dairy',
    icon: 'https://api.iconify.design/fluent-emoji-flat/glass-of-milk.svg',
  },
  {
    name: 'Home Cleaning',
    href: '#cleaning',
    icon: 'https://api.iconify.design/fluent-emoji-flat/soap.svg',
  },
  {
    name: 'Personal Care',
    href: '#personal-care',
    icon: 'https://api.iconify.design/fluent-emoji-flat/lotion-bottle.svg',
  },
  {
    name: 'Frozen Items',
    href: '#frozen',
    icon: 'https://api.iconify.design/fluent-emoji-flat/snowflake.svg',
  },
  {
    name: 'Skin Care',
    href: '#skin-care',
    icon: 'https://api.iconify.design/fluent-emoji-flat/woman-getting-massage.svg',
  },
  {
    name: 'Grocery',
    href: '#grocery',
    icon: 'https://api.iconify.design/fluent-emoji-flat/shopping-basket.svg',
  },
  {
    name: 'Oral Care',
    href: '#oral-care',
    icon: 'https://api.iconify.design/fluent-emoji-flat/toothbrush.svg',
  },
  {
    name: 'Baby Care',
    href: '#baby-care',
    icon: 'https://api.iconify.design/fluent-emoji-flat/baby-bottle.svg',
  },
  {
    name: 'Snacks',
    href: '#snacks',
    icon: 'https://api.iconify.design/fluent-emoji-flat/popcorn.svg',
  },
  {
    name: 'Beverages',
    href: '#beverages',
    icon: 'https://api.iconify.design/fluent-emoji-flat/beverage-box.svg',
  },
  {
    name: 'Tea & Coffee',
    href: '#tea-coffee',
    icon: 'https://api.iconify.design/fluent-emoji-flat/teacup-without-handle.svg',
  },
  {
    name: 'Health',
    href: '#health',
    icon: 'https://api.iconify.design/fluent-emoji-flat/pill.svg',
  },
];

export default function CategoryRow() {
  return (
    <>
      <section className="cat-section">
        <div className="cat-inner">
          <div className="cat-scroll">
            {categories.map((cat) => (
              <a key={cat.name} href={cat.href} className="cat-item">
                <div className="cat-icon-wrap">
                  <img
                    src={cat.icon}
                    alt={cat.name}
                    className="cat-icon-img"
                    loading="lazy"
                    onError={(e) => { e.target.style.opacity = '0.3'; }}
                  />
                </div>
                <span className="cat-name">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .cat-section {
          background: #fff;
          padding: 24px 0 18px;
          border-bottom: 1px solid #f0f0f0;
        }
        .cat-inner {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 16px;
        }
        .cat-scroll {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          padding-bottom: 8px;
          scrollbar-width: none;
          -ms-overflow-style: none;
          justify-content: space-between;
        }
        .cat-scroll::-webkit-scrollbar { display: none; }
        .cat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          flex-shrink: 0;
          flex: 1;
          min-width: 76px;
          max-width: 110px;
          cursor: pointer;
          padding: 6px 4px;
          border-radius: 8px;
          transition: background 0.18s;
        }
        .cat-item:hover {
          background: #fafafa;
        }
        .cat-icon-wrap {
          width: 72px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }
        .cat-icon-img {
          width: 64px;
          height: 64px;
          object-fit: contain;
        }
        .cat-item:hover .cat-icon-wrap {
          transform: scale(1.1);
        }
        .cat-name {
          font-size: 12px;
          font-weight: 700;
          color: #1A1A1A;
          text-align: center;
          line-height: 1.3;
          transition: color 0.2s;
        }
        .cat-item:hover .cat-name {
          color: #CC0000;
        }
        @media (max-width: 1100px) {
          .cat-icon-wrap { width: 62px; height: 62px; }
          .cat-icon-img { width: 54px; height: 54px; }
          .cat-item { min-width: 68px; max-width: 95px; }
        }
        @media (max-width: 800px) {
          .cat-icon-wrap { width: 54px; height: 54px; }
          .cat-icon-img { width: 46px; height: 46px; }
          .cat-scroll { justify-content: flex-start; gap: 2px; }
          .cat-item { min-width: 60px; max-width: 80px; }
          .cat-name { font-size: 11px; }
        }
        @media (max-width: 500px) {
          .cat-icon-wrap { width: 46px; height: 46px; }
          .cat-icon-img { width: 40px; height: 40px; }
          .cat-name { font-size: 10px; }
          .cat-item { min-width: 54px; max-width: 70px; }
        }
      `}</style>
    </>
  );
}
