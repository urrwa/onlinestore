import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

// Fresh Food — from Metro API (store=10)
const products = [
  { id: 'ff1', name: 'Chicken Mince (Qeema) Per 250GM', price: 287, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620195-0-M.jpg' },
  { id: 'ff2', name: 'Mutton Mince (Qeema) Per 250GM', price: 750, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620063-0-M.jpg' },
  { id: 'ff3', name: 'Mutton Mix Per 250GM', price: 675, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621010-0-M.jpg' },
  { id: 'ff4', name: 'Red Snapper Fish Piece (2-4 Kg Approx)', price: 1649, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624598-0-M.jpg' },
  { id: 'ff5', name: 'Queen Fish Per KG', price: 949, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12630965-0-M.jpg' },
  { id: 'ff6', name: 'Oranges (Fruiter) Per KG', price: 30, imageURL: 'https://prodimages.metro-online.pk/Products/1701951396755.jpg' },
];
const sideImage = 'https://v2.metro-online.pk/CMS/a6be8b0b-125d-4493-a332-4959bfc101a9.webp';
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
  const discount = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="metro-product-card">
      {/* Left: info */}
      <div className="metro-product-info">
        <p className="metro-product-name">{product.name}</p>
        {product.weight && <span className="metro-product-weight">{product.weight}</span>}
        <div className="metro-product-pricing">
          <span className="metro-product-price">PKR {product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="metro-product-original">PKR {product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        {product.stock && (
          <p className={`metro-product-stock${product.stock.toLowerCase().includes('out') ? ' out-of-stock' : ''}`}>
            {product.stock.toLowerCase().includes('out') ? '✕ Out of Stock' : `✓ ${product.stock}`}
          </p>
        )}
        <div className="metro-product-actions">
          {qty > 0 ? (
            <>
              <button className="metro-qty-btn" onClick={() => removeFromCart(product.id)} aria-label="Decrease">−</button>
              <span className="metro-qty-count">{qty}</span>
              <button className="metro-qty-btn metro-qty-plus" onClick={() => addToCart(product)} aria-label="Increase">+</button>
            </>
          ) : (
            <button className="metro-add-btn" onClick={() => addToCart(product)} aria-label="Add to cart">+</button>
          )}
        </div>
      </div>

      {/* Right: image with optional discount badge */}
      <div className="metro-product-img-wrap">
        {discount && <span className="metro-discount-badge">-{discount}%</span>}
        <img src={product.imageURL || product.image} alt={product.name} className="metro-product-img" loading="lazy" />
      </div>
    </div>
  );
}
