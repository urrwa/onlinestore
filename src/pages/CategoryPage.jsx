import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCategoryBySlug, siteCategories } from '../data/siteCategories';
import ProductCard from '../components/ProductCard';

// Rough placeholder products — to be replaced with real per-subcategory
// product data later. Each product is tagged with one of the category's
// real subcategories so the subcategory filter below has something to show.
const placeholderProducts = (category) => {
  const subs = category.subcategories.length ? category.subcategories : [{ slug: 'general', name: category.name }];
  return Array.from({ length: subs.length * 4 }, (_, i) => {
    const sub = subs[i % subs.length];
    return {
      id: `${category.slug}-${i + 1}`,
      name: `${sub.name} Item ${Math.floor(i / subs.length) + 1}`,
      price: 150 + i * 65,
      originalPrice: i % 3 === 0 ? 150 + i * 65 + 50 : null,
      weight: 'Standard pack',
      subcategorySlug: sub.slug,
    };
  });
};

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);
  const [activeSub, setActiveSub] = useState('all');

  if (!category) {
    return (
      <div className="catpage-notfound">
        <h1>Category not found</h1>
        <p>This category doesn't exist yet.</p>
        <Link to="/" className="catpage-back-link">← Back to Home</Link>
        <style>{`
          .catpage-notfound {
            max-width: 700px;
            margin: 60px auto;
            padding: 0 16px;
            text-align: center;
          }
          .catpage-back-link {
            color: #CC0000;
            font-weight: 700;
            text-decoration: none;
          }
        `}</style>
      </div>
    );
  }

  const allProducts = placeholderProducts(category);
  const products = activeSub === 'all'
    ? allProducts
    : allProducts.filter((p) => p.subcategorySlug === activeSub);

  return (
    <div className="catpage">
      <div className="catpage-inner">
        <nav className="catpage-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>{category.name}</span>
        </nav>

        <div className="catpage-header">
          <img src={category.image} alt={category.name} className="catpage-icon" />
          <h1 className="catpage-title">{category.name}</h1>
        </div>

        {category.subcategories.length > 0 && (
          <div className="catpage-subnav">
            <button
              className={`catpage-subnav-chip${activeSub === 'all' ? ' catpage-subnav-chip--active' : ''}`}
              onClick={() => setActiveSub('all')}
            >
              All {category.name}
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub.slug}
                className={`catpage-subnav-chip${activeSub === sub.slug ? ' catpage-subnav-chip--active' : ''}`}
                onClick={() => setActiveSub(sub.slug)}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        <div className="catpage-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="catpage-other">
          <h2>Other Categories</h2>
          <div className="catpage-other-list">
            {siteCategories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link key={c.slug} to={`/category/${c.slug}`} className="catpage-other-chip">
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
      </div>

      <style>{`
        .catpage-inner {
          max-width: 1300px;
          margin: 0 auto;
          padding: 24px 16px 48px;
        }
        .catpage-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #777;
          margin-bottom: 20px;
        }
        .catpage-breadcrumb a {
          color: #777;
          text-decoration: none;
        }
        .catpage-breadcrumb a:hover { color: #CC0000; }
        .catpage-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 18px;
        }
        .catpage-icon {
          width: 56px;
          height: 56px;
          object-fit: contain;
        }
        .catpage-title {
          font-size: 28px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0;
        }
        .catpage-subnav {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }
        .catpage-subnav-chip {
          font-size: 12px;
          font-weight: 600;
          color: #1A1A1A;
          background: #f5f5f5;
          border: 1px solid #eee;
          padding: 7px 14px;
          border-radius: 20px;
          cursor: pointer;
          transition: background 0.15s, color 0.15s, border-color 0.15s;
        }
        .catpage-subnav-chip:hover {
          border-color: #CC0000;
          color: #CC0000;
        }
        .catpage-subnav-chip--active {
          background: #CC0000;
          border-color: #CC0000;
          color: #fff;
        }
        .catpage-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 40px;
        }
        .catpage-other {
          border-top: 1px solid #eee;
          padding-top: 24px;
        }
        .catpage-other h2 {
          font-size: 16px;
          font-weight: 700;
          margin: 0 0 12px;
        }
        .catpage-other-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .catpage-other-chip {
          font-size: 12px;
          font-weight: 600;
          color: #1A1A1A;
          background: #f5f5f5;
          padding: 8px 14px;
          border-radius: 20px;
          text-decoration: none;
          transition: background 0.15s, color 0.15s;
        }
        .catpage-other-chip:hover {
          background: #CC0000;
          color: #fff;
        }
        @media (max-width: 1000px) {
          .catpage-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 700px) {
          .catpage-grid { grid-template-columns: repeat(2, 1fr); }
          .catpage-title { font-size: 22px; }
        }
        @media (max-width: 460px) {
          .catpage-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
