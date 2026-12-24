import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import CartSidebar from './CartSidebar';

export default function Header() {
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems, totalPrice } = useCart();

  return (
    <>
      <header className="header">
        <div className="header-inner">

          {/* Logo */}
          <Link to="/" className="logo-link">
            <div className="logo-wrap">
              <svg className="logo-img" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                {/* Star centered-right */}
                <polygon
                  points="62,10 70,36 98,36 76,52 84,78 62,62 40,78 48,52 26,36 54,36"
                  fill="#CC0000"
                />
                {/* 3 speed lines bottom-left, tapering */}
                <line x1="2" y1="48" x2="28" y2="42" stroke="#1A1A1A" strokeWidth="7" strokeLinecap="round"/>
                <line x1="2" y1="62" x2="24" y2="58" stroke="#1A1A1A" strokeWidth="5" strokeLinecap="round"/>
                <line x1="2" y1="74" x2="20" y2="72" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              <div className="logo-text-wrap">
                <span className="logo-name">IMRAN</span>
                <span className="logo-sub">Super Mart</span>
              </div>
            </div>
          </Link>

          {/* Search — takes up all middle space */}
          <form className="search-form" onSubmit={e => e.preventDefault()}>
            <input
              type="text"
              className="search-input"
              placeholder="Search everything at Imran Super Mart..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </form>

          {/* Right side icons */}
          <div className="header-right">
            {/* Account */}
            <button className="hdr-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <div className="hdr-btn-text">
                <span className="hdr-btn-top">Sign In</span>
                <span className="hdr-btn-bot">Account</span>
              </div>
            </button>

            {/* Cart */}
            <button className="hdr-cart-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <div className="hdr-cart-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                <span className="hdr-cart-count">{totalItems}</span>
              </div>
              <div className="hdr-btn-text">
                <span className="hdr-btn-top">&nbsp;</span>
                <span className="hdr-btn-bot hdr-cart-amt">Rs. {totalPrice.toLocaleString()}</span>
              </div>
            </button>

            {/* Hamburger — mobile */}
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            <Link to="/category/free-gifts">Free Gifts</Link>
            <Link to="/category/beverages">Beverages</Link>
            <Link to="/category/dairy-eggs">Dairy & Eggs</Link>
            <Link to="/category/snacks-confectionery">Snacks & Confectionery</Link>
            <Link to="/category/frozen-foods">Frozen Items</Link>
            <a href="#contact">Contact Us</a>
          </div>
        )}
      </header>

      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />

      <style>{`
        .header {
          background: #1A1A1A;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 8px rgba(0,0,0,0.18);
        }
        .header-inner {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 10px 24px;
          max-width: 1400px;
          margin: 0 auto;
          min-height: 64px;
        }

        /* Logo */
        .logo-link { text-decoration: none; flex-shrink: 0; }
        .logo-wrap { display: flex; align-items: center; gap: 8px; }
        .logo-img {
          width: 40px;
          height: 40px;
          object-fit: contain;
          flex-shrink: 0;
          filter: none;
          overflow: visible;
        }
        .logo-text-wrap {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        .logo-name {
          font-size: 20px;
          font-weight: 900;
          color: #CC0000;
          letter-spacing: 1.5px;
          font-family: Arial Black, Arial, sans-serif;
          text-shadow: none;
        }
        .logo-sub {
          font-size: 10px;
          font-weight: 700;
          color: #fff;
          background: #1A1A1A;
          border: 1px solid #fff;
          padding: 2px 5px;
          border-radius: 2px;
          margin-top: 3px;
          letter-spacing: 0.5px;
        }

        /* Search bar — wide center */
        .search-form {
          flex: 1;
          display: flex;
          border-radius: 28px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 1px 4px rgba(0,0,0,0.15);
          min-width: 0;
        }
        .search-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 11px 20px;
          font-size: 15px;
          font-family: inherit;
          color: #1A1A1A;
          background: transparent;
          min-width: 0;
        }
        .search-input::placeholder { color: #aaa; }
        .search-btn {
          background: #1A1A1A;
          border: none;
          padding: 0 20px;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          border-radius: 0 28px 28px 0;
          transition: background 0.2s;
          flex-shrink: 0;
        }
        .search-btn:hover { background: #333; }

        /* Right icons group */
        .header-right {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }
        .hdr-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 6px;
          transition: background 0.15s;
          font-family: inherit;
        }
        .hdr-btn:hover { background: rgba(255,255,255,0.15); }
        .hdr-btn-text {
          display: flex;
          flex-direction: column;
          text-align: left;
          line-height: 1.3;
        }
        .hdr-btn-top { font-size: 11px; color: rgba(255,255,255,0.85); }
        .hdr-btn-bot { font-size: 13px; font-weight: 700; color: #fff; }

        /* Cart button */
        .hdr-cart-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 6px;
          transition: background 0.15s;
          font-family: inherit;
        }
        .hdr-cart-btn:hover { background: rgba(255,255,255,0.15); }
        .hdr-cart-icon {
          position: relative;
          display: flex;
          align-items: center;
        }
        .hdr-cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: #FFD700;
          color: #1A1A1A;
          font-size: 11px;
          font-weight: 800;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }
        .hdr-cart-amt { color: #fff; }

        /* Hamburger — only on mobile */
        .menu-btn {
          display: none;
          flex-direction: column;
          gap: 5px;
          padding: 6px 4px;
          cursor: pointer;
          flex-shrink: 0;
          background: none;
          border: none;
        }
        .menu-btn span {
          display: block;
          width: 22px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
        }

        /* Mobile menu */
        .mobile-menu {
          display: flex;
          flex-direction: column;
          background: #111111;
          padding: 4px 0;
        }
        .mobile-menu a {
          padding: 12px 24px;
          font-size: 14px;
          color: #fff;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          text-decoration: none;
          font-weight: 500;
        }
        .mobile-menu a:hover { background: rgba(255,255,255,0.1); }

        /* Responsive */
        @media (max-width: 900px) {
          .hdr-btn-text { display: none; }
          .hdr-cart-btn .hdr-btn-text { display: none; }
          .header-inner { padding: 8px 16px; gap: 10px; }
        }
        @media (max-width: 600px) {
          .menu-btn { display: flex; }
          .hdr-btn { display: none; }
          .logo-text-wrap { display: none; }
          .search-input { font-size: 13px; padding: 10px 12px; }
        }
      `}</style>
    </>
  );
}
