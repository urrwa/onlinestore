import { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    href: '/nf_shopping/campaign/category/electronics-gala',
    bg: 'linear-gradient(135deg, #0d1b3e 0%, #1a3a6e 40%, #0057B8 100%)',
    title: 'METRO ELECTRONICS GALA',
    subtitle: 'YAAR BOHAT AALA!',
    offer: 'UP TO 40% OFF',
    cta: 'Shop Now',
    ctaStyle: 'light',
    tags: ['Samsung', 'Haier', 'PEL', 'Dawlance'],
    emoji: '📺',
  },
  {
    id: 2,
    href: '/brand/coca-cola',
    bg: 'linear-gradient(135deg, #1a1a1a 0%, #8b0000 50%, #c62828 100%)',
    title: 'ZALIMA',
    subtitle: 'Pila De',
    offer: 'Coca-Cola',
    cta: 'Buy Now',
    ctaStyle: 'light',
    emoji: '🥤',
  },
  {
    id: 3,
    href: '/category/beverages',
    bg: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 50%, #42a5f5 100%)',
    title: 'BEVERAGES',
    subtitle: 'Best Prices',
    offer: 'Shop Now',
    cta: 'Buy Now',
    ctaStyle: 'light',
    emoji: '🍹',
  },
  {
    id: 4,
    href: '/category/dairy',
    bg: 'linear-gradient(135deg, #e65100 0%, #f57c00 50%, #ffa726 100%)',
    title: 'DAIRY',
    subtitle: 'Fresh Every Day',
    offer: 'Quality Assured',
    cta: 'Buy Now',
    ctaStyle: 'dark',
    emoji: '🥛',
  },
  {
    id: 5,
    href: '/category/cooking-essentials/commodities',
    bg: 'linear-gradient(135deg, #37474f 0%, #546e7a 50%, #78909c 100%)',
    title: 'COMMODITIES',
    subtitle: 'Best Prices',
    offer: 'Flour, Rice, Pulses & More',
    cta: 'Buy Now',
    ctaStyle: 'light',
    emoji: '🌾',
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
      <div className="hero">
        <a href={slide.href} className="hero-slide" style={{ background: slide.bg }}>
          <div className="hero-content">
            <div className="hero-emoji">{slide.emoji}</div>
            <div className="hero-text">
              <div className="hero-title">{slide.title}</div>
              {slide.subtitle && <div className="hero-subtitle">{slide.subtitle}</div>}
              <div className="hero-offer">{slide.offer}</div>
              {slide.tags && (
                <div className="hero-tags">
                  {slide.tags.map(t => (
                    <span key={t} className="hero-tag">{t}</span>
                  ))}
                </div>
              )}
              <button className={`hero-cta hero-cta--${slide.ctaStyle}`}>{slide.cta}</button>
            </div>
          </div>
        </a>

        {/* Dots */}
        <div className="hero-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot${i === current ? ' hero-dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          overflow: hidden;
          background: #000;
        }
        .hero-slide {
          display: block;
          text-decoration: none;
          height: 280px;
          position: relative;
          transition: background 0.5s;
        }
        .hero-content {
          display: flex;
          align-items: center;
          gap: 24px;
          height: 100%;
          padding: 0 48px;
          max-width: 1300px;
          margin: 0 auto;
        }
        .hero-emoji {
          font-size: 100px;
          line-height: 1;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,0.4));
          animation: float 3s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .hero-text { color: #fff; }
        .hero-title {
          font-size: 32px;
          font-weight: 900;
          letter-spacing: 1px;
          text-shadow: 0 2px 8px rgba(0,0,0,0.3);
          line-height: 1.1;
        }
        .hero-subtitle {
          font-size: 20px;
          font-weight: 700;
          color: #FFC107;
          margin-top: 4px;
        }
        .hero-offer {
          font-size: 18px;
          font-weight: 700;
          margin-top: 6px;
          opacity: 0.9;
        }
        .hero-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-top: 10px;
        }
        .hero-tag {
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.4);
          color: #fff;
          border-radius: 4px;
          padding: 3px 10px;
          font-size: 12px;
          font-weight: 600;
          backdrop-filter: blur(4px);
        }
        .hero-cta {
          margin-top: 14px;
          border-radius: 24px;
          padding: 10px 28px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: 2px solid #fff;
          display: inline-block;
        }
        .hero-cta--light {
          background: #fff;
          color: #333;
        }
        .hero-cta--dark {
          background: transparent;
          color: #fff;
        }
        .hero-dots {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 10;
        }
        .hero-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          border: 1.5px solid rgba(255,255,255,0.7);
          cursor: pointer;
          transition: background 0.3s, transform 0.3s;
        }
        .hero-dot--active {
          background: #fff;
          transform: scale(1.2);
        }
        @media (max-width: 768px) {
          .hero-slide { height: 200px; }
          .hero-content { padding: 0 20px; gap: 16px; }
          .hero-emoji { font-size: 60px; }
          .hero-title { font-size: 20px; }
          .hero-subtitle { font-size: 14px; }
          .hero-offer { font-size: 13px; }
        }
      `}</style>
    </>
  );
}
