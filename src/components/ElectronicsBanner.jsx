export default function ElectronicsBanner() {
  return (
    <>
      <div className="elec-floating">
        <a href="/category/electronics" className="elec-link">
          <div className="elec-icon">🖥️</div>
          <div className="elec-text">
            <span>ELECTRONICS</span>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </a>
      </div>
      <style>{`
        .elec-floating {
          position: fixed;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          z-index: 400;
        }
        .elec-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: #0057B8;
          color: #fff;
          text-decoration: none;
          padding: 14px 10px;
          border-radius: 10px 0 0 10px;
          box-shadow: -2px 0 12px rgba(0,87,184,0.35);
          transition: background 0.2s;
          min-width: 54px;
        }
        .elec-link:hover { background: #1a4f8a; }
        .elec-icon { font-size: 24px; }
        .elec-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          transform: rotate(180deg);
        }
        .elec-link svg { color: rgba(255,255,255,0.7); transform: rotate(90deg); }
      `}</style>
    </>
  );
}
