import { Link, createFileRoute } from "@tanstack/react-router";

type Book = {
  title: string;
  author: string;
  note: string;
  badge: string;
  cover: string;
};

const featuredBooks: Book[] = [
  { title: "The Orchard of Small Things", author: "Mina R. Ellis", note: "A tender story about finding wonder close to home.", badge: "Staff pick", cover: "cover-forest" },
  { title: "A Map of Quiet Places", author: "Jonah Bell", note: "For anyone who likes a little stillness between the pages.", badge: "New arrival", cover: "cover-rose" },
  { title: "The Shape of Tomorrow", author: "Leila North", note: "Bright ideas for building a more thoughtful future.", badge: "Reader favorite", cover: "cover-sky" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amit's Book | Books for curious readers" },
      { name: "description", content: "Explore a thoughtfully chosen shelf of stories, ideas, and little surprises at Amit's Book." },
      { property: "og:title", content: "Amit's Book | Books for curious readers" },
      { property: "og:description", content: "Explore a thoughtfully chosen shelf of stories, ideas, and little surprises at Amit's Book." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="home-hero page-width">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A little bookshop for big imaginations</span>
          <h1>Stories that find their way <em>home.</em></h1>
          <p className="hero-description">A thoughtful little shelf of books to make you feel, wonder, wander, and stay up for one more chapter.</p>
          <div className="hero-actions">
            <Link to="/items" className="button-primary">Explore the shelf <span aria-hidden="true">↗</span></Link>
            <Link to="/about" className="text-link">A note about us <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-footnote"><span aria-hidden="true">✳</span> Good stories. Thoughtfully found.</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-label">THE SUNDAY READING LIST <span>№ 04</span></div>
          <div className="hero-circle hero-circle-one" />
          <div className="hero-circle hero-circle-two" />
          <div className="hero-book hero-book-back"><span>small<br />wonders</span><small>field notes for a curious life</small></div>
          <div className="hero-book hero-book-front"><span>the art<br />of noticing</span><small>stories by elena rowe</small></div>
          <div className="hero-sticker">READ<br />SOMETHING<br /><i>lovely</i></div>
          <div className="hero-scribble">take your time</div>
        </div>
      </section>

      <section className="featured-section section-pad">
        <div className="page-width">
          <div className="section-heading">
            <div><span className="eyebrow">A few good places to start</span><h2>On our <em>little shelf</em></h2></div>
            <Link to="/items" className="text-link desktop-only">See all the books <span aria-hidden="true">→</span></Link>
          </div>
          <div className="book-grid book-grid-three">
            {featuredBooks.map((book) => <BookCard key={book.title} book={book} />)}
          </div>
          <Link to="/items" className="button-secondary mobile-only">See all the books <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="promise-band">
        <div className="page-width promise-inner">
          <span className="promise-symbol" aria-hidden="true">✳</span>
          <p>Not sure where to start? <em>Follow your curiosity.</em></p>
          <Link to="/items" className="promise-link">Find your next read <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="home-story section-pad page-width">
        <div className="story-art" aria-hidden="true">
          <div className="story-sun" />
          <div className="story-quote">“A book is a<br />door you can<br /><em>carry with you.</em>”</div>
          <span className="story-caption">A SMALL REMINDER FROM THE SHELF</span>
        </div>
        <div className="story-copy">
          <span className="eyebrow">A note from Amit's Book</span>
          <h2>Room for the books that <em>stay with you.</em></h2>
          <p>We believe the best books meet you where you are — and sometimes take you somewhere entirely new. Our sample collection is made for wandering readers, generous gift-givers, and anyone who loves the feel of a fresh first page.</p>
          <Link to="/about" className="text-link">Get to know our little shop <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <article className="book-card">
      <div className="book-cover-wrap">
        <span className="book-badge">{book.badge}</span>
        <div className={`book-cover ${book.cover}`} role="img" aria-label={`Sample book cover: ${book.title} by ${book.author}`}>
          <span className="cover-kicker">AMIT'S BOOK</span>
          <span className="cover-title">{book.title}</span>
          <span className="cover-author">{book.author}</span>
          <span className="cover-ornament" aria-hidden="true">✳</span>
        </div>
      </div>
      <div className="book-card-copy">
        <h3>{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-note">{book.note}</p>
      </div>
    </article>
  );
}
