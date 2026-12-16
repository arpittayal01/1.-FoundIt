import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", formData);
      login(data);
      toast.success(`Welcome back, ${data.name.split(" ")[0]}!`);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <Link to="/" className="auth-brand">
          Found<span>It</span>
        </Link>
        <div className="auth-aside-content">
          <span className="auth-aside-eyebrow">Campus lost &amp; found</span>
          <h1>A shared place to reconnect with what matters.</h1>
          <p>Sign in to manage your reports and claims.</p>
        </div>
        <span className="auth-aside-foot">FoundIt · Campus community</span>
      </aside>

      <section className="auth-content">
        <div className="auth-form-wrap">
          <header className="auth-heading">
            <span className="section-eyebrow">Your account</span>
            <h2>Welcome back</h2>
            <p>Sign in to continue to FoundIt.</p>
          </header>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label className="form-label" htmlFor="login-email">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@university.edu"
                className="form-control"
              />
            </div>

            <div className="auth-field">
              <label className="form-label" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                name="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                className="form-control"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary auth-submit disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="auth-switch">
            Don&apos;t have an account?{" "}
            <Link to="/register">Create one</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
