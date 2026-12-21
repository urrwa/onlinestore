import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

const products = [
  { id: 'exp1', name: 'Peek Freans Rio Strawberry And Vanilla Ticky Pack', price: 236, imageURL: '/products/12621709-0-M.webp' },
  { id: 'exp2', name: 'Nexton Baby Jelly Mild Fragranced', price: 495, imageURL: '/products/333253.webp' },
  { id: 'exp3', name: 'Ok Methi Khushak 50GM', price: 39, imageURL: '/products/12620793-0-M.webp' },
  { id: 'exp4', name: 'Goodcare Nat Diaper Jumbo Medium', price: 2250, originalPrice: 2595, imageURL: '/products/1713432707995.webp' },
  { id: 'exp5', name: 'Dasani Water 1.5L', price: 450, imageURL: '/products/12625463-0-M.webp' },
  { id: 'exp6', name: 'Falak Easy Cook Sella Rice 25 Kg', price: 10465, imageURL: '/products/12639603-0-M.webp' },
  { id: 'exp7', name: 'Nexton Baby Powder', price: 520, imageURL: '/products/325778.webp' },
  { id: 'exp8', name: 'Peek Freans Lemon Sandwich', price: 393, imageURL: '/products/1724317402624.webp' },
  { id: 'exp9', name: 'Dalda Cooking Oil 5LTR', price: 3170, imageURL: '/products/12621419-0-M.webp' },
  { id: 'exp10', name: 'Garnier Hair Color 7.1 Ash Blond', price: 895, imageURL: '/products/12622892-0-M.webp' },
  { id: 'exp11', name: 'Tresemme Bond Plex & Repair Shampoo 360Ml', price: 875, imageURL: '/products/1733989771666.webp' },
  { id: 'exp12', name: 'Cerelac Nature Pomegranate', price: 1245, imageURL: '/products/312877.webp' },
  { id: 'exp13', name: 'Nana Smarty Diapers Megapack X-large', price: 2400, imageURL: '/products/product7.webp' },
  { id: 'exp14', name: 'National Chilli Garlic 500 GM', price: 239, imageURL: '/products/12621084-0-M.webp' },
  { id: 'exp15', name: 'Capri Soap White 120GM', price: 150, imageURL: '/products/12621655-0-M.webp' },
  { id: 'exp16', name: "L'Oreal Color Protect Conditioner", price: 465, imageURL: '/products/12627619-0-M.webp' },
  { id: 'exp17', name: 'Nexton Lotion White', price: 463, imageURL: '/products/327925.webp' },
  { id: 'exp18', name: 'Sensodyne Complete Protection', price: 553, originalPrice: 595, imageURL: '/products/pk_pim_331736001001_01.webp' },
  { id: 'exp19', name: 'Brite Max Power Detergent Powder', price: 570, originalPrice: 595, imageURL: '/products/1704709253773.webp' },
  { id: 'exp20', name: 'Wah Potato Sticks Black Pepper', price: 247, imageURL: '/products/1752485555966.webp' },
];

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
