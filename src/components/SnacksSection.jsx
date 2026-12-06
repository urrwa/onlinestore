import { useState } from 'react';

const products = [
  { name: 'Peek Freans Sooper Snack Pack', price: 'Rs. 320', imageURL: 'https://prodimages.metro-online.pk/Products/324227.webp' },
  { name: 'Peek Freans Choco Lava Munch Pack', price: 'Rs. 398', imageURL: 'https://prodimages.metro-online.pk/Products/324201.webp' },
  { name: 'Peek Freans Sooper Ticky Pack', price: 'Rs. 354', imageURL: 'https://prodimages.metro-online.pk/Products/336708.jpg' },
  { name: 'Hilal Wispy Twin Chocolate Box', price: 'Rs. 236', imageURL: 'https://prodimages.metro-online.pk/Products/339516.webp' },
  { name: 'Hilal Wispy Twin Strawberry Box', price: 'Rs. 236', imageURL: 'https://prodimages.metro-online.pk/Products/339515.webp' },
  { name: 'Wah Moong Dal 200GM', price: 'Rs. 247', imageURL: 'https://prodimages.metro-online.pk/Products/1690903408045.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/f908dde2-7eaf-4279-aa66-98b4375b3fcd.jpeg';
const seeMoreLink = '/category/grocery/snacks';

export default function SnacksSection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Snacks" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Snacks</h2>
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
