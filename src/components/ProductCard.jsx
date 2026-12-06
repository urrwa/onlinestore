import { useState } from 'react';

export default function ProductCard({ product }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [inCart, setInCart] = useState(false);
  const [qty, setQty] = useState(1);

  return (
    <>
      <div className="pcard">
        <button
          className={`pcard-wish${wishlisted ? ' active' : ''}`}
          onClick={() => setWishlisted(w => !w)}
          aria-label="Add to wishlist"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? '#e91e63' : 'none'} stroke={wishlisted ? '#e91e63' : '#aaa'} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        <a href={`/product/${product.id}`} className="pcard-img-link">
          <div className="pcard-img-wrap">
            <img
              src={product.image}
              alt={product.name}
              className="pcard-img"
              onError={e => {
                e.target.src = `https://placehold.co/200x180/f5f5f5/aaa?text=${encodeURIComponent(product.name.split(' ')[0])}`;
              }}
            />
          </div>
        </a>

        <div className="pcard-info">
          <a href={`/product/${product.id}`} className="pcard-name">{product.name}</a>
          <div className="pcard-price-row">
            <span className="pcard-price">Rs. {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="pcard-original">Rs. {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
        </div>

        <div className="pcard-actions">
          {!inCart ? (
            <button
              className="pcard-add-btn"
              onClick={() => setInCart(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Add to Cart
            </button>
          ) : (
            <div className="pcard-qty-ctrl">
              <button className="qty-btn" onClick={() => { if (qty > 1) setQty(q => q - 1); else setInCart(false); }}>−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .pcard {
          background: #fff;
          border: 1px solid var(--metro-border);
          border-radius: 6px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: box-shadow 0.2s, transform 0.2s;
          height: 100%;
        }
        .pcard:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
          transform: translateY(-2px);
        }
        .pcard-wish {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(255,255,255,0.9);
          border: none;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
          transition: background 0.2s;
        }
        .pcard-wish:hover { background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.15); }
        .pcard-img-link { display: block; text-decoration: none; }
        .pcard-img-wrap {
          width: 100%;
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fafafa;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 10px;
        }
        .pcard-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: transform 0.3s;
        }
        .pcard:hover .pcard-img { transform: scale(1.05); }
        .pcard-info { flex: 1; margin-bottom: 10px; }
        .pcard-name {
          font-size: 13px;
          color: #333;
          font-weight: 400;
          line-height: 1.4;
          display: block;
          margin-bottom: 6px;
          text-decoration: none;
        }
        .pcard-name:hover { color: var(--metro-blue); }
        .pcard-price-row { display: flex; align-items: center; gap: 8px; }
        .pcard-price { font-size: 15px; font-weight: 700; color: var(--metro-blue); }
        .pcard-original {
          font-size: 12px;
          color: #aaa;
          text-decoration: line-through;
        }
        .pcard-actions { margin-top: auto; }
        .pcard-add-btn {
          width: 100%;
          background: #fff;
          border: 1.5px solid var(--metro-border);
          border-radius: 4px;
          padding: 7px 10px;
          font-size: 13px;
          font-weight: 600;
          color: #333;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-family: inherit;
          transition: border-color 0.2s, color 0.2s;
        }
        .pcard-add-btn:hover {
          border-color: var(--metro-blue);
          color: var(--metro-blue);
        }
        .pcard-qty-ctrl {
          display: flex;
          align-items: center;
          border: 1.5px solid var(--metro-blue);
          border-radius: 4px;
          overflow: hidden;
        }
        .qty-btn {
          width: 34px;
          height: 34px;
          background: var(--metro-blue);
          color: #fff;
          border: none;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .qty-btn:hover { background: var(--metro-dark-blue); }
        .qty-num {
          flex: 1;
          text-align: center;
          font-size: 15px;
          font-weight: 700;
          color: var(--metro-blue);
        }
      `}</style>
    </>
  );
}
