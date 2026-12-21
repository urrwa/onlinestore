// Sends the order emails. All settings come from environment variables in
// Vercel (Project → Settings → Environment Variables), so changing the store
// inbox or moving to another email provider later needs no code change.
//
//   SMTP_USER       the email account that sends, e.g. imransuperstore4@gmail.com
//   SMTP_PASS       its password; for Gmail, a 16-letter "app password"
//   ORDER_EMAIL_TO  where new-order alerts go (defaults to SMTP_USER)
//   SMTP_HOST       optional, defaults to smtp.gmail.com
//   SMTP_PORT       optional, defaults to 465
//   STORE_NAME      optional, defaults to "Imran Super Mart"
import nodemailer from 'nodemailer';

let transporter = null;

export function mailSettings() {
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').replace(/\s+/g, ''); // Gmail shows app passwords with spaces
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT) || 465;
  return {
    host: (process.env.SMTP_HOST || 'smtp.gmail.com').trim(),
    port,
    secure: port === 465,
    user,
    pass,
    to: (process.env.ORDER_EMAIL_TO || user).trim(),
    storeName: (process.env.STORE_NAME || 'Imran Super Mart').trim(),
  };
}

export async function sendMail(settings, message) {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.secure,
      auth: { user: settings.user, pass: settings.pass },
    });
  }
  return transporter.sendMail({ from: `"${settings.storeName}" <${settings.user}>`, ...message });
}

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pkr = (n) => `PKR ${Number(n).toLocaleString('en-US')}`;
const paymentLabel = (m) => (m === 'cod' ? 'Cash on Delivery' : m);
const placedAtLabel = (iso) =>
  new Date(iso).toLocaleString('en-PK', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' });

function itemsTable(order) {
  const rows = order.items
    .map(
      (i) => `<tr>
        <td style="padding:6px 8px;border-bottom:1px solid #eee">${esc(i.name)}</td>
        <td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:center">${i.qty}</td>
        <td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">${pkr(i.price)}</td>
        <td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">${pkr(i.price * i.qty)}</td>
      </tr>`
    )
    .join('');
  return `<table style="border-collapse:collapse;width:100%;font-size:14px">
    <thead><tr style="background:#f6f6f6">
      <th style="padding:6px 8px;text-align:left">Item</th>
      <th style="padding:6px 8px">Qty</th>
      <th style="padding:6px 8px;text-align:right">Price</th>
      <th style="padding:6px 8px;text-align:right">Total</th>
    </tr></thead>
    <tbody>${rows}</tbody>
    <tfoot>
      <tr><td colspan="3" style="padding:6px 8px;text-align:right">Subtotal</td><td style="padding:6px 8px;text-align:right">${pkr(order.subtotal)}</td></tr>
      <tr><td colspan="3" style="padding:6px 8px;text-align:right">Delivery</td><td style="padding:6px 8px;text-align:right">${order.deliveryFee ? pkr(order.deliveryFee) : 'FREE'}</td></tr>
      <tr><td colspan="3" style="padding:6px 8px;text-align:right"><b>Total</b></td><td style="padding:6px 8px;text-align:right"><b>${pkr(order.total)}</b></td></tr>
    </tfoot>
  </table>`;
}

function itemsText(order) {
  return [
    ...order.items.map((i) => `- ${i.name} × ${i.qty} = ${pkr(i.price * i.qty)}`),
    '',
    `Subtotal: ${pkr(order.subtotal)}`,
    `Delivery: ${order.deliveryFee ? pkr(order.deliveryFee) : 'FREE'}`,
    `Total: ${pkr(order.total)}`,
  ].join('\n');
}

// The alert the store receives for every new order.
export function storeEmail(order, settings) {
  const c = order.customer;
  const count = order.items.reduce((s, i) => s + i.qty, 0);
  return {
    to: settings.to,
    replyTo: c.email || undefined,
    subject: `New order ${order.id}: ${pkr(order.total)} from ${c.fullName}`,
    text: [
      `New order ${order.id}`,
      `Placed: ${placedAtLabel(order.placedAt)}`,
      '',
      `Customer: ${c.fullName}`,
      `Phone: ${c.phone}`,
      c.email ? `Email: ${c.email}` : null,
      `Address: ${c.address}, ${c.city}`,
      `Payment: ${paymentLabel(order.paymentMethod)}`,
      '',
      `Items (${count}):`,
      itemsText(order),
    ]
      .filter((l) => l !== null)
      .join('\n'),
    html: `<div style="font-family:Arial,sans-serif;max-width:640px;color:#1a1a1a">
      <h2 style="color:#CC0000;margin:0 0 4px">New order ${esc(order.id)}</h2>
      <p style="margin:0 0 16px;color:#666">Placed ${esc(placedAtLabel(order.placedAt))}</p>
      <table style="font-size:14px;margin-bottom:16px">
        <tr><td style="padding:2px 12px 2px 0;color:#666">Customer</td><td><b>${esc(c.fullName)}</b></td></tr>
        <tr><td style="padding:2px 12px 2px 0;color:#666">Phone</td><td><a href="tel:${esc(c.phone)}">${esc(c.phone)}</a></td></tr>
        ${c.email ? `<tr><td style="padding:2px 12px 2px 0;color:#666">Email</td><td>${esc(c.email)}</td></tr>` : ''}
        <tr><td style="padding:2px 12px 2px 0;color:#666">Address</td><td>${esc(c.address)}, ${esc(c.city)}</td></tr>
        <tr><td style="padding:2px 12px 2px 0;color:#666">Payment</td><td>${esc(paymentLabel(order.paymentMethod))}</td></tr>
      </table>
      <h3 style="margin:0 0 8px">Items (${count})</h3>
      ${itemsTable(order)}
    </div>`,
  };
}

// The confirmation the customer receives, if they gave an email address.
export function customerEmail(order, settings) {
  const c = order.customer;
  const first = c.fullName.split(' ')[0];
  return {
    to: c.email,
    replyTo: settings.to,
    subject: `Your ${settings.storeName} order ${order.id} is confirmed`,
    text: [
      `Hi ${first},`,
      '',
      `Thank you for your order! Your order number is ${order.id}.`,
      `We'll deliver to: ${c.address}, ${c.city}.`,
      `Payment: ${paymentLabel(order.paymentMethod)}`,
      '',
      itemsText(order),
      '',
      `Questions? Just reply to this email.`,
      settings.storeName,
    ].join('\n'),
    html: `<div style="font-family:Arial,sans-serif;max-width:640px;color:#1a1a1a">
      <h2 style="color:#CC0000;margin:0 0 8px">Thank you for your order, ${esc(first)}!</h2>
      <p style="margin:0 0 4px">Your order number is <b>${esc(order.id)}</b>.</p>
      <p style="margin:0 0 4px">We'll deliver to: ${esc(c.address)}, ${esc(c.city)}</p>
      <p style="margin:0 0 16px">Payment: ${esc(paymentLabel(order.paymentMethod))}</p>
      ${itemsTable(order)}
      <p style="margin:16px 0 0;color:#666">Questions? Just reply to this email.<br>${esc(settings.storeName)}</p>
    </div>`,
  };
}
