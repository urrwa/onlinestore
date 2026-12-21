// Tiny localStorage-backed order history — good enough to let a real
// "place order → confirmation → look it up again" flow work without a backend.

const ORDERS_KEY = 'ism_orders_v1';

// Same format the server uses: ISM-YYMMDD-NNNNN (date in Pakistan time).
// Only used when the order could not be sent to the server.
const generateOrderId = () => {
  const d = new Date(Date.now() + 5 * 60 * 60 * 1000);
  const date = d.toISOString().slice(2, 10).replace(/-/g, '');
  const n = Math.floor(10000 + Math.random() * 90000);
  return `ISM-${date}-${n}`;
};

export function saveOrder(order) {
  const orders = getAllOrders();
  const fullOrder = {
    id: generateOrderId(),
    placedAt: new Date().toISOString(),
    status: 'Order Placed',
    ...order,
  };
  orders.unshift(fullOrder);
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    /* ignore storage errors */
  }
  return fullOrder;
}

export function getAllOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getOrderById(id) {
  return getAllOrders().find((o) => o.id === id) || null;
}
