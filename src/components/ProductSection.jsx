import { useState } from 'react';

const products = [
  { name: 'Chicken Mince (qeema)', price: 'Rs. 287', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620195-0-M.jpg' },
  { name: 'Mutton Mince (qeema)', price: 'Rs. 750', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620063-0-M.jpg' },
  { name: 'Mutton Mix', price: 'Rs. 675', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621010-0-M.jpg' },
  { name: 'Red Snapper Fish Piece', price: 'Rs. 1,649', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624598-0-M.jpg' },
  { name: 'Queen Fish', price: 'Rs. 949', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12630965-0-M.jpg' },
  { name: 'Oranges (fruiter)', price: 'Rs. 30', imageURL: 'https://prodimages.metro-online.pk/Products/1701951396755.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/a6be8b0b-125d-4493-a332-4959bfc101a9.webp';
const seeMoreLink = '/category/fresh-food';

export default function ProductSection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Fresh Food" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Fresh Food</h2>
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
