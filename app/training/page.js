"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { courses, programs } from "./courses";

export default function Training() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = courses.filter(course => (filter === "All" || course.type === filter) && (course.title + " " + course.topic).toLowerCase().includes(search.toLowerCase().trim()));
  return (
    <main className="training-page">
      <section className="training-banner">
        <div className="container training-hero-inner">
          <div className="training-hero-copy">
            <p className="breadcrumb"><Link href="/">Home</Link> / Training</p>
            <h1>Oktacon Training</h1>
            <p>Explore practical courses, hands-on workshops and learning programs in modern software engineering.</p>
            <a className="primary-button" href="#courses">Browse training →</a>
          </div>
          <div className="training-hero-image"><Image src="/images/training-hero.webp" alt="Engineers practicing industrial robotics and software integration in a laboratory" fill preload sizes="(max-width: 760px) 100vw, 54vw"/></div>
        </div>
      </section>
      <nav className="training-nav" aria-label="Training sections"><div className="container training-nav-inner"><a href="#courses">Courses</a><a href="#programs">Programs</a><a href="#benefits">Benefits</a><a href="#partners">Partners</a><a href="#get-started">Get started</a></div></nav>
      <div className="container training-content">
        <section id="courses">
          <div className="section-heading"><div><h2>Explore training courses</h2><p>Sample catalog. Enrollment is not open yet.</p></div><label className="search-input"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search training courses" placeholder="Search courses" value={search} onChange={e => setSearch(e.target.value)}/></label></div>
          <div className="course-toolbar"><div className="filters">{["All", "Self-paced", "Instructor-led"].map(item => <button key={item} className={item === filter ? "active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><p role="status">{filtered.length} courses</p></div>
          <div className="course-grid">
            {filtered.map(course => <article className="course-card" key={course.slug}><div className="course-meta"><span className="course-type">{course.type}</span><span>{course.duration}</span></div><p className="eyebrow">{course.topic}</p><h3><Link href={`/training/${course.slug}`}>{course.title}</Link></h3><p>{course.description}</p><Link className="text-link" href={`/training/${course.slug}`}>View course →</Link></article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state"><h3>No courses match your search.</h3><button className="secondary-button" onClick={() => { setSearch(""); setFilter("All"); }}>Clear filters</button></div>}
        </section>
        <section id="programs" className="training-section"><div className="section-heading"><div><h2>Training programs</h2><p>Different learning formats for individuals and teams.</p></div></div><div className="program-grid">{programs.slice(0, 5).map(program => <Link key={program.slug} className="program-card" href={`/training/${program.slug}`}><h3>{program.title}</h3><p>{program.description}</p><span className="text-link">Explore →</span></Link>)}</div></section>
        <section id="benefits" className="training-section"><h2>Benefits of learning</h2><div className="benefit-grid"><div><h3>Practical skills</h3><p>Learn through realistic software engineering topics.</p></div><div><h3>Flexible formats</h3><p>Choose self-paced study or guided workshops.</p></div><div><h3>Structured progress</h3><p>Explore topics from fundamentals to advanced techniques.</p></div></div></section>
        <section id="partners" className="training-section partner-section"><div><h2>Training partners</h2><p>Partner information will be announced when available.</p></div><Link className="text-link" href="/training/partners">Learn more →</Link></section>
        <section id="get-started" className="resource-strip"><div><h2>Find your next course</h2><p>Browse the sample catalog for upcoming training topics.</p></div><a className="primary-button" href="#courses" onClick={() => { setFilter("All"); setSearch(""); }}>Explore courses ↑</a></section>
      </div>
    </main>
  );
}
