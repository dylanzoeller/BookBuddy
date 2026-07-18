import { useState } from "react";
import { Link } from "react-router";

import { useAuth } from "../Context/AuthContext.jsx";
import { useBooks } from "../Context/BooksContext.jsx";

function Account() {
  const { token, user, authLoading } = useAuth();
  const { returnBook } = useBooks();

  const [returningId, setReturningId] = useState(null);
  const [error, setError] = useState("");

  const reservations = user?.reservations || [];

  async function handleReturn(id) {
    setReturningId(id);
    setError("");

    try {
      await returnBook(id);
    } catch (error) {
      setError(error.message);
    }

    setReturningId(null);
  }

  if (authLoading) {
    return <p>Loading your account...</p>;
  }

  if (!token || !user) {
    return (
      <section className="center-card">
        <h1>Account Required</h1>

        <p>Please log in to view your account.</p>

        <Link to="/login" className="button primary">
          Log In
        </Link>

        <Link to="/register" className="button secondary">
          Register
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>
        {user.firstname} {user.lastname}
      </h1>

      <p>{user.email}</p>

      <h2>Reserved Books</h2>

      {error && <p className="message error">{error}</p>}

      {reservations.length === 0 ? (
        <>
          <p>You don't have any reserved books.</p>

          <Link to="/books" className="button primary">
            Browse Books
          </Link>
        </>
      ) : (
        reservations.map((book) => (
          <article key={book.id} className="reservation-card">
            <img src={book.coverimage} alt={book.title} />

            <div>
              <h3>{book.title}</h3>

              <p>{book.author}</p>

              <button
                className="button secondary"
                disabled={returningId === book.id}
                onClick={() => handleReturn(book.id)}
              >
                {returningId === book.id ? "Returning..." : "Return Book"}
              </button>
            </div>
          </article>
        ))
      )}
    </section>
  );
}

export default Account;
