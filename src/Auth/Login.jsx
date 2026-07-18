function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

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

    setLoading(true);
    setError("");

    try {
      await login({
        email: form.get("email"),
        password: form.get("password"),
      });

      navigate(location.state?.from || "/account");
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
