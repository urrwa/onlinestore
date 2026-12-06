import { useState } from 'react';

// Metro big_section: Fresh Food
// Layout: 3-col grid — col1 = tall side banner image, cols 2-3 = product cards, "See More" link at bottom
const products = [
  { name: 'Chicken Mince (Qeema) Per 250GM', price: 'Rs. 287', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620195-0-M.jpg' },
  { name: 'Mutton Mince (Qeema) Per 250GM', price: 'Rs. 750', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12620063-0-M.jpg' },
  { name: 'Mutton Mix per 250GM', price: 'Rs. 675', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12621010-0-M.jpg' },
  { name: 'Red Snapper Fish Per KG Piece', price: 'Rs. 1,649', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12624598-0-M.jpg' },
  { name: 'Queen Fish per KG', price: 'Rs. 949', imageURL: 'https://prodimages.metro-online.pk/products_images_new/12630965-0-M.jpg' },
  { name: 'Oranges (Fruiter) Per KG', price: 'Rs. 30', imageURL: 'https://prodimages.metro-online.pk/Products/1701951396755.jpg' },
];

const sideImage = 'https://v2.metro-online.pk/CMS/a6be8b0b-125d-4493-a332-4959bfc101a9.webp';
const sectionTitle = 'Fresh Food';
const seeMoreLink = 'https://www.metro-online.pk/category/fresh-food';

export default function ProductSection() {
  return (
    <BigSection
      title={sectionTitle}
      sideImage={sideImage}
      seeMoreLink={seeMoreLink}
      products={products}
    />
  );
}

export function BigSection({ title, sideImage, seeMoreLink, products }) {
  return (
    <div className="big-section">
      <div className="big-section-grid">
        {/* Col 1: tall banner image, spans all product rows */}
        <a href={seeMoreLink} className="big-section-banner" target="_blank" rel="noopener noreferrer">
          <img src={sideImage} alt={title} className="big-section-banner-img" loading="lazy" />
        </a>

        {/* Cols 2-3: product cards */}
        {products.map((p, i) => (
          <ProductCard key={i} product={p} />
        ))}
      </div>

      {/* Full-width "See More" link at bottom — matching Metro's see_more_anchorTag */}
      <a href={seeMoreLink} className="big-section-see-more" target="_blank" rel="noopener noreferrer">
        See More {title} ›
      </a>
    </div>
  );
}

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  const handleAdd = (e) => {
    e.preventDefault();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  return (
    <div className="metro-product-card">
      <div className="metro-product-img-wrap">
        <img src={product.imageURL} alt={product.name} className="metro-product-img" loading="lazy" />
      </div>
      <div className="metro-product-info">
        <p className="metro-product-name">{product.name}</p>
        <div className="metro-product-pricing">
          <span className="metro-product-price">{product.price}</span>
        </div>
        <div className="metro-product-actions">
          <button className="metro-qty-btn" aria-label="Decrease">−</button>
          <button className={`metro-add-btn${added ? ' added' : ''}`} onClick={handleAdd} aria-label="Add to cart">
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}
