import { useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { getCategoryBySlug, siteCategories } from '../data/siteCategories';
import { realProducts } from '../data/realProducts';
import { listProducts } from '../data/listProducts';
import { categoryBrands } from '../data/categoryBrands';
import ProductCard from '../components/ProductCard';

// Builds the product grid for a category: real sourced products (name,
// price, photo) where we have them for a subcategory, falling back to the
// placeholder generator only for subcategories with no real data yet.
const placeholderItem = (category, sub, i) => {
  const price = 150 + i * 65;
  return {
    id: `${category.slug}-${sub.slug}-ph-${i}`,
    name: `${sub.name} Item ${i + 1}`,
    price,
    originalPrice: i % 3 === 0 ? price + 50 : null,
    weight: 'Standard pack',
    subcategorySlug: sub.slug,
  };
};

const categoryProducts = (category) => {
  const subs = category.subcategories.length ? category.subcategories : [{ slug: 'general', name: category.name }];
  const realForCategory = realProducts[category.slug] || {};

  const listForCategory = listProducts[category.slug] || {};

  return subs.flatMap((sub) => {
    // Products from the store's own lists, tagged with their company.
    const listed = Object.entries(listForCategory[sub.slug] || {}).flatMap(([company, items]) =>
      items.map((p) => ({
        id: `list-${p.id}`,
        name: p.name,
        price: p.price,
        originalPrice: null,
        weight: p.size || null,
        image: p.image,
        company,
        replaces: p.replaces,
        subcategorySlug: sub.slug,
      }))
    );
    const replaced = new Set(listed.map((p) => p.replaces).filter(Boolean));
    const real = (realForCategory[sub.slug] || [])
      .map((p, i) => ({
        id: `${category.slug}-${sub.slug}-${i}`,
        name: p.name,
        price: p.price,
        originalPrice: null,
        weight: null,
        image: p.image,
        subcategorySlug: sub.slug,
      }))
      .filter((p) => !replaced.has(p.name));
    const products = [...listed, ...real];
    if (products.length) return products;
    // No real data for this subcategory yet — fall back to 4 placeholders.
    return Array.from({ length: 4 }, (_, i) => placeholderItem(category, sub, i));
  });
};

// Groups products as subcategory heading > company heading > products.
// Products without a company go last, under "More <subcategory>".
const groupProducts = (category, products) =>
  category.subcategories
    .map((sub) => {
      const inSub = products.filter((p) => p.subcategorySlug === sub.slug);
      const companies = [...new Set(inSub.map((p) => p.company).filter(Boolean))].map((name) => ({
        name,
        products: inSub.filter((p) => p.company === name),
      }));
      const others = inSub.filter((p) => !p.company);
      if (others.length) {
        companies.push({ name: companies.length ? `More ${sub.name}` : null, products: others });
      }
      return { slug: sub.slug, name: sub.name, companies };
    })
    .filter((group) => group.companies.length);

const initials = (name) =>
  name
    .split(' ')
    .filter((w) => !['&', 'and'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

// A real photo for a subcategory tile — reuses the first real sourced
// product image for that subcategory so every tile is a genuine photo
// instead of a generic icon or plain initials.
const subImage = (categorySlug, subSlug) => {
  const list = realProducts[categorySlug]?.[subSlug];
  if (list && list.length) return list[0].image;
  const listed = Object.values(listProducts[categorySlug]?.[subSlug] || {}).flat();
  return listed.length ? listed[0].image : null;
};

const SORTS = {
  relevance: { label: 'Relevance', fn: () => 0 },
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  name: { label: 'Name: A to Z', fn: (a, b) => a.name.localeCompare(b.name) },
};

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);
  const [searchParams] = useSearchParams();
  const [activeSub, setActiveSub] = useState(searchParams.get('sub') || 'all');
  const [sort, setSort] = useState('relevance');
  const [dealsOnly, setDealsOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(null);

  const allProducts = useMemo(() => (category ? categoryProducts(category) : []), [category]);
  const priceCeiling = useMemo(
    () => (allProducts.length ? Math.max(...allProducts.map((p) => p.price)) : 1000),
    [allProducts]
  );
  const effectiveMax = maxPrice ?? priceCeiling;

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

  const products = allProducts
    .filter((p) => activeSub === 'all' || p.subcategorySlug === activeSub)
    .filter((p) => !dealsOnly || p.originalPrice)
    .filter((p) => p.price <= effectiveMax)
    .sort(SORTS[sort].fn);

  const brands = categoryBrands[category.slug] || [];
  const topPicks = allProducts.filter((p) => p.image).slice(0, 8);

  return (
    <div className="catpage">
      <div className="catpage-inner">
        <nav className="catpage-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>{category.name}</span>
        </nav>

        <div className="catpage-hero">
          {category.heroImages && (
            <img
              src={category.heroImages.left}
              alt=""
              className="catpage-hero-photo catpage-hero-photo--left"
              loading="lazy"
            />
          )}

          <div className="catpage-hero-text">
            <span className="catpage-hero-kicker">
              {category.subcategories.slice(0, 3).map((s) => s.name).join(', ')}{category.subcategories.length > 3 ? ' & more' : ''}
            </span>
            <h1 className="catpage-title">{category.name}</h1>
            <p className="catpage-count">{products.length} products available</p>
          </div>

          {category.heroImages ? (
            <div className="catpage-hero-photo-pair">
              {category.heroImages.right.map((src) => (
                <img key={src} src={src} alt="" className="catpage-hero-photo catpage-hero-photo--small" loading="lazy" />
              ))}
            </div>
          ) : (
            <img src={category.image} alt={category.name} className="catpage-hero-icon" />
          )}
        </div>

        {/* Promotional ad banner — store-wide messaging, not fake discounts */}
        <div className="catpage-ad-banner">
          <div className="catpage-ad-text">
            <span className="catpage-ad-kicker">Imran Super Mart Promise</span>
            <h2>Fresh Stock, Fair Prices, Delivered to Your Door</h2>
            <p>Shop {category.name} and more — same-day delivery across Faisalabad on orders over PKR 2,500.</p>
          </div>
          <div className="catpage-ad-badges">
            <span className="catpage-ad-badge">🚚 Fast Delivery</span>
            <span className="catpage-ad-badge">💵 Cash on Delivery</span>
            <span className="catpage-ad-badge">✅ Quality Checked</span>
          </div>
        </div>

        {brands.length > 0 && (
          <div className="catpage-brands">
            <h2>Shop by Brand</h2>
            <div className="catpage-brands-row">
              {brands.map((brand) => (
                <div key={brand.name} className="catpage-brand-tile">
                  <span className="catpage-brand-circle">
                    <img src={brand.image} alt={brand.name} loading="lazy" />
                  </span>
                  <span className="catpage-brand-name">{brand.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topPicks.length > 0 && (
          <div className="catpage-top-picks">
            <h2>Top Picks in {category.name}</h2>
            <div className="catpage-top-picks-row">
              {topPicks.map((p) => (
                <div key={`pick-${p.id}`} className="catpage-pick-card">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}

        {category.subcategories.length > 0 && (
          <div className="catpage-shopby">
            <div className="catpage-shopby-head">
              <h2>Shop by category</h2>
              <label className="catpage-sort">
                Sort by
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  {Object.entries(SORTS).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="catpage-subnav">
              <button
                className={`catpage-sub-tile${activeSub === 'all' ? ' catpage-sub-tile--active' : ''}`}
                onClick={() => setActiveSub('all')}
              >
                <span className="catpage-sub-square catpage-sub-square--all">
                  <img src={category.image} alt="" />
                </span>
                <span className="catpage-sub-label">All</span>
              </button>
              {category.subcategories.map((sub) => {
                const photo = subImage(category.slug, sub.slug);
                return (
                  <button
                    key={sub.slug}
                    className={`catpage-sub-tile${activeSub === sub.slug ? ' catpage-sub-tile--active' : ''}`}
                    onClick={() => setActiveSub(sub.slug)}
                  >
                    <span className={`catpage-sub-square${photo ? ' catpage-sub-square--photo' : ''}`}>
                      {photo ? <img src={photo} alt="" loading="lazy" /> : initials(sub.name)}
                    </span>
                    <span className="catpage-sub-label">{sub.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="catpage-layout">
          <aside className="catpage-filters">
            <h2>Filters</h2>

            <div className="catpage-filter-group">
              <span className="catpage-filter-label">Deals</span>
              <label className="catpage-checkbox">
                <input
                  type="checkbox"
                  checked={dealsOnly}
                  onChange={(e) => setDealsOnly(e.target.checked)}
                />
                On sale
              </label>
            </div>

            <div className="catpage-filter-group">
              <span className="catpage-filter-label">
                Price <strong>PKR {0} – {effectiveMax.toLocaleString()}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={priceCeiling}
                step={25}
                value={effectiveMax}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="catpage-price-slider"
              />
            </div>

            <div className="catpage-filter-group">
              <span className="catpage-filter-label">Availability</span>
              <label className="catpage-checkbox">
                <input type="checkbox" checked readOnly />
                In Stock
              </label>
            </div>
          </aside>

          <div>
            {!products.length ? (
              <p className="catpage-empty">No products match these filters.</p>
            ) : sort === 'relevance' && category.subcategories.length ? (
              groupProducts(category, products).map((group) => (
                <section key={group.slug} className="catpage-group">
                  <h2 className="catpage-group-title">{group.name}</h2>
                  {group.companies.map((company) => (
                    <div key={company.name || 'all'} className="catpage-company">
                      {company.name && <h3 className="catpage-company-title">{company.name}</h3>}
                      <div className="catpage-grid">
                        {company.products.map((p) => <ProductCard key={p.id} product={p} />)}
                      </div>
                    </div>
                  ))}
                </section>
              ))
            ) : (
              <div className="catpage-grid">
                {products.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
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

        .catpage-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          background: linear-gradient(135deg, #FFF5F5 0%, #FFEAEA 100%);
          border-radius: 18px;
          padding: 20px 32px;
          margin-bottom: 28px;
          overflow: hidden;
        }
        .catpage-hero-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 4px;
          flex: 1;
        }
        .catpage-hero-kicker {
          font-size: 12px;
          font-weight: 700;
          color: #CC0000;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }
        .catpage-hero-icon {
          width: 84px;
          height: 84px;
          object-fit: contain;
          flex-shrink: 0;
          filter: drop-shadow(0 6px 14px rgba(204,0,0,0.18));
        }
        .catpage-hero-photo {
          border-radius: 14px;
          object-fit: cover;
          background: #fff;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
          flex-shrink: 0;
        }
        .catpage-hero-photo--left {
          width: 150px;
          height: 150px;
        }
        .catpage-hero-photo-pair {
          display: flex;
          gap: 10px;
          flex-shrink: 0;
        }
        .catpage-hero-photo--small {
          width: 90px;
          height: 150px;
        }
        .catpage-title {
          font-size: 28px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0;
        }
        .catpage-count {
          font-size: 13px;
          color: #888;
          margin: 2px 0 0;
        }
        .catpage-sort {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #555;
        }
        .catpage-sort select {
          font-size: 13px;
          font-weight: 700;
          color: #1A1A1A;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid #ddd;
          background: #fff;
          cursor: pointer;
        }

        /* Promotional ad banner */
        .catpage-ad-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          background: linear-gradient(120deg, #1A1A1A 0%, #332222 100%);
          color: #fff;
          border-radius: 14px;
          padding: 22px 28px;
          margin-bottom: 28px;
        }
        .catpage-ad-text { max-width: 560px; }
        .catpage-ad-kicker {
          font-size: 11px;
          font-weight: 800;
          color: #FFD700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }
        .catpage-ad-text h2 {
          font-size: 19px;
          font-weight: 800;
          margin: 4px 0 6px;
          color: #fff;
        }
        .catpage-ad-text p {
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          margin: 0;
        }
        .catpage-ad-badges {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .catpage-ad-badge {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 8px 14px;
          border-radius: 20px;
          font-size: 12.5px;
          font-weight: 600;
          white-space: nowrap;
        }

        /* Shop by brand */
        .catpage-brands { margin-bottom: 28px; }
        .catpage-brands h2 {
          font-size: 18px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0 0 14px;
        }
        .catpage-brands-row {
          display: flex;
          gap: 20px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
        }
        .catpage-brands-row::-webkit-scrollbar { display: none; }
        .catpage-brand-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          width: 84px;
        }
        .catpage-brand-circle {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #fff;
          border: 1.5px solid #eee;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .catpage-brand-tile:hover .catpage-brand-circle {
          border-color: #CC0000;
          box-shadow: 0 4px 14px rgba(204,0,0,0.15);
        }
        .catpage-brand-circle img {
          width: 85%;
          height: 85%;
          object-fit: contain;
        }
        .catpage-brand-name {
          font-size: 11.5px;
          font-weight: 700;
          color: #444;
          text-align: center;
        }

        /* Top picks carousel */
        .catpage-top-picks { margin-bottom: 28px; }
        .catpage-top-picks h2 {
          font-size: 18px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0 0 14px;
        }
        .catpage-top-picks-row {
          display: flex;
          gap: 14px;
          overflow-x: auto;
          padding-bottom: 8px;
          scrollbar-width: none;
        }
        .catpage-top-picks-row::-webkit-scrollbar { display: none; }
        .catpage-pick-card {
          flex-shrink: 0;
          width: 230px;
        }
        .catpage-pick-card .pcard {
          flex-direction: column;
          min-height: unset;
        }
        .catpage-pick-card .pcard-img-wrap {
          width: 100%;
          order: -1;
          aspect-ratio: 1.3;
        }

        .catpage-shopby {
          margin-bottom: 8px;
        }
        .catpage-shopby-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }
        .catpage-shopby-head h2 {
          font-size: 18px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0;
        }
        .catpage-subnav {
          display: flex;
          gap: 14px;
          overflow-x: auto;
          padding-bottom: 20px;
          margin-bottom: 24px;
          border-bottom: 1px solid #eee;
          scrollbar-width: none;
        }
        .catpage-subnav::-webkit-scrollbar { display: none; }
        .catpage-sub-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          cursor: pointer;
          flex-shrink: 0;
          width: 92px;
          padding: 0;
        }
        .catpage-sub-square {
          width: 92px;
          height: 92px;
          border-radius: 14px;
          background: #f7f7f7;
          border: 2px solid transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 800;
          color: #888;
          transition: border-color 0.15s, color 0.15s, background 0.15s, box-shadow 0.15s;
        }
        .catpage-sub-square--all {
          background: #fff;
          border: 2px solid #f0f0f0;
        }
        .catpage-sub-square img {
          width: 40px;
          height: 40px;
          object-fit: contain;
        }
        .catpage-sub-square--photo {
          background: #fff;
          border: 2px solid #f0f0f0;
          overflow: hidden;
          padding: 6px;
        }
        .catpage-sub-square--photo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .catpage-sub-label {
          font-size: 11.5px;
          font-weight: 600;
          color: #555;
          text-align: center;
          line-height: 1.25;
        }
        .catpage-sub-tile:hover .catpage-sub-square {
          border-color: #CC0000;
          box-shadow: 0 4px 12px rgba(204,0,0,0.12);
        }
        .catpage-sub-tile--active .catpage-sub-square {
          border-color: #CC0000;
          background: #fff5f5;
          color: #CC0000;
        }
        .catpage-sub-tile--active .catpage-sub-label {
          color: #CC0000;
        }

        .catpage-layout {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 28px;
          margin-bottom: 40px;
        }
        .catpage-filters {
          border: 1px solid #eee;
          border-radius: 12px;
          padding: 18px;
          align-self: start;
          position: sticky;
          top: 16px;
        }
        .catpage-filters h2 {
          font-size: 15px;
          font-weight: 800;
          margin: 0 0 16px;
        }
        .catpage-filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-bottom: 16px;
          margin-bottom: 16px;
          border-bottom: 1px solid #f2f2f2;
        }
        .catpage-filter-group:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }
        .catpage-filter-label {
          font-size: 12px;
          font-weight: 700;
          color: #1A1A1A;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        .catpage-filter-label strong {
          text-transform: none;
          letter-spacing: 0;
          color: #CC0000;
          display: block;
          margin-top: 2px;
          font-size: 13px;
        }
        .catpage-checkbox {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #444;
          cursor: pointer;
        }
        .catpage-price-slider {
          width: 100%;
          accent-color: #CC0000;
        }

        .catpage-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          align-content: start;
        }
        .catpage-group { margin-bottom: 36px; }
        .catpage-group-title {
          font-size: 20px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0 0 14px;
          padding-bottom: 8px;
          border-bottom: 2px solid #CC0000;
        }
        .catpage-company { margin-bottom: 22px; }
        .catpage-company-title {
          font-size: 15px;
          font-weight: 700;
          color: #CC0000;
          margin: 0 0 10px;
        }
        .catpage-empty {
          grid-column: 1 / -1;
          color: #888;
          font-size: 14px;
          padding: 40px 0;
          text-align: center;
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

        @media (max-width: 900px) {
          .catpage-layout { grid-template-columns: 1fr; }
          .catpage-filters {
            position: static;
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
          }
          .catpage-filter-group {
            flex: 1;
            min-width: 160px;
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
          }
          .catpage-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .catpage-grid { grid-template-columns: 1fr; }
          .catpage-title { font-size: 22px; }
          .catpage-hero { padding: 16px; flex-wrap: wrap; justify-content: center; }
          .catpage-hero-icon { width: 56px; height: 56px; }
          .catpage-hero-photo--left { width: 80px; height: 80px; }
          .catpage-hero-photo--small { width: 50px; height: 80px; }
          .catpage-hero-text { order: -1; flex-basis: 100%; }
          .catpage-ad-banner { padding: 18px; }
          .catpage-ad-text h2 { font-size: 16px; }
          .catpage-pick-card { width: 180px; }
        }
      `}</style>
    </div>
  );
}
