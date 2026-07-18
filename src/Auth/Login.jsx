import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../Context/AuthContext.jsx";
import AuthForm from "./AuthForm.jsx";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = [
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      required: true,
    },
  ];

  async function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const email = form.get("email");
    const password = form.get("password");

    setLoading(true);
    setError("");

    try {
      await login({
        email,
        password,
      });

      navigate("/account");
    } catch (error) {
      setError(error.message);
    }

    setLoading(false);
  }

  return (
    <AuthForm
      title="Welcome Back"
      subtitle="Log in to reserve books."
      fields={fields}
      buttonText="Log In"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    >
      <p>
        New to Book Buddy? <Link to="/register">Create an account</Link>.
      </p>
    </AuthForm>
  );
}

export default Login;
