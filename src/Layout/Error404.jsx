import { Link } from "react-router";

function Error404() {
  return (
    <section className="center-card">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>That page appears to be missing from the shelves.</p>

      <Link to="/books" className="button primary">
        Return to Books
      </Link>
    </section>
  );
}

export default Error404;
