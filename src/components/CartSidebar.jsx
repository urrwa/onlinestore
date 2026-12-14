import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useInventory } from '../InventoryContext';

export default function CartSidebar({ open, onClose }) {
  const { cart, addToCart, removeFromCart, totalItems, totalPrice } = useCart();
  const { getStock } = useInventory();
  const navigate = useNavigate();

  const goToCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      {open && <div className="cart-overlay" onClick={onClose} />}
      <div className={`cart-sidebar${open ? ' open' : ''}`}>
        <div className="cart-header">
          <h2 className="cart-title">Shopping Cart ({totalItems})</h2>
          <button className="cart-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <p>Your cart is empty</p>
            <p className="cart-empty-sub">Add items to get started</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => {
                const stock = getStock(item.id);
                const atLimit = item.qty >= stock;
                return (
                  <div key={item.id} className="cart-item">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                    ) : (
                      <div className="cart-item-img cart-item-img--placeholder" aria-hidden="true" />
                    )}
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">Rs. {item.price.toLocaleString()}</p>
                      <div className="cart-item-qty">
                        <button onClick={() => removeFromCart(item.id)} className="cart-qty-btn">−</button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() => !atLimit && addToCart(item)}
                          className="cart-qty-btn"
                          disabled={atLimit}
                          style={atLimit ? { opacity: 0.4, cursor: 'not-allowed' } : undefined}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <p className="cart-item-total">Rs. {(item.price * item.qty).toLocaleString()}</p>
                  </div>
                );
              })}
            </div>

            <div className="cart-footer">
              <div className="cart-total-row">
                <span>Total ({totalItems} items)</span>
                <span className="cart-total-price">Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <button className="cart-checkout-btn" onClick={goToCheckout}>Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>

      <style>{`
        .cart-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 1998;
        }
        .cart-sidebar {
          position: fixed;
          top: 0;
          right: 0;
          width: 360px;
          max-width: 95vw;
          height: 100vh;
          background: #fff;
          z-index: 1999;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.3s ease;
          box-shadow: -4px 0 20px rgba(0,0,0,0.15);
        }
        .cart-sidebar.open { transform: translateX(0); }
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 2px solid #CC0000;
          background: #CC0000;
        }
        .cart-title { color: #fff; font-size: 16px; font-weight: 700; }
        .cart-close {
          color: #fff;
          font-size: 26px;
          line-height: 1;
          padding: 0 4px;
          cursor: pointer;
          background: none;
          border: none;
        }
        .cart-close:hover { opacity: 0.8; }
        .cart-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #888;
        }
        .cart-empty-icon { font-size: 56px; }
        .cart-empty p { font-size: 15px; font-weight: 600; color: #333; }
        .cart-empty-sub { font-size: 13px; color: #888; font-weight: 400; }
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cart-item {
          display: flex;
          gap: 10px;
          padding: 10px;
          border: 1px solid #f0f0f0;
          border-radius: 6px;
          background: #fafafa;
        }
        .cart-item-img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          border-radius: 4px;
          background: #fff;
          flex-shrink: 0;
        }
        .cart-item-img--placeholder {
          background: #f0f0f0;
          border: 1px dashed #ddd;
        }
        .cart-item-info { flex: 1; min-width: 0; }
        .cart-item-name {
          font-size: 12px;
          color: #333;
          line-height: 1.4;
          margin-bottom: 4px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .cart-item-price { font-size: 12px; color: #CC0000; font-weight: 700; margin-bottom: 6px; }
        .cart-item-qty {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cart-qty-btn {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 1.5px solid #CC0000;
          background: #fff;
          color: #CC0000;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-weight: 700;
          line-height: 1;
        }
        .cart-qty-btn:hover { background: #CC0000; color: #fff; }
        .cart-item-qty span { font-size: 14px; font-weight: 700; color: #333; min-width: 20px; text-align: center; }
        .cart-item-total { font-size: 13px; font-weight: 700; color: #1A1A1A; flex-shrink: 0; align-self: flex-start; }
        .cart-footer {
          border-top: 1px solid #e0e0e0;
          padding: 16px 20px;
          background: #fff;
        }
        .cart-total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 15px;
          font-weight: 600;
          color: #333;
          margin-bottom: 14px;
        }
        .cart-total-price { color: #CC0000; font-size: 18px; font-weight: 700; }
        .cart-checkout-btn {
          width: 100%;
          padding: 13px;
          background: #CC0000;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.2s;
        }
        .cart-checkout-btn:hover { background: #990000; }
        .metro-qty-count {
          font-size: 14px;
          font-weight: 700;
          color: #333;
          min-width: 20px;
          text-align: center;
        }
        .metro-qty-plus {
          background: #CC0000;
          color: #fff;
          border-color: #CC0000;
        }
        .metro-qty-plus:hover { background: #990000; border-color: #990000; }
      `}</style>
    </>
  );
}
