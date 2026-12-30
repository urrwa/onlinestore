import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-inner">
        <nav className="about-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>About Us</span>
        </nav>
        <h1>About Us</h1>
        <p>Imran Super Mart is a grocery and household store in Madina Town, Faisalabad.</p>
        <p>
          We sell everyday groceries, tea and coffee, drinks, dairy, snacks and frozen food, along with
          household and personal care items. You will find well-known brands as well as loose items such as
          rice, daal and spices.
        </p>
        <p>
          You can visit our store or order on this website. We deliver all over Pakistan, and you pay in
          cash when your order arrives. Delivery in Faisalabad is free on orders of Rs 2,500 or more. For other
          cities, the charge depends on the city, and we confirm it by phone before sending your order.
        </p>
        <p>
          If you need help with a product or an order, please call us. See our{' '}
          <Link to="/terms">Terms &amp; Conditions</Link> for delivery, returns and refunds.
        </p>

        <h2 id="contact">Visit or contact us</h2>
        <p>
          Address: 21-Z-SSR Block Z, Madina Town, Faisalabad<br />
          Open: Monday to Sunday, 7:30 AM to 12:30 AM<br />
          Phone: <a href="tel:+923227979588">+92 322 7979588</a><br />
          Email: <a href="mailto:imransuperstore4@gmail.com">imransuperstore4@gmail.com</a>
        </p>
      </div>

      <style>{`
        .about-page { background: #f5f5f5; padding: 24px 16px 48px; }
        .about-inner {
          max-width: 820px;
          margin: 0 auto;
          background: #fff;
          border-radius: 10px;
          padding: 28px 32px 36px;
          color: #333;
          font-size: 15px;
          line-height: 1.7;
        }
        .about-breadcrumb { display: flex; gap: 8px; font-size: 13px; color: #888; margin-bottom: 16px; }
        .about-inner a { color: #CC0000; overflow-wrap: anywhere; }
        .about-inner h1 { font-size: 28px; line-height: 1.25; color: #1A1A1A; }
        .about-inner h2 { font-size: 18px; color: #1A1A1A; margin: 26px 0 6px; }
        .about-inner h2[id] { scroll-margin-top: 90px; }
        .about-inner p { margin-top: 10px; }
        @media (max-width: 600px) {
          .about-inner { padding: 20px 18px 28px; }
          .about-inner h1 { font-size: 24px; }
        }
      `}</style>
    </div>
  );
}
