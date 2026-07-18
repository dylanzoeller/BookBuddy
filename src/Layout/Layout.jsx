import { NavLink, Outlet } from "react-router";

import { useAuth } from "../Context/AuthContext.jsx";

function Layout() {
  const { token, user, logout } = useAuth();

  let accountName = "Account";

  if (user?.firstname) {
    accountName = `${user.firstname}'s Account`;
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <NavLink to="/" className="brand">
          📚 Book Buddy
        </NavLink>

        <nav>
          <NavLink to="/books">Books</NavLink>

          {token ? (
            <>
              <NavLink to="/account">{accountName}</NavLink>

              <button className="link-button" onClick={logout}>
                Log Out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log In</NavLink>

              <NavLink to="/register" className="nav-cta">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </header>

      <main className="page-container">
        <Outlet />
      </main>

      <footer>Book Buddy - Find your next great read.</footer>
    </div>
  );
}

export default Layout;
