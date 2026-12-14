import { createContext, useContext, useState, useCallback } from 'react';

const InventoryContext = createContext(null);
const STORAGE_KEY = 'ism_inventory_v1';

// Every product gets a believable, STABLE starting stock level derived from
// its id — so the same product always starts with the same stock, but we
// don't have to hand-author a number for every one of the ~400 products.
function baseStock(id) {
  const key = String(id);
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return 6 + (hash % 35); // 6–40 units on hand
}

function loadOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function InventoryProvider({ children }) {
  const [overrides, setOverrides] = useState(loadOverrides);

  const getStock = useCallback(
    (id) => (overrides[id] !== undefined ? overrides[id] : baseStock(id)),
    [overrides]
  );

  // Call once an order is actually placed — permanently reduces stock for
  // every item in it (never goes below 0).
  const decrementStock = useCallback((items) => {
    setOverrides((prev) => {
      const next = { ...prev };
      items.forEach(({ id, qty }) => {
        const current = next[id] !== undefined ? next[id] : baseStock(id);
        next[id] = Math.max(0, current - qty);
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore storage errors */
      }
      return next;
    });
  }, []);

  return (
    <InventoryContext.Provider value={{ getStock, decrementStock }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  return useContext(InventoryContext);
}
