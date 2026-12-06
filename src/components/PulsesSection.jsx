import ProductCard from './ProductCard';

const pulsesProducts = [
  {
    id: 1,
    name: 'Ok Red Lobia Whole',
    price: 198,
    href: 'https://www.metro-online.pk/detail/cooking-essentials/commodities/pulses/ok-red-lobia-whole/12632953',
    image: 'https://prodimages.metro-online.pk/products_images_new/12632953-0-M.jpg',
  },
  {
    id: 2,
    name: 'Ok Daal Mong Washed Whole',
    price: 295,
    href: 'https://www.metro-online.pk/detail/cooking-essentials/commodities/pulses/ok-daal-mong-washed-whole/12635872',
    image: 'https://prodimages.metro-online.pk/products_images_new/12635872-0-M.jpg',
  },
  {
    id: 3,
    name: 'Metro Chef Kainat Sella Rice Whole 5KG',
    price: 1749,
    href: 'https://www.metro-online.pk/detail/cooking-essentials/commodities/rice/metro-chef-kainat-sella-rice-whole-5kg',
    image: 'https://prodimages.metro-online.pk/Products/1759917691459.jpg',
  },
  {
    id: 4,
    name: 'Ok Lobia Red Whole 1KG',
    price: 399,
    href: 'https://www.metro-online.pk/detail/cooking-essentials/commodities/pulses/ok-lobia-red-whole-1kg/12641355',
    image: 'https://prodimages.metro-online.pk/products_images_new/12641355-0-M.jpg',
  },
  {
    id: 5,
    name: 'Ok White Chana Big Whole 1KG',
    price: 285,
    href: 'https://www.metro-online.pk/detail/cooking-essentials/commodities/pulses/ok-white-chana-big-whole-1kg/12642739',
    image: 'https://prodimages.metro-online.pk/products_images_new/12642739-0-M.jpg',
  },
  {
    id: 6,
    name: 'Ok Daal Chana Whole 1KG',
    price: 289,
    href: 'https://www.metro-online.pk/detail/cooking-essentials/commodities/pulses/ok-daal-chana-whole-1kg/12641324',
    image: 'https://prodimages.metro-online.pk/products_images_new/12641324-0-M.jpg',
  },
];

export default function PulsesSection() {
  return (
    <>
      <div className="ps-wrapper">
        <div className="ps-inner">
          {/* Side Banner */}
          <a href="https://www.metro-online.pk/category/cooking-essentials/commodities" className="ps-side-banner pulses-banner">
            <img
              src="https://v2.metro-online.pk/CMS/acc1f3f2-4490-4959-8080-13297f946dff.jpeg"
              alt="Flour Rice & Pulses"
              className="ps-side-img"
            />
            <div className="ps-side-overlay pulses-overlay">
              <div className="ps-side-title" style={{ color: '#fff' }}>FLOUR</div>
              <div className="ps-side-title" style={{ color: '#fff' }}>RICE &amp;</div>
              <div className="ps-side-title" style={{ color: '#fff' }}>PULSES</div>
              <div className="ps-side-sub" style={{ color: '#fff' }}>Best Prices</div>
              <button className="ps-side-btn pulses-btn">Buy Now</button>
            </div>
          </a>

          {/* Products Grid */}
          <div className="ps-right">
            <div className="ps-header">
              <h2 className="ps-title">Flour Rice &amp; Pulses</h2>
              <a href="https://www.metro-online.pk/category/cooking-essentials/commodities" className="ps-see-more">See More Commodities ›</a>
            </div>
            <div className="ps-grid">
              {pulsesProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pulses-banner { background: #8B6914; }
        .pulses-overlay { background: linear-gradient(0deg, rgba(80,50,0,0.75) 0%, rgba(0,0,0,0) 100%); }
        .pulses-btn { background: #fff; color: #8B6914; }
      `}</style>
    </>
  );
}
