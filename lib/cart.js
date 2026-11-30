// Shopping cart (lives in the customer's browser, localStorage). Prices are always re-checked on the server.
import { useSyncExternalStore } from "react";
import { getProduct } from "./products";
import { MAX_QTY } from "./config";

const KEY = "swan-cart-v1";
const EMPTY = [];
let items = EMPTY;
let loaded = false;
let toast = null; // { id, t } last added product (for the "Added to cart" message)
const subs = new Set();
const notify = () => subs.forEach((f) => f());

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(a)) items = a.filter((i) => i && getProduct(i.id) && i.qty >= 1).map((i) => ({ id: i.id, qty: Math.min(MAX_QTY, i.qty | 0) }));
  } catch {}
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    loaded = false; items = EMPTY; load(); notify();
  });
}
function save(next) {
  items = next.length ? next : EMPTY;
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  notify();
}

export function addToCart(id, qty = 1) {
  load();
  if (!getProduct(id)) return;
  const has = items.find((i) => i.id === id);
  save(has ? items.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i)) : [...items, { id, qty: Math.min(MAX_QTY, qty) }]);
  toast = { id, t: Date.now() };
  notify();
}
export function setQty(id, qty) {
  load();
  if (qty < 1) return removeFromCart(id);
  save(items.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, qty) } : i)));
}
export function removeFromCart(id) { load(); save(items.filter((i) => i.id !== id)); }
export function clearCart() { load(); save([]); }

const subscribe = (f) => { load(); subs.add(f); return () => subs.delete(f); };
const getSnap = () => { load(); return items; };
export const useCartItems = () => useSyncExternalStore(subscribe, getSnap, () => EMPTY);
export const useCartToast = () => useSyncExternalStore(subscribe, () => toast, () => null);
export const dismissToast = () => { toast = null; notify(); };

// items -> lines with product details + totals
export function cartLines(list) {
  const lines = list.map((i) => ({ ...i, p: getProduct(i.id) })).filter((l) => l.p);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
  return { lines, count, subtotal };
}
