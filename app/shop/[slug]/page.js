import { notFound } from "next/navigation";
import ProductPage from "../../../components/ProductPage";
import { SOAPS } from "../../../lib/products";

export function generateStaticParams() {
  return SOAPS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = SOAPS.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} | SWAN Beauty Essence`, description: `${p.tagline} Free delivery all across Pakistan.` };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = SOAPS.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = SOAPS.filter((x) => x.slug !== p.slug).slice(0, 4);
  return <ProductPage p={p} others={others} />;
}
