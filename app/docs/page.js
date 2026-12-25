import Link from "next/link";
import { products } from "./products";

export default function Docs() {
  return (
    <main className="container subpage">
      <header className="page-intro"><p className="breadcrumb"><Link href="/">Home</Link> / Docs</p><h1>Product documentation</h1><p>Choose a product to access its technical resources.</p></header>
      <div className="product-grid">
        {products.map(product => <Link className="product-card" href={`/docs/${product.slug}`} key={product.slug}><span className="product-monogram" aria-hidden="true">{product.abbreviation}</span><h2>{product.name}</h2><span className="text-link">View documentation →</span></Link>)}
      </div>
    </main>
  );
}
