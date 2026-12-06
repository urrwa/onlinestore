import { footerLinks } from '../data/products';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-col">
            <div className="footer-col-head">
              <span className="footer-col-icon">👤</span>
              <strong>My Account</strong>
            </div>
            <ul className="footer-list">
              {footerLinks.myAccount.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-head">
              <span className="footer-col-icon">ℹ️</span>
              <strong>Information</strong>
            </div>
            <ul className="footer-list">
              {footerLinks.information.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-head">
              <span className="footer-col-icon">📞</span>
              <strong>Contact Us</strong>
            </div>
            <ul className="footer-list">
              <li className="footer-contact-label">Got Question? Call Us</li>
              <li>
                <a href="tel:0421110METRO" className="footer-phone">
                  <span>📱</span> (042) 111-0-METRO
                </a>
              </li>
              <li>
                <a href="/feedback" className="footer-link">
                  <span>✉️</span> Feedback
                </a>
              </li>
            </ul>
            <div className="footer-social-head">Social Media</div>
            <div className="footer-socials">
              <a href="https://www.facebook.com/metro.pk" className="footer-social-btn fb" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/metro_pk/" className="footer-social-btn ig" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://www.youtube.com/channel/UCMQQ37BP5cekz_9ilx3t7fQ" className="footer-social-btn yt" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon fill="#fff" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <div className="footer-col-head">
              <span className="footer-col-icon">💳</span>
              <strong>Payment Options</strong>
            </div>
            <div className="footer-payments">
              <span className="payment-tag">Cash on Delivery</span>
              <span className="payment-tag">Bank Transfer</span>
              <span className="payment-tag">Visa</span>
              <span className="payment-tag">Mastercard</span>
              <span className="payment-tag">JazzCash</span>
              <span className="payment-tag">EasyPaisa</span>
            </div>

            <div className="footer-app-head">Download App</div>
            <div className="footer-apps">
              <a href="https://play.google.com/store/apps/details?id=com.metro.metroestore" className="app-store-btn" target="_blank" rel="noreferrer">
                <span>▶</span> Google Play
              </a>
              <a href="https://apps.apple.com/pk/app/metro-online/id1262899618" className="app-store-btn" target="_blank" rel="noreferrer">
                <span>🍎</span> App Store
              </a>
              <a href="https://appgallery.huawei.com/app/C109408181" className="app-store-btn" target="_blank" rel="noreferrer">
                <span>📱</span> AppGallery
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <span>All Rights Reserved © 2026 | Metro Pakistan (PVT.) Limited | Designed, Developed & Marketed by </span>
            <a href="https://www.xcentricservices.com/" className="footer-xcentric" target="_blank" rel="noreferrer">Xcentric Services</a>
          </div>
        </div>

        <div className="footer-seo">
          <h2>Metro Online: The Best Online Grocery Supermarket in Pakistan.</h2>
          <p>With just a few clicks, you get home delivery of the freshest grocery in Lahore, Islamabad, Karachi, Faisalabad and other cities.</p>
        </div>
      </footer>

      <style>{`
        .footer {
          background: var(--metro-footer-bg);
          border-top: 1px solid var(--metro-border);
          margin-top: 20px;
        }
        .footer-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 32px 16px 24px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }
        .footer-col-head {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          color: #333;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--metro-border);
        }
        .footer-col-icon { font-size: 16px; }
        .footer-list { display: flex; flex-direction: column; gap: 8px; }
        .footer-link {
          font-size: 13px;
          color: #555;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }
        .footer-link:hover { color: var(--metro-blue); }
        .footer-contact-label { font-size: 12px; color: #888; margin-bottom: 4px; }
        .footer-phone {
          font-size: 14px;
          font-weight: 700;
          color: #333;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }
        .footer-phone:hover { color: var(--metro-blue); }
        .footer-social-head { font-size: 13px; font-weight: 600; color: #333; margin: 14px 0 8px; }
        .footer-socials { display: flex; gap: 10px; }
        .footer-social-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          text-decoration: none;
          transition: transform 0.2s, opacity 0.2s;
        }
        .footer-social-btn:hover { transform: scale(1.1); opacity: 0.9; }
        .fb { background: #1877f2; }
        .ig { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
        .yt { background: #ff0000; }
        .footer-payments { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
        .payment-tag {
          background: #fff;
          border: 1px solid var(--metro-border);
          border-radius: 4px;
          padding: 3px 8px;
          font-size: 11px;
          color: #555;
          font-weight: 600;
        }
        .footer-app-head { font-size: 13px; font-weight: 600; color: #333; margin-bottom: 8px; }
        .footer-apps { display: flex; flex-direction: column; gap: 8px; }
        .app-store-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #000;
          color: #fff;
          border-radius: 6px;
          padding: 8px 14px;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s;
        }
        .app-store-btn:hover { background: #222; }
        .footer-bottom {
          background: var(--metro-blue);
          color: #fff;
          text-align: center;
          padding: 12px 16px;
          font-size: 12px;
        }
        .footer-bottom-inner { max-width: 1200px; margin: 0 auto; }
        .footer-xcentric { color: var(--metro-yellow); font-weight: 700; text-decoration: none; }
        .footer-xcentric:hover { text-decoration: underline; }
        .footer-seo {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 16px;
          font-size: 13px;
          color: #888;
          line-height: 1.6;
        }
        .footer-seo h2 { font-size: 14px; color: #555; margin-bottom: 8px; font-weight: 600; }
        @media (max-width: 900px) {
          .footer-main { grid-template-columns: repeat(2, 1fr); gap: 24px; }
        }
        @media (max-width: 600px) {
          .footer-main { grid-template-columns: 1fr; gap: 20px; }
        }
      `}</style>
    </>
  );
}
