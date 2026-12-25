import Link from "next/link";
import Image from "next/image";
import { articles } from "./articles";
import { products } from "./docs/products";
import ArticleCard from "./components/ArticleCard";

export default function Home() {
  return (
    <main className="home-page">
      <section className="portal-hero">
        <div className="container portal-hero-inner">
          <div className="portal-hero-copy">
            <h1>Developer resources<br/>for software teams</h1>
            <p>Explore practical engineering insights, product documentation and technology training for modern software teams.</p>
            <div className="hero-actions">
              <Link href="/docs" className="primary-button">Explore documentation <span aria-hidden="true">→</span></Link>
              <Link href="/blog" className="hero-text-link">Read the blog <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="portal-hero-image"><Image src="/images/home-hero.webp" alt="Software engineering workstation in a contemporary office" fill preload sizes="(max-width: 760px) 100vw, 54vw"/></div>
        </div>
      </section>
      <nav className="resource-nav" aria-label="Quick access">
        <div className="container resource-nav-inner">
          {[
            ["Technical articles", "Explore engineering topics", "/blog"],
            ["Product documentation", "Find resources by product", "/docs"],
            ["Downloads", "Software downloads", "/downloads"],
            ["Learning & training", "Browse the sample catalog", "/training"],
          ].map(([title, desc, href]) => <Link href={href} key={href}><strong>{title}</strong><span>{desc}</span><span className="resource-arrow" aria-hidden="true">→</span></Link>)}
        </div>
      </nav>
      <section className="container home-section">
        <div className="section-heading"><div><h2>Engineering perspectives</h2><p>Practical ideas for solving real software challenges.</p></div><Link className="text-link" href="/blog">View all articles <span aria-hidden="true">→</span></Link></div>
        <div className="article-grid">{articles.slice(0, 3).map(article => <ArticleCard article={article} key={article.slug}/>)}</div>
      </section>
      <section className="documentation-band">
        <div className="container home-section">
          <div className="section-heading"><div><h2>Explore our products</h2><p>Find the documentation space for each Oktacon product.</p></div><Link className="text-link" href="/docs">All documentation <span aria-hidden="true">→</span></Link></div>
          <div className="home-products">{products.map(product => <Link href={`/docs/${product.slug}`} className="home-product" key={product.slug}><span className="product-monogram" aria-hidden="true">{product.abbreviation}</span><h3>{product.name}</h3><span className="text-link">Documentation →</span></Link>)}</div>
        </div>
      </section>
      <section className="container home-section learning-feature">
        <div className="learning-photo"><Image src="/images/training-hero.webp" alt="Engineers learning with industrial robotics equipment" fill sizes="(max-width: 760px) 100vw, 50vw"/></div>
        <div className="learning-copy"><p className="eyebrow">Oktacon training</p><h2>Training for software teams</h2><p>Explore self-paced courses, guided workshops and learning programs for software and technology professionals.</p><Link href="/training" className="primary-button">Explore training <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>
  );
}
