import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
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
      const { data } = await api.post("/auth/register", formData);
      login(data);
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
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
          <h1>Help your campus community find its way back.</h1>
          <p>Create an account to post items and manage claims.</p>
        </div>
        <span className="auth-aside-foot">FoundIt · Campus community</span>
      </aside>

      <section className="auth-content">
        <div className="auth-form-wrap">
          <header className="auth-heading">
            <span className="section-eyebrow">Get started</span>
            <h2>Create your account</h2>
            <p>Join your campus lost and found community.</p>
          </header>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label className="form-label" htmlFor="register-name">
                Full name
              </label>
              <input
                id="register-name"
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
                className="form-control"
              />
            </div>

            <div className="auth-field">
              <label className="form-label" htmlFor="register-email">
                Email address
              </label>
              <input
                id="register-email"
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
              <label className="form-label" htmlFor="register-password">
                Password
              </label>
              <input
                id="register-password"
                type="password"
                name="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Min 6 characters"
                className="form-control"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary auth-submit disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default RegisterPage;
