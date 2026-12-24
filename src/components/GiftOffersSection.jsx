import { Link } from 'react-router-dom';
import { giftOffers } from '../data/giftOffers';
import GiftOfferCard from './GiftOfferCard';

export default function GiftOffersSection() {
  if (!giftOffers.length) return null;

  return (
    <section className="gift-section">
      <div className="gift-inner">
        <div className="gift-head">
          <div>
            <h2 className="gift-title">Free gift inside</h2>
            <p className="gift-sub">Buy the pack, keep the gift.</p>
          </div>
          <Link to="/category/free-gifts" className="gift-all">See all free gifts ›</Link>
        </div>
        <div className="gift-grid">
          {giftOffers.slice(0, 4).map((offer) => (
            <GiftOfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    </section>
  );
}
