import { useState } from 'react';

// explore_more — all 20 products from Metro API (store=10)
const products = [
  { name: 'Peek Freans Rio Strawberry And Vanilla Ticky Pack', price: 'Rs. 236', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621709-0-M.jpg' },
  { name: 'Nexton Baby Jelly Mild Fragranced', price: 'Rs. 615', imageURL: 'https://prodimages.metro-online.pk/Products/333253.webp' },
  { name: 'Ok Methi Khushak 50GM', price: 'Rs. 39', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620793-0-M.jpg' },
  { name: 'Goodcare Nat Diaper Jumbo Medium', price: 'Rs. 2,650', imageURL: 'https://prodimages.metro-online.pk/Products/1713432707995.jpg' },
  { name: 'Dasani Water 1.5L', price: 'Rs. 549', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12625463-0-M.jpg' },
  { name: 'Falak Easy Cook Sella Rice 25 Kg', price: 'Rs. 10,465', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639603-0-M.jpg' },
  { name: 'Nexton Baby Powder', price: 'Rs. 520', imageURL: 'https://prodimages.metro-online.pk/Products/325778.webp' },
  { name: 'Peek Freans Lemon Sandwich', price: 'Rs. 393', imageURL: 'https://prodimages.metro-online.pk/Products/1724317402624.jpg' },
  { name: 'Dalda Cooking Oil 5LTR', price: 'Rs. 3,130', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621419-0-M.jpg' },
  { name: 'Garnier Hair Color 7.1 Ash Blond', price: 'Rs. 1,080', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622892-0-M.jpg' },
  { name: 'Tresemme Bond Plex & Repair Shampoo 360Ml', price: 'Rs. 980', imageURL: 'https://prodimages.metro-online.pk/Products/1733989771666.jpg' },
  { name: 'Cerelac Nature Pomegranate', price: 'Rs. 1,280', imageURL: 'https://prodimages.metro-online.pk/Products/312877.jpg' },
  { name: 'Nana Smarty Diapers Megapack X-large', price: 'Rs. 2,400', imageURL: 'https://prodimages.metro-online.pk/Products/product7.webp' },
  { name: 'National Chilli Garlic 500 GM', price: 'Rs. 239', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621084-0-M.jpg' },
  { name: 'Capri Soap White 120GM', price: 'Rs. 145', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621655-0-M.jpg' },
  { name: "L'Oreal Color Protect Conditioner", price: 'Rs. 540', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627619-0-M.jpg' },
  { name: 'Nexton Lotion White', price: 'Rs. 463', imageURL: 'https://prodimages.metro-online.pk/Products/327925.jpg' },
  { name: 'Sensodyne Complete Protection', price: 'Rs. 535', imageURL: 'https://cdn.metro-group.com/pk/pk_pim_331736001001_01.png' },
  { name: 'Brite Max Power Detergent Powder', price: 'Rs. 608', imageURL: 'https://prodimages.metro-online.pk/Products/1704709253773.jpg' },
  { name: 'Wah Potato Sticks Black Pepper', price: 'Rs. 247', imageURL: 'https://prodimages.metro-online.pk/Products/1752485555966.jpg' },
];

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  return (
    <div className="metro-product-card">
      <div className="metro-product-img-wrap">
        <img src={product.imageURL} alt={product.name} className="metro-product-img" loading="lazy" />
      </div>
      <div className="metro-product-info">
        <p className="metro-product-name">{product.name}</p>
        <div className="metro-product-pricing">
          <span className="metro-product-price">{product.price}</span>
        </div>
        <div className="metro-product-actions">
          <button className="metro-qty-btn" aria-label="Decrease">−</button>
          <button
            className={`metro-add-btn${added ? ' added' : ''}`}
            onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1500); }}
            aria-label="Add to cart"
          >
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ExploreMoreSection() {
  return (
    <>
      <div className="explore-more-section">
        <div className="explore-more-header">
          <h2 className="explore-more-title">Explore More</h2>
          <a href="https://www.metro-online.pk" className="explore-more-see-all" target="_blank" rel="noopener noreferrer">
            See All ›
          </a>
        </div>
        <div className="explore-more-grid">
          {products.map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      </div>

      <style>{`
        .explore-more-section {
          background: #fff;
          padding: 16px;
          border-top: 4px solid #f0f0f0;
          max-width: 1300px;
          margin: 0 auto;
        }
        .explore-more-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .explore-more-title {
          font-size: 18px;
          font-weight: 700;
          color: #333;
          margin: 0;
        }
        .explore-more-see-all {
          font-size: 13px;
          color: #0057B8;
          font-weight: 600;
          text-decoration: none;
        }
        .explore-more-see-all:hover { text-decoration: underline; }
        .explore-more-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 8px;
        }
        @media (max-width: 1024px) {
          .explore-more-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 600px) {
          .explore-more-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </>
  );
}
