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

        {/* Left: Image */}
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

        {/* Right: Info */}
        <div className="pcard-info">
          <span className="pcard-name">{product.name}</span>

          {product.weight && (
            <span className="pcard-weight">{product.weight}</span>
          )}

          <div className="pcard-price-row">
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

      <style>{`
        .pcard {
          background: #fff;
          border: 1px solid #e8e8e8;
          border-radius: 12px;
          display: flex;
          flex-direction: row;
          align-items: center;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.2s, transform 0.2s;
          padding: 12px;
          gap: 12px;
          min-height: 110px;
        }
        .pcard:hover {
          box-shadow: 0 4px 18px rgba(0,0,0,0.09);
          transform: translateY(-1px);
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
          border-radius: 4px;
          z-index: 2;
          letter-spacing: 0.2px;
        }

        /* Image — left side */
        .pcard-img-wrap {
          width: 90px;
          min-width: 90px;
          height: 90px;
          border-radius: 8px;
          background: #f7f7f7;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }
        .pcard-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.2s;
        }
        .pcard:hover .pcard-img { transform: scale(1.05); }
        .pcard-img-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Right info */
        .pcard-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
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
        }
        .pcard-weight {
          font-size: 11px;
          color: #888;
        }

        /* Price row */
        .pcard-price-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
          flex-wrap: wrap;
          margin-top: 2px;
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
          justify-content: flex-end;
          margin-top: 4px;
        }

        /* ADD button — square rounded, blue like Fresh Sixer */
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
