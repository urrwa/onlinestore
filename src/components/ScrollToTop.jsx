import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <>
      <button
        className="scroll-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        ↑
      </button>
      <style>{`
        .scroll-top-btn {
          position: fixed;
          bottom: 28px;
          right: 24px;
          width: 44px;
          height: 44px;
          background: #CC0000;
          color: #fff;
          border: none;
          border-radius: 50%;
          font-size: 20px;
          font-weight: 700;
          cursor: pointer;
          z-index: 999;
          box-shadow: 0 4px 12px rgba(204,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, transform 0.2s;
        }
        .scroll-top-btn:hover {
          background: #990000;
          transform: translateY(-3px);
        }
      `}</style>
    </>
  );
}
