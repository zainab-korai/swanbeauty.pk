// Home: SWAN storefront (soaps + face wash). Everything ships free across Pakistan.
import { Header, Footer, WhatsAppFab, RevealInit, Reviews, ProductImg } from "../components/StoreKit";
import ProductCard from "../components/ProductCard";
import { ICONS, money } from "../components/ui";
import { SITE } from "../lib/config";
import { SOAPS } from "../lib/products";

const by = (slug) => SOAPS.find((p) => p.slug === slug);
const hero = { main: by("saffron-organic-soap"), a: by("neem-soap"), b: by("bridal-soap") };
const spotlight = [
  { p: by("bridal-soap"), eyebrow: "For special occasions", line: "A rose-inspired treat for brides-to-be." },
  { p: by("kojic-soap"), eyebrow: "Brightening care", line: "Helps skin look clearer and more even." },
];

const why = [
  ["truck", "Delivery all over Pakistan", "Free on Face Wash. Rs. 250 on soaps."],
  ["cash", "Pay on delivery", "Cash on Delivery, or pay in advance on WhatsApp."],
  ["pin", "Track every order", "Use your Order ID to see your status and courier tracking ID."],
];

const faq = [
  ["How much is delivery?", "Delivery is free on our Face Wash. An order with soaps has a flat Rs. 250 delivery charge, however many soaps you buy. We deliver all across Pakistan."],
  ["Can I buy more than one soap?", "Yes. Tap Add to cart on any soap, then check out once for everything."],
  ["How do I pay?", "Choose Cash on Delivery and pay when your parcel arrives, or choose Advance Payment and we share the payment details on WhatsApp."],
  ["How do I track my order?", "You get an Order ID after ordering. Open Track order and enter it to see your status and courier tracking ID."],
  ["Do you deliver outside Pakistan?", "Not yet. We deliver within Pakistan only."],
];

export default function Home() {
  return (
    <>
      <Header />
      <RevealInit />
      <main>
        {/* HERO */}
        <section className="h-hero">
          <div className="s-wrap h-hero-in">
            <div className="h-copy">
              <span className="s-pill">Delivery all across Pakistan</span>
              <h1>Make every wash <em>a little ritual.</em></h1>
              <p>Eight soaps, each built around one loved ingredient. Pick your favourite and have it delivered to your door.</p>
              <div className="s-cta">
                <a className="s-btn" href="/shop">Shop soaps</a>
                <a className="s-btn ghost" href="#favourites">See favourites</a>
              </div>
              <ul className="h-points">
                <li>{ICONS.truck}<span>Rs. 250 delivery</span></li>
                <li>{ICONS.cash}<span>Cash on Delivery</span></li>
                <li>{ICONS.pin}<span>Track your order</span></li>
              </ul>
            </div>
            <div className="h-visual">
              <a href={`/shop/${hero.main.slug}`} className="h-main"><ProductImg p={hero.main} priority /></a>
              <a href={`/shop/${hero.a.slug}`} className="h-float f1"><ProductImg p={hero.a} priority /></a>
              <a href={`/shop/${hero.b.slug}`} className="h-float f2"><ProductImg p={hero.b} priority /></a>
              <span className="h-badge">From {money(Math.min(...SOAPS.map((p) => p.price)))}</span>
            </div>
          </div>
        </section>

        {/* SHOP BY INGREDIENT */}
        <section className="h-rail-sec">
          <div className="s-wrap">
            <h2 className="h-rail-title">Shop by ingredient</h2>
            <div className="h-rail">
              {SOAPS.map((p) => (
                <a key={p.slug} href={`/shop/${p.slug}`} className="h-chip">
                  <span><ProductImg p={p} /></span>
                  <b>{p.name.replace(" Soap", "")}</b>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAVOURITES */}
        <section id="favourites" className="s-sec">
          <div className="s-wrap">
            <h2 className="s-title reveal">Our soaps</h2>
            <div className="s-grid">{SOAPS.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
            <p className="s-center"><a className="s-btn ghost" href="/shop">View all soaps</a></p>
          </div>
        </section>

        {/* SPOTLIGHT */}
        <section className="s-sec tight">
          <div className="s-wrap h-spots">
            {spotlight.map(({ p, eyebrow, line }) => (
              <a key={p.slug} href={`/shop/${p.slug}`} className="h-spot reveal">
                <ProductImg p={p} />
                <div className="h-spot-text">
                  <small>{eyebrow}</small>
                  <h3>{p.name}</h3>
                  <p>{line}</p>
                  <span className="s-btn sm light">Shop now · {money(p.price)}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* FREE DELIVERY BAND */}
        <section className="h-promo">
          <div className="s-wrap">
            <div>
              <h2>Free delivery on our Face Wash</h2>
              <p>Soaps ship for a flat Rs. 250, however many you buy. All across Pakistan.</p>
            </div>
            <a className="s-btn light" href="/face-wash">See face wash</a>
          </div>
        </section>

        {/* FACE WASH */}
        <section className="s-sec">
          <div className="s-wrap">
            <article className="h-face reveal">
              <a href="/face-wash" className="h-face-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/hero-image.png" alt="SWAN Cleanser + Facewash" loading="lazy" decoding="async" />
              </a>
              <div className="h-face-body">
                {!SITE.inStock ? <span className="s-pill oos-pill">Out of stock</span> : <span className="s-pill soft">Also from SWAN</span>}
                <h2>Cleanser + Facewash</h2>
                <p className="s-sub">Anti-Acne Beads · 2-in-1 Formula · 150 ml</p>
                <ul className="s-ticks">
                  <li>Deep cleanses and unclogs pores</li>
                  <li>Removes excess oil</li>
                  <li>Helps prevent acne</li>
                </ul>
                <div className="s-price-line"><b>{money(SITE.price)}</b><span>Free delivery</span></div>
                <a className="s-btn" href="/face-wash">View face wash</a>
              </div>
            </article>
          </div>
        </section>

        {/* WHY */}
        <section className="s-sec tint">
          <div className="s-wrap">
            <h2 className="s-title reveal">Shopping with SWAN</h2>
            <div className="s-why">
              {why.map(([ic, t, d]) => <div key={t} className="s-why-i reveal"><span>{ICONS[ic]}</span><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <Reviews />

        {/* FAQ */}
        <section className="s-sec">
          <div className="s-wrap narrow">
            <h2 className="s-title reveal">Quick answers</h2>
            <div className="s-faq reveal">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
