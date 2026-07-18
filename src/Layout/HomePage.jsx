import { Link } from "react-router";

import { useBooks } from "../Context/BooksContext.jsx";
import BookCard from "../Books/BookCard.jsx";

function HomePage() {
  const { books } = useBooks();

  const featuredBooks = books.filter((book) => book.available).slice(0, 4);

  return (
    <>
      <section className="hero">
        <h1>Book Buddy</h1>

        <p>
          Browse the catalog, discover your next favorite book, and reserve
          available books online.
        </p>

        <div className="hero-actions">
          <Link to="/books" className="button primary">
            Browse Books
          </Link>

          <Link to="/register" className="button secondary">
            Create an Account
          </Link>
        </div>
      </section>

      <section>
        <h2>Featured Books</h2>

        <Link to="/books">View Full Catalog</Link>
      </section>

      <div className="book-grid">
        {featuredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default HomePage;
