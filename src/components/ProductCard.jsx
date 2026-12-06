import { useCart } from '../CartContext';

export default function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <>
      <div className="pcard">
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
            <button className="pcard-add" onClick={() => addToCart(product)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>
          ) : (
            <div className="pcard-qty">
              <button className="qty-btn" onClick={() => removeFromCart(product.id)}>−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => addToCart(product)}>+</button>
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
        .qty-btn:hover { background: #990000; }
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
