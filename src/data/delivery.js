// Delivery charges by city. The shop delivers all over Pakistan. A city that is
// not listed here has no fixed charge: checkout says the shop will confirm it
// by phone. To add a city, add a row (name in lowercase), e.g.
//   lahore: { fee: 300 },
//   multan: { fee: 350, freeFrom: 10000, days: 3 },
// `freeFrom` (order value for free delivery) and `days` are optional.
const deliveryCharges = {
  faisalabad: { fee: 150, freeFrom: 2500, days: 2 },
};

const spellings = { fsd: 'faisalabad', faislabad: 'faisalabad', 'faisal abad': 'faisalabad', lhr: 'lahore', khi: 'karachi', isb: 'islamabad', rwp: 'rawalpindi' };

// Suggestions for the checkout city box; any other city can be typed.
export const citySuggestions = [
  'Faisalabad', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Multan', 'Gujranwala', 'Sialkot',
  'Sargodha', 'Bahawalpur', 'Sahiwal', 'Jhang', 'Gujrat', 'Sheikhupura', 'Rahim Yar Khan',
  'Dera Ghazi Khan', 'Hyderabad', 'Sukkur', 'Peshawar', 'Abbottabad', 'Mardan', 'Quetta',
];

const chargeFor = (city) => {
  const name = city.trim().toLowerCase().replace(/\s+/g, ' ');
  return deliveryCharges[spellings[name] || name] || null;
};

// { fee, freeFrom, days }; fee is null when the shop still has to confirm it.
export const getDelivery = (city, subtotal) => {
  const charge = chargeFor(city);
  if (!charge) return { fee: null, freeFrom: null, days: null };
  const { fee, freeFrom = null, days = null } = charge;
  return { fee: freeFrom !== null && subtotal >= freeFrom ? 0 : fee, freeFrom, days };
};
