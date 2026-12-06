import { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    title: 'Metro Electronics Gala',
    subtitle: 'YAAR BOHAT AALA!',
    offer: 'UP TO 40% OFF',
    cta: 'BUY NOW',
    bg: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 50%, #1565c0 100%)',
    emoji: '📺',
    badge: '2026',
    brands: ['TCL', 'Samsung', 'LG', 'Haier', 'Dawlance', 'Orient'],
    startDate: '19th NOV',
  },
  {
    id: 2,
    title: 'Tea & Coffee',
    subtitle: 'Best Prices',
    offer: null,
    cta: 'Buy Now',
    bg: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 60%, #388e3c 100%)',
    emoji: '☕',
    badge: null,
    brands: ['Lipton', 'Tapal', 'Supreme', 'Nescafe', 'Davidoff'],
    startDate: null,
  },
  {
    id: 3,
    title: 'Beverages',
    subtitle: 'Best Prices',
    offer: null,
    cta: 'Buy Now',
    bg: 'linear-gradient(135deg, #880e4f 0%, #c2185b 60%, #e91e63 100%)',
    emoji: '🥤',
    badge: null,
    brands: ['Pepsi', 'Coca-Cola', 'Sprite', 'Red Bull', '7Up'],
    startDate: null,
  },
  {
    id: 4,
    title: 'Fruits & Vegetables',
    subtitle: 'Best Prices',
    offer: '33% OFF',
    cta: 'Buy Now',
    bg: 'linear-gradient(135deg, #1b5e20 0%, #33691e 60%, #558b2f 100%)',
    emoji: '🥦',
    badge: null,
    brands: [],
    startDate: null,
  },
  {
    id: 5,
    title: 'Dairy Products',
    subtitle: 'Fresh Every Day',
    offer: null,
    cta: 'Buy Now',
    bg: 'linear-gradient(135deg, #e65100 0%, #f57c00 60%, #fb8c00 100%)',
    emoji: '🥛',
    badge: null,
    brands: ['Milkpak', 'Olpers', 'Nestle', 'Nurpur'],
    startDate: null,
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <>
      <div className="hero-wrap">
        <div className="hero-slide" style={{ background: slide.bg }}>
          <div className="hero-content">
            {slide.badge && <span className="hero-badge">{slide.title} {slide.badge}</span>}
            <h1 className="hero-subtitle">{slide.subtitle}</h1>
            {slide.offer && <div className="hero-offer">{slide.offer}</div>}
            {slide.startDate && (
              <div className="hero-date">STARTING {slide.startDate}</div>
            )}
            {slide.brands.length > 0 && (
              <div className="hero-brands">
                {slide.brands.map(b => (
                  <span key={b} className="hero-brand-tag">{b}</span>
                ))}
              </div>
            )}
            <button className="hero-cta">{slide.cta}</button>
          </div>
          <div className="hero-visual">
            <div className="hero-emoji">{slide.emoji}</div>
          </div>
        </div>

        {/* Dots */}
        <div className="hero-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot${i === current ? ' active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .hero-wrap {
          position: relative;
          overflow: hidden;
        }
        .hero-slide {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 220px;
          padding: 32px 48px;
          color: #fff;
          transition: background 0.6s;
        }
        .hero-content {
          flex: 1;
          max-width: 500px;
        }
        .hero-badge {
          display: inline-block;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          padding: 3px 10px;
          margin-bottom: 10px;
          letter-spacing: 0.5px;
        }
        .hero-subtitle {
          font-size: 36px;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 12px;
          text-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }
        .hero-offer {
          display: inline-block;
          background: var(--metro-yellow);
          color: #333;
          font-size: 22px;
          font-weight: 700;
          padding: 6px 18px;
          border-radius: 4px;
          margin-bottom: 12px;
        }
        .hero-date {
          font-size: 15px;
          font-weight: 600;
          opacity: 0.9;
          margin-bottom: 16px;
          letter-spacing: 1px;
        }
        .hero-brands {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 16px;
        }
        .hero-brand-tag {
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.4);
          border-radius: 3px;
          padding: 2px 8px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        .hero-cta {
          background: #fff;
          color: #1a237e;
          font-size: 15px;
          font-weight: 700;
          padding: 10px 28px;
          border-radius: 4px;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.3);
        }
        .hero-visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-emoji {
          font-size: 100px;
          filter: drop-shadow(0 8px 24px rgba(0,0,0,0.3));
          animation: heroFloat 3s ease-in-out infinite;
        }
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .hero-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          padding: 10px 0;
          background: #fff;
        }
        .hero-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #ccc;
          border: none;
          cursor: pointer;
          transition: background 0.3s, transform 0.2s;
        }
        .hero-dot.active {
          background: var(--metro-blue);
          transform: scale(1.2);
        }
        @media (max-width: 600px) {
          .hero-slide { padding: 24px 20px; min-height: 180px; }
          .hero-subtitle { font-size: 24px; }
          .hero-emoji { font-size: 60px; }
          .hero-offer { font-size: 16px; }
        }
      `}</style>
    </>
  );
}
