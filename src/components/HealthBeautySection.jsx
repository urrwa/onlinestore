import { useState } from 'react';

const products = [
  { name: 'Hemani Hydra Fresh Foaming Facewash', price: 'Rs. 619', imageURL: 'https://prodimages.metro-online.pk/Products/330121.webp' },
  { name: 'Hemani Neem Anti Acne Foaming Facewash', price: 'Rs. 619', imageURL: 'https://prodimages.metro-online.pk/Products/330119.webp' },
  { name: 'Ponds Lotion Triple Vitamin 50ML', price: 'Rs. 245', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632491-0-M.jpg' },
  { name: "Pond's Superlight Gel", price: 'Rs. 1,180', imageURL: 'https://prodimages.metro-online.pk/Products/1732173702762.jpg' },
  { name: 'Fine Life Handwash Luxury', price: 'Rs. 499', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622346-0-M.jpg' },
  { name: 'Fine Life Handwash Coconut', price: 'Rs. 499', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12623750-0-M.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/a85c483c-30d4-400a-b4ac-3bf227a59a13.jpeg';
const seeMoreLink = '/category/health-and-beauty';

export default function HealthBeautySection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Health and Beauty" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Health and Beauty</h2>
            <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-see-more" target="_blank" rel="noopener noreferrer">See More &rsaquo;</a>
          </div>
          <div className="ps-grid">
            {products.map((p, i) => (
              <ProductCard key={i} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 1500); };
  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.imageURL} alt={product.name} className="product-img" loading="lazy" />
      </div>
      <div className="product-info">
        <p className="product-name">{product.name}</p>
        <div className="product-footer">
          <span className="product-price">{product.price}</span>
          <button className={`add-btn${added ? ' added' : ''}`} onClick={handleAdd}>{added ? '✓' : '+'}</button>
        </div>
      </div>
    </div>
  );
}
