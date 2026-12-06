export default function CategoryRow() {
  const categories = [
    {
      name: 'Electronics Gala',
      href: 'https://www.metro-online.pk/nf_shopping/campaign/category/electronics-gala',
      img: 'https://prodimages.metro-online.pk/Misc/51299a89-82ce-4638-920d-e35d9dcb9ff0.jpeg',
      special: true,
    },
    {
      name: 'Fruits & Vegetables',
      href: 'https://www.metro-online.pk/category/fresh-food/fruits-and-vegetables',
      img: 'https://v2.metro-online.pk/CMS/fe1cedb2-9f1c-4e03-ac98-bfdbf8d01e8b.jpeg',
    },
    {
      name: 'Meat',
      href: 'https://www.metro-online.pk/category/fresh-food/meat',
      img: 'https://v2.metro-online.pk/CMS/d4ccf238-4806-4a99-a99a-3246b56243a1.webp',
    },
    {
      name: 'Tea & Coffee',
      href: 'https://www.metro-online.pk/category/grocery/tea-and-coffee',
      img: 'https://v2.metro-online.pk/CMS/584de8a5-0d78-4cc9-a03c-8c584e6b3ba6.webp',
    },
    {
      name: 'Flour Rice & Pulses',
      href: 'https://www.metro-online.pk/category/cooking-essentials/commodities',
      img: 'https://v2.metro-online.pk/CMS/d9801d6b-4935-4ff2-870e-3eca45f796f6.webp',
    },
    {
      name: 'Beverages',
      href: 'https://www.metro-online.pk/category/beverages',
      img: 'https://v2.metro-online.pk/CMS/33864ba9-e34b-4ead-b1a3-cce2361656d8.webp',
    },
    {
      name: 'Snacks',
      href: 'https://www.metro-online.pk/category/grocery/snacks',
      img: 'https://v2.metro-online.pk/CMS/c029ae0f-e105-46b2-a7f8-bfbc19649b0e.webp',
    },
    {
      name: 'Frozen Snacks',
      href: 'https://www.metro-online.pk/category/frozen-food/frozen-ready-to-cook',
      img: 'https://v2.metro-online.pk/CMS/5900e7ed-2f8e-4120-a803-b2c668c4934f.webp',
    },
    {
      name: 'Health & Beauty',
      href: 'https://www.metro-online.pk/category/health-and-beauty',
      img: 'https://v2.metro-online.pk/CMS/853a3902-744d-44a5-89f6-2a667566c5d9.jpeg',
    },
    {
      name: 'Laundry & Cleaning',
      href: 'https://www.metro-online.pk/category/household/laundry',
      img: 'https://v2.metro-online.pk/CMS/972bf704-f140-4f2a-9397-211704c6c378.png',
    },
    {
      name: 'Toiletries',
      href: 'https://www.metro-online.pk/store/health-and-beauty/toiletries/women-care',
      img: 'https://v2.metro-online.pk/CMS/4157a92c-6fa0-41ee-9bff-73042fd49d98.webp',
    },
    {
      name: 'Dairy',
      href: 'https://www.metro-online.pk/category/dairy',
      img: 'https://prodimages.metro-online.pk/Misc/4afec02e-14f4-4763-a7c5-c95752043937.webp',
    },
  ];

  return (
    <>
      <div className="cat-row">
        {categories.map((cat) => (
          <a key={cat.name} href={cat.href} className={`cat-tile${cat.special ? ' cat-tile--special' : ''}`}>
            <div className="cat-img-wrap">
              <img src={cat.img} alt={cat.name} className="cat-img" />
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
          padding: 10px 6px 8px;
          border-right: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
          transition: background 0.15s;
          cursor: pointer;
        }
        .cat-tile:nth-child(6n) { border-right: none; }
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
        .cat-tile--special { position: relative; overflow: hidden; }
        .cat-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background: #D32F2F;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 5px;
          border-radius: 3px;
        }
        .cat-name {
          margin-top: 5px;
          font-size: 10px;
          font-weight: 700;
          text-align: center;
          color: #333;
          line-height: 1.2;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        @media (max-width: 768px) {
          .cat-row { grid-template-columns: repeat(4, 1fr); }
          .cat-tile:nth-child(4n) { border-right: none; }
        }
        @media (max-width: 480px) {
          .cat-row { grid-template-columns: repeat(3, 1fr); }
          .cat-tile:nth-child(3n) { border-right: none; }
        }
      `}</style>
    </>
  );
}
