"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { articles, categories, getReadingTime } from "../articles";
import ArticleCard from "../components/ArticleCard";

const storageKey = "oktacon-saved-articles-v2";

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const [savedOnly, setSavedOnly] = useState(false);
  const [order, setOrder] = useState("editorial");
  const [bookmarks, setBookmarks] = useState([]);
  const [ready, setReady] = useState(false);
  const [featured, setFeatured] = useState(0);
  const featuredArticles = [articles[0], articles[2], articles[7]];
  const lead = featuredArticles[featured];

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const data = JSON.parse(localStorage.getItem(storageKey) || "[]");
        if (Array.isArray(data)) setBookmarks(data.filter(slug => typeof slug === "string"));
      } catch {}
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready) { try { localStorage.setItem(storageKey, JSON.stringify(bookmarks)); } catch {} }
  }, [bookmarks, ready]);
  function toggleBookmark(slug) {
    setBookmarks(items => items.includes(slug) ? items.filter(item => item !== slug) : [...items, slug]);
  }
  function reset() { setQuery(""); setCategory("All topics"); setSavedOnly(false); setOrder("editorial"); }

  const filtered = articles.filter(article => {
    const words = (article.title + " " + article.description + " " + article.category).toLowerCase();
    return (category === "All topics" || article.category === category) &&
      (!savedOnly || bookmarks.includes(article.slug)) && words.includes(query.trim().toLowerCase());
  }).sort((a, b) => order === "title" ? a.title.localeCompare(b.title) : order === "reading-time" ? getReadingTime(a) - getReadingTime(b) : 0);

  return (
    <main className="blog-page">
      <header className="blog-header">
        <div className="container blog-title-row">
          <div><h1>Oktacon blog</h1><p>Technical articles for software developers and engineering teams.</p></div>
          <label className="search-input"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search blog" placeholder="Search articles" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter") document.getElementById("articles").scrollIntoView(); }}/></label>
        </div>
      </header>
      <div className="container blog-main">
        {!query && category === "All topics" && !savedOnly && (
          <section className="editorial-feature" aria-label="Featured articles">
            <div className="feature-lead">
              <div className="feature-copy">
                <p className="eyebrow">Featured · {lead.category}</p>
                <h2><Link href={`/blog/${lead.slug}`}>{lead.title}</Link></h2>
                <p>{lead.description}</p>
                <div className="hero-actions"><Link href={`/blog/${lead.slug}`} className="primary-button">Read article →</Link><span>{getReadingTime(lead)} min read</span></div>
              </div>
              <div className="feature-photo"><Image key={lead.slug} src={lead.image} alt={lead.alt} fill sizes="(max-width: 760px) 100vw, 55vw" preload={featured === 0}/></div>
            </div>
            <div className="feature-selector" aria-label="Choose a featured article">
              {featuredArticles.map((article, i) => <button key={article.slug} aria-pressed={i === featured} className={i === featured ? "selected" : ""} onClick={() => setFeatured(i)}><span>{article.category}</span><strong>{article.title}</strong></button>)}
            </div>
          </section>
        )}
        <section id="articles" className="articles-section">
          <div className="section-heading"><div><h2>All articles</h2><p role="status">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</p></div><button className={`secondary-button ${savedOnly ? "active" : ""}`} aria-pressed={savedOnly} onClick={() => setSavedOnly(v => !v)}>{savedOnly ? "All articles" : `☆ Saved (${bookmarks.length})`}</button></div>
          <div className="filter-bar">
            <div className="filters" aria-label="Filter by topic">{categories.map(item => <button key={item} className={item === category ? "active" : ""} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
            <select aria-label="Sort articles" value={order} onChange={e => setOrder(e.target.value)}><option value="editorial">Editorial order</option><option value="title">Title A–Z</option><option value="reading-time">Shortest read</option></select>
          </div>
          {filtered.length > 0 ? <div className="article-grid">{filtered.map(article => <ArticleCard key={article.slug} article={article} saved={bookmarks.includes(article.slug)} onSave={toggleBookmark}/>)}</div> : <div className="empty-state"><h3>No articles found</h3><p>Try another keyword or topic.</p><button className="secondary-button" onClick={reset}>Clear filters</button></div>}
        </section>
      </div>
    </main>
  );
}
