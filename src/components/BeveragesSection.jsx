import { useState } from 'react';

const products = [
  { name: 'Sprite Can 250ml', price: 'Rs. 99', imageURL: 'https://prodimages.metro-online.pk/Products/1711519012118.jpg' },
  { name: 'Fanta Can 250ml', price: 'Rs. 99', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620874-0-M.jpg' },
  { name: 'Coca Cola Can 250 ML', price: 'Rs. 99', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635520-0-M.jpg' },
  { name: 'Shezan Mango 250ML x 24', price: 'Rs. 979', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620540-0-M.jpg' },
  { name: 'Regal Siprus Mango Nectar', price: 'Rs. 455', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12639972-0-M.jpg' },
  { name: 'Regal Siprus Pomegranate Nectar', price: 'Rs. 455', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12633161-0-M.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/9580c189-6b40-4b05-8ca1-7f91e6e00463.jpeg';
const seeMoreLink = '/category/beverages';

export default function BeveragesSection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Beverages" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Beverages</h2>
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
