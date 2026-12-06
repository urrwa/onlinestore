import { useState } from 'react';

export default function TopBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="topbar">
      <span className="topbar-text">
        Metro Electronics Gala 2026 is LIVE! Enjoy up to 40% OFF on your favorite products! 🎉
      </span>
      <button className="topbar-close" onClick={() => setVisible(false)} aria-label="Close">×</button>
      <style>{`
        .topbar {
          background: var(--metro-blue);
          color: #fff;
          text-align: center;
          font-size: 13px;
          padding: 7px 40px 7px 16px;
          position: relative;
          font-weight: 400;
        }
        .topbar-text { display: block; }
        .topbar-close {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #fff;
          font-size: 20px;
          line-height: 1;
          padding: 0 4px;
          opacity: 0.8;
          cursor: pointer;
        }
        .topbar-close:hover { opacity: 1; }
      `}</style>
    </div>
  );
}
