import { useCart } from '../CartContext';

export default function GiftOfferCard({ offer }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const qty = cart.find((i) => i.id === offer.id)?.qty ?? 0;

  return (
    <article className="gift-card">
      <img src={offer.image} alt={offer.name} className="gift-card-img" loading="lazy" />
      <div className="gift-card-body">
        <h3 className="gift-card-name">{offer.name}</h3>
        {offer.weight && <p className="gift-card-size">{offer.weight}</p>}
        <p className="gift-card-gift">
          <img src="/icons/free-gifts.png" alt="" />
          {offer.freeGift} free with this pack
        </p>
        <div className="gift-card-buy">
          <span className="gift-card-price">PKR {offer.price.toLocaleString()}</span>
          {qty === 0 ? (
            <button className="gift-card-add" onClick={() => addToCart(offer)}>Add to cart</button>
          ) : (
            <div className="gift-card-qty">
              <button onClick={() => removeFromCart(offer.id)} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => addToCart(offer)} aria-label="Increase">+</button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
