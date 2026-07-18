import { Route, Routes } from "react-router";

import Layout from "./Layout/Layout.jsx";
import HomePage from "./Layout/HomePage.jsx";
import Error404 from "./Layout/Error404.jsx";

import Books from "./Books/Books.jsx";
import SingleBookView from "./Books/SingleBookView.jsx";

import Login from "./Auth/Login.jsx";
import Register from "./Auth/Register.jsx";
import Account from "./Auth/Account.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route path="books" element={<Books />} />

        <Route path="books/:id" element={<SingleBookView />} />

        <Route path="login" element={<Login />} />

        <Route path="register" element={<Register />} />

        <Route path="account" element={<Account />} />

        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}

export default App;
