import { useState } from 'react';

const products = [
  { name: 'Panda Fries Straight Cut', price: 'Rs. 599', imageURL: 'https://prodimages.metro-online.pk/Products/1705316160076.jpg' },
  { name: 'Monsalwa Aloo Samosa', price: 'Rs. 425', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12628366-0-M.jpg' },
  { name: 'Menu Chicken Fries', price: 'Rs. 945', imageURL: 'https://prodimages.metro-online.pk/Products/1739877608030.jpg' },
  { name: 'Sabroso Saver Tikka Topping', price: 'Rs. 1,120', imageURL: 'https://prodimages.metro-online.pk/Products/308327.png' },
  { name: 'Sufi Plain Paratha 20 Pcs', price: 'Rs. 795', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12640464-0-M.jpg' },
  { name: 'Mon Salwa Paratha Lachydar', price: 'Rs. 599', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624548-0-M.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/a5080d0c-8fa7-47af-a054-094ec203c7cb.jpeg';
const seeMoreLink = '/category/frozen-food';

export default function FrozenFoodSection() {
  return (
    <section className="ps-wrapper">
      <div className="ps-inner">
        <a href={`https://www.metro-online.pk${seeMoreLink}`} className="ps-side-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt="Frozen Food" className="ps-side-img" />
        </a>
        <div style={{ flex: 1 }}>
          <div className="ps-section-header">
            <h2 className="ps-section-title">Frozen Food</h2>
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
