import { categories } from '../data/products';

const categoryColors = {
  'fruits-vegetables': '#4caf50',
  'meat': '#f44336',
  'tea-coffee': '#795548',
  'flour-rice-pulses': '#ff9800',
  'beverages': '#2196f3',
  'snacks': '#ff5722',
  'frozen-snacks': '#00bcd4',
  'health-beauty': '#e91e63',
  'laundry-cleaning': '#3f51b5',
  'toiletries': '#9c27b0',
  'dairy': '#ffc107',
  'electronics': '#1565c0',
};

const categoryBg = {
  'fruits-vegetables': '#e8f5e9',
  'meat': '#ffebee',
  'tea-coffee': '#efebe9',
  'flour-rice-pulses': '#fff3e0',
  'beverages': '#e3f2fd',
  'snacks': '#fbe9e7',
  'frozen-snacks': '#e0f7fa',
  'health-beauty': '#fce4ec',
  'laundry-cleaning': '#e8eaf6',
  'toiletries': '#f3e5f5',
  'dairy': '#fffde7',
  'electronics': '#e3f2fd',
};

export default function CategoryRow() {
  return (
    <>
      <div className="cat-section">
        <div className="cat-scroll">
          {/* Electronics Gala tile */}
          <a href="/electronics-gala" className="cat-item cat-gala">
            <div className="cat-gala-content">
              <div className="gala-emoji">📺</div>
              <div className="gala-text">
                <div className="gala-label">METRO</div>
                <div className="gala-label2">Electronics</div>
                <div className="gala-label3">Gala</div>
              </div>
            </div>
          </a>

          {categories.filter(c => !c.special).map(cat => (
            <a key={cat.id} href={`/category/${cat.slug}`} className="cat-item">
              <div
                className="cat-img-wrap"
                style={{ background: categoryBg[cat.slug] || '#f5f5f5' }}
              >
                <span className="cat-emoji" style={{ color: categoryColors[cat.slug] || '#333' }}>
                  {cat.emoji}
                </span>
                {cat.badge && <span className="cat-badge">{cat.badge}</span>}
              </div>
              <span className="cat-name">{cat.name}</span>
            </a>
          ))}

          {/* Electronics link on right */}
          <a href="/category/electronics" className="cat-item cat-electronics-link">
            <div className="cat-img-wrap" style={{ background: '#e3f2fd' }}>
              <span className="cat-emoji" style={{ color: '#1565c0' }}>📺</span>
            </div>
            <span className="cat-name">Electronics</span>
            <svg className="cat-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1565c0" strokeWidth="2.5">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        .cat-section {
          background: #fff;
          border-bottom: 1px solid var(--metro-border);
          padding: 0;
        }
        .cat-scroll {
          display: flex;
          align-items: stretch;
          overflow-x: auto;
          gap: 0;
          scrollbar-width: none;
          border-top: 1px solid var(--metro-border);
        }
        .cat-scroll::-webkit-scrollbar { display: none; }
        .cat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 10px 10px 8px;
          min-width: 80px;
          flex-shrink: 0;
          border-right: 1px solid var(--metro-border);
          text-decoration: none;
          color: #333;
          transition: background 0.2s;
          position: relative;
        }
        .cat-item:last-child { border-right: none; }
        .cat-item:hover { background: #f0f6ff; }
        .cat-img-wrap {
          width: 54px;
          height: 54px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
        }
        .cat-emoji { font-size: 28px; }
        .cat-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background: var(--metro-red);
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          padding: 1px 4px;
          border-radius: 3px;
          white-space: nowrap;
        }
        .cat-name {
          font-size: 11px;
          font-weight: 600;
          text-align: center;
          line-height: 1.3;
          color: #444;
          max-width: 72px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        .cat-gala {
          min-width: 100px;
          background: linear-gradient(135deg, #0d47a1, #1565c0);
          color: #fff !important;
        }
        .cat-gala:hover { background: linear-gradient(135deg, #1a237e, #0d47a1) !important; }
        .cat-gala-content { display: flex; align-items: center; gap: 8px; }
        .gala-emoji { font-size: 30px; }
        .gala-text { display: flex; flex-direction: column; }
        .gala-label { font-size: 11px; font-weight: 700; color: #fff; letter-spacing: 0.5px; }
        .gala-label2 { font-size: 10px; color: rgba(255,255,255,0.9); }
        .gala-label3 { font-size: 10px; color: var(--metro-yellow); font-weight: 700; }
        .cat-electronics-link { flex-direction: row; align-items: center; gap: 4px; min-width: 110px; }
        .cat-electronics-link .cat-name { font-size: 13px; font-weight: 700; color: var(--metro-blue); }
        .cat-arrow { flex-shrink: 0; }
        @media (max-width: 768px) {
          .cat-item { min-width: 70px; padding: 8px 6px; }
          .cat-img-wrap { width: 46px; height: 46px; }
          .cat-emoji { font-size: 22px; }
          .cat-name { font-size: 10px; }
        }
      `}</style>
    </>
  );
}
