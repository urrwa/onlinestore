export default function CategoryBannerSection() {
  const tiles = [
    {
      title: 'Hair Care',
      href: 'https://www.metro-online.pk/category/health-and-beauty/hair-care',
      img: 'https://v2.metro-online.pk/CMS/2e1a8615-535e-4567-bd9a-db85845f5c07.jpeg',
    },
    {
      title: 'Tea & Coffee',
      href: 'https://www.metro-online.pk/category/grocery/tea-and-coffee',
      img: 'https://v2.metro-online.pk/CMS/eec8b296-1e6e-480c-95ef-ef4bddb4accb.jpeg',
    },
    {
      title: 'House Cleaning',
      href: 'https://www.metro-online.pk/category/household/house-cleaning',
      img: 'https://v2.metro-online.pk/CMS/1cf2362d-bd26-4924-bc64-c37cd064b950.jpeg',
    },
    {
      title: 'Dairy',
      href: 'https://www.metro-online.pk/category/dairy',
      img: 'https://v2.metro-online.pk/CMS/5234f920-56d0-4cf8-a2b8-05c5141d54a0.jpeg',
    },
    {
      title: 'Snacks',
      href: 'https://www.metro-online.pk/category/grocery/snacks',
      img: 'https://v2.metro-online.pk/CMS/047c5432-68bc-4dc6-868d-567a74996bac.jpeg',
    },
    {
      title: 'Beverages',
      href: 'https://www.metro-online.pk/store/beverages/soft-drinks',
      img: 'https://v2.metro-online.pk/CMS/b4de51f1-a467-4c4c-8652-d4ea16c198df.jpeg',
    },
  ];

  return (
    <>
      <div className="cat-banner-section">
        <div className="cat-banner-grid">
          {tiles.map((tile) => (
            <a key={tile.title} href={tile.href} className="cat-banner-tile">
              <img src={tile.img} alt={tile.title} className="cat-banner-img" loading="lazy" />
              <span className="cat-banner-label">{tile.title}</span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .cat-banner-section {
          background: #fff;
          padding: 16px 16px;
          border-top: 1px solid #e8e8e8;
        }
        .cat-banner-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 10px;
        }
        .cat-banner-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-decoration: none;
          gap: 6px;
          transition: transform 0.15s;
          border-radius: 6px;
          overflow: hidden;
        }
        .cat-banner-tile:hover { transform: translateY(-2px); }
        .cat-banner-img {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border-radius: 6px;
        }
        .cat-banner-label {
          font-size: 11px;
          font-weight: 700;
          color: #333;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        @media (max-width: 768px) {
          .cat-banner-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 480px) {
          .cat-banner-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
