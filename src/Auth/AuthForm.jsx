function AuthForm({
  title,
  subtitle,
  fields,
  buttonText,
  onSubmit,
  loading,
  error,
  children,
}) {
  return (
    <section className="auth-card">
      <h1>{title}</h1>

      <p>{subtitle}</p>

      <form onSubmit={onSubmit}>
        {fields.map((field) => (
          <label key={field.name}>
            {field.label}
            <input {...field} />
          </label>
        ))}

        {error && <p className="message error">{error}</p>}

        <button type="submit" className="button primary" disabled={loading}>
          {loading ? "Please wait..." : buttonText}
        </button>
      </form>

      {children}
    </section>
  );
}

export default AuthForm;
