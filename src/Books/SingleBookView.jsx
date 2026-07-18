import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import { useAuth } from "../Context/AuthContext.jsx";
import { useBooks } from "../Context/BooksContext.jsx";

function SingleBookView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { token } = useAuth();
  const { getBook, reserveBook } = useBooks();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [reserving, setReserving] = useState(false);

  useEffect(() => {
    async function loadBook() {
      setLoading(true);
      setMessage("");

      try {
        const bookData = await getBook(id);
        setBook(bookData);
      } catch (error) {
        setMessage(error.message);
      }

      setLoading(false);
    }

    loadBook();
  }, [id, getBook]);

  async function handleReserve() {
    if (!token) {
      navigate("/login", {
        state: {
          from: `/books/${id}`,
        },
      });

      return;
    }

    setReserving(true);
    setMessage("");

    try {
      await reserveBook(id);

      setBook({
        ...book,
        available: false,
      });

      setMessage("Book reserved successfully.");
    } catch (error) {
      setMessage(error.message);
    }

    setReserving(false);
  }

  if (loading) {
    return <p>Loading book...</p>;
  }

  if (!book) {
    return (
      <section className="center-card">
        <h1>Book Not Found</h1>

        <p>{message}</p>

        <Link to="/books">Back to Books</Link>
      </section>
    );
  }

  let buttonText = "Reserve Book";

  if (!token) {
    buttonText = "Log In to Reserve";
  }

  if (reserving) {
    buttonText = "Reserving...";
  }

  if (!book.available) {
    buttonText = "Not Available";
  }

  return (
    <article className="book-detail">
      <img src={book.coverimage} alt={`Cover of ${book.title}`} />

      <div>
        <Link to="/books">Back to Books</Link>

        <p>{book.available ? "Available" : "Currently Reserved"}</p>

        <h1>{book.title}</h1>

        <p>by {book.author}</p>

        <p>{book.description}</p>

        {message && <p className="message">{message}</p>}

        <button
          className="button primary"
          disabled={!book.available || reserving}
          onClick={handleReserve}
        >
          {buttonText}
        </button>
      </div>
    </article>
  );
}

export default SingleBookView;
