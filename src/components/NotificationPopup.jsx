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
              <span style={{ fontSize: 28 }}>🛒</span>
              <div className="notif-logo-text">
                <span className="notif-metro">METRO</span>
                <span className="notif-online">Online</span>
              </div>
            </div>
          </div>
          <div className="notif-brand">METRO Online</div>
          <div className="notif-msg">Want to receive secret vouchers & offers?</div>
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
          background: var(--metro-blue);
          border-radius: 10px;
          padding: 10px 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .notif-logo-text { display: flex; flex-direction: column; }
        .notif-metro { color: #fff; font-size: 15px; font-weight: 700; letter-spacing: 1px; }
        .notif-online { color: var(--metro-yellow); font-size: 11px; font-weight: 700; }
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
