import { useState } from 'react';

const products = [
  { name: 'Peek Freans Rio Strawberry And Vanilla Ticky Pack', price: 'Rs. 236', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621709-0-M.jpg' },
  { name: 'Nexton Baby Jelly Mild Fragranced', price: 'Rs. 615', imageURL: 'https://prodimages.metro-online.pk/Products/333253.webp' },
  { name: 'Ok Methi Khushak 50GM', price: 'Rs. 39', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620793-0-M.jpg' },
  { name: 'Goodcare Nat Diaper Jumbo Medium', price: 'Rs. 2,650', imageURL: 'https://prodimages.metro-online.pk/Products/1713432707995.jpg' },
  { name: 'Dasani', price: 'Rs. 549', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12625463-0-M.jpg' },
  { name: 'Falak Easy Cook Sella Rice 25 Kg', price: 'Rs. 10,465', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639603-0-M.jpg' },
  { name: 'Nexton Baby Powder', price: 'Rs. 520', imageURL: 'https://prodimages.metro-online.pk/Products/325778.webp' },
  { name: 'Peek Freans Lemon Sandwich', price: 'Rs. 393', imageURL: 'https://prodimages.metro-online.pk/Products/1724317402624.jpg' },
  { name: 'Tomatoes Per', price: 'Rs. 47', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620008-0-M.jpg' },
  { name: 'Garnier Hair Color 7.1 Ash Blond', price: 'Rs. 1,080', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622892-0-M.jpg' },
  { name: 'Tresemme Bond Plex & Repair Shampoo 360Ml', price: 'Rs. 980', imageURL: 'https://prodimages.metro-online.pk/Products/1733989771666.jpg' },
  { name: 'Cerelac Nature Pomegranate', price: 'Rs. 1,280', imageURL: 'https://prodimages.metro-online.pk/Products/312877.jpg' },
];

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.imageURL} alt={product.name} className="product-img" loading="lazy" />
      </div>
      <div className="product-info">
        <p className="product-name">{product.name}</p>
        <div className="product-footer">
          <span className="product-price">{product.price}</span>
          <button
            className={`add-btn${added ? ' added' : ''}`}
            onClick={() => setAdded(a => !a)}
            aria-label={added ? 'Remove from cart' : 'Add to cart'}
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
    <div className="ps-wrapper">
      <div className="ps-inner explore-more-inner">
        <div className="ps-section-header">
          <h2 className="ps-section-title">Explore More</h2>
          <a href="https://www.metro-online.pk" className="ps-see-more">See All &rsaquo;</a>
        </div>
        <div className="explore-more-grid">
          {products.map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      </div>

      <style>{`
        .explore-more-inner {
          padding-bottom: 24px;
        }
        .explore-more-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 10px;
        }
        @media (max-width: 1024px) {
          .explore-more-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 600px) {
          .explore-more-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}
