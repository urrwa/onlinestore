export default function CategoryRow() {
  const categories = [
    {
      name: 'Fruits & Vegetables',
      href: '#fresh-food',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/fe1cedb2-9f1c-4e03-ac98-bfdbf8d01e8b.jpeg',
    },
    {
      name: 'Meat',
      href: '#meat',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/d4ccf238-4806-4a99-a99a-3246b56243a1.webp',
    },
    {
      name: 'Dairy & Eggs',
      href: '#dairy',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://prodimages.metro-online.pk/Misc/4afec02e-14f4-4763-a7c5-c95752043937.webp',
    },
    {
      name: 'Beverages',
      href: '#beverages',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/33864ba9-e34b-4ead-b1a3-cce2361656d8.webp',
    },
    {
      name: 'Snacks',
      href: '#snacks',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/c029ae0f-e105-46b2-a7f8-bfbc19649b0e.webp',
    },
    {
      name: 'Tea & Coffee',
      href: '#tea',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/584de8a5-0d78-4cc9-a03c-8c584e6b3ba6.webp',
    },
    {
      name: 'Frozen Food',
      href: '#frozen',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/5900e7ed-2f8e-4120-a803-b2c668c4934f.webp',
    },
    {
      name: 'Health & Beauty',
      href: '#health',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/853a3902-744d-44a5-89f6-2a667566c5d9.jpeg',
    },
    {
      name: 'House Cleaning',
      href: '#cleaning',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/972bf704-f140-4f2a-9397-211704c6c378.png',
    },
    {
      name: 'Women Care',
      href: '#women',
      img: 'https://www.metro-online.pk/cdn-cgi/image/width=400,format=auto/https://v2.metro-online.pk/CMS/4157a92c-6fa0-41ee-9bff-73042fd49d98.webp',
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
          background: #f5f5f5;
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
