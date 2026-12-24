import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    href: '/category/free-gifts',
    img: '/banners/hero-free-gifts.webp',
    alt: 'Free mug with your tea',
  },
  {
    id: 2,
    href: '/category/beverages?sub=soft-drinks',
    img: '/banners/hero-soft-drinks.webp',
    alt: 'Coca Cola',
  },
  {
    id: 3,
    href: '/category/beverages',
    img: '/banners/hero-beverages.webp',
    alt: 'Beverages',
  },
  {
    id: 4,
    href: '/category/dairy-eggs',
    img: '/banners/hero-dairy.webp',
    alt: 'Dairy',
  },
  {
    id: 5,
    href: '/category/frozen-foods?sub=frozen-snacks',
    img: '/banners/hero-frozen.webp',
    alt: 'Frozen Food',
  },
  {
    id: 6,
    href: '/category/food-grocery',
    img: '/banners/hero-grocery.webp',
    alt: 'Commodities',
  },
  {
    id: 7,
    href: '/category/snacks-confectionery',
    img: '/banners/hero-snacks.webp',
    alt: 'Snacks',
  },
  {
    id: 8,
    href: '/category/beverages?sub=tea',
    img: '/banners/hero-tea.webp',
    alt: 'Tea and Coffee',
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

  return (
    <>
      <div className="hero">
        {slides.map((slide, i) => (
          <Link
            key={slide.id}
            to={slide.href}
            className={`hero-slide${i === current ? ' hero-slide--active' : ''}`}
            tabIndex={i === current ? 0 : -1}
          >
            <img src={slide.img} alt={slide.alt} className="hero-img" />
          </Link>
        ))}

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

        <button className="hero-arrow hero-arrow--prev" onClick={() => setCurrent(c => (c - 1 + slides.length) % slides.length)} aria-label="Previous">&#8249;</button>
        <button className="hero-arrow hero-arrow--next" onClick={() => setCurrent(c => (c + 1) % slides.length)} aria-label="Next">&#8250;</button>
      </div>

      <style>{`
        .hero {
          position: relative;
          overflow: hidden;
          background: #000;
          line-height: 0;
        }
        .hero-slide {
          display: block;
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }
        .hero-slide--active {
          position: relative;
          opacity: 1;
          pointer-events: auto;
        }
        .hero-img {
          width: 100%;
          /* Images are 3600x800: a 2000x800 banner in the middle plus soft
             extended edges, so wide screens are covered edge to edge while
             the middle banner (all text and products) is never cropped. */
          height: min(40vw, 600px);
          display: block;
          object-fit: cover;
          object-position: center;
        }
        .hero-dots {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 6px;
          z-index: 10;
        }
        .hero-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          border: 1.5px solid rgba(255,255,255,0.8);
          cursor: pointer;
          transition: background 0.3s, transform 0.3s;
          padding: 0;
        }
        .hero-dot--active {
          background: #fff;
          transform: scale(1.3);
        }
        .hero-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0,0,0,0.3);
          color: #fff;
          border: none;
          font-size: 36px;
          line-height: 1;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          cursor: pointer;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .hero-arrow:hover { background: rgba(0,0,0,0.6); }
        .hero-arrow--prev { left: 12px; }
        .hero-arrow--next { right: 12px; }
        @media (max-width: 768px) {
          .hero-arrow { display: none; }
          .hero-img { max-height: 220px; }
        }
      `}</style>
    </>
  );
}
