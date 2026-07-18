import { useState } from "react";

import { useBooks } from "../Context/BooksContext.jsx";
import BookCard from "./BookCard.jsx";

function Books() {
  const { books, booksLoading, booksError, getBooks } = useBooks();

  const [search, setSearch] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const filteredBooks = books.filter((book) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm);

    if (availableOnly) {
      return matchesSearch && book.available;
    }

    return matchesSearch;
  });

  return (
    <section>
      <h1>Library Catalog</h1>

      <p>
        {filteredBooks.length} book
        {filteredBooks.length !== 1 && "s"}
      </p>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={(event) => setAvailableOnly(event.target.checked)}
        />
        Available Only
      </label>

      {booksLoading && <p>Loading books...</p>}

      {booksError && (
        <div>
          <p>{booksError}</p>

          <button onClick={getBooks}>Try Again</button>
        </div>
      )}

      {!booksLoading && !booksError && filteredBooks.length === 0 && (
        <p>No books found.</p>
      )}

      <div className="book-grid">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}

export default Books;
