import "./BookCollection.css";
import BookCard from "./BookCard";

const books = [
  { title: "Quiet Bloom", price: 24, oldPrice: 50, image: "book-1.png" },
  { title: "Sea of Light", price: 17, oldPrice: 20, image: "book-2.png" },
  { title: "Golden Silence", price: 12, oldPrice: 23, image: "book-3.png" },
  { title: "House of Ferns", price: 19, oldPrice: 25, image: "book-4.png" },
  { title: "Soft Horizon", price: 20, oldPrice: 25, image: "book-5.png" },
  { title: "Morning Glass", price: 7, oldPrice: 10, image: "book-6.png" }
];

export default function BookCollection({ onAdd }) {
  return (
    <section className="collection" id="store">
      <div className="wrap">
        <p>Book Collection</p>
        <h2>My Books</h2>
        <div className="shelf">
          {books.map((book) => (
            <BookCard key={book.title} book={book} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  );
}
