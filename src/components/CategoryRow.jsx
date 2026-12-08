import { Link } from 'react-router-dom';
import { siteCategories } from '../data/siteCategories';

// Twemoji flat illustrated icons — Twitter's open source emoji (same flat style as Walmart/Amazon/Flipkart)
// Hosted on jsDelivr CDN (reliable, no CORS issues) — used as a fallback when no custom image is set
const twemojiUrl = (code) =>
  `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;

export default function CategoryRow() {
  return (
    <>
      <section className="cat-section">
        <div className="cat-inner">
          <div className="cat-scroll">
            {siteCategories.map((cat) => (
              <Link key={cat.slug} to={`/category/${cat.slug}`} className="cat-item">
                <div className="cat-icon-wrap">
                  <img
                    src={cat.image || twemojiUrl(cat.twemoji)}
                    alt={cat.name}
                    className="cat-icon-img"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to native emoji if the image/Twemoji fails
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = `<span class="cat-emoji-fallback">${cat.emoji}</span>`;
                    }}
                  />
                </div>
                <span className="cat-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .cat-section {
          background: #fff;
          padding: 20px 0 16px;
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
          padding-bottom: 6px;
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
          padding: 8px 4px 6px;
          border-radius: 10px;
          transition: background 0.18s, transform 0.18s;
        }
        .cat-item:hover {
          background: #fff5f5;
          transform: translateY(-2px);
        }
        .cat-icon-wrap {
          width: 72px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cat-icon-img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.08));
        }
        .cat-emoji-fallback {
          font-size: 48px;
          line-height: 1;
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
          .cat-icon-img { width: 52px; height: 52px; }
          .cat-item { min-width: 68px; max-width: 95px; }
        }
        @media (max-width: 800px) {
          .cat-icon-wrap { width: 54px; height: 54px; }
          .cat-icon-img { width: 44px; height: 44px; }
          .cat-scroll { justify-content: flex-start; gap: 2px; }
          .cat-item { min-width: 60px; max-width: 80px; }
          .cat-name { font-size: 11px; }
        }
        @media (max-width: 500px) {
          .cat-icon-wrap { width: 46px; height: 46px; }
          .cat-icon-img { width: 38px; height: 38px; }
          .cat-name { font-size: 10px; }
          .cat-item { min-width: 54px; max-width: 70px; }
        }
      `}</style>
    </>
  );
}
