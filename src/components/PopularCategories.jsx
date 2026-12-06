export default function PopularCategories() {
  const categories = [
    {
      name: 'Milk',
      href: 'https://www.metro-online.pk/category/dairy/milk',
      img: 'https://v2.metro-online.pk/CMS/dbc3e219-7caa-4228-9d6b-9a63961467ab.jpeg',
    },
    {
      name: 'Bakery',
      href: 'https://www.metro-online.pk/category/bakery/breads-and-buns',
      img: 'https://v2.metro-online.pk/CMS/82fb0d7c-deca-4182-a362-d5178eccc186.jpeg',
    },
    {
      name: 'Hair Care',
      href: 'https://www.metro-online.pk/category/health-and-beauty/hair-care',
      img: 'https://v2.metro-online.pk/CMS/0f5fc4d2-1c5c-4a59-a14b-a65d25764ca4.jpeg',
    },
    {
      name: 'Frozen Snacks',
      href: 'https://www.metro-online.pk/category/frozen-food/frozen-ready-to-cook',
      img: 'https://v2.metro-online.pk/CMS/65bc79e9-c821-4f48-b135-864feeb07593.jpeg',
    },
    {
      name: 'Noodles and Pasta',
      href: 'https://www.metro-online.pk/category/grocery/packaged-food',
      img: 'https://v2.metro-online.pk/CMS/4987af13-11f1-45e5-af9b-b1d7abd91d59.jpeg',
    },
    {
      name: 'Oil and Ghee',
      href: 'https://www.metro-online.pk/category/cooking-essentials/commodities/oil-and-ghee',
      img: 'https://v2.metro-online.pk/CMS/ddabf77d-cb4b-4da3-9362-269c5842e000.jpeg',
    },
  ];

  return (
    <>
      <div className="pop-cats">
        <h2 className="pop-cats-title">POPULAR CATEGORIES</h2>
        <div className="pop-cats-row">
          {categories.map((cat) => (
            <a key={cat.name} href={cat.href} className="pop-cat-item">
              <div className="pop-cat-img-wrap">
                <img src={cat.img} alt={cat.name} className="pop-cat-img" />
              </div>
              <span className="pop-cat-name">{cat.name}</span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .pop-cats {
          background: #fff;
          padding: 10px 16px 12px;
          border-top: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
        }
        .pop-cats-title {
          font-size: 15px;
          font-weight: 800;
          color: #0057B8;
          text-align: center;
          margin: 0 0 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .pop-cats-row {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
          justify-content: center;
        }
        .pop-cats-row::-webkit-scrollbar { display: none; }
        .pop-cat-item {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-decoration: none;
          gap: 5px;
          width: 90px;
        }
        .pop-cat-img-wrap {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid #e8e8e8;
          transition: border-color 0.15s;
        }
        .pop-cat-item:hover .pop-cat-img-wrap { border-color: #0057B8; }
        .pop-cat-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .pop-cat-name {
          font-size: 10px;
          font-weight: 700;
          text-align: center;
          color: #333;
          text-transform: uppercase;
          line-height: 1.2;
          letter-spacing: 0.3px;
        }
        @media (max-width: 600px) {
          .pop-cats-row { justify-content: flex-start; }
        }
      `}</style>
    </>
  );
}
