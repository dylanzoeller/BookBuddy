import { createContext, useContext, useEffect, useState } from "react";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const savedToken = localStorage.getItem("bookBuddyToken") || "";

  const [token, setToken] = useState(savedToken);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  async function request(endpoint, options = {}) {
    const response = await fetch(`${API}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : undefined,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data;
  }

  async function getAccount() {
    if (!token) {
      setUser(null);
      setAuthLoading(false);
      return;
    }

    try {
      const account = await request("/users/me");
      setUser(account);
    } catch (error) {
      logout();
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
      throw new Error(data.message || "Unable to log in.");
    }

    localStorage.setItem("bookBuddyToken", data.token);

    setToken(data.token);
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
  }

  function logout() {
    localStorage.removeItem("bookBuddyToken");

    setToken("");
    setUser(null);
  }

  useEffect(() => {
    getAccount();
  }, [token]);

  const value = {
    token,
    user,
    authLoading,
    login,
    register,
    logout,
    getAccount,
    request,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
