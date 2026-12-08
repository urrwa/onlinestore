import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

const products = [
  { id: 'exp1', name: 'Peek Freans Rio Strawberry And Vanilla Ticky Pack', price: 236, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621709-0-M.jpg' },
  { id: 'exp2', name: 'Nexton Baby Jelly Mild Fragranced', price: 615, imageURL: 'https://prodimages.metro-online.pk/Products/333253.webp' },
  { id: 'exp3', name: 'Ok Methi Khushak 50GM', price: 39, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620793-0-M.jpg' },
  { id: 'exp4', name: 'Goodcare Nat Diaper Jumbo Medium', price: 2650, imageURL: 'https://prodimages.metro-online.pk/Products/1713432707995.jpg' },
  { id: 'exp5', name: 'Dasani Water 1.5L', price: 549, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12625463-0-M.jpg' },
  { id: 'exp6', name: 'Falak Easy Cook Sella Rice 25 Kg', price: 10465, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639603-0-M.jpg' },
  { id: 'exp7', name: 'Nexton Baby Powder', price: 520, imageURL: 'https://prodimages.metro-online.pk/Products/325778.webp' },
  { id: 'exp8', name: 'Peek Freans Lemon Sandwich', price: 393, imageURL: 'https://prodimages.metro-online.pk/Products/1724317402624.jpg' },
  { id: 'exp9', name: 'Dalda Cooking Oil 5LTR', price: 3130, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621419-0-M.jpg' },
  { id: 'exp10', name: 'Garnier Hair Color 7.1 Ash Blond', price: 1080, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622892-0-M.jpg' },
  { id: 'exp11', name: 'Tresemme Bond Plex & Repair Shampoo 360Ml', price: 980, imageURL: 'https://prodimages.metro-online.pk/Products/1733989771666.jpg' },
  { id: 'exp12', name: 'Cerelac Nature Pomegranate', price: 1280, imageURL: 'https://prodimages.metro-online.pk/Products/312877.jpg' },
  { id: 'exp13', name: 'Nana Smarty Diapers Megapack X-large', price: 2400, imageURL: 'https://prodimages.metro-online.pk/Products/product7.webp' },
  { id: 'exp14', name: 'National Chilli Garlic 500 GM', price: 239, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621084-0-M.jpg' },
  { id: 'exp15', name: 'Capri Soap White 120GM', price: 145, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621655-0-M.jpg' },
  { id: 'exp16', name: "L'Oreal Color Protect Conditioner", price: 540, imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627619-0-M.jpg' },
  { id: 'exp17', name: 'Nexton Lotion White', price: 463, imageURL: 'https://prodimages.metro-online.pk/Products/327925.jpg' },
  { id: 'exp18', name: 'Sensodyne Complete Protection', price: 535, imageURL: 'https://cdn.metro-group.com/pk/pk_pim_331736001001_01.png' },
  { id: 'exp19', name: 'Brite Max Power Detergent Powder', price: 608, imageURL: 'https://prodimages.metro-online.pk/Products/1704709253773.jpg' },
  { id: 'exp20', name: 'Wah Potato Sticks Black Pepper', price: 247, imageURL: 'https://prodimages.metro-online.pk/Products/1752485555966.jpg' },
];

function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="metro-product-card">
      <div className="metro-product-img-wrap">
        <img src={product.imageURL} alt={product.name} className="metro-product-img" loading="lazy" />
      </div>
      <div className="metro-product-info">
        <p className="metro-product-name">{product.name}</p>
        <div className="metro-product-pricing">
          <span className="metro-product-price">Rs. {product.price.toLocaleString()}</span>
        </div>
        <div className="metro-product-actions">
          {qty > 0 ? (
            <>
              <button className="metro-qty-btn" onClick={() => removeFromCart(product.id)} aria-label="Decrease">−</button>
              <span style={{ padding: '0 8px', fontWeight: 600, color: '#CC0000', fontSize: 14 }}>{qty}</span>
              <button className="metro-qty-btn" onClick={() => addToCart(product)} aria-label="Increase">+</button>
            </>
          ) : (
            <button
              className="metro-add-btn"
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
