export default function CategoryRow() {
  const categories = [
    {
      name: 'Dairy & Eggs',
      href: '#dairy',
      emoji: '🥛',
      bg: '#E8F4FD',
    },
    {
      name: 'Home Cleaning',
      href: '#cleaning',
      emoji: '🧹',
      bg: '#FFF3E0',
    },
    {
      name: 'Personal Care',
      href: '#personal-care',
      emoji: '🧴',
      bg: '#FCE4EC',
    },
    {
      name: 'Frozen Items',
      href: '#frozen',
      emoji: '🧊',
      bg: '#E3F2FD',
    },
    {
      name: 'Skin Care',
      href: '#skin-care',
      emoji: '✨',
      bg: '#FFF8E1',
    },
    {
      name: 'Grocery',
      href: '#grocery',
      emoji: '🛒',
      bg: '#E8F5E9',
    },
    {
      name: 'Oral Care',
      href: '#oral-care',
      emoji: '🦷',
      bg: '#F3E5F5',
    },
    {
      name: 'Baby Care',
      href: '#baby-care',
      emoji: '🍼',
      bg: '#FFF3E0',
    },
    {
      name: 'Snacks',
      href: '#snacks',
      emoji: '🍿',
      bg: '#FFF8E1',
    },
    {
      name: 'Beverages',
      href: '#beverages',
      emoji: '🥤',
      bg: '#E0F7FA',
    },
    {
      name: 'Tea & Coffee',
      href: '#tea-coffee',
      emoji: '☕',
      bg: '#EFEBE9',
    },
    {
      name: 'Health',
      href: '#health',
      emoji: '💊',
      bg: '#E8F5E9',
    },
  ];

  return (
    <>
      <section className="cat-section">
        <div className="cat-inner">
          <div className="cat-scroll">
            {categories.map((cat) => (
              <a key={cat.name} href={cat.href} className="cat-item">
                <div className="cat-circle" style={{ background: cat.bg }}>
                  <span className="cat-emoji">{cat.emoji}</span>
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
          padding: 28px 0 20px;
          border-bottom: 1px solid #f0f0f0;
        }
        .cat-inner {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 16px;
        }
        .cat-scroll {
          display: flex;
          gap: 8px;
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
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
          flex: 1;
          min-width: 80px;
          max-width: 110px;
          cursor: pointer;
        }
        .cat-circle {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid transparent;
          transition: border-color 0.2s, transform 0.2s;
          flex-shrink: 0;
        }
        .cat-emoji {
          font-size: 42px;
          line-height: 1;
          display: block;
        }
        .cat-item:hover .cat-circle {
          border-color: #CC0000;
          transform: scale(1.07);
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
        @media (max-width: 900px) {
          .cat-circle { width: 75px; height: 75px; }
          .cat-emoji { font-size: 34px; }
          .cat-scroll { justify-content: flex-start; }
          .cat-item { min-width: 70px; max-width: 90px; }
        }
        @media (max-width: 600px) {
          .cat-circle { width: 65px; height: 65px; }
          .cat-emoji { font-size: 28px; }
          .cat-name { font-size: 11px; }
          .cat-item { min-width: 60px; max-width: 75px; }
        }
      `}</style>
    </>
  );
}
