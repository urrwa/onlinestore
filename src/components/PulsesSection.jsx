import { useState } from 'react';

const products = [
  { name: 'Ok Red Lobia Whole', price: 'Rs. 198', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12632953-0-M.jpg' },
  { name: 'Ok Daal Mong Washed Whole', price: 'Rs. 295', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg' },
  { name: 'Metro Chef Kainat Sella Rice 5KG', price: 'Rs. 1,749', imageURL: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg' },
  { name: 'Ok Lobia Red Whole', price: 'Rs. 399', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641355-0-M.jpg' },
  { name: 'Ok White Chana Big Whole', price: 'Rs. 285', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12642739-0-M.jpg' },
  { name: 'Ok Daal Chana Whole', price: 'Rs. 289', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/acc1f3f2-4490-4959-8080-13297f946dff.jpeg';
const seeMoreLink = '/category/cooking-essentials/commodities';

export default function PulsesSection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Commodities" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Commodities</h2>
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
