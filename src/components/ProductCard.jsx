import { useCart } from '../CartContext';

export default function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <>
      <div className="pcard">
        {/* Badge */}
        {product.originalPrice && (
          <span className="pcard-badge">
            -{Math.round(100 - (product.price / product.originalPrice) * 100)}%
          </span>
        )}

        {/* Image */}
        <a href={product.href || '#'} className="pcard-img-link">
          <div className="pcard-img-wrap">
            {product.image ? (
              <img src={product.image} alt={product.name} className="pcard-img" loading="lazy" />
            ) : (
              <div className="pcard-img-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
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
          {product.weight && <span className="pcard-weight">{product.weight}</span>}

          <div className="pcard-bottom">
            <div className="pcard-pricing">
              <span className="pcard-price">Rs. {product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="pcard-original">Rs. {product.originalPrice?.toLocaleString()}</span>
              )}
            </div>

            {/* Cart controls — Carrefour style */}
            {qty === 0 ? (
              <button className="pcard-add-btn" onClick={() => addToCart(product)} aria-label="Add to cart">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            ) : (
              <div className="pcard-qty">
                <button className="qty-minus" onClick={() => removeFromCart(product.id)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
                <span className="qty-num">{qty}</span>
                <button className="qty-plus" onClick={() => addToCart(product)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .pcard {
          background: #fff;
          border: 1px solid #ebebeb;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: box-shadow 0.2s, transform 0.2s;
          overflow: hidden;
          min-height: 240px;
        }
        .pcard:hover {
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          transform: translateY(-2px);
        }

        /* Discount badge */
        .pcard-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: #CC0000;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          padding: 3px 7px;
          border-radius: 4px;
          z-index: 2;
          letter-spacing: 0.3px;
        }

        /* Image */
        .pcard-img-link { text-decoration: none; display: block; }
        .pcard-img-wrap {
          height: 148px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
          background: #fafafa;
        }
        .pcard-img {
          max-height: 124px;
          max-width: 100%;
          object-fit: contain;
          transition: transform 0.2s;
        }
        .pcard:hover .pcard-img { transform: scale(1.04); }
        .pcard-img-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        /* Info */
        .pcard-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 10px 12px 12px;
          flex: 1;
        }
        .pcard-name {
          font-size: 13px;
          color: #222;
          text-decoration: none;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          font-weight: 500;
          min-height: 36px;
        }
        .pcard-name:hover { color: #CC0000; }
        .pcard-weight {
          font-size: 11px;
          color: #999;
        }

        /* Bottom row: price + button */
        .pcard-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 6px;
          gap: 8px;
        }
        .pcard-pricing {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .pcard-price {
          font-size: 15px;
          font-weight: 800;
          color: #CC0000;
        }
        .pcard-original {
          font-size: 11px;
          color: #bbb;
          text-decoration: line-through;
        }

        /* ADD button — Carrefour round style */
        .pcard-add-btn {
          width: 36px;
          height: 36px;
          min-width: 36px;
          border-radius: 50%;
          background: #CC0000;
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, transform 0.15s;
          box-shadow: 0 2px 8px rgba(204,0,0,0.35);
        }
        .pcard-add-btn:hover {
          background: #aa0000;
          transform: scale(1.1);
        }
        .pcard-add-btn:active { transform: scale(0.95); }

        /* Quantity selector */
        .pcard-qty {
          display: flex;
          align-items: center;
          background: #CC0000;
          border-radius: 20px;
          overflow: hidden;
          gap: 0;
          height: 36px;
        }
        .qty-minus, .qty-plus {
          width: 32px;
          height: 36px;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
          flex-shrink: 0;
        }
        .qty-minus:hover { background: rgba(0,0,0,0.15); }
        .qty-plus:hover { background: rgba(0,0,0,0.15); }
        .qty-num {
          min-width: 24px;
          text-align: center;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          padding: 0 2px;
        }
      `}</style>
    </>
  );
}
