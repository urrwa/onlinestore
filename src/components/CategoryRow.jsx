export default function CategoryRow() {
  // All 12 usp_tiles from Metro API — images have text baked in, no separate labels needed
  const categories = [
    { name: 'Electronics Gala', href: 'https://www.metro-online.pk/nf_shopping/campaign/category/electronics-gala', img: 'https://prodimages.metro-online.pk/Misc/51299a89-82ce-4638-920d-e35d9dcb9ff0.jpeg' },
    { name: 'Fruits and Vegetables', href: 'https://www.metro-online.pk/category/fresh-food/fruits-and-vegetables', img: 'https://v2.metro-online.pk/CMS/fe1cedb2-9f1c-4e03-ac98-bfdbf8d01e8b.jpeg' },
    { name: 'Meat', href: 'https://www.metro-online.pk/category/fresh-food/meat', img: 'https://v2.metro-online.pk/CMS/d4ccf238-4806-4a99-a99a-3246b56243a1.webp' },
    { name: 'Tea and Coffee', href: 'https://www.metro-online.pk/category/grocery/tea-and-coffee', img: 'https://v2.metro-online.pk/CMS/584de8a5-0d78-4cc9-a03c-8c584e6b3ba6.webp' },
    { name: 'Commodities', href: 'https://www.metro-online.pk/category/cooking-essentials/commodities', img: 'https://v2.metro-online.pk/CMS/d9801d6b-4935-4ff2-870e-3eca45f796f6.webp' },
    { name: 'Beverages', href: 'https://www.metro-online.pk/category/beverages', img: 'https://v2.metro-online.pk/CMS/33864ba9-e34b-4ead-b1a3-cce2361656d8.webp' },
    { name: 'Snacks', href: 'https://www.metro-online.pk/category/grocery/snacks', img: 'https://v2.metro-online.pk/CMS/c029ae0f-e105-46b2-a7f8-bfbc19649b0e.webp' },
    { name: 'Frozen Ready to Cook', href: 'https://www.metro-online.pk/category/frozen-food/frozen-ready-to-cook', img: 'https://v2.metro-online.pk/CMS/5900e7ed-2f8e-4120-a803-b2c668c4934f.webp' },
    { name: 'Health and Beauty', href: 'https://www.metro-online.pk/category/health-and-beauty', img: 'https://v2.metro-online.pk/CMS/853a3902-744d-44a5-89f6-2a667566c5d9.jpeg' },
    { name: 'Laundry', href: 'https://www.metro-online.pk/category/household/laundry', img: 'https://v2.metro-online.pk/CMS/972bf704-f140-4f2a-9397-211704c6c378.png' },
    { name: 'Women Care', href: 'https://www.metro-online.pk/store/health-and-beauty/toiletries/women-care', img: 'https://v2.metro-online.pk/CMS/4157a92c-6fa0-41ee-9bff-73042fd49d98.webp' },
    { name: 'Dairy', href: 'https://www.metro-online.pk/category/dairy', img: 'https://prodimages.metro-online.pk/Misc/4afec02e-14f4-4763-a7c5-c95752043937.webp' },
  ];

  return (
    <>
      <div className="usp-section">
        {/* Metro's usp_tiles: 3-column CSS grid, images only (text is baked into the images) */}
        <div className="usp-grid">
          {categories.map((cat) => (
            <a key={cat.name} href={cat.href} className="usp-cell" aria-label={cat.name}>
              <img src={cat.img} alt={cat.name} className="usp-cell-img" loading="lazy" />
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .usp-section {
          background: #f0f0f0;
          padding: 4px 4px;
        }
        .usp-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 4px;
        }
        .usp-cell {
          display: block;
          text-decoration: none;
          overflow: hidden;
          background: #fff;
          transition: opacity 0.15s;
        }
        .usp-cell:hover { opacity: 0.9; }
        .usp-cell-img {
          width: 100%;
          aspect-ratio: 2/1;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 600px) {
          .usp-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
