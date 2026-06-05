import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { getApiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import AuthShell from "./AuthShell.jsx";

export default function SignupPage() {
  const navigate = useNavigate();
  const { isAuthenticated, signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signup(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getApiError(err, "Unable to create account"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Create account"
      subtitle="Secure vault"
      footerText="Already have an account?"
      footerLink="/login"
      footerLinkText="Sign in"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        {error && <div className="alert alert-danger">{error}</div>}
        <label className="field-label" htmlFor="name">
          Name
        </label>
        <input
          className="input"
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(event) =>
            setForm((current) => ({ ...current, name: event.target.value }))
          }
          required
        />

        <label className="field-label" htmlFor="email">
          Email
        </label>
        <input
          className="input"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) =>
            setForm((current) => ({ ...current, email: event.target.value }))
          }
          required
        />

        <label className="field-label" htmlFor="password">
          Password
        </label>
        <input
          className="input"
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={form.password}
          onChange={(event) =>
            setForm((current) => ({ ...current, password: event.target.value }))
          }
          required
        />

        <button className="button-primary w-full" disabled={submitting} type="submit">
          <UserPlus size={18} aria-hidden="true" />
          {submitting ? "Creating account" : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
