import { useState } from 'react';

const products = [
  { name: 'LIPTON BLACK TEA LEAF 430G', price: 'Rs. 1,050', imageURL: 'https://prodimages.metro-online.pk/Products/1752220509792.jpg' },
  { name: 'Islamabad Tea Leaf Blend 900GM', price: 'Rs. 1,819', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090356274.jpg?v=1781090356777' },
  { name: 'Vital Tea Leaves 900GM', price: 'Rs. 1,819', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12627514-0-M.jpg' },
  { name: 'Islamabad Tea Leaf Blend 430GM', price: 'Rs. 934', imageURL: 'https://prodimages.metro-online.pk/Misc/1781090844257.jpg?v=1781090844751' },
  { name: 'Lipton Black Tea Leaf', price: 'Rs. 1,999', imageURL: 'https://prodimages.metro-online.pk/Products/1692957387188.jpg' },
  { name: 'Supreme Black Tea Leaf 900GM CP', price: 'Rs. 1,850', imageURL: 'https://prodimages.metro-online.pk/Products/1752220629406.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/f320b58d-1b1e-41b9-8d63-09525783a5f0.jpeg';
const seeMoreLink = '/category/grocery/tea-and-coffee';

export default function TeaCoffeeSection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Tea and Coffee" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Tea and Coffee</h2>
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
