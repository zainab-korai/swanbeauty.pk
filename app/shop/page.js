import { Header, Footer, WhatsAppFab, RevealInit } from "../../components/StoreKit";
import ProductCard from "../../components/ProductCard";
import { SOAPS } from "../../lib/products";

export const metadata = {
  title: "Shop Soaps | SWAN Beauty Essence",
  description: "Shop SWAN soaps: Bridal, Saffron, Kojic, Neem, Aloe Vera, Turmeric, Charcoal and Multani Maati. Delivery all across Pakistan.",
};

export default function Shop() {
  return (
    <>
      <Header active="shop" />
      <RevealInit />
      <main>
        <section className="s-hero soft">
          <div className="s-wrap s-soon">
            <span className="s-pill">Soaps</span>
            <h1>Shop <em>SWAN Soaps</em></h1>
            <p>Eight soaps, each made around one beloved ingredient. Flat Rs. 250 delivery all across Pakistan.</p>
          </div>
        </section>
        <section className="s-sec tight">
          <div className="s-wrap">
            <div className="s-grid">{SOAPS.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
            <p className="s-center s-fine">Looking for our face wash? <a href="/face-wash" style={{ color: "var(--g)", textDecoration: "underline" }}>See Cleanser + Facewash</a></p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
