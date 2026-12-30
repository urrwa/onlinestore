import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import ProductPhoto from './ProductPhoto';

// Fresh Food
const products = [
  { id: 'ff1', name: 'Chicken Mince (Qeema) Per 250GM', price: 270, imageURL: '/products/12620195-0-M.webp' },
  { id: 'ff2', name: 'Mutton Mince (Qeema) Per 250GM', price: 813, imageURL: '/products/12620063-0-M.webp' },
  { id: 'ff3', name: 'Mutton Mix Per 250GM', price: 813, imageURL: '/products/12621010-0-M.webp' },
  { id: 'ff4', name: 'Red Snapper Fish Piece (2-4 Kg Approx)', price: 1599, imageURL: '/products/12624598-0-M.webp' },
  { id: 'ff5', name: 'Queen Fish Per KG', price: 749, imageURL: '/products/12630965-0-M.webp' },
  { id: 'ff6', name: 'Oranges (Fruiter) Per 250GM', price: 42, imageURL: '/products/1701951396755.webp' },
];
const sideImage = '/banners/side-fresh-food.webp';
const sectionTitle = 'Fresh Food';
const seeMoreLink = '/category/food-grocery';

export default function ProductSection() {
  return <BigSection title={sectionTitle} sideImage={sideImage} seeMoreLink={seeMoreLink} products={products} />;
}

export function BigSection({ title, sideImage, seeMoreLink, products }) {
  return (
    <div className="big-section">
      <div className="big-section-grid">
        <Link to={seeMoreLink} className="big-section-banner">
          <img src={sideImage} alt={title} className="big-section-banner-img" loading="lazy" />
        </Link>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <Link to={seeMoreLink} className="big-section-see-more">
        See More {title} ›
      </Link>
    </div>
  );
}

export function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="store-product-card">
      {/* Left: info */}
      <div className="store-product-info">
        <p className="store-product-name">{product.name}</p>
        {product.weight && <span className="store-product-weight">{product.weight}</span>}
        <div className="store-product-pricing">
          <span className="store-product-price">PKR {product.price.toLocaleString()}</span>
        </div>
        <div className="store-product-actions">
          {qty > 0 ? (
            <>
              <button className="store-qty-btn" onClick={() => removeFromCart(product.id)} aria-label="Decrease">−</button>
              <span className="store-qty-count">{qty}</span>
              <button className="store-qty-btn store-qty-plus" onClick={() => addToCart(product)} aria-label="Increase">+</button>
            </>
          ) : (
            <button className="store-add-btn" onClick={() => addToCart(product)} aria-label="Add to cart">+</button>
          )}
        </div>
      </div>

      {/* Right: image */}
      <div className="store-product-img-wrap">
        <ProductPhoto src={product.imageURL || product.image} alt={product.name} className="store-product-img" />
      </div>
    </div>
  );
}
