import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { homeProducts } from '../data/homeProducts';

const products = homeProducts['explore-more'];

function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="store-product-card">
      <div className="store-product-img-wrap">
        <img src={product.imageURL} alt={product.name} className="store-product-img" loading="lazy" />
      </div>
      <div className="store-product-info">
        <p className="store-product-name">{product.name}</p>
        <div className="store-product-pricing">
          <span className="store-product-price">Rs. {product.price.toLocaleString()}</span>
        </div>
        <div className="store-product-actions">
          {qty > 0 ? (
            <>
              <button className="store-qty-btn" onClick={() => removeFromCart(product.id)} aria-label="Decrease">−</button>
              <span style={{ padding: '0 8px', fontWeight: 600, color: '#CC0000', fontSize: 14 }}>{qty}</span>
              <button className="store-qty-btn" onClick={() => addToCart(product)} aria-label="Increase">+</button>
            </>
          ) : (
            <button
              className="store-add-btn"
              onClick={() => addToCart(product)}
              aria-label="Add to cart"
            >+</button>
          )}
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
          <Link to="/" className="explore-more-see-all">
            See All ›
          </Link>
        </div>
        <div className="explore-more-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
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
          color: #CC0000;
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
