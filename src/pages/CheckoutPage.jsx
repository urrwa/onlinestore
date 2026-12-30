import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { saveOrder } from '../data/orders';
import { citySuggestions, getDelivery } from '../data/delivery';

export default function CheckoutPage() {
  const { cart, addToCart, removeFromCart, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);

  const hasCity = form.city.trim() !== '';
  // deliveryFee is null until the shop confirms the charge for that city
  const { fee: deliveryFee, freeFrom, days: deliveryDays } = getDelivery(form.city, totalPrice);
  const grandTotal = totalPrice + (deliveryFee ?? 0);

  const updateField = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!/^0?3\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) next.phone = 'Enter a valid Pakistani mobile number (e.g. 03001234567)';
    if (!form.address.trim() || form.address.trim().length < 10) next.address = 'Enter your complete delivery address';
    if (!form.city.trim()) next.city = 'City is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) return;

    setPlacing(true);

    const order = saveOrder({
      items: cart.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        qty: i.qty,
        image: i.image || null,
      })),
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
      },
      paymentMethod: form.paymentMethod,
      subtotal: totalPrice,
      deliveryFee,
      deliveryDays,
      total: grandTotal,
    });

    // Tiny delay so "Placing Order…" is visible, then clear the cart right
    // before navigating away — this avoids a flash of an empty cart on this
    // page while still on it.
    setTimeout(() => {
      clearCart();
      navigate(`/order-confirmation/${order.id}`);
    }, 400);
  };

  if (cart.length === 0 && !placing) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <div className="checkout-empty-icon">🛒</div>
          <h1>Your cart is empty</h1>
          <p>Add some products before checking out.</p>
          <Link to="/" className="checkout-empty-link">← Continue Shopping</Link>
        </div>
        <style>{emptyStyles}</style>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-inner">
        <nav className="checkout-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>Checkout</span>
        </nav>
        <h1 className="checkout-title">Checkout</h1>

        <form className="checkout-layout" onSubmit={handlePlaceOrder}>
          <div className="checkout-main">
            <section className="checkout-section">
              <h2>1. Delivery Details</h2>
              <div className="checkout-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={updateField('fullName')}
                  placeholder="e.g. Imran Ahmed"
                />
                {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
              </div>
              <div className="checkout-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={updateField('phone')}
                  placeholder="03001234567"
                />
                {errors.phone && <span className="checkout-error">{errors.phone}</span>}
              </div>
              <div className="checkout-field">
                <label htmlFor="address">Complete Address</label>
                <textarea
                  id="address"
                  rows={3}
                  value={form.address}
                  onChange={updateField('address')}
                  placeholder="House #, Street, Area, Landmark"
                />
                {errors.address && <span className="checkout-error">{errors.address}</span>}
              </div>
              <div className="checkout-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  list="city-suggestions"
                  value={form.city}
                  onChange={updateField('city')}
                  placeholder="e.g. Faisalabad, Lahore, Multan"
                />
                <datalist id="city-suggestions">
                  {citySuggestions.map((c) => <option key={c} value={c} />)}
                </datalist>
                <span className="checkout-city-note">We deliver all over Pakistan.</span>
                {errors.city && <span className="checkout-error">{errors.city}</span>}
              </div>
            </section>

            <section className="checkout-section">
              <h2>2. Payment Method</h2>
              <label className={`checkout-payment-option${form.paymentMethod === 'cod' ? ' checkout-payment-option--active' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={form.paymentMethod === 'cod'}
                  onChange={updateField('paymentMethod')}
                />
                <div>
                  <span className="checkout-payment-title">Cash on Delivery</span>
                  <span className="checkout-payment-sub">Pay in cash when your order arrives</span>
                </div>
              </label>
              <label className="checkout-payment-option checkout-payment-option--disabled">
                <input type="radio" name="paymentMethod" value="card" disabled />
                <div>
                  <span className="checkout-payment-title">Debit / Credit Card</span>
                  <span className="checkout-payment-sub">Coming soon</span>
                </div>
              </label>
            </section>

            <section className="checkout-section">
              <h2>3. Review Items ({totalItems})</h2>
              <div className="checkout-items">
                {cart.map((item) => {
                  return (
                    <div key={item.id} className="checkout-item">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="checkout-item-img" />
                      ) : (
                        <div className="checkout-item-img checkout-item-img--placeholder" />
                      )}
                      <div className="checkout-item-info">
                        <span className="checkout-item-name">{item.name}</span>
                        <span className="checkout-item-price">PKR {item.price.toLocaleString()} each</span>
                      </div>
                      <div className="checkout-item-qty">
                        <button type="button" onClick={() => removeFromCart(item.id)}>−</button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => addToCart(item)}>+</button>
                      </div>
                      <span className="checkout-item-total">PKR {(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="checkout-summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>PKR {totalPrice.toLocaleString()}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Delivery Fee</span>
              <span>
                {!hasCity ? 'Enter your city'
                  : deliveryFee === null ? 'To be confirmed'
                    : deliveryFee === 0 ? 'FREE' : `PKR ${deliveryFee.toLocaleString()}`}
              </span>
            </div>
            {hasCity && deliveryFee === null && (
              <p className="checkout-summary-note">
                The delivery charge depends on your city. We will call you to confirm it before sending your order.
              </p>
            )}
            {deliveryFee > 0 && freeFrom !== null && (
              <p className="checkout-summary-note">
                Add PKR {(freeFrom - totalPrice).toLocaleString()} more for free delivery
              </p>
            )}
            <div className="checkout-summary-row checkout-summary-total">
              <span>{deliveryFee === null ? 'Total before delivery' : 'Total'}</span>
              <span>PKR {grandTotal.toLocaleString()}</span>
            </div>
            <button type="submit" className="checkout-place-btn" disabled={placing}>
              {placing ? 'Placing Order…' : 'Place Order'}
            </button>
            <p className="checkout-terms-note">
              By placing your order, you agree to our <Link to="/terms">Terms &amp; Conditions</Link>.
            </p>
            <Link to="/" className="checkout-continue-link">← Continue Shopping</Link>
          </aside>
        </form>
      </div>

      <style>{pageStyles}</style>
    </div>
  );
}

const emptyStyles = `
  .checkout-empty {
    max-width: 480px;
    margin: 80px auto;
    text-align: center;
    padding: 0 16px;
  }
  .checkout-empty-icon { font-size: 64px; margin-bottom: 12px; }
  .checkout-empty h1 { font-size: 22px; margin: 0 0 8px; }
  .checkout-empty p { color: #888; margin: 0 0 20px; }
  .checkout-empty-link { color: #CC0000; font-weight: 700; text-decoration: none; }
`;

const pageStyles = `
  .checkout-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px 16px 60px;
  }
  .checkout-breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #777;
    margin-bottom: 12px;
  }
  .checkout-breadcrumb a { color: #777; text-decoration: none; }
  .checkout-breadcrumb a:hover { color: #CC0000; }
  .checkout-title {
    font-size: 26px;
    font-weight: 800;
    color: #1A1A1A;
    margin: 0 0 24px;
  }
  .checkout-layout {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 28px;
    align-items: start;
  }
  .checkout-main {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .checkout-section {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 12px;
    padding: 20px;
  }
  .checkout-section h2 {
    font-size: 16px;
    font-weight: 800;
    margin: 0 0 16px;
    color: #1A1A1A;
  }
  .checkout-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-bottom: 14px;
  }
  .checkout-field:last-child { margin-bottom: 0; }
  .checkout-field label {
    font-size: 12px;
    font-weight: 700;
    color: #555;
  }
  .checkout-field input,
  .checkout-field select,
  .checkout-field textarea {
    font-family: inherit;
    font-size: 14px;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    outline: none;
    resize: vertical;
  }
  .checkout-field input:focus,
  .checkout-field select:focus,
  .checkout-field textarea:focus {
    border-color: #CC0000;
  }
  .checkout-error {
    font-size: 11.5px;
    color: #CC0000;
    font-weight: 600;
  }
  .checkout-city-note { font-size: 12px; color: #666; }
  .checkout-terms-note { font-size: 12px; color: #666; text-align: center; margin-top: 10px; }
  .checkout-terms-note a { color: #CC0000; text-decoration: underline; }
  .checkout-payment-option {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border: 1.5px solid #eee;
    border-radius: 10px;
    cursor: pointer;
    margin-bottom: 10px;
    transition: border-color 0.15s;
  }
  .checkout-payment-option:last-child { margin-bottom: 0; }
  .checkout-payment-option--active {
    border-color: #CC0000;
    background: #fff8f8;
  }
  .checkout-payment-option--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .checkout-payment-option input { accent-color: #CC0000; }
  .checkout-payment-title { display: block; font-size: 14px; font-weight: 700; color: #1A1A1A; }
  .checkout-payment-sub { display: block; font-size: 12px; color: #888; }

  .checkout-items { display: flex; flex-direction: column; gap: 12px; }
  .checkout-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f2f2f2;
  }
  .checkout-item:last-child { border-bottom: none; padding-bottom: 0; }
  .checkout-item-img {
    width: 52px;
    height: 52px;
    object-fit: contain;
    background: #f8f8f8;
    border-radius: 6px;
    flex-shrink: 0;
  }
  .checkout-item-img--placeholder {
    border: 1px dashed #ddd;
  }
  .checkout-item-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .checkout-item-name {
    font-size: 13px;
    color: #1A1A1A;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .checkout-item-price { font-size: 12px; color: #888; }
  .checkout-item-qty {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .checkout-item-qty button {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1.5px solid #CC0000;
    background: #fff;
    color: #CC0000;
    font-weight: 700;
    cursor: pointer;
  }
  .checkout-item-qty button:disabled { opacity: 0.35; cursor: not-allowed; }
  .checkout-item-qty span { font-weight: 700; min-width: 18px; text-align: center; font-size: 13px; }
  .checkout-item-total {
    font-size: 13px;
    font-weight: 800;
    color: #1A1A1A;
    flex-shrink: 0;
    min-width: 80px;
    text-align: right;
  }

  .checkout-summary {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 12px;
    padding: 20px;
    position: sticky;
    top: 16px;
  }
  .checkout-summary h2 {
    font-size: 16px;
    font-weight: 800;
    margin: 0 0 16px;
  }
  .checkout-summary-row {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    color: #444;
    margin-bottom: 10px;
  }
  .checkout-summary-note {
    font-size: 11.5px;
    color: #CC6600;
    margin: -4px 0 10px;
  }
  .checkout-summary-total {
    border-top: 1px solid #eee;
    padding-top: 12px;
    font-weight: 800;
    font-size: 17px;
    color: #1A1A1A;
  }
  .checkout-place-btn {
    width: 100%;
    margin-top: 16px;
    padding: 14px;
    background: #CC0000;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
    transition: background 0.2s;
  }
  .checkout-place-btn:hover { background: #990000; }
  .checkout-place-btn:disabled { opacity: 0.7; cursor: not-allowed; }
  .checkout-continue-link {
    display: block;
    text-align: center;
    margin-top: 12px;
    font-size: 13px;
    color: #777;
    text-decoration: none;
  }
  .checkout-continue-link:hover { color: #CC0000; }

  @media (max-width: 900px) {
    .checkout-layout { grid-template-columns: minmax(0, 1fr); }
    .checkout-summary { position: static; }
  }
`;
