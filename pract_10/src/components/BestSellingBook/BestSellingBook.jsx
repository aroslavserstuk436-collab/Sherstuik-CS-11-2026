import "./BestSellingBook.css";

export default function BestSellingBook() {
  return (
    <section className="wrap best-selling" id="home">
      <div>
        <p>Over 4000 Amazon Reviews</p>
        <h1>Best selling book</h1>
        <p>
          Our bookstore is a welcoming place for readers, writers, and curious
          minds.
        </p>
        <a className="button" href="#store">
          View more
        </a>
      </div>
      <img
        src="/images/two-new-books-wrappers-4.jpg"
        alt="Everything Inside You by Virginia Burton"
      />
    </section>
  );
}
