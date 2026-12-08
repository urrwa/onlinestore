// Twemoji flat illustrated icons — Twitter's open source emoji (same flat style as Walmart/Amazon/Flipkart)
// Hosted on jsDelivr CDN (reliable, no CORS issues)
// Unicode code points → Twemoji SVG URLs

const categories = [
  {
    name: 'Dairy & Eggs',
    href: '#dairy',
    emoji: '🥛',           // glass of milk — U+1F95B
    twemoji: '1f95b',
    image: '/icons/dairy-eggs.png', // custom grocery-bag illustration
  },
  {
    name: 'Household & Cleaning',
    href: '#cleaning',
    emoji: '🧴',           // lotion bottle — U+1F9F4
    twemoji: '1f9f4',
    image: '/icons/home-cleaning.png', // custom cleaning bucket illustration
  },
  {
    name: 'Health and Beauty',
    href: '#personal-care',
    emoji: '🪥',           // toothbrush — U+1FAA5
    twemoji: '1faa5',
    image: '/icons/personal-care.png', // custom soap/lotion illustration
  },
  {
    name: 'Frozen Items',
    href: '#frozen',
    emoji: '❄️',           // snowflake — U+2744
    twemoji: '2744',
    image: '/icons/frozen-items.png', // custom frozen food illustration
  },
  {
    name: 'Grocery & Food',
    href: '#grocery',
    emoji: '🛒',           // shopping cart — U+1F6D2
    twemoji: '1f6d2',
    image: '/icons/grocery-food.png', // custom grocery-bag illustration
  },
  {
    name: 'Bakery',
    href: '#bakery',
    emoji: '🍞',           // bread — U+1F35E
    twemoji: '1f35e',
    image: '/icons/bakery.png', // custom bread/croissant illustration
  },
  {
    name: 'Baby Care',
    href: '#baby-care',
    emoji: '🍼',           // baby bottle — U+1F37C
    twemoji: '1f37c',
    image: '/icons/baby-care.png', // custom baby bottle and feeding spoon illustration
  },
  {
    name: 'Snacks & Confectionery',
    href: '#snacks',
    emoji: '🍿',           // popcorn — U+1F37F
    twemoji: '1f37f',
    image: '/icons/snacks-confectionery.png', // custom popcorn bucket illustration
  },
  {
    name: 'Beverages',
    href: '#beverages',
    emoji: '🧃',           // beverage box — U+1F9C3
    twemoji: '1f9c3',
    image: '/icons/beverages.png', // custom soda bottles illustration
  },
  {
    name: 'Tea & Coffee',
    href: '#tea-coffee',
    emoji: '☕',           // hot beverage — U+2615
    twemoji: '2615',
  },
  {
    name: 'Home & Kitchen',
    href: '#home-kitchen',
    emoji: '🍳',           // cooking — U+1F373
    twemoji: '1f373',
    image: '/icons/home-kitchen.png', // custom kitchen utensils illustration
  },
  {
    name: 'Stationery & School Supplies',
    href: '#stationery',
    emoji: '✏️',           // pencil — U+270F
    twemoji: '270f',
    image: '/icons/stationery-school-supplies.png', // custom pens/notebook/ruler illustration
  },
  {
    name: 'Pet Supplies',
    href: '#pet-supplies',
    emoji: '🐾',           // paw prints — U+1F43E
    twemoji: '1f43e',
    image: '/icons/pet-supplies.png', // custom pet food bag and bowl illustration
  },
  {
    name: 'Tech Essentials',
    href: '#tech-essentials',
    emoji: '🎧',           // headphone — U+1F3A7
    twemoji: '1f3a7',
    image: '/icons/tech-essentials.png', // custom headphones/camera/phone/controller illustration
  },
  {
    name: 'Accessories & Lifestyle',
    href: '#accessories-lifestyle',
    emoji: '👜',           // handbag — U+1F45C
    twemoji: '1f45c',
    image: '/icons/accessories-lifestyle.png', // custom shopping bag illustration
  },
];

// Twemoji SVG via jsDelivr — flat illustrated, no background needed
const twemojiUrl = (code) =>
  `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;

export default function CategoryRow() {
  return (
    <>
      <section className="cat-section">
        <div className="cat-inner">
          <div className="cat-scroll">
            {categories.map((cat) => (
              <a key={cat.name} href={cat.href} className="cat-item">
                <div className="cat-icon-wrap">
                  <img
                    src={cat.image || twemojiUrl(cat.twemoji)}
                    alt={cat.name}
                    className="cat-icon-img"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to native emoji if the image/Twemoji fails
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = `<span class="cat-emoji-fallback">${cat.emoji}</span>`;
                    }}
                  />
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
          padding: 20px 0 16px;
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
          padding-bottom: 6px;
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
          padding: 8px 4px 6px;
          border-radius: 10px;
          transition: background 0.18s, transform 0.18s;
        }
        .cat-item:hover {
          background: #fff5f5;
          transform: translateY(-2px);
        }
        .cat-icon-wrap {
          width: 72px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cat-icon-img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.08));
        }
        .cat-emoji-fallback {
          font-size: 48px;
          line-height: 1;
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
          .cat-icon-wrap { width: 62px; height: 62px; }
          .cat-icon-img { width: 52px; height: 52px; }
          .cat-item { min-width: 68px; max-width: 95px; }
        }
        @media (max-width: 800px) {
          .cat-icon-wrap { width: 54px; height: 54px; }
          .cat-icon-img { width: 44px; height: 44px; }
          .cat-scroll { justify-content: flex-start; gap: 2px; }
          .cat-item { min-width: 60px; max-width: 80px; }
          .cat-name { font-size: 11px; }
        }
        @media (max-width: 500px) {
          .cat-icon-wrap { width: 46px; height: 46px; }
          .cat-icon-img { width: 38px; height: 38px; }
          .cat-name { font-size: 10px; }
          .cat-item { min-width: 54px; max-width: 70px; }
        }
      `}</style>
    </>
  );
}
