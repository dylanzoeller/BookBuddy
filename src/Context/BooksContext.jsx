import { createContext, useContext, useEffect, useState } from "react";

import { useAuth } from "./AuthContext.jsx";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

const BooksContext = createContext();

export function BooksProvider({ children }) {
  const { token, request, getAccount } = useAuth();

  const [books, setBooks] = useState([]);
  const [booksLoading, setBooksLoading] = useState(true);
  const [booksError, setBooksError] = useState("");

  async function getBooks() {
    setBooksLoading(true);
    setBooksError("");

    try {
      const response = await fetch(`${API}/books`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load books.");
      }

      setBooks(data);
    } catch (error) {
      setBooksError(error.message);
    }

    setBooksLoading(false);
  }

  async function getBook(id) {
    const response = await fetch(`${API}/books/${id}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load book.");
    }

    return data;
  }

  async function reserveBook(bookId) {
    if (!token) {
      throw new Error("Please log in first.");
    }

    await request("/reservations", {
      method: "POST",
      body: JSON.stringify({
        bookId: Number(bookId),
      }),
    });

    await getBooks();
    await getAccount();
  }

  async function returnBook(reservationId) {
    await request(`/reservations/${reservationId}`, {
      method: "DELETE",
    });

    await getBooks();
    await getAccount();
  }

  useEffect(() => {
    getBooks();
  }, []);

  const value = {
    books,
    booksLoading,
    booksError,
    getBooks,
    getBook,
    reserveBook,
    returnBook,
  };

  return (
    <BooksContext.Provider value={value}>{children}</BooksContext.Provider>
  );
}

export function useBooks() {
  return useContext(BooksContext);
}
