import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "../Context/AuthContext.jsx";
import AuthForm from "./AuthForm.jsx";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = [
    {
      name: "firstname",
      label: "First Name",
      required: true,
    },
    {
      name: "lastname",
      label: "Last Name",
      required: true,
    },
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
    {
      name: "confirmation",
      label: "Confirm Password",
      type: "password",
      required: true,
    },
  ];

  async function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const firstname = form.get("firstname");
    const lastname = form.get("lastname");
    const email = form.get("email");
    const password = form.get("password");
    const confirmation = form.get("confirmation");

    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await register({
        firstname,
        lastname,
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
      title="Create an Account"
      subtitle="Sign up to reserve books."
      fields={fields}
      buttonText="Register"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    >
      <p>
        Already have an account? <Link to="/login">Log In</Link>.
      </p>
    </AuthForm>
  );
}

export default Register;
