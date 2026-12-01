import { ProductImg, AddToCart } from "./StoreKit";
import { money, waLink } from "./ui";
import { deliveryText } from "../lib/products";

export default function ProductCard({ p }) {
  const href = `/shop/${p.slug}`;
  return (
    <div className="s-pcard reveal">
      <a href={href} className="s-pimg" aria-label={p.name}>
        <ProductImg p={p} />
        {!p.inStock && <span className="s-oos">Out of stock</span>}
      </a>
      <div className="s-pbody">
        <a href={href}><h3>{p.name}</h3></a>
        <p className="s-pprice"><b>{money(p.price)}</b><small>{deliveryText(p.delivery)}</small></p>
        {p.inStock
          ? <AddToCart id={p.slug} className="s-pbtn" />
          : <a className="s-pbtn off" href={waLink(`Hi SWAN! Please let me know when ${p.name} is back in stock.`)} target="_blank" rel="noopener noreferrer">Notify me</a>}
      </div>
    </div>
  );
}
