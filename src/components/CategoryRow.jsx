// Flat illustrated SVG icons — Amazon/Walmart style, mature professional look

const icons = {
  dairy: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Milk carton */}
      <rect x="8" y="22" width="22" height="34" rx="2" fill="#f5f5f5" stroke="#ddd" strokeWidth="1"/>
      <polygon points="8,22 19,12 30,22" fill="#e0e0e0" stroke="#ccc" strokeWidth="1"/>
      <rect x="10" y="28" width="18" height="6" rx="1" fill="#1565C0" opacity="0.8"/>
      <text x="19" y="34" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">MILK</text>
      {/* Egg carton */}
      <rect x="34" y="34" width="38" height="22" rx="3" fill="#FFF9C4" stroke="#F9A825" strokeWidth="1"/>
      <ellipse cx="43" cy="34" rx="5" ry="6" fill="#FFF9C4" stroke="#F9A825" strokeWidth="1"/>
      <ellipse cx="53" cy="33" rx="5" ry="6" fill="#FFF9C4" stroke="#F9A825" strokeWidth="1"/>
      <ellipse cx="63" cy="34" rx="5" ry="6" fill="#FFF9C4" stroke="#F9A825" strokeWidth="1"/>
      {/* Butter block */}
      <rect x="34" y="10" width="20" height="12" rx="2" fill="#FFD54F" stroke="#F9A825" strokeWidth="1"/>
      <rect x="36" y="13" width="16" height="6" rx="1" fill="#FFCA28"/>
      <text x="44" y="18" textAnchor="middle" fontSize="4" fill="#795548">butter</text>
      {/* Yogurt cup */}
      <path d="M58 12 L62 24 L70 24 L74 12 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1"/>
      <ellipse cx="66" cy="12" rx="8" ry="3" fill="#BBDEFB" stroke="#90CAF9" strokeWidth="1"/>
    </svg>
  ),
  cleaning: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Spray bottle */}
      <rect x="30" y="20" width="16" height="30" rx="3" fill="#4CAF50" stroke="#388E3C" strokeWidth="1"/>
      <path d="M30 30 L18 30 L18 36 L30 36" fill="#66BB6A" stroke="#388E3C" strokeWidth="1"/>
      <rect x="14" y="27" width="4" height="12" rx="1" fill="#A5D6A7"/>
      <rect x="34" y="15" width="8" height="8" rx="1" fill="#81C784" stroke="#388E3C" strokeWidth="1"/>
      <circle cx="38" cy="11" r="3" fill="#C8E6C9" stroke="#388E3C" strokeWidth="1"/>
      {/* Cleaning liquid bottle */}
      <path d="M50 18 L48 22 L46 50 L62 50 L60 22 L58 18 Z" fill="#2196F3" stroke="#1565C0" strokeWidth="1"/>
      <rect x="51" y="12" width="8" height="8" rx="2" fill="#64B5F6" stroke="#1565C0" strokeWidth="1"/>
      <rect x="49" y="30" width="12" height="8" rx="1" fill="white" opacity="0.4"/>
      {/* Bubbles */}
      <circle cx="22" cy="22" r="3" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1"/>
      <circle cx="16" cy="16" r="2" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1"/>
      <circle cx="26" cy="14" r="2.5" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1"/>
    </svg>
  ),
  personalCare: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shampoo bottle tall */}
      <path d="M14 20 L12 22 L10 55 L26 55 L24 22 L22 20 Z" fill="#E91E63" stroke="#C2185B" strokeWidth="1"/>
      <rect x="15" y="13" width="8" height="9" rx="2" fill="#F48FB1" stroke="#C2185B" strokeWidth="1"/>
      <rect x="11" y="34" width="14" height="10" rx="1" fill="white" opacity="0.4"/>
      {/* Body lotion pump */}
      <rect x="30" y="25" width="18" height="30" rx="4" fill="#FF9800" stroke="#F57C00" strokeWidth="1"/>
      <rect x="35" y="15" width="8" height="12" rx="2" fill="#FFB74D" stroke="#F57C00" strokeWidth="1"/>
      <rect x="43" y="17" width="8" height="3" rx="1" fill="#FFCC02" stroke="#F57C00" strokeWidth="1"/>
      <rect x="31" y="36" width="16" height="8" rx="1" fill="white" opacity="0.35"/>
      {/* Face cream jar */}
      <ellipse cx="62" cy="46" rx="12" ry="5" fill="#CE93D8" stroke="#9C27B0" strokeWidth="1"/>
      <path d="M50 46 L50 52 Q50 55 62 55 Q74 55 74 52 L74 46" fill="#BA68C8" stroke="#9C27B0" strokeWidth="1"/>
      <ellipse cx="62" cy="46" rx="12" ry="5" fill="#CE93D8" stroke="#9C27B0" strokeWidth="1"/>
      <ellipse cx="62" cy="46" rx="8" ry="3" fill="#E1BEE7" opacity="0.6"/>
    </svg>
  ),
  frozen: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ice cream box */}
      <rect x="6" y="18" width="28" height="36" rx="3" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1.5"/>
      <rect x="8" y="20" width="24" height="12" rx="2" fill="#42A5F5" opacity="0.5"/>
      <circle cx="20" cy="30" r="6" fill="white" stroke="#90CAF9" strokeWidth="1"/>
      <path d="M14 30 Q20 24 26 30" fill="#FFD54F" stroke="#F9A825" strokeWidth="0.8"/>
      {/* Frozen peas bag */}
      <path d="M38 15 Q39 12 42 12 L60 12 Q63 12 64 15 L66 50 Q66 54 62 54 L40 54 Q36 54 36 50 Z" fill="#C8E6C9" stroke="#66BB6A" strokeWidth="1.5"/>
      <circle cx="45" cy="28" r="3" fill="#4CAF50"/>
      <circle cx="52" cy="25" r="3" fill="#4CAF50"/>
      <circle cx="58" cy="30" r="3" fill="#4CAF50"/>
      <circle cx="48" cy="35" r="3" fill="#4CAF50"/>
      <circle cx="55" cy="38" r="3" fill="#4CAF50"/>
      {/* Ice crystals */}
      <line x1="72" y1="20" x2="72" y2="30" stroke="#B3E5FC" strokeWidth="2" strokeLinecap="round"/>
      <line x1="68" y1="25" x2="76" y2="25" stroke="#B3E5FC" strokeWidth="2" strokeLinecap="round"/>
      <line x1="69.5" y1="21.5" x2="74.5" y2="28.5" stroke="#B3E5FC" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="74.5" y1="21.5" x2="69.5" y2="28.5" stroke="#B3E5FC" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  skinCare: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Serum dropper */}
      <rect x="30" y="28" width="12" height="28" rx="3" fill="#FFF3E0" stroke="#FFCC02" strokeWidth="1.5"/>
      <rect x="32" y="22" width="8" height="8" rx="2" fill="#FFE0B2" stroke="#FFCC02" strokeWidth="1"/>
      <ellipse cx="36" cy="21" rx="4" ry="2" fill="#FFF3E0" stroke="#FFCC02" strokeWidth="1"/>
      <path d="M36 56 L36 62 Q36 65 37 65 Q38 65 38 62 L38 56" fill="#FFCC02"/>
      <rect x="31" y="36" width="10" height="8" rx="1" fill="#FFCC02" opacity="0.3"/>
      {/* Sunscreen tube */}
      <path d="M50 22 L48 26 L48 54 L64 54 L64 26 L62 22 Z" fill="#FFF176" stroke="#F9A825" strokeWidth="1.5"/>
      <ellipse cx="56" cy="22" rx="7" ry="3" fill="#FFEE58" stroke="#F9A825" strokeWidth="1"/>
      <rect x="49" y="34" width="14" height="10" rx="1" fill="white" opacity="0.4"/>
      <text x="56" y="41" textAnchor="middle" fontSize="4.5" fill="#F57F17" fontWeight="bold">SPF</text>
      {/* Face mask */}
      <path d="M6 25 Q6 18 14 18 Q20 16 26 18 Q32 20 32 25 L30 42 Q28 50 20 50 Q12 50 10 42 Z" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="1.5"/>
      <ellipse cx="16" cy="34" rx="3" ry="2" fill="white" opacity="0.6"/>
      <ellipse cx="24" cy="34" rx="3" ry="2" fill="white" opacity="0.6"/>
      <path d="M15 44 Q20 47 25 44" stroke="#F48FB1" strokeWidth="1" fill="none"/>
    </svg>
  ),
  grocery: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shopping basket */}
      <path d="M10 30 L8 55 L60 55 L58 30 Z" fill="#1565C0" stroke="#0D47A1" strokeWidth="1.5"/>
      <path d="M20 30 L25 18 L35 25" fill="none" stroke="#1565C0" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M48 30 L43 18 L33 25" fill="none" stroke="#1565C0" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Tomato */}
      <circle cx="22" cy="43" r="8" fill="#F44336"/>
      <path d="M22 36 Q22 32 24 32 Q22 30 20 32 Q22 32 22 36" fill="#4CAF50"/>
      {/* Carrot */}
      <path d="M37 36 L42 52" stroke="#FF9800" strokeWidth="4" strokeLinecap="round"/>
      <path d="M37 38 Q35 34 37 36 Q39 34 37 38" fill="#4CAF50"/>
      {/* Bread loaf */}
      <path d="M50 38 Q50 32 58 32 Q66 32 66 38 L66 54 Q50 54 50 54 Z" fill="#FFCC02" stroke="#F9A825" strokeWidth="1"/>
      <path d="M50 38 Q58 42 66 38" fill="none" stroke="#F9A825" strokeWidth="1"/>
    </svg>
  ),
  oral: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Toothpaste tube */}
      <path d="M6 32 L6 42 L42 42 L46 37 L42 32 Z" fill="#26C6DA" stroke="#00ACC1" strokeWidth="1.5"/>
      <path d="M42 32 L48 32 L52 37 L48 42 L42 42 Z" fill="#B2EBF2" stroke="#00ACC1" strokeWidth="1"/>
      <rect x="7" y="34" width="34" height="6" rx="1" fill="white" opacity="0.25"/>
      <path d="M54 36 L54 29 Q54 26 56 26" stroke="#00ACC1" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M56 24 Q58 24 58 26 Q58 28 56 28 Q54 28 54 26 Q54 24 56 24" fill="#B2EBF2" stroke="#00ACC1" strokeWidth="1"/>
      {/* Toothbrush */}
      <rect x="54" y="12" width="8" height="22" rx="3" fill="#2196F3" stroke="#1565C0" strokeWidth="1"/>
      <rect x="55" y="12" width="6" height="8" rx="2" fill="white"/>
      <line x1="56" y1="14" x2="56" y2="20" stroke="#2196F3" strokeWidth="1.5"/>
      <line x1="58" y1="14" x2="58" y2="20" stroke="#2196F3" strokeWidth="1.5"/>
      <line x1="60" y1="14" x2="60" y2="20" stroke="#2196F3" strokeWidth="1.5"/>
      {/* Mouthwash */}
      <path d="M24 10 L22 14 L20 46 L36 46 L34 14 L32 10 Z" fill="#43A047" stroke="#2E7D32" strokeWidth="1"/>
      <rect x="25" y="8" width="6" height="6" rx="1" fill="#66BB6A" stroke="#2E7D32" strokeWidth="1"/>
      <rect x="21" y="26" width="14" height="8" rx="1" fill="white" opacity="0.35"/>
    </svg>
  ),
  baby: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Baby bottle */}
      <path d="M28 20 L26 24 L24 50 L40 50 L38 24 L36 20 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1.5"/>
      <rect x="29" y="14" width="8" height="8" rx="2" fill="#BBDEFB" stroke="#90CAF9" strokeWidth="1"/>
      <ellipse cx="33" cy="13" rx="4" ry="2" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1"/>
      <rect x="25" y="30" width="14" height="10" rx="1" fill="#42A5F5" opacity="0.3"/>
      {/* Diaper */}
      <path d="M44 30 L44 55 L72 55 L72 30 Q68 36 58 36 Q48 36 44 30 Z" fill="white" stroke="#B0BEC5" strokeWidth="1.5"/>
      <path d="M44 30 Q48 36 58 36 Q68 36 72 30 Q68 24 58 24 Q48 24 44 30 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1.5"/>
      <path d="M50 42 Q58 46 66 42" stroke="#90CAF9" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Baby powder can */}
      <rect x="6" y="22" width="16" height="30" rx="3" fill="#FFF9C4" stroke="#FDD835" strokeWidth="1"/>
      <ellipse cx="14" cy="22" rx="8" ry="3" fill="#FFEE58" stroke="#FDD835" strokeWidth="1"/>
      <rect x="7" y="30" width="14" height="8" rx="1" fill="#FDD835" opacity="0.4"/>
    </svg>
  ),
  snacks: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chips bag */}
      <path d="M8 20 Q12 16 20 18 L28 42 Q24 50 16 48 Q8 46 6 38 Z" fill="#FF9800" stroke="#F57C00" strokeWidth="1.5"/>
      <path d="M28 20 Q24 16 20 18 L28 42 Q32 50 36 44 Q40 38 36 28 Z" fill="#FFB300" stroke="#F57C00" strokeWidth="1"/>
      <ellipse cx="20" cy="18" rx="8" ry="3" fill="#FFC107" stroke="#F57C00" strokeWidth="1"/>
      <text x="18" y="33" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">CHIPS</text>
      {/* Cookie */}
      <circle cx="52" cy="24" r="12" fill="#FFCC02" stroke="#F9A825" strokeWidth="1.5"/>
      <circle cx="48" cy="22" r="2" fill="#795548"/>
      <circle cx="54" cy="20" r="2" fill="#795548"/>
      <circle cx="58" cy="25" r="2" fill="#795548"/>
      <circle cx="50" cy="28" r="2" fill="#795548"/>
      <circle cx="56" cy="30" r="2" fill="#795548"/>
      {/* Chocolate bar */}
      <rect x="40" y="42" width="32" height="18" rx="2" fill="#795548" stroke="#5D4037" strokeWidth="1"/>
      <line x1="51" y1="42" x2="51" y2="60" stroke="#5D4037" strokeWidth="1"/>
      <line x1="61" y1="42" x2="61" y2="60" stroke="#5D4037" strokeWidth="1"/>
      <line x1="40" y1="52" x2="72" y2="52" stroke="#5D4037" strokeWidth="1"/>
    </svg>
  ),
  beverages: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Juice bottle */}
      <path d="M8 22 L6 26 L4 55 L22 55 L20 26 L18 22 Z" fill="#FF6F00" stroke="#E65100" strokeWidth="1.5"/>
      <rect x="9" y="16" width="10" height="8" rx="2" fill="#FFA726" stroke="#E65100" strokeWidth="1"/>
      <ellipse cx="14" cy="15" rx="5" ry="2" fill="#FF6F00" stroke="#E65100" strokeWidth="1"/>
      <rect x="5" y="34" width="16" height="10" rx="1" fill="white" opacity="0.35"/>
      {/* Water bottle */}
      <path d="M28 20 L27 22 L26 55 L40 55 L39 22 L38 20 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1.5"/>
      <rect x="29" y="14" width="10" height="8" rx="2" fill="#BBDEFB" stroke="#90CAF9" strokeWidth="1"/>
      <ellipse cx="34" cy="13" rx="5" ry="2" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1"/>
      <rect x="27" y="30" width="12" height="14" rx="1" fill="#42A5F5" opacity="0.25"/>
      {/* Can */}
      <rect x="48" y="22" width="22" height="34" rx="4" fill="#F44336" stroke="#C62828" strokeWidth="1.5"/>
      <ellipse cx="59" cy="22" rx="11" ry="4" fill="#EF5350" stroke="#C62828" strokeWidth="1"/>
      <ellipse cx="59" cy="56" rx="11" ry="4" fill="#E53935" stroke="#C62828" strokeWidth="1"/>
      <rect x="50" y="32" width="18" height="10" rx="1" fill="white" opacity="0.25"/>
      <line x1="54" y1="22" x2="56" y2="20" stroke="#B71C1C" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  tea: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tea box */}
      <rect x="6" y="18" width="26" height="36" rx="2" fill="#795548" stroke="#5D4037" strokeWidth="1.5"/>
      <rect x="8" y="20" width="22" height="10" rx="1" fill="#FFCC02" opacity="0.6"/>
      <text x="19" y="28" textAnchor="middle" fontSize="5" fill="#5D4037" fontWeight="bold">TEA</text>
      <rect x="8" y="34" width="22" height="8" rx="1" fill="#BCAAA4" opacity="0.5"/>
      {/* Teacup */}
      <path d="M34 38 L34 56 Q34 60 42 60 Q50 60 50 56 L50 38 Z" fill="#FFF9C4" stroke="#FDD835" strokeWidth="1.5"/>
      <ellipse cx="42" cy="38" rx="8" ry="3" fill="#FFEE58" stroke="#FDD835" strokeWidth="1"/>
      <path d="M50 44 Q56 44 56 48 Q56 52 50 52" stroke="#FDD835" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M38 34 Q40 28 42 34" stroke="#795548" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M42 32 Q44 26 46 32" stroke="#795548" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Coffee jar */}
      <rect x="54" y="20" width="22" height="34" rx="4" fill="#4E342E" stroke="#3E2723" strokeWidth="1.5"/>
      <ellipse cx="65" cy="20" rx="11" ry="4" fill="#6D4C41" stroke="#3E2723" strokeWidth="1"/>
      <rect x="56" y="30" width="18" height="12" rx="1" fill="#FFCC02" opacity="0.6"/>
      <text x="65" y="39" textAnchor="middle" fontSize="4" fill="#3E2723" fontWeight="bold">COFFEE</text>
    </svg>
  ),
  health: (
    <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Vitamin bottle */}
      <rect x="6" y="22" width="20" height="34" rx="4" fill="#43A047" stroke="#2E7D32" strokeWidth="1.5"/>
      <ellipse cx="16" cy="22" rx="10" ry="4" fill="#66BB6A" stroke="#2E7D32" strokeWidth="1"/>
      <rect x="8" y="32" width="16" height="10" rx="1" fill="white" opacity="0.35"/>
      <text x="16" y="40" textAnchor="middle" fontSize="5" fill="white" fontWeight="bold">VIT</text>
      {/* Pills capsules */}
      <rect x="30" y="28" width="18" height="8" rx="4" fill="#EF5350"/>
      <rect x="39" y="28" width="9" height="8" rx="4" fill="#FFEE58"/>
      <rect x="30" y="42" width="18" height="8" rx="4" fill="#42A5F5"/>
      <rect x="39" y="42" width="9" height="8" rx="4" fill="#66BB6A"/>
      {/* Medicine box */}
      <rect x="52" y="18" width="24" height="30" rx="2" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1.5"/>
      <rect x="54" y="20" width="20" height="12" rx="1" fill="#F44336" opacity="0.8"/>
      <line x1="64" y1="22" x2="64" y2="30" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="60" y1="26" x2="68" y2="26" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="54" y="34" width="20" height="6" rx="1" fill="#B0BEC5" opacity="0.5"/>
      {/* Syringe simplified */}
      <rect x="54" y="52" width="22" height="5" rx="2" fill="#B0BEC5" stroke="#90A4AE" strokeWidth="1"/>
      <rect x="72" y="53" width="6" height="3" rx="1" fill="#90A4AE"/>
    </svg>
  ),
};

export default function CategoryRow() {
  const categories = [
    { name: 'Dairy & Eggs',   href: '#dairy',         icon: icons.dairy },
    { name: 'Home Cleaning',  href: '#cleaning',       icon: icons.cleaning },
    { name: 'Personal Care',  href: '#personal-care',  icon: icons.personalCare },
    { name: 'Frozen Items',   href: '#frozen',         icon: icons.frozen },
    { name: 'Skin Care',      href: '#skin-care',      icon: icons.skinCare },
    { name: 'Grocery',        href: '#grocery',        icon: icons.grocery },
    { name: 'Oral Care',      href: '#oral-care',      icon: icons.oral },
    { name: 'Baby Care',      href: '#baby-care',      icon: icons.baby },
    { name: 'Snacks',         href: '#snacks',         icon: icons.snacks },
    { name: 'Beverages',      href: '#beverages',      icon: icons.beverages },
    { name: 'Tea & Coffee',   href: '#tea-coffee',     icon: icons.tea },
    { name: 'Health',         href: '#health',         icon: icons.health },
  ];

  return (
    <>
      <section className="cat-section">
        <div className="cat-inner">
          <div className="cat-scroll">
            {categories.map((cat) => (
              <a key={cat.name} href={cat.href} className="cat-item">
                <div className="cat-icon-wrap">
                  {cat.icon}
                </div>
                <span className="cat-name">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .cat-section {
          background: #fff;
          padding: 24px 0 18px;
          border-bottom: 1px solid #f0f0f0;
        }
        .cat-inner {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 16px;
        }
        .cat-scroll {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          padding-bottom: 8px;
          scrollbar-width: none;
          -ms-overflow-style: none;
          justify-content: space-between;
        }
        .cat-scroll::-webkit-scrollbar { display: none; }
        .cat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          flex-shrink: 0;
          flex: 1;
          min-width: 76px;
          max-width: 110px;
          cursor: pointer;
          padding: 6px 4px;
          border-radius: 8px;
          transition: background 0.18s;
        }
        .cat-item:hover {
          background: #fafafa;
        }
        .cat-icon-wrap {
          width: 80px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }
        .cat-icon-wrap svg {
          width: 80px;
          height: 65px;
        }
        .cat-item:hover .cat-icon-wrap {
          transform: scale(1.08);
        }
        .cat-name {
          font-size: 12px;
          font-weight: 700;
          color: #1A1A1A;
          text-align: center;
          line-height: 1.3;
          transition: color 0.2s;
        }
        .cat-item:hover .cat-name {
          color: #CC0000;
        }
        @media (max-width: 1100px) {
          .cat-icon-wrap, .cat-icon-wrap svg { width: 68px; height: 56px; }
          .cat-item { min-width: 68px; max-width: 95px; }
        }
        @media (max-width: 800px) {
          .cat-icon-wrap, .cat-icon-wrap svg { width: 58px; height: 48px; }
          .cat-scroll { justify-content: flex-start; gap: 2px; }
          .cat-item { min-width: 60px; max-width: 80px; }
          .cat-name { font-size: 11px; }
        }
        @media (max-width: 500px) {
          .cat-icon-wrap, .cat-icon-wrap svg { width: 50px; height: 42px; }
          .cat-name { font-size: 10px; }
          .cat-item { min-width: 54px; max-width: 70px; }
        }
      `}</style>
    </>
  );
}
