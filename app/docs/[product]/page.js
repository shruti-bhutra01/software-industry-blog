import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../products";

export function generateStaticParams() { return products.map(({ slug }) => ({ product: slug })); }
export const dynamicParams = false;
export default async function ProductDocs({ params }) {
  const { product } = await params;
  const item = products.find(p => p.slug === product);
  if (!item) notFound();
  return <main className="container subpage"><div className="page-intro"><p className="breadcrumb"><Link href="/docs">Documentation</Link> / {item.name}</p><h1>{item.name}</h1><p>Product documentation will be added here.</p><Link className="secondary-button" href="/docs">← All products</Link></div></main>;
}
