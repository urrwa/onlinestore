import { useState } from 'react';

export default function Header() {
  const [search, setSearch] = useState('');
  const [cartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-inner">
          {/* Hamburger */}
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>

          {/* Logo */}
          <a href="/" className="logo-link">
            <div className="logo-wrap">
              <div className="logo-cart-icon">🛒</div>
              <div className="logo-text-wrap">
                <span className="logo-metro">METRO</span>
                <span className="logo-online"> Online</span>
              </div>
            </div>
          </a>

          {/* Search */}
          <form className="search-form" onSubmit={e => e.preventDefault()}>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="search-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </form>

          {/* Location */}
          <button className="location-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <div className="location-text">
              <span className="deliver-label">Deliver to:</span>
              <span className="deliver-city">Select Location</span>
            </div>
          </button>

          {/* Account */}
          <button className="account-btn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <div className="account-text">
              <span>Login</span>
              <span>Account</span>
            </div>
          </button>

          {/* Cart */}
          <button className="cart-btn">
            <span className="cart-badge">{cartCount}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            <a href="/category/fruits-vegetables">Fruits & Vegetables</a>
            <a href="/category/meat">Meat</a>
            <a href="/category/beverages">Beverages</a>
            <a href="/category/dairy">Dairy</a>
            <a href="/category/snacks">Snacks</a>
            <a href="/category/electronics">Electronics</a>
          </div>
        )}
      </header>

      <style>{`
        .header {
          background: #fff;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .header-inner {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          max-width: 1300px;
          margin: 0 auto;
        }
        .menu-btn {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 4px;
          cursor: pointer;
        }
        .menu-btn span {
          display: block;
          width: 22px;
          height: 2px;
          background: #333;
          border-radius: 2px;
          transition: 0.3s;
        }
        .logo-link { text-decoration: none; flex-shrink: 0; }
        .logo-wrap { display: flex; align-items: center; gap: 6px; }
        .logo-cart-icon {
          font-size: 28px;
          background: var(--metro-blue);
          border-radius: 6px;
          padding: 4px 8px;
        }
        .logo-text-wrap { display: flex; flex-direction: column; line-height: 1.1; }
        .logo-metro {
          font-size: 20px;
          font-weight: 700;
          color: var(--metro-blue);
          letter-spacing: 1px;
        }
        .logo-online {
          font-size: 13px;
          color: var(--metro-yellow);
          font-weight: 700;
        }
        .search-form {
          flex: 1;
          display: flex;
          border: 1.5px solid #ddd;
          border-radius: 4px;
          overflow: hidden;
          max-width: 500px;
        }
        .search-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 9px 14px;
          font-size: 14px;
          font-family: inherit;
          color: #333;
        }
        .search-btn {
          background: #fff;
          border: none;
          border-left: 1px solid #ddd;
          padding: 0 14px;
          color: var(--metro-gray);
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: color 0.2s;
        }
        .search-btn:hover { color: var(--metro-blue); }
        .location-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #333;
          cursor: pointer;
          font-family: inherit;
          flex-shrink: 0;
        }
        .location-btn svg { color: var(--metro-blue); flex-shrink: 0; }
        .location-text {
          display: flex;
          flex-direction: column;
          text-align: left;
          line-height: 1.3;
        }
        .deliver-label { font-size: 11px; color: #888; }
        .deliver-city { font-size: 13px; font-weight: 700; color: var(--metro-blue); }
        .account-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #333;
          cursor: pointer;
          font-family: inherit;
          flex-shrink: 0;
        }
        .account-btn svg { color: #555; }
        .account-text {
          display: flex;
          flex-direction: column;
          line-height: 1.3;
          text-align: left;
        }
        .account-text span:first-child { font-size: 13px; color: #333; font-weight: 600; }
        .account-text span:last-child { font-size: 11px; color: #888; }
        .cart-btn {
          position: relative;
          cursor: pointer;
          color: #333;
          padding: 4px 6px;
          flex-shrink: 0;
        }
        .cart-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: var(--metro-blue);
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .mobile-menu {
          display: flex;
          flex-direction: column;
          background: #fff;
          border-top: 1px solid #eee;
          padding: 8px 0;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .mobile-menu a {
          padding: 10px 20px;
          font-size: 14px;
          color: #333;
          border-bottom: 1px solid #f5f5f5;
          transition: background 0.2s;
        }
        .mobile-menu a:hover { background: #f0f6ff; color: var(--metro-blue); }
        @media (max-width: 768px) {
          .location-btn .location-text, .account-text { display: none; }
          .search-form { max-width: 180px; }
        }
      `}</style>
    </>
  );
}
