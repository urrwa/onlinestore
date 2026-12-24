import { Link } from 'react-router-dom';
import { giftOffers } from '../data/giftOffers';
import GiftOfferCard from '../components/GiftOfferCard';

export default function GiftOffersPage() {
  return (
    <div className="gift-page">
      <div className="gift-inner">
        <nav className="gift-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>Free Gifts</span>
        </nav>
        <h1 className="gift-title">Free Gifts</h1>
        <p className="gift-sub">
          These packs come with a gift. You pay for the product only, and the gift arrives with your order.
        </p>
        {giftOffers.length ? (
          <div className="gift-grid">
            {giftOffers.map((offer) => (
              <GiftOfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        ) : (
          <p className="gift-sub">No free gifts right now. Please check again soon.</p>
        )}
      </div>
    </div>
  );
}
