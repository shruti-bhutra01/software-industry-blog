
"use client";

import { useState, useEffect, useRef } from "react";
import { articles, getReadingTime } from "./articles";

const categories = [
  "All",
  ...new Set(articles.map((article) => article.category)),
];

function ArticleCard({ article, saved, onSave, onRead }) {
  return (
    <article className="article-card">
      <div className={`article-cover ${article.theme}`}>
        <span>{article.icon}</span>

        <button
          className={`bookmark ${saved ? "saved" : ""}`}
          onClick={() => onSave(article.id)}
          aria-label={saved ? "Remove bookmark" : "Save article"}
          aria-pressed={saved}
        >
          {saved ? "★" : "☆"}
        </button>
      </div>

      <div className="article-body">
        <div className="article-meta">
          <span>TechInsights Editorial</span>
          <span>{getReadingTime(article)} min read</span>
        </div>

        <h3>{article.title}</h3>

        <p>{article.description}</p>

        <button
          className="read-button"
          onClick={() => onRead(article)}
        >
          Read Article →
        </button>
      </div>
    </article>
  );
}

function ArticleReader({ article, onClose }) {
  const dialogRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function updateProgress(event) {
    const element = event.currentTarget;
    const distance = element.scrollHeight - element.clientHeight;

    setProgress(
      distance > 0
        ? (element.scrollTop / distance) * 100
        : 100
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="reader-dialog"
      aria-labelledby="reader-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="reader-panel">
        <div className="reader-toolbar">
          <span>TechInsights · Article Reader</span>

          <button
            onClick={onClose}
            className="close-button"
            aria-label="Close article"
            autoFocus
          >
            ×
          </button>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          className="reader-content"
          onScroll={updateProgress}
        >
          <div className={`reader-cover ${article.theme}`}>
            {article.icon}
          </div>

          <p className="eyebrow">
            {article.category} · {getReadingTime(article)} min read
          </p>

          <h2 id="reader-title">{article.title}</h2>

          <p className="reader-intro">
            {article.description}
          </p>

          {article.sections.map((section) => (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.text}</p>
            </section>
          ))}

          <div className="article-end">
            You have reached the end of this article.
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [darkMode, setDarkMode] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [activeArticle, setActiveArticle] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
  const timer = setTimeout(() => {
    try {
      const theme = localStorage.getItem("tech-theme");
      const saved = localStorage.getItem("tech-bookmarks");

      setDarkMode(theme === "dark");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setBookmarks(parsed);
        }
      }
    } catch {
      // Storage is unavailable.
    }

    setLoaded(true);
  }, 0);

  return () => clearTimeout(timer);
}, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(
        "tech-theme",
        darkMode ? "dark" : "light"
      );

      localStorage.setItem(
        "tech-bookmarks",
        JSON.stringify(bookmarks)
      );
    } catch {
      // Preferences cannot be saved if storage is unavailable.
    }
  }, [darkMode, bookmarks, loaded]);

  function toggleBookmark(id) {
    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setShowSaved(false);
    setSort("default");
  }

  const filteredArticles = articles
    .filter((article) => {
      const query = search.trim().toLowerCase();

      const matchesSearch = (
        article.title +
        " " +
        article.description +
        " " +
        article.category
      ).toLowerCase().includes(query);

      const matchesCategory =
        category === "All" ||
        article.category === category;

      const matchesSaved =
        !showSaved || bookmarks.includes(article.id);

      return matchesSearch &&
        matchesCategory &&
        matchesSaved;
    })
    .sort((a, b) => {
      if (sort === "title") {
        return a.title.localeCompare(b.title);
      }

      if (sort === "reading-time") {
        return getReadingTime(a) - getReadingTime(b);
      }

      return a.id - b.id;
    });

  return (
    <div className={`site ${darkMode ? "dark" : ""}`}>
      <header className="navbar">
        <div className="nav-inner">
          <a href="#home" className="logo">
            Tech<span>Insights.</span>
          </a>

          <nav aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#articles">Articles</a>
            <a href="#about">About</a>
          </nav>

          <div className="nav-actions">
            <button
              className="icon-button"
              onClick={() => {
                setShowSaved(!showSaved);
                document
                  .getElementById("articles")
                  .scrollIntoView({ behavior: "smooth" });
              }}
              aria-pressed={showSaved}
              aria-label="Show bookmarked articles"
            >
              ★ {bookmarks.length}
            </button>

            <button
              className="icon-button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {darkMode ? "☀" : "☾"}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="hero-label">
              THE SOFTWARE INDUSTRY JOURNAL
            </p>

            <h1>
              Stay curious.
              <br />
              <span>Keep building.</span>
            </h1>

            <p className="hero-description">
              Explore the ideas, technologies and skills
              shaping the world of software development.
            </p>

            <a href="#articles" className="primary-button">
              Explore Articles →
            </a>
          </div>

          <div className="code-window" aria-hidden="true">
            <div className="window-top">
              <i></i><i></i><i></i>
              <span>developer.js</span>
            </div>

            <div className="code-content">
              <p><b>const</b> developer = {"{"}</p>
              <p> &nbsp; curiosity: <em>true</em>,</p>
              <p> &nbsp; skills: <strong>&quot;Growing&quot;</strong>,</p>
              <p> &nbsp; mindset: <strong>&quot;Learn&quot;</strong>,</p>
              <p> &nbsp; innovation: <em>true</em></p>
              <p>{"}"};</p>
              <br />
              <p className="code-comment">
  {"// Build something meaningful."}
              </p>
            </div>
          </div>
        </section>

        <section className="featured">
          <div className="featured-visual">
            <span>AI</span>
          </div>

          <div className="featured-content">
            <p className="eyebrow">FEATURED ARTICLE</p>
            <h2>{articles[0].title}</h2>
            <p>{articles[0].description}</p>

            <button
              className="read-button"
              onClick={() => setActiveArticle(articles[0])}
            >
              Read Featured Article →
            </button>
          </div>
        </section>

        <section id="articles" className="articles-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE & LEARN</p>
              <h2>Latest Articles</h2>
              <p>
                Practical insights for the modern developer.
              </p>
            </div>

            <button
              className={`secondary-button ${
                showSaved ? "active" : ""
              }`}
              onClick={() => setShowSaved(!showSaved)}
              aria-pressed={showSaved}
            >
              {showSaved ? "Show All Articles" : "★ Saved Articles"}
            </button>
          </div>

          <div className="search-toolbar">
            <input
              type="search"
              placeholder="Search articles or technologies..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search articles"
            />

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort articles"
            >
              <option value="default">Default order</option>
              <option value="title">Title: A–Z</option>
              <option value="reading-time">
                Shortest read
              </option>
            </select>
          </div>

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="results-bar">
            <span aria-live="polite">
              {filteredArticles.length} article
              {filteredArticles.length !== 1 ? "s" : ""} found
            </span>

            <button onClick={resetFilters}>
              Reset filters
            </button>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="article-grid">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  saved={bookmarks.includes(article.id)}
                  onSave={toggleBookmark}
                  onRead={setActiveArticle}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No articles found</h3>
              <p>
                Try another search or change your filters.
              </p>
              <button
                className="primary-button"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        <section className="stats">
          <div>
            <strong>{articles.length}</strong>
            <span>Informative Articles</span>
          </div>

          <div>
            <strong>{categories.length - 1}</strong>
            <span>Technology Topics</span>
          </div>

          <div>
            <strong>100%</strong>
            <span>Free to Read</span>
          </div>
        </section>

        <section id="about" className="about">
          <p className="eyebrow">OUR PURPOSE</p>

          <h2>Technology. Knowledge. Growth.</h2>

          <p>
            TechInsights is an independent learning space
            for students, aspiring developers and technology
            enthusiasts. Our mission is to make software
            industry concepts accessible, practical and
            engaging.
          </p>

          <a href="#articles" className="read-button">
            Continue Learning →
          </a>
        </section>
      </main>

      <footer className="footer">
        <div>
          <a href="#home" className="logo">
            Tech<span>Insights.</span>
          </a>
          <p>Explore. Learn. Innovate.</p>
        </div>

        <p>© 2026 TechInsights. All rights reserved.</p>

        <a href="#home">Back to top ↑</a>
      </footer>

      {activeArticle && (
        <ArticleReader
          key={activeArticle.id}
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
        />
      )}
    </div>
  );
}
