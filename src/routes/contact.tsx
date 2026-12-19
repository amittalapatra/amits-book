import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Amit's Book | Say hello" },
      { name: "description", content: "Get in touch with Amit's Book about a book, a recommendation, or a thoughtful gift." },
      { property: "og:title", content: "Contact Amit's Book | Say hello" },
      { property: "og:description", content: "Get in touch with Amit's Book about a book, a recommendation, or a thoughtful gift." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="contact-hero page-width">
        <div className="contact-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> We'd love to hear from you</span>
          <h1>Every good story starts with <em>hello.</em></h1>
          <p>Looking for a recommendation, a gift idea, or just want to talk books? Drop us a line — we’re always happy to help you find your next read.</p>
        </div>
        <div className="contact-doodle" aria-hidden="true"><span>say</span><em>hello</em><i>✳</i></div>
      </section>
      <section className="contact-details-section section-pad">
        <div className="page-width contact-details-grid">
          <article className="contact-card contact-card-main">
            <span className="eyebrow">Write us a little note</span>
            <h2>Questions, bookish thoughts, and friendly hellos are all welcome.</h2>
            <a className="contact-email" href="mailto:hello@amitsbook.example">hello@amitsbook.example <span aria-hidden="true">↗</span></a>
            <p className="sample-detail-note">Sample email address — replace it with your real contact details.</p>
          </article>
          <div className="contact-side-cards">
            <article className="contact-card">
              <span className="contact-card-number">01</span>
              <h3>Need a recommendation?</h3>
              <p>Tell us what you’ve loved lately — or what mood you’re in — and we’ll help you find a place to start.</p>
            </article>
            <article className="contact-card contact-card-tint">
              <span className="contact-card-number">02</span>
              <h3>Looking for a gift?</h3>
              <p>A favorite story makes a lovely surprise. Browse the sample shelf for a little inspiration.</p>
              <Link to="/items" className="text-link">Browse the books <span aria-hidden="true">→</span></Link>
            </article>
          </div>
        </div>
      </section>
      <section className="contact-signoff page-width">
        <span aria-hidden="true">✳</span>
        <p>Until then, may your next chapter be a good one.</p>
        <Link to="/" className="text-link">Back to the beginning <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}