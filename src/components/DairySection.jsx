import { useState } from 'react';

const products = [
  { name: 'Fine Life UHT Milk 1L', price: 'Rs. 308', imageURL: 'https://prodimages.metro-online.pk/Products/1745402441148.jpg' },
  { name: 'Fine Life UHT Milk Pack', price: 'Rs. 3,699', imageURL: 'https://prodimages.metro-online.pk/Misc/1780646139430.jpg?v=1780646139962' },
  { name: 'MILKFIELDS UHT MILK 1L', price: 'Rs. 336', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639223-0-M.jpg' },
  { name: "Adam's Plain Yogurt", price: 'Rs. 250', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620955-0-M.jpg' },
  { name: 'Haleeb Cream', price: 'Rs. 220', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621241-0-M.jpg' },
  { name: 'Adam Cheddar Slices', price: 'Rs. 655', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12622529-0-M.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/f8f63bd7-398a-4922-be57-ec1d4d063d50.jpeg';
const seeMoreLink = '/category/dairy';

export default function DairySection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Dairy" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Dairy</h2>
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
