import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <div className="newsletter-wrap">
        <div className="newsletter-inner">
          <div className="newsletter-text">
            <h2 className="newsletter-title">SUBSCRIBE TO OUR NEWSLETTER!</h2>
            <p className="newsletter-desc">Subscribe to stay updated with latest grocery and electronics offers.</p>
          </div>
          {submitted ? (
            <div className="newsletter-thanks">Thank you for subscribing!</div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                className="newsletter-input"
                type="email"
                placeholder="Enter Your Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button className="newsletter-btn" type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .newsletter-wrap {
          background: #CC0000;
          padding: 32px 16px;
        }
        .newsletter-inner {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .newsletter-title {
          font-size: 20px;
          font-weight: 800;
          color: #fff;
          margin: 0 0 6px;
          letter-spacing: 0.5px;
        }
        .newsletter-desc {
          font-size: 13px;
          color: rgba(255,255,255,0.85);
          margin: 0;
        }
        .newsletter-form {
          display: flex;
          gap: 0;
          min-width: 340px;
        }
        .newsletter-input {
          flex: 1;
          padding: 11px 16px;
          font-size: 14px;
          border: none;
          border-radius: 4px 0 0 4px;
          outline: none;
          font-family: inherit;
          color: #333;
        }
        .newsletter-btn {
          padding: 11px 22px;
          background: #CC0000;
          color: #222;
          border: none;
          border-radius: 0 4px 4px 0;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.2s;
          white-space: nowrap;
        }
        .newsletter-btn:hover { background: #e6ad06; }
        .newsletter-thanks {
          color: #CC0000;
          font-size: 15px;
          font-weight: 700;
        }
        @media (max-width: 700px) {
          .newsletter-inner { flex-direction: column; align-items: flex-start; }
          .newsletter-form { min-width: 0; width: 100%; }
        }
      `}</style>
    </>
  );
}
