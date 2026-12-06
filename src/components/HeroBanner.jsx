import { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    href: 'https://www.metro-online.pk/nf_shopping/campaign/category/electronics-gala',
    img: 'https://prodimages.metro-online.pk/Misc/51569270-5164-4a3a-a539-15de763864e9.jpeg',
    alt: 'Electronics Gala',
  },
  {
    id: 2,
    href: 'https://www.metro-online.pk/brand/coca-cola',
    img: 'https://prodimages.metro-online.pk/Misc/a16d45ac-2afb-4f4a-9080-bcde7a3d1a22.jpeg',
    alt: 'Coca Cola',
  },
  {
    id: 3,
    href: 'https://www.metro-online.pk/category/beverages',
    img: 'https://v2.metro-online.pk/CMS/cea246db-104f-4619-b642-b71a9be57d9b.jpeg',
    alt: 'Beverages',
  },
  {
    id: 4,
    href: 'https://www.metro-online.pk/category/dairy',
    img: 'https://v2.metro-online.pk/CMS/94de7ef7-0a53-491e-bd58-3a6a92bb8a6a.jpeg',
    alt: 'Dairy',
  },
  {
    id: 5,
    href: 'https://www.metro-online.pk/category/frozen-food/frozen-ready-to-cook',
    img: 'https://v2.metro-online.pk/CMS/cbdcd069-9a90-4b8b-b9da-58a1cb2c2f01.jpeg',
    alt: 'Frozen Food',
  },
  {
    id: 6,
    href: 'https://www.metro-online.pk/category/cooking-essentials/commodities',
    img: 'https://v2.metro-online.pk/CMS/e7a5d4d4-492d-4545-aa9f-8c805fadbbfb.jpeg',
    alt: 'Commodities',
  },
  {
    id: 7,
    href: 'https://www.metro-online.pk/category/grocery/snacks',
    img: 'https://v2.metro-online.pk/CMS/7ec17693-22b6-4af7-b44e-ca33d9688c1e.jpeg',
    alt: 'Snacks',
  },
  {
    id: 8,
    href: 'https://www.metro-online.pk/category/grocery/tea-and-coffee',
    img: 'https://v2.metro-online.pk/CMS/af8f0f78-3312-4507-9e99-f1604f368756.jpeg',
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
          <a
            key={slide.id}
            href={slide.href}
            className={`hero-slide${i === current ? ' hero-slide--active' : ''}`}
            tabIndex={i === current ? 0 : -1}
          >
            <img src={slide.img} alt={slide.alt} className="hero-img" />
          </a>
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
          height: auto;
          display: block;
          max-height: 420px;
          object-fit: cover;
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
