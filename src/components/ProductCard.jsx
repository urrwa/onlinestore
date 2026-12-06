import { useState } from 'react';

export default function ProductCard({ product }) {
  const [wishlist, setWishlist] = useState(false);
  const [qty, setQty] = useState(0);

  const addToCart = () => setQty(1);
  const inc = () => setQty(q => q + 1);
  const dec = () => setQty(q => Math.max(0, q - 1));

  return (
    <>
      <div className="pcard">
        {/* Wishlist */}
        <button
          className={`pcard-wish${wishlist ? ' pcard-wish--active' : ''}`}
          onClick={() => setWishlist(w => !w)}
          aria-label="Wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist ? '#e53935' : 'none'} stroke={wishlist ? '#e53935' : '#aaa'} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        {/* Image */}
        <a href={product.href || '#'} className="pcard-img-link">
          <div className="pcard-img-wrap">
            {product.image ? (
              <img src={product.image} alt={product.name} className="pcard-img" />
            ) : (
              <div className="pcard-img-placeholder">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="m21 15-5-5L5 21"/>
                </svg>
              </div>
            )}
          </div>
        </a>

        {/* Info */}
        <div className="pcard-info">
          <a href={product.href || '#'} className="pcard-name">{product.name}</a>

          <div className="pcard-pricing">
            <span className="pcard-price">Rs. {product.price?.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="pcard-original">Rs. {product.originalPrice?.toLocaleString()}</span>
            )}
          </div>

          {/* Cart controls */}
          {qty === 0 ? (
            <button className="pcard-add" onClick={addToCart}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>
          ) : (
            <div className="pcard-qty">
              <button className="qty-btn" onClick={dec}>−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={inc}>+</button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .pcard {
          background: #fff;
          border: 1px solid #eee;
          border-radius: 6px;
          padding: 10px;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: box-shadow 0.2s;
          cursor: pointer;
          min-height: 220px;
        }
        .pcard:hover { box-shadow: 0 2px 12px rgba(0,0,0,0.1); }
        .pcard-wish {
          position: absolute;
          top: 8px;
          right: 8px;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 2;
          padding: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pcard-img-link { text-decoration: none; }
        .pcard-img-wrap {
          height: 130px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 8px;
        }
        .pcard-img {
          max-height: 130px;
          max-width: 100%;
          object-fit: contain;
        }
        .pcard-img-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }
        .pcard-info {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }
        .pcard-name {
          font-size: 12.5px;
          color: #333;
          text-decoration: none;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          font-weight: 400;
        }
        .pcard-name:hover { color: #CC0000; }
        .pcard-pricing {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }
        .pcard-price {
          font-size: 15px;
          font-weight: 700;
          color: #CC0000;
        }
        .pcard-original {
          font-size: 12px;
          color: #aaa;
          text-decoration: line-through;
        }
        .pcard-add {
          margin-top: auto;
          background: none;
          border: 1.5px solid #CC0000;
          border-radius: 4px;
          color: #CC0000;
          padding: 7px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, color 0.2s;
          width: 100%;
        }
        .pcard-add:hover {
          background: #CC0000;
          color: #fff;
        }
        .pcard-qty {
          display: flex;
          align-items: center;
          border: 1.5px solid #CC0000;
          border-radius: 4px;
          overflow: hidden;
          margin-top: auto;
        }
        .qty-btn {
          flex: 1;
          background: #CC0000;
          color: #fff;
          border: none;
          padding: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .qty-btn:hover { background: #004a9f; }
        .qty-num {
          flex: 1;
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          color: #CC0000;
          padding: 2px 0;
        }
      `}</style>
    </>
  );
}
