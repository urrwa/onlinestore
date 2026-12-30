import { Link } from 'react-router-dom';

// To change the video, replace these two files in public/videos and raise the
// version number, so browsers don't keep showing the old one.
const VERSION = 2;
const VIDEO = `/videos/how-to-order.mp4?v=${VERSION}`;
const POSTER = `/videos/how-to-order.jpg?v=${VERSION}`;

const STEPS = [
  {
    title: 'Open a category',
    text: 'On the home page, tap the kind of product you want, such as Beverages. Then pick a smaller group, such as Juices, to see its products and prices.',
  },
  {
    title: 'Add items to your cart',
    text: 'Tap the + button on a product to add it. Tap + again if you want more than one, or − to take one off.',
  },
  {
    title: 'Check your cart',
    text: 'Tap the cart at the top of the page. Look over your items and quantities, then tap Proceed to Checkout.',
  },
  {
    title: 'Fill in your details',
    text: 'Write your name, mobile number, full address and city. We deliver all over Pakistan. You don’t need an account.',
  },
  {
    title: 'Place your order',
    text: 'In Faisalabad, delivery costs Rs 150 and is free on orders of Rs 2,500 or more. For other cities, such as Lahore or Multan, the charge depends on the city, and we call you to confirm it. Tap Place Order and keep the order number you see.',
  },
  {
    title: 'Get your delivery',
    text: 'In Faisalabad, orders usually arrive within 2 days. For other cities, we tell you the delivery time by phone. Check your items when they arrive, and pay in cash.',
  },
];

export default function HowToOrderPage() {
  return (
    <div className="hto-page">
      <div className="hto-inner">
        <nav className="hto-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>How to Order</span>
        </nav>
        <h1>How to order</h1>
        <p className="hto-intro">Watch the video in Urdu, or follow the steps below.</p>

        <video
          className="hto-video"
          src={VIDEO}
          poster={POSTER}
          controls
          playsInline
          preload="none"
          aria-label="How to order from Imran Super Mart, video in Urdu"
        />

        <ol className="hto-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="hto-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="hto-end">
          <p>
            Need help? Call us on <a href="tel:+923227979588">+92 322 7979588</a>, every day from 7:30 AM to
            12:30 AM.
          </p>
          <Link to="/" className="hto-btn">Start shopping</Link>
        </div>
      </div>

      <style>{`
        .hto-page { background: #f5f5f5; padding: 24px 16px 48px; }
        .hto-inner {
          max-width: 960px;
          margin: 0 auto;
          background: #fff;
          border-radius: 10px;
          padding: 28px 32px 36px;
          color: #333;
          font-size: 16px;
          line-height: 1.6;
        }
        .hto-breadcrumb { display: flex; gap: 8px; font-size: 13px; color: #888; margin-bottom: 16px; }
        .hto-breadcrumb a, .hto-end a { color: #CC0000; }
        .hto-inner h1 { font-size: 30px; line-height: 1.25; color: #1A1A1A; }
        .hto-intro { margin: 4px 0 20px; color: #555; }
        .hto-video {
          display: block;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #CC0000;
          border-radius: 10px;
        }
        .hto-steps {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 26px 36px;
          margin: 34px 0;
        }
        .hto-steps li { display: flex; gap: 16px; }
        .hto-num {
          flex: none;
          width: 30px;
          font-size: 34px;
          line-height: 1;
          font-weight: 700;
          color: #CC0000;
        }
        .hto-steps h2 { font-size: 18px; line-height: 1.3; color: #1A1A1A; margin-bottom: 4px; }
        .hto-end {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-top: 1px solid #eee;
          padding-top: 24px;
        }
        .hto-end a[href^="tel"] { white-space: nowrap; font-weight: 700; }
        .hto-end .hto-btn {
          flex: none;
          background: #CC0000;
          color: #fff;
          font-weight: 700;
          padding: 12px 26px;
          border-radius: 8px;
        }
        .hto-end .hto-btn:hover { background: #990000; }
        @media (max-width: 700px) {
          .hto-inner { padding: 20px 18px 28px; }
          .hto-inner h1 { font-size: 26px; }
          .hto-steps { grid-template-columns: 1fr; gap: 22px; margin: 28px 0; }
          .hto-end { flex-direction: column; align-items: stretch; text-align: center; }
        }
      `}</style>
    </div>
  );
}
