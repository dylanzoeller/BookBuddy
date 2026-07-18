import { Link } from "react-router-dom";

function BookCard({ book }) {
  const bookLink = `/books/${book.id}`;
  const status = book.available ? "Available" : "Reserved";
  const statusClass = book.available ? "available" : "reserved";

  return (
    <article className="book-card">
      <Link to={bookLink} className="cover-link">
        <img src={book.coverimage} alt={`Cover of ${book.title}`} />
      </Link>

      <div className="book-card-body">
        <span className={`availability ${statusClass}`}>{status}</span>

        <h3>
          <Link to={bookLink}>{book.title}</Link>
        </h3>

        <p>by {book.author}</p>

        <Link to={bookLink} className="text-link">
          View details →
        </Link>
      </div>
    </article>
  );
}

export default BookCard;
