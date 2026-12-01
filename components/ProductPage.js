"use client";

import { Header, Footer, WhatsAppFab, RevealInit, ProductImg, AddToCart } from "./StoreKit";
import ProductCard from "./ProductCard";
import OrderForm from "./OrderForm";
import { ICONS, money, waLink } from "./ui";
import { deliveryText } from "../lib/products";

export default function ProductPage({ p, others = [] }) {
  return (
    <>
      <Header active="shop" />
      <RevealInit />
      <main className="s-pd">
        <div className="s-wrap">
          <p className="s-crumb"><a href="/">Home</a> / <a href="/shop">Shop</a> / <span>{p.name}</span></p>

          <div className="s-pd-grid">
            <div className="s-gal">
              <div className="s-gal-main soap"><ProductImg p={p} priority /></div>
            </div>

            <div className="s-buy">
              {p.inStock ? <span className="s-pill soft">In stock</span> : <span className="s-pill oos-pill">Out of stock</span>}
              <h1>{p.name}</h1>
              <p className="s-sub">{p.tagline}</p>
              <div className="s-price-line big"><b>{money(p.price)}</b><span>{deliveryText(p.delivery)} · all across Pakistan</span></div>
              <ul className="s-points">
                {p.good.map((t) => <li key={t}><span>{ICONS.spark}</span>{t}</li>)}
              </ul>
              {p.inStock && (
                <div className="s-buyrow">
                  <AddToCart id={p.slug} className="s-btn ghost" />
                  <a className="s-btn" href="#order">Order now</a>
                </div>
              )}
              <div id="order" className="s-form-anchor"><OrderForm productId={p.slug} name={p.name} price={p.price} inStock={p.inStock} /></div>
              <ul className="s-mini">
                <li>{ICONS.truck}<span>All Pakistan</span></li>
                <li>{ICONS.cash}<span>Cash on Delivery</span></li>
                <li>{ICONS.pin}<span>Order tracking</span></li>
              </ul>
            </div>
          </div>

          <div className="s-acc">
            <details open>
              <summary>Description</summary>
              <div>{p.description.map((t, i) => <p key={i} style={{ marginBottom: ".8rem" }}>{t}</p>)}</div>
            </details>
            <details>
              <summary>Good for</summary>
              <div><ul className="s-olist">{p.good.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </details>
            <details>
              <summary>How to use</summary>
              <div>
                <ol className="s-olist">{p.how.map((t) => <li key={t}>{t}</li>)}</ol>
                <p className="s-fine">For external use only. Please do a patch test before first use. If irritation occurs, stop using it and rinse well with water. The full ingredient list is printed on the pack.</p>
              </div>
            </details>
            <details>
              <summary>Delivery &amp; payment</summary>
              <div>
                <ul className="s-olist plain">
                  <li><b>Delivery Rs. {p.delivery}</b> all across Pakistan. (Free on our Face Wash.)</li>
                  <li><b>Cash on Delivery:</b> pay when your order arrives.</li>
                  <li><b>Advance Payment:</b> WhatsApp opens with your order ready, and we share the payment details.</li>
                  <li>Track your order with your Order ID on the <a href="/track">Track order</a> page.</li>
                </ul>
              </div>
            </details>
          </div>
        </div>

        {others.length > 0 && (
          <section className="s-sec tight">
            <div className="s-wrap">
              <h2 className="s-title">You may also like</h2>
              <div className="s-grid">{others.map((o) => <ProductCard key={o.slug} p={o} />)}</div>
              <p className="s-center"><a className="s-btn ghost sm" href="/shop">View all soaps</a></p>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <div className="s-bar">
        <span><b>{money(p.price)}</b><small>{deliveryText(p.delivery)}</small></span>
        <div className="s-bar-btns">{p.inStock
          ? <><AddToCart id={p.slug} label="Add to cart" className="s-btn sm ghost" /><a className="s-btn sm" href="#order">Order now</a></>
          : <a className="s-btn sm ghost" href={waLink(`Hi SWAN! Please let me know when ${p.name} is back in stock.`)} target="_blank" rel="noopener noreferrer">Notify me</a>}</div>
      </div>
      <WhatsAppFab lift />
    </>
  );
}
