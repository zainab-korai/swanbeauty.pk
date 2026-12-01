"use client";

import { useState } from "react";
import { Header, Footer, WhatsAppFab, RevealInit, ProductImg } from "./StoreKit";
import OrderForm from "./OrderForm";
import { money } from "./ui";
import { MAX_QTY } from "../lib/config";
import { deliveryFor } from "../lib/products";
import { useCartItems, cartLines, setQty, removeFromCart, clearCart } from "../lib/cart";

function LineImg({ p }) {
  if (p.slug === "face-wash") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/images/product-real-2.png" alt={p.name} width="120" height="120" loading="lazy" decoding="async" />;
  }
  return <ProductImg p={p} />;
}

export default function CartPage() {
  const { lines, subtotal } = cartLines(useCartItems());
  const [frozen, setFrozen] = useState(null); // keeps the form on screen after the order is placed (cart is emptied)
  const checkoutItems = frozen || lines.map((l) => ({ productId: l.id, name: l.p.name, price: l.p.price, qty: l.qty }));
  const delivery = deliveryFor(lines.map((l) => ({ productId: l.id })));
  const blocked = lines.filter((l) => !l.p.inStock);
  const empty = lines.length === 0 && !frozen;

  return (
    <>
      <Header />
      <RevealInit />
      <main className="s-cart">
        <div className="s-wrap">
          <h1 className="s-cart-title">{frozen ? "Thank you!" : "Your cart"}</h1>

          {empty && (
            <div className="s-cart-empty">
              <p>Your cart is empty.</p>
              <div className="s-cta center">
                <a className="s-btn" href="/shop">Shop soaps</a>
                <a className="s-btn ghost" href="/face-wash">Face wash</a>
              </div>
            </div>
          )}

          <div className="s-cart-grid" style={empty ? { display: "none" } : undefined}>
            {frozen ? null : (
              <div className="s-cart-list">
                {lines.map((l) => (
                  <div key={l.id} className="s-line">
                    <a href={l.id === "face-wash" ? "/face-wash" : `/shop/${l.id}`} className="s-line-img"><LineImg p={l.p} /></a>
                    <div className="s-line-body">
                      <a href={l.id === "face-wash" ? "/face-wash" : `/shop/${l.id}`}><h3>{l.p.name}</h3></a>
                      <p className="s-line-price">{money(l.p.price)}{!l.p.inStock && <span className="s-oos-inline">Out of stock</span>}</p>
                      <div className="s-line-row">
                        <span className="s-qty">
                          <button type="button" onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease">−</button>
                          <b>{l.qty}</b>
                          <button type="button" onClick={() => setQty(l.id, Math.min(MAX_QTY, l.qty + 1))} aria-label="Increase">+</button>
                        </span>
                        <button type="button" className="s-remove" onClick={() => removeFromCart(l.id)}>Remove</button>
                        <b className="s-line-total">{money(l.p.price * l.qty)}</b>
                      </div>
                    </div>
                  </div>
                ))}
                <dl className="s-cart-sum">
                  <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
                  <div><dt>Delivery</dt><dd>{delivery ? money(delivery) : "Free"}</dd></div>
                  <div className="t"><dt>Total</dt><dd>{money(subtotal + delivery)}</dd></div>
                </dl>
                <p className="s-fine"><a href="/shop" style={{ color: "var(--g)", textDecoration: "underline" }}>Continue shopping</a> · <button type="button" className="s-remove" onClick={clearCart}>Empty cart</button></p>
              </div>
            )}

            <div className="s-cart-pay" id="checkout">
              {blocked.length > 0 && !frozen ? (
                <div className="notice" role="alert">Please remove the out-of-stock item{blocked.length > 1 ? "s" : ""} ({blocked.map((b) => b.p.name).join(", ")}) to check out.</div>
              ) : (
                <OrderForm cartItems={checkoutItems} onSuccess={() => { setFrozen(checkoutItems); clearCart(); }} />
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
