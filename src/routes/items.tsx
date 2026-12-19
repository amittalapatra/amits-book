import { Link, createFileRoute } from "@tanstack/react-router";

const books = [
  { title: "The Orchard of Small Things", author: "Mina R. Ellis", category: "Fiction", note: "A tender story about finding wonder close to home.", badge: "Staff pick", cover: "cover-forest" },
  { title: "A Map of Quiet Places", author: "Jonah Bell", category: "Fiction", note: "For anyone who likes a little stillness between the pages.", badge: "New arrival", cover: "cover-rose" },
  { title: "The Shape of Tomorrow", author: "Leila North", category: "Ideas", note: "Bright ideas for building a more thoughtful future.", badge: "Reader favorite", cover: "cover-sky" },
  { title: "A Pocketful of Wildflowers", author: "Nora Finch", category: "Nature", note: "Small observations for a closer look at the outdoors.", badge: "For slow days", cover: "cover-meadow" },
  { title: "Notes from the Blue Hour", author: "Arlo West", category: "Poetry", note: "Gentle poems for the in-between moments of the day.", badge: "Just added", cover: "cover-lilac" },
  { title: "The Good Table", author: "Sana Marlow", category: "Food & home", note: "An invitation to make ordinary meals feel special.", badge: "Gift idea", cover: "cover-clay" },
];

export const Route = createFileRoute("/items")({
  head: () => ({
    meta: [
      { title: "The Shelf | Amit's Book" },
      { name: "description", content: "Browse the sample shelf at Amit's Book: fiction, poetry, nature, and thoughtful ideas." },
      { property: "og:title", content: "The Shelf | Amit's Book" },
      { property: "og:description", content: "Browse the sample shelf at Amit's Book: fiction, poetry, nature, and thoughtful ideas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShelfPage,
});

function ShelfPage() {
  return (
    <>
      <section className="page-intro page-width">
        <span className="eyebrow"><span className="eyebrow-dot" /> The collection</span>
        <h1>A shelf full of <em>possibilities.</em></h1>
        <p>Little sparks, big ideas, and stories to keep close. These sample titles are here to help you imagine your own collection.</p>
        <div className="collection-note"><span aria-hidden="true">✳</span> Six starting points for your next chapter</div>
      </section>
      <section className="catalog-section page-width">
        <div className="catalog-topline"><span>Featured titles</span><span>01 — 06</span></div>
        <div className="book-grid catalog-grid">
          {books.map((book) => (
            <article className="book-card" key={book.title}>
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
                <div className="book-meta-row"><span>{book.category}</span><span aria-hidden="true">·</span><span>{book.badge}</span></div>
                <h2>{book.title}</h2>
                <p className="book-author">by {book.author}</p>
                <p className="book-note">{book.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="catalog-outro page-width">
        <p>Looking for something in particular?</p>
        <Link to="/contact" className="text-link">Send us a note <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}