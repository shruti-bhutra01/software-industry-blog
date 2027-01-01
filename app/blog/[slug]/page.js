
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getReadingTime } from "../../articles";
import {
  CopyLinkButton,
  CopyCodeButton,
} from "../../components/ArticleActions";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export default async function ArticlePage({ params }) {
  const { slug } = await params;

  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) notFound();

  const related = articles
    .filter(
      (item) =>
        item.slug !== slug &&
        item.category === article.category
    )
    .slice(0, 2);

  const suggestions = [
    ...related,
    ...articles.filter(
      (item) =>
        item.slug !== slug && !related.includes(item)
    ),
  ].slice(0, 3);

  return (
    <main className="container article-detail">
      <p className="breadcrumb">
        <Link href="/blog">Oktacon blog</Link>
        {" / "}
        {article.category}
      </p>

      <article>
        <header className="article-heading">
          <p className="eyebrow">{article.category}</p>

          <h1>{article.title}</h1>

          <p className="article-deck">
            {article.description}
          </p>

          <p className="detail-meta">
            {getReadingTime(article)} min read
          </p>

          {/* Copy article link */}
          <div className="article-actions">
            <CopyLinkButton />
          </div>
        </header>

        <div className="detail-cover">
          <Image
            src={article.image}
            alt={article.alt}
            fill
            preload
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>

        <div className="article-layout">
          <aside className="toc">
            <p>In this article</p>

            {article.sections.map((section, i) => (
              <a
                key={section.heading}
                href={`#section-${i + 1}`}
              >
                {section.heading}
              </a>
            ))}
          </aside>

          <div className="article-prose">
            {article.sections.map((section, i) => (
              <section
                id={`section-${i + 1}`}
                key={section.heading}
              >
                <h2>{section.heading}</h2>
                <p>{section.text}</p>

                {/* Code block with copy button */}
                {section.code && (
                  <div className="code-block">
                    <div className="code-toolbar">
                      <span>Code example</span>

                      <CopyCodeButton code={section.code} />
                    </div>

                    <pre>
                      <code>{section.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}

            <Link
              className="secondary-button"
              href="/blog"
            >
              ← Back to blog
            </Link>
          </div>
        </div>
      </article>

      <section className="related">
        <h2>Continue reading</h2>

        <div className="related-grid">
          {suggestions.map((item) => (
            <Link
              href={`/blog/${item.slug}`}
              key={item.slug}
            >
              <span className="eyebrow">
                {item.category}
              </span>

              <strong>{item.title}</strong>

              <span className="text-link">
                Read article →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
