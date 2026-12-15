import { Link } from 'react-router-dom';

export default function CategoryBannerSection() {
  const tiles = [
    {
      title: 'Hair Care',
      href: '/category/beauty-personal-care?sub=haircare',
      img: '/banners/tile-hair-care.webp',
    },
    {
      title: 'Tea & Coffee',
      href: '/category/beverages?sub=tea',
      img: '/banners/tile-tea-coffee.webp',
    },
    {
      title: 'House Cleaning',
      href: '/category/household-cleaning',
      img: '/banners/tile-house-cleaning.webp',
    },
    {
      title: 'Dairy',
      href: '/category/dairy-eggs',
      img: '/banners/tile-dairy.webp',
    },
    {
      title: 'Snacks',
      href: '/category/snacks-confectionery',
      img: '/banners/tile-snacks.webp',
    },
    {
      title: 'Beverages',
      href: '/category/beverages?sub=soft-drinks',
      img: '/banners/tile-beverages.webp',
    },
  ];

  return (
    <>
      <div className="cat-banner-section">
        <div className="cat-banner-grid">
          {tiles.map((tile) => (
            <Link key={tile.title} to={tile.href} className="cat-banner-tile">
              <img src={tile.img} alt={tile.title} className="cat-banner-img" loading="lazy" />
              <span className="cat-banner-label">{tile.title}</span>
            </Link>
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
