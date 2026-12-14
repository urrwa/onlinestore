import { useCart } from '../CartContext';
import { useInventory } from '../InventoryContext';

export default function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const { getStock } = useInventory();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;
  const stock = getStock(product.id);
  const outOfStock = stock <= 0;
  const atStockLimit = qty >= stock;
  const discount = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : null;

  return (
    <>
      <div className={`pcard${outOfStock ? ' pcard--oos' : ''}`}>
        {/* Discount badge */}
        {discount && !outOfStock && (
          <span className="pcard-discount-badge">-{discount}%</span>
        )}
        {outOfStock && <span className="pcard-oos-badge">Out of Stock</span>}

        {/* Left: Info */}
        <div className="pcard-info">
          <span className="pcard-name">{product.name}</span>
          {product.weight && (
            <span className="pcard-weight">{product.weight}</span>
          )}
          <div className="pcard-price-col">
            <span className="pcard-price">PKR {product.price?.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="pcard-original">PKR {product.originalPrice?.toLocaleString()}</span>
            )}
          </div>
          {!outOfStock && stock <= 5 && (
            <span className="pcard-low-stock">Only {stock} left</span>
          )}
          {/* Cart controls — bottom left */}
          <div className="pcard-btn-row">
            {outOfStock ? (
              <button className="pcard-add-btn pcard-add-btn--disabled" disabled aria-label="Out of stock">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            ) : qty === 0 ? (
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
                <button
                  className={`qty-plus${atStockLimit ? ' qty-plus--disabled' : ''}`}
                  onClick={() => !atStockLimit && addToCart(product)}
                  disabled={atStockLimit}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Image */}
        <div className="pcard-img-wrap">
          {product.image ? (
            <img src={product.image} alt={product.name} className="pcard-img" loading="lazy" />
          ) : (
            <div className="pcard-img-placeholder">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="m21 15-5-5L5 21"/>
              </svg>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .pcard {
          background: #fff;
          border: 1px solid #e8e8e8;
          border-radius: 12px;
          display: flex;
          flex-direction: row;
          align-items: stretch;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.2s;
          padding: 14px 14px 14px 16px;
          gap: 10px;
          min-height: 110px;
        }
        .pcard:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.10);
        }
        .pcard--oos {
          opacity: 0.65;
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
        }
        .pcard-oos-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          background: #666;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 3px;
          z-index: 2;
        }
        .pcard-low-stock {
          font-size: 11px;
          font-weight: 700;
          color: #CC6600;
        }

        /* Left: info */
        .pcard-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-width: 0;
          gap: 4px;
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
          color: #999;
        }
        .pcard-price-col {
          display: flex;
          flex-direction: column;
          gap: 1px;
          margin-top: auto;
        }
        .pcard-price {
          font-size: 16px;
          font-weight: 800;
          color: #1a1a1a;
        }
        .pcard-original {
          font-size: 11px;
          color: #bbb;
          text-decoration: line-through;
        }

        /* btn bottom of info col */
        .pcard-btn-row {
          display: flex;
          align-items: center;
          margin-top: 8px;
        }

        /* Right: image */
        .pcard-img-wrap {
          width: 100px;
          min-width: 100px;
          align-self: center;
          background: #f8f8f8;
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          aspect-ratio: 1;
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
          width: 100%;
          height: 100%;
        }

        /* ADD button — blue like screenshot */
        .pcard-add-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #1565C0;
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, transform 0.15s;
        }
        .pcard-add-btn:hover { background: #1251a3; transform: scale(1.07); }
        .pcard-add-btn:active { transform: scale(0.95); }
        .pcard-add-btn--disabled {
          background: #ccc;
          cursor: not-allowed;
        }
        .pcard-add-btn--disabled:hover { background: #ccc; transform: none; }
        .qty-plus--disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .qty-plus--disabled:hover { background: none; }

        /* Quantity selector */
        .pcard-qty {
          display: flex;
          align-items: center;
          background: #1565C0;
          border-radius: 10px;
          overflow: hidden;
          height: 36px;
        }
        .qty-minus, .qty-plus {
          width: 30px;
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
