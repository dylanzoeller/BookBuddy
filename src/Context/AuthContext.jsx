import { createContext, useContext, useEffect, useState } from "react";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const savedToken = localStorage.getItem("bookBuddyToken") || "";

  const [token, setToken] = useState(savedToken);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(savedToken));

  async function getAccount(currentToken) {
    if (!currentToken) {
      setUser(null);
      setAuthLoading(false);
      return;
    }

    setAuthLoading(true);

    try {
      const response = await fetch(`${API}/users/me`, {
        headers: {
          Authorization: `Bearer ${currentToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load account.");
      }

      setUser(data);
    } catch (error) {
      localStorage.removeItem("bookBuddyToken");
      setToken("");
      setUser(null);
    }

    setAuthLoading(false);
  }

  async function login(credentials) {
    const response = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Invalid email or password.");
    }

    localStorage.setItem("bookBuddyToken", data.token);

    setToken(data.token);

    return data;
  }

  async function register(newUser) {
    const response = await fetch(`${API}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to register.");
    }

    localStorage.setItem("bookBuddyToken", data.token);

    setToken(data.token);
    setUser(data.user);

    return data;
  }

  async function request(endpoint, options = {}) {
    const response = await fetch(`${API}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    let data = null;

    if (response.status !== 204) {
      data = await response.json();
    }

    if (!response.ok) {
      throw new Error(data?.message || "Something went wrong.");
    }

    return data;
  }

  function logout() {
    localStorage.removeItem("bookBuddyToken");

    setToken("");
    setUser(null);
    setAuthLoading(false);
  }

  useEffect(() => {
    getAccount(token);
  }, [token]);

  const value = {
    token,
    user,
    authLoading,
    login,
    register,
    logout,
    getAccount: () => getAccount(token),
    request,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
