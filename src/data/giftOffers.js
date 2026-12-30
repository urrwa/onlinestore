import { listProducts } from './listProducts';

// Every product that comes with a free gift, collected from listProducts.js.
// To add an offer, give the product a `freeGift` there; to end one, remove it.
// Ids match CategoryPage, so an offer is the same cart item wherever it's added.
export const giftOffers = Object.values(listProducts)
  .flatMap((subcategories) => Object.values(subcategories))
  .flatMap((companies) => Object.values(companies))
  .flat()
  .filter((p) => p.freeGift && !p.hidden)
  .map((p) => ({
    id: `list-${p.id}`,
    name: p.name,
    price: p.price,
    weight: p.size || null,
    image: p.image,
    freeGift: p.freeGift,
  }));
