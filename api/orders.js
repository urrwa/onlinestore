// POST /api/orders: a shopper places an order.
// Gives the order its number, takes names and prices from the store's own
// product list, emails the store (and the customer, if they gave an email),
// and returns the order so the confirmation page can show it.
import { findProduct } from './_lib/catalog.js';
import { mailSettings, sendMail, storeEmail, customerEmail } from './_lib/mail.js';

const DELIVERY_FEE = 150;
const FREE_DELIVERY_THRESHOLD = 2500;

const clean = (v, max) => String(v ?? '').trim().replace(/\s+/g, ' ').slice(0, max);

// ISM-YYMMDD-NNNNN, using the date in Pakistan, e.g. ISM-261221-48273.
function newOrderId(now) {
  const d = new Date(now.getTime() + 5 * 60 * 60 * 1000); // PKT is UTC+5 all year
  const date = d.toISOString().slice(2, 10).replace(/-/g, '');
  const n = Math.floor(10000 + Math.random() * 90000);
  return `ISM-${date}-${n}`;
}

function fail(res, status, error, extra = {}) {
  res.status(status).json({ error, ...extra });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(res, 405, 'Method not allowed');
  }

  const settings = mailSettings();
  if (!settings) {
    // Email isn't set up in Vercel yet. The site falls back to saving the
    // order only in the shopper's browser, as it did before.
    return fail(res, 503, 'Order email is not set up yet', { code: 'not_configured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body || typeof body !== 'object') return fail(res, 400, 'Invalid request');

  const customer = {
    fullName: clean(body.customer?.fullName, 100),
    phone: clean(body.customer?.phone, 20),
    email: clean(body.customer?.email, 120).toLowerCase(),
    address: clean(body.customer?.address, 300),
    city: clean(body.customer?.city, 60),
  };
  if (
    !customer.fullName ||
    !/^0?3\d{9}$/.test(customer.phone.replace(/[\s-]/g, '')) ||
    customer.address.length < 10 ||
    !customer.city
  ) {
    return fail(res, 400, 'Please check your name, phone number and address');
  }
  if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    return fail(res, 400, 'Please check your email address');
  }

  // Merge duplicate lines, check quantities, and take each product's name and
  // price from the store's list rather than from the browser.
  const wanted = new Map();
  for (const it of Array.isArray(body.items) ? body.items : []) {
    const qty = Math.floor(Number(it?.qty));
    if (!it?.id || !(qty > 0) || qty > 99) return fail(res, 400, 'Invalid cart item');
    wanted.set(String(it.id), (wanted.get(String(it.id)) || 0) + qty);
  }
  if (!wanted.size) return fail(res, 400, 'Your cart is empty');
  if (wanted.size > 100) return fail(res, 400, 'Too many different items in one order');

  const items = [];
  for (const [id, qty] of wanted) {
    const p = findProduct(id);
    if (!p) return fail(res, 409, 'Some items in your cart are no longer sold. Please remove them and try again.', { unknownId: id });
    items.push({ id, name: p.name, price: p.price, qty });
  }

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const now = new Date();
  const order = {
    id: newOrderId(now),
    placedAt: now.toISOString(),
    status: 'Order Placed',
    customer,
    items,
    paymentMethod: 'cod', // the only payment method the site offers today
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  };

  // The store alert must go out, or the store would never hear of the order.
  try {
    await sendMail(settings, storeEmail(order, settings));
  } catch (e) {
    console.error('Store order email failed', order.id, e?.message);
    return fail(res, 502, 'We could not place your order right now. Please try again, or call us to order.');
  }

  // The customer's copy is a nice extra: if it fails, the order still stands.
  let customerEmailSent = false;
  if (customer.email) {
    try {
      await sendMail(settings, customerEmail(order, settings));
      customerEmailSent = true;
    } catch (e) {
      console.error('Customer confirmation email failed', order.id, e?.message);
    }
  }

  res.status(201).json({ order, customerEmailSent });
}
