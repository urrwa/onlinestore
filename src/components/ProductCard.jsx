import { useCart } from '../CartContext';

export default function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;
  const discount = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : null;

  return (
    <>
      <div className="pcard">
        {/* Discount badge */}
        {discount && (
          <span className="pcard-discount-badge">-{discount}%</span>
        )}

        {/* Top: Image */}
        <div className="pcard-img-wrap">
          {product.image ? (
            <img src={product.image} alt={product.name} className="pcard-img" loading="lazy" />
          ) : (
            <div className="pcard-img-placeholder">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="m21 15-5-5L5 21"/>
              </svg>
            </div>
          )}
        </div>

        {/* Bottom: Info */}
        <div className="pcard-info">
          <span className="pcard-name">{product.name}</span>

          {product.weight && (
            <span className="pcard-weight">{product.weight}</span>
          )}

          <div className="pcard-bottom-row">
            <div className="pcard-price-col">
              <span className="pcard-price">Rs. {product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="pcard-original">Rs. {product.originalPrice?.toLocaleString()}</span>
              )}
            </div>

            {/* Cart controls */}
            <div className="pcard-btn-row">
              {qty === 0 ? (
                <button className="pcard-add-btn" onClick={() => addToCart(product)} aria-label="Add to cart">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
              ) : (
                <div className="pcard-qty">
                  <button className="qty-minus" onClick={() => removeFromCart(product.id)}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </button>
                  <span className="qty-num">{qty}</span>
                  <button className="qty-plus" onClick={() => addToCart(product)}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                      <line x1="12" y1="5" x2="12" y2="19"/>
                      <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pcard {
          background: #fff;
          border: 1px solid #efefef;
          border-radius: 2px;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.2s, transform 0.2s;
          padding: 12px 12px 10px;
        }
        .pcard:hover {
          box-shadow: 0 4px 18px rgba(0,0,0,0.11);
          transform: translateY(-2px);
        }

        /* Discount badge */
        .pcard-discount-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          background: #CC0000;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 3px;
          z-index: 2;
          letter-spacing: 0.2px;
        }

        /* Image — top */
        .pcard-img-wrap {
          width: 100%;
          height: 140px;
          border-radius: 4px;
          background: #f9f9f9;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 10px;
        }
        .pcard-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.2s;
        }
        .pcard:hover .pcard-img { transform: scale(1.04); }
        .pcard-img-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Bottom info */
        .pcard-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }
        .pcard-name {
          font-size: 13px;
          color: #1a1a1a;
          font-weight: 500;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 36px;
        }
        .pcard-weight {
          font-size: 11px;
          color: #888;
        }

        /* Price + button row */
        .pcard-bottom-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 6px;
        }
        .pcard-price-col {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .pcard-price {
          font-size: 15px;
          font-weight: 800;
          color: #1a1a1a;
        }
        .pcard-original {
          font-size: 11px;
          color: #bbb;
          text-decoration: line-through;
        }

        /* Button row */
        .pcard-btn-row {
          display: flex;
          align-items: center;
        }

        /* ADD button */
        .pcard-add-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: #CC0000;
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, transform 0.15s;
          box-shadow: 0 2px 8px rgba(204,0,0,0.3);
        }
        .pcard-add-btn:hover {
          background: #aa0000;
          transform: scale(1.08);
        }
        .pcard-add-btn:active { transform: scale(0.95); }

        /* Quantity selector */
        .pcard-qty {
          display: flex;
          align-items: center;
          background: #CC0000;
          border-radius: 8px;
          overflow: hidden;
          height: 34px;
        }
        .qty-minus, .qty-plus {
          width: 30px;
          height: 34px;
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
        .qty-minus:hover, .qty-plus:hover { background: rgba(0,0,0,0.15); }
        .qty-num {
          min-width: 22px;
          text-align: center;
          font-size: 13px;
          font-weight: 700;
          color: #fff;
        }
      `}</style>
    </>
  );
}
