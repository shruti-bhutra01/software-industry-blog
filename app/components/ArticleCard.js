
"use client";

import Image from "next/image";
import Link from "next/link";
import { getReadingTime } from "../articles";
import toast from "react-hot-toast";

export default function ArticleCard({ article, saved, onSave }) {
  const href = `/blog/${article.slug}`;

  const handleBookmark = () => {
    onSave(article.slug);

    if (saved) {
      toast.success("Article removed from bookmarks.");
    } else {
      toast.success("Article saved successfully!");
    }
  };

  return (
    <article className="article-card">
      <div className="article-media">
        <Link
          href={href}
          className="article-image-link"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(max-width: 650px) 95vw, (max-width: 1050px) 48vw, 30vw"
          />
        </Link>

        {onSave && (
          <button
            className={`bookmark ${saved ? "saved" : ""}`}
            title={saved ? "Remove bookmark" : "Save article"}
            aria-label={`${saved ? "Remove bookmark for" : "Save"} ${article.title}`}
            aria-pressed={saved}
            onClick={handleBookmark}
          >
            {saved ? "★" : "☆"}
          </button>
        )}
      </div>

      <div className="article-body">
        <div className="article-meta">
          <span>{article.category}</span>
          <span>{getReadingTime(article)} min read</span>
        </div>

        <h3>
          <Link href={href}>{article.title}</Link>
        </h3>

        <p>{article.description}</p>

        <Link href={href} className="text-link">
          Read article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
