import { useState } from 'react';

export default function NotificationPopup() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <>
      <div className="notif-overlay" onClick={() => setVisible(false)}>
        <div className="notif-popup" onClick={e => e.stopPropagation()}>
          <div className="notif-icon-wrap">
            <div className="notif-logo-box">
              <img src="/logo.png" alt="Imran Super Mart" className="notif-logo-img" />
            </div>
          </div>
          <div className="notif-brand">Imran Super Mart</div>
          <div className="notif-msg">Want to receive special offers & deals?</div>
          <div className="notif-btns">
            <button className="notif-no" onClick={() => setVisible(false)}>No Thanks</button>
            <button className="notif-yes" onClick={() => setVisible(false)}>Yes</button>
          </div>
        </div>
      </div>

      <style>{`
        .notif-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.3);
          z-index: 9000;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 80px;
        }
        .notif-popup {
          background: #fff;
          border-radius: 10px;
          padding: 24px 28px;
          width: 320px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.25);
          text-align: center;
          animation: popIn 0.3s ease;
        }
        @keyframes popIn {
          from { transform: scale(0.85); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .notif-icon-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: 12px;
        }
        .notif-logo-box {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 3px #CC0000, 0 0 0 5px #ffffff, 0 0 0 7.5px #CC0000;
          padding: 0;
          flex-shrink: 0;
          overflow: hidden;
        }
        .notif-logo-img {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          object-fit: cover;
          display: block;
          background: #ffffff;
        }
        .notif-brand { font-size: 16px; font-weight: 700; color: #333; margin-bottom: 6px; }
        .notif-msg { font-size: 14px; color: #555; margin-bottom: 20px; }
        .notif-btns { display: flex; gap: 10px; justify-content: center; }
        .notif-no {
          flex: 1;
          padding: 9px 0;
          border: 1.5px solid #ccc;
          border-radius: 5px;
          font-size: 14px;
          font-weight: 600;
          color: var(--metro-blue);
          background: #fff;
          cursor: pointer;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .notif-no:hover { border-color: var(--metro-blue); }
        .notif-yes {
          flex: 1;
          padding: 9px 0;
          border: none;
          border-radius: 5px;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          background: var(--metro-blue);
          cursor: pointer;
          font-family: inherit;
          transition: background 0.2s;
        }
        .notif-yes:hover { background: var(--metro-dark-blue); }
      `}</style>
    </>
  );
}
