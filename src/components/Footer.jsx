export default function Footer() {
  return (
    <>
      <footer className="footer">

        {/* Newsletter Bar */}
        <div className="footer-newsletter">
          <div className="newsletter-inner">
            <div className="newsletter-text">
              <strong>Latest Deals & Offers</strong>
              <span>Subscribe karo aur pehle offers pao</span>
            </div>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Apna email likhein..." className="newsletter-input" />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Main Footer */}
        <div className="footer-main">

          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="footer-brand">
              <img src="/logo.png" alt="Imran Super Mart" className="footer-logo" />
              <div className="footer-brand-text">
                <span className="fb-name">IMRAN</span>
                <span className="fb-sub">Super Mart</span>
              </div>
            </div>
            <p className="footer-tagline">Madina Town, Faisalabad<br/>Quality aur trust ka naam</p>
            <div className="footer-contact-info">
              <a href="tel:03227979588" className="footer-phone-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.46 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.3a16 16 0 0 0 7.8 7.8l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                0322-7979588
              </a>
              <a href="mailto:info@imransupermart.pk" className="footer-email-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                info@imransupermart.pk
              </a>
            </div>
            <div className="footer-socials">
              <a href="https://www.facebook.com/imransupermart" className="social-icon fb" aria-label="Facebook" target="_blank" rel="noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/imran_super_mart" className="social-icon ig" aria-label="Instagram" target="_blank" rel="noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-list">
              <li><a href="#fresh-food">Fruits &amp; Vegetables</a></li>
              <li><a href="#meat">Meat &amp; Poultry</a></li>
              <li><a href="#beverages">Beverages</a></li>
              <li><a href="#dairy">Dairy &amp; Eggs</a></li>
              <li><a href="#snacks">Snacks</a></li>
              <li><a href="#frozen">Frozen Food</a></li>
            </ul>
          </div>

          {/* Information */}
          <div className="footer-col">
            <h4 className="footer-col-title">Information</h4>
            <ul className="footer-list">
              <li><a href="/about">About Us</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms &amp; Conditions</a></li>
              <li><a href="/returns">Return Policy</a></li>
              <li><a href="/faq">FAQs</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Payment & Timing */}
          <div className="footer-col">
            <h4 className="footer-col-title">Store Timing</h4>
            <div className="store-timing">
              <div className="timing-row">
                <span>Mon – Sat</span>
                <span>9:00 AM – 10:00 PM</span>
              </div>
              <div className="timing-row">
                <span>Sunday</span>
                <span>10:00 AM – 9:00 PM</span>
              </div>
            </div>
            <h4 className="footer-col-title" style={{marginTop: '20px'}}>Payment Methods</h4>
            <div className="payment-methods">
              <span className="pay-tag">Cash</span>
              <span className="pay-tag">JazzCash</span>
              <span className="pay-tag">EasyPaisa</span>
              <span className="pay-tag">Bank Transfer</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <span>© 2026 Imran Super Mart — Madina Town, Faisalabad. All Rights Reserved.</span>
            <span className="footer-bottom-right">Made with ❤️ for Faisalabad</span>
          </div>
        </div>

      </footer>

      <style>{`
        .footer {
          background: #111;
          color: #ccc;
          margin-top: 32px;
        }

        /* Newsletter */
        .footer-newsletter {
          background: #CC0000;
          padding: 20px 16px;
        }
        .newsletter-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }
        .newsletter-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .newsletter-text strong {
          color: #fff;
          font-size: 16px;
          font-weight: 800;
        }
        .newsletter-text span {
          color: rgba(255,255,255,0.8);
          font-size: 13px;
        }
        .newsletter-form {
          display: flex;
          gap: 0;
          flex: 1;
          max-width: 400px;
          min-width: 240px;
        }
        .newsletter-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 10px 14px;
          font-size: 14px;
          border-radius: 4px 0 0 4px;
          background: #fff;
          color: #111;
        }
        .newsletter-btn {
          background: #1A1A1A;
          color: #fff;
          border: none;
          padding: 10px 20px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          border-radius: 0 4px 4px 0;
          transition: background 0.2s;
        }
        .newsletter-btn:hover { background: #333; }

        /* Main */
        .footer-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 16px 32px;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 40px;
        }

        /* Brand col */
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }
        .footer-logo {
          width: 46px;
          height: 46px;
          object-fit: contain;
        }
        .footer-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .fb-name {
          font-size: 17px;
          font-weight: 900;
          color: #CC0000;
          letter-spacing: 1.5px;
        }
        .fb-sub {
          font-size: 10px;
          font-weight: 700;
          color: #fff;
          background: #CC0000;
          padding: 2px 5px;
          border-radius: 2px;
          margin-top: 2px;
        }
        .footer-tagline {
          font-size: 12px;
          color: #888;
          line-height: 1.6;
          margin-bottom: 16px;
        }
        .footer-contact-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }
        .footer-phone-link, .footer-email-link {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          color: #ccc;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-phone-link { font-weight: 700; color: #fff; font-size: 14px; }
        .footer-phone-link:hover, .footer-email-link:hover { color: #CC0000; }
        .footer-socials { display: flex; gap: 10px; }
        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          text-decoration: none;
          transition: transform 0.2s, opacity 0.2s;
        }
        .social-icon:hover { transform: scale(1.1); opacity: 0.85; }
        .fb { background: #1877f2; }
        .ig { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }

        /* Cols */
        .footer-col-title {
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 2px solid #CC0000;
          display: inline-block;
        }
        .footer-list {
          display: flex;
          flex-direction: column;
          gap: 9px;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-list a {
          font-size: 13px;
          color: #aaa;
          text-decoration: none;
          transition: color 0.2s, padding-left 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .footer-list a::before {
          content: '›';
          color: #CC0000;
          font-size: 15px;
          font-weight: 700;
        }
        .footer-list a:hover { color: #fff; padding-left: 4px; }

        /* Timing */
        .store-timing {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 4px;
        }
        .timing-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #aaa;
          border-bottom: 1px solid #222;
          padding-bottom: 6px;
          gap: 10px;
        }
        .timing-row span:first-child { color: #ccc; font-weight: 600; }

        /* Payment */
        .payment-methods {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .pay-tag {
          background: #222;
          border: 1px solid #333;
          color: #aaa;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 9px;
          border-radius: 4px;
        }

        /* Bottom */
        .footer-bottom {
          background: #000;
          padding: 14px 16px;
          border-top: 1px solid #222;
        }
        .footer-bottom-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 12px;
          color: #666;
        }
        .footer-bottom-right { color: #555; }

        @media (max-width: 1000px) {
          .footer-main { grid-template-columns: 1fr 1fr; gap: 28px; }
        }
        @media (max-width: 600px) {
          .footer-main { grid-template-columns: 1fr; gap: 24px; }
          .newsletter-inner { flex-direction: column; align-items: flex-start; }
          .newsletter-form { max-width: 100%; width: 100%; }
          .footer-bottom-inner { flex-direction: column; text-align: center; }
        }
      `}</style>
    </>
  );
}
