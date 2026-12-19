import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Amit's Book | A little bookshop" },
      { name: "description", content: "Meet Amit's Book, a sample independent bookshop made for curious readers and stories worth sharing." },
      { property: "og:title", content: "About Amit's Book | A little bookshop" },
      { property: "og:description", content: "Meet Amit's Book, a sample independent bookshop made for curious readers and stories worth sharing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="about-hero page-width">
        <div className="about-hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> The story behind the shelf</span>
          <h1>A bookshop shaped by <em>curiosity.</em></h1>
          <p>Amit's Book is a sample independent bookshop for the readers who love a happy accident as much as a familiar favorite.</p>
        </div>
        <div className="about-art" aria-hidden="true">
          <div className="about-art-circle" />
          <div className="about-art-book"><span>take<br />the scenic<br /><em>route</em></span><small>A PAPER &amp; PINE NOTE</small></div>
          <span className="about-art-caption">A GOOD PLACE TO GET LOST</span>
        </div>
      </section>
      <section className="about-body section-pad">
        <div className="page-width about-body-grid">
          <div className="about-side-note"><span className="eyebrow">A small point of view</span><span className="side-note-mark">✳</span><p>We think books are best when they make a little room for possibility.</p></div>
          <div className="about-long-copy">
            <h2>For the pages you dog-ear, lend out, and <em>come back to.</em></h2>
            <p>We started with a simple idea: a good bookshop should feel a little like a conversation with a friend who knows you well — and still has something new to show you.</p>
            <p>So this imagined shelf brings together warm-hearted fiction, curious ideas, beautiful words, and books that make thoughtful gifts. Every title here is sample content, ready to be replaced with the stories and details that make your shop yours.</p>
            <p>Take your time. Follow a title that catches your eye. There's no wrong place to begin.</p>
            <Link to="/items" className="button-primary">Wander through the shelf <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="values-section page-width">
        <div className="section-heading">
          <div><span className="eyebrow">What we make room for</span><h2>Little things, <em>well chosen.</em></h2></div>
        </div>
        <div className="values-grid">
          <article className="value-card"><span>01</span><h3>Unexpected finds</h3><p>A well-loved classic beside a new voice you haven't met yet.</p></article>
          <article className="value-card"><span>02</span><h3>Thoughtful giving</h3><p>Books that say “I thought you'd like this” without needing many words.</p></article>
          <article className="value-card"><span>03</span><h3>Room to wander</h3><p>Recommendations are a starting point, never a set of rules.</p></article>
        </div>
      </section>
    </>
  );
}