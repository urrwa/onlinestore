import { useParams, Link, Navigate } from 'react-router-dom';
import { getOrderById } from '../data/orders';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const order = getOrderById(orderId);

  if (!order) {
    return <Navigate to="/" replace />;
  }

  const placedDate = new Date(order.placedAt);
  // deliveryFee is null when the shop still has to confirm the charge for that city.
  // Orders saved before deliveryDays existed were all promised 2 days.
  const feePending = order.deliveryFee === null;
  const deliveryDays = order.deliveryDays === undefined ? 2 : order.deliveryDays;
  const estimatedDelivery = deliveryDays && new Date(placedDate.getTime() + deliveryDays * 24 * 60 * 60 * 1000);

  const dateFmt = (d) =>
    d.toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="oc-page">
      <div className="oc-inner">
        <div className="oc-success-icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#1a9c4a" strokeWidth="2.2">
            <circle cx="12" cy="12" r="10" />
            <path d="m8 12.5 2.5 2.5L16 9.5" />
          </svg>
        </div>
        <h1 className="oc-title">Order Placed Successfully!</h1>
        <p className="oc-sub">
          Thank you, {order.customer.fullName.split(' ')[0]}! Your order has been received and is being processed.
        </p>

        <div className="oc-card">
          <div className="oc-card-row">
            <span>Order Number</span>
            <strong>{order.id}</strong>
          </div>
          <div className="oc-card-row">
            <span>Order Date</span>
            <strong>{dateFmt(placedDate)}</strong>
          </div>
          <div className="oc-card-row">
            <span>Estimated Delivery</span>
            <strong>{estimatedDelivery ? dateFmt(estimatedDelivery) : 'We will confirm by phone'}</strong>
          </div>
          <div className="oc-card-row">
            <span>Payment Method</span>
            <strong>{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</strong>
          </div>
          <div className="oc-card-row">
            <span>Status</span>
            <strong className="oc-status-badge">{order.status}</strong>
          </div>
        </div>

        <div className="oc-section">
          <h2>Delivery Address</h2>
          <p className="oc-address">
            {order.customer.fullName}<br />
            {order.customer.address}, {order.customer.city}<br />
            {order.customer.phone}
          </p>
        </div>

        <div className="oc-section">
          <h2>Items Ordered ({order.items.reduce((s, i) => s + i.qty, 0)})</h2>
          <div className="oc-items">
            {order.items.map((item) => (
              <div key={item.id} className="oc-item">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="oc-item-img" />
                ) : (
                  <div className="oc-item-img oc-item-img--placeholder" />
                )}
                <div className="oc-item-info">
                  <span className="oc-item-name">{item.name}</span>
                  <span className="oc-item-qty">Qty: {item.qty}</span>
                </div>
                <span className="oc-item-total">PKR {(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="oc-totals">
            <div className="oc-totals-row">
              <span>Subtotal</span>
              <span>PKR {order.subtotal.toLocaleString()}</span>
            </div>
            <div className="oc-totals-row">
              <span>Delivery Fee</span>
              <span>
                {feePending ? 'To be confirmed'
                  : order.deliveryFee === 0 ? 'FREE' : `PKR ${order.deliveryFee.toLocaleString()}`}
              </span>
            </div>
            {feePending && (
              <p className="oc-fee-note">
                The delivery charge depends on your city. We will call you to confirm it before sending your order.
              </p>
            )}
            <div className="oc-totals-row oc-totals-grand">
              <span>{feePending ? 'Total before delivery' : 'Total'}</span>
              <span>PKR {order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="oc-actions">
          <Link to="/" className="oc-continue-btn">Continue Shopping</Link>
        </div>
      </div>

      <style>{`
        .oc-inner {
          max-width: 640px;
          margin: 0 auto;
          padding: 40px 16px 60px;
          text-align: center;
        }
        .oc-success-icon { margin-bottom: 8px; }
        .oc-title {
          font-size: 24px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 4px 0 6px;
        }
        .oc-fee-note { font-size: 12.5px; color: #666; text-align: left; margin: 2px 0 8px; }
        .oc-sub { color: #666; font-size: 14px; margin: 0 0 24px; }

        .oc-card {
          background: #fff;
          border: 1px solid #eee;
          border-radius: 12px;
          padding: 18px 20px;
          text-align: left;
          margin-bottom: 24px;
        }
        .oc-card-row {
          display: flex;
          justify-content: space-between;
          font-size: 13.5px;
          color: #555;
          padding: 7px 0;
          border-bottom: 1px solid #f5f5f5;
        }
        .oc-card-row:last-child { border-bottom: none; }
        .oc-card-row strong { color: #1A1A1A; }
        .oc-status-badge {
          color: #1a9c4a !important;
          background: #eafbee;
          padding: 2px 10px;
          border-radius: 12px;
          font-size: 12px;
        }

        .oc-section {
          text-align: left;
          background: #fff;
          border: 1px solid #eee;
          border-radius: 12px;
          padding: 18px 20px;
          margin-bottom: 20px;
        }
        .oc-section h2 {
          font-size: 15px;
          font-weight: 800;
          margin: 0 0 12px;
          color: #1A1A1A;
        }
        .oc-address { font-size: 13.5px; color: #555; line-height: 1.6; margin: 0; }

        .oc-items { display: flex; flex-direction: column; gap: 12px; margin-bottom: 14px; }
        .oc-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #f5f5f5;
        }
        .oc-item:last-child { border-bottom: none; padding-bottom: 0; }
        .oc-item-img {
          width: 48px;
          height: 48px;
          object-fit: contain;
          background: #f8f8f8;
          border-radius: 6px;
          flex-shrink: 0;
        }
        .oc-item-img--placeholder { border: 1px dashed #ddd; }
        .oc-item-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .oc-item-name {
          font-size: 13px;
          font-weight: 600;
          color: #1A1A1A;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .oc-item-qty { font-size: 12px; color: #888; }
        .oc-item-total { font-size: 13px; font-weight: 800; color: #1A1A1A; flex-shrink: 0; }

        .oc-totals { border-top: 1px solid #eee; padding-top: 12px; }
        .oc-totals-row {
          display: flex;
          justify-content: space-between;
          font-size: 13.5px;
          color: #555;
          margin-bottom: 6px;
        }
        .oc-totals-grand {
          font-size: 16px;
          font-weight: 800;
          color: #1A1A1A;
          margin-top: 8px;
        }

        .oc-actions { margin-top: 8px; }
        .oc-continue-btn {
          display: inline-block;
          padding: 13px 32px;
          background: #CC0000;
          color: #fff;
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          border-radius: 8px;
          transition: background 0.2s;
        }
        .oc-continue-btn:hover { background: #990000; }
      `}</style>
    </div>
  );
}
