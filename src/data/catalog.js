import { siteCategories } from './siteCategories';
import { realProducts } from './realProducts';
import { listProducts } from './listProducts';

// Every product on a category page: the store's own lists first, tagged with
// their company, then the rows of realProducts.js. Rows marked `hidden` are
// not for sale; they stay in the file because ids there depend on position.
export const categoryProducts = (category) =>
  category.subcategories.flatMap((sub) => {
    const listed = Object.entries(listProducts[category.slug]?.[sub.slug] || {}).flatMap(([company, items]) =>
      items.filter((p) => !p.hidden).map((p) => ({
        id: `list-${p.id}`,
        name: p.name,
        price: p.price,
        originalPrice: null,
        weight: p.size || null,
        image: p.image,
        company,
        replaces: p.replaces,
        subcategorySlug: sub.slug,
      }))
    );
    const replaced = new Set(listed.map((p) => p.replaces).filter(Boolean));
    const real = (realProducts[category.slug]?.[sub.slug] || [])
      .map((p, i) => ({
        id: `${category.slug}-${sub.slug}-${i}`,
        name: p.name,
        price: p.price,
        weight: null,
        image: p.image,
        subcategorySlug: sub.slug,
        hidden: p.hidden,
      }))
      .filter((p) => !p.hidden && !replaced.has(p.name));
    return [...listed, ...real];
  });

// A real photo for a subcategory tile: the first product on sale there.
export const subImage = (categorySlug, subSlug) => {
  const real = (realProducts[categorySlug]?.[subSlug] || []).find((p) => !p.hidden);
  if (real) return real.image;
  const listed = Object.values(listProducts[categorySlug]?.[subSlug] || {}).flat().filter((p) => !p.hidden);
  return listed.length ? listed[0].image : null;
};

// Categories worth linking to. One with no products on sale is left out until
// it has some again. Free Gifts has its own page and no subcategories.
export const stockedCategories = siteCategories.filter(
  (c) => !c.subcategories.length || categoryProducts(c).length > 0
);
