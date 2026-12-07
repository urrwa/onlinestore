export default function CategoryRow() {
  const categories = [
    {
      name: 'Fruits & Vegetables',
      href: '#fresh-food',
      img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200&h=200&fit=crop',
    },
    {
      name: 'Meat',
      href: '#meat',
      img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=200&h=200&fit=crop',
    },
    {
      name: 'Dairy & Eggs',
      href: '#dairy',
      img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&h=200&fit=crop',
    },
    {
      name: 'Beverages',
      href: '#beverages',
      img: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?w=200&h=200&fit=crop',
    },
    {
      name: 'Snacks',
      href: '#snacks',
      img: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=200&h=200&fit=crop',
    },
    {
      name: 'Tea & Coffee',
      href: '#tea',
      img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&h=200&fit=crop',
    },
    {
      name: 'Frozen Food',
      href: '#frozen',
      img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=200&h=200&fit=crop',
    },
    {
      name: 'Health & Beauty',
      href: '#health',
      img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=200&h=200&fit=crop',
    },
    {
      name: 'House Cleaning',
      href: '#cleaning',
      img: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=200&h=200&fit=crop',
    },
    {
      name: 'Women Care',
      href: '#women',
      img: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=200&h=200&fit=crop',
    },
  ];

  return (
    <>
      <section className="cat-section">
        <div className="cat-inner">
          <div className="cat-scroll">
            {categories.map((cat) => (
              <a key={cat.name} href={cat.href} className="cat-item">
                <div className="cat-circle">
                  <img src={cat.img} alt={cat.name} className="cat-img" loading="lazy" />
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
          gap: 12px;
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
          min-width: 90px;
          max-width: 120px;
          cursor: pointer;
        }
        .cat-circle {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          background: #f0f0f0;
          border: 3px solid transparent;
          transition: border-color 0.2s, transform 0.2s;
          flex-shrink: 0;
        }
        .cat-item:hover .cat-circle {
          border-color: #CC0000;
          transform: scale(1.05);
        }
        .cat-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .cat-name {
          font-size: 13px;
          font-weight: 600;
          color: #1A1A1A;
          text-align: center;
          line-height: 1.3;
          transition: color 0.2s;
        }
        .cat-item:hover .cat-name {
          color: #CC0000;
        }
        @media (max-width: 900px) {
          .cat-circle { width: 80px; height: 80px; }
          .cat-scroll { justify-content: flex-start; }
          .cat-item { min-width: 75px; max-width: 90px; }
        }
        @media (max-width: 600px) {
          .cat-circle { width: 70px; height: 70px; }
          .cat-name { font-size: 11px; }
          .cat-item { min-width: 68px; max-width: 80px; }
        }
      `}</style>
    </>
  );
}
