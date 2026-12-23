
"use client";

import { useState } from "react";

const articles = [
  {
    id: 1,
    category: "Artificial Intelligence",
    symbol: "AI",
    theme: "ai",
    title: "Artificial Intelligence in Software Development",
    description:
      "Explore how artificial intelligence is transforming the way developers build software.",
    content:
      "Artificial intelligence is changing the software industry by helping developers write code, identify bugs and automate repetitive tasks. AI-powered tools can improve productivity and assist with software testing. However, developers still need strong programming knowledge, problem-solving skills and human judgment to build reliable and secure applications.",
    readTime: "2 min read",
  },
  {
    id: 2,
    category: "Web Development",
    symbol: "</>",
    theme: "web",
    title: "The Future of Web Development",
    description:
      "Discover modern technologies and frameworks shaping the future of websites.",
    content:
      "Modern web development focuses on performance, accessibility, security and user experience. Frameworks such as React and Next.js help developers create interactive and scalable applications. Responsive design ensures websites work across different devices, while cloud platforms simplify deployment and maintenance.",
    readTime: "2 min read",
  },
  {
    id: 3,
    category: "Career & Skills",
    symbol: "{ }",
    theme: "career",
    title: "Essential Skills for Software Developers",
    description:
      "Learn about the important technical and professional skills required in the software industry.",
    content:
      "Software developers need a combination of technical and professional skills. Programming, Git, debugging, databases and software testing are important technical foundations. Communication, teamwork, problem-solving and continuous learning are equally valuable. Building practical projects helps aspiring developers gain confidence and prepare for industry requirements.",
    readTime: "2 min read",
  },
];

export default function Home() {
  const [expandedArticle, setExpandedArticle] = useState(null);

  function toggleArticle(id) {
    setExpandedArticle(expandedArticle === id ? null : id);
  }

  return (
    <main>
      <header>
        <h1>TechInsights.</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#articles">Articles</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section id="home">
        <p>SOFTWARE INDUSTRY BLOG</p>

        <h2>Explore. Learn. Innovate.</h2>

        <p>
          Discover the evolving world of software
          development, technology and innovation.
        </p>

        <a href="#articles">Explore Articles</a>
      </section>

      <section id="articles">
        <h2>Latest Articles</h2>

        {articles.map((article) => (
          <article key={article.id}>
            <div className={`article-banner ${article.theme}`}>
              {article.symbol}
            </div>

            <div className="article-body">
              <h3>{article.title}</h3>

              <p>{article.description}</p>

              {expandedArticle === article.id && (
                <p className="full-content">
                  {article.content}
                </p>
              )}

              <div className="article-bottom">
                <span className="read-time">
                  {article.readTime}
                </span>

                <button
                  aria-expanded={expandedArticle === article.id}
                  onClick={() => toggleArticle(article.id)}
                >
                  {expandedArticle === article.id
                    ? "Read Less"
                    : "Read More →"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section id="about">
        <h2>About TechInsights</h2>

        <p>
          TechInsights is a technology blog created for students,
          aspiring developers and software enthusiasts.
          Our goal is to make software industry concepts
          simple, informative and accessible.
        </p>
      </section>

      <footer>
        <p>© 2026 TechInsights. All rights reserved.</p>
      </footer>
    </main>
  );
}
