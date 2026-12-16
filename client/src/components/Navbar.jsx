import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const getInitialTheme = () => {
  try {
    const theme = window.localStorage.getItem("foundit-theme") === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    return theme;
  } catch (error) {
    console.error("Failed to load saved theme preference:", error);
    document.documentElement.dataset.theme = "light";
    return "light";
  }
};

const getInitials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : parts[0][0].toUpperCase();
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const dropdownRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("foundit-theme", theme);
    } catch (error) {
      console.error("Failed to save theme preference:", error);
    }
  }, [theme]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `site-nav-link${isActive ? " is-active" : ""}`;

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      return nextTheme;
    });
  };

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav-inner">
          <Link to="/" className="site-brand" aria-label="FoundIt home">
            <span className="site-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
                <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21" />
              </svg>
            </span>
            <span className="site-brand-name">Found<span>It</span></span>
          </Link>

          <div className="site-nav-links">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/items" className={navLinkClass}>
              Lost &amp; Found
            </NavLink>
            <NavLink to="/post-item" className={navLinkClass}>
              Report Item
            </NavLink>
            <a className="site-nav-link" href="/#how-it-works">
              How It Works
            </a>
          </div>

          <div className="site-nav-actions">
            {user ? (
              <>
                <Link to="/post-item" className="site-nav-report">
                  Report an item
                </Link>
                <NavLink to="/my-posts" className={navLinkClass}>
                  My Posts
                </NavLink>
                <div className="site-user-menu" ref={dropdownRef}>
                  <button
                    type="button"
                    className="site-user-trigger"
                    aria-label={`Account menu for ${user.name}`}
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((open) => !open)}
                  >
                    {getInitials(user.name)}
                  </button>
                  {dropdownOpen && (
                    <div className="site-user-dropdown">
                      <div className="site-user-summary">
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                      <Link
                        to="/my-posts"
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Posts
                      </Link>
                      <Link
                        to="/my-claims"
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Claims
                      </Link>
                      <button type="button" onClick={handleLogout}>
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="site-nav-login">
                  Sign in
                </Link>
                <Link to="/register" className="site-nav-register">
                  Create account
                </Link>
              </>
            )}
          </div>

          <div className="site-nav-tools">
            <button
              type="button"
              className="site-theme-toggle"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className={`site-menu-toggle${menuOpen ? " is-open" : ""}`}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="site-mobile-menu">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/items"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Lost &amp; Found
            </NavLink>
            <NavLink
              to="/post-item"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Report Item
            </NavLink>
            <a
              className="site-nav-link"
              href="/#how-it-works"
              onClick={() => setMenuOpen(false)}
            >
              How It Works
            </a>
            {user ? (
              <>
                <NavLink
                  to="/my-posts"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  My Posts
                </NavLink>
                <NavLink
                  to="/my-claims"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  My Claims
                </NavLink>
                <div className="site-mobile-account">
                  <span>{user.name}</span>
                  <button type="button" onClick={handleLogout}>
                    Sign out
                  </button>
                </div>
              </>
            ) : (
              <div className="site-mobile-auth">
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="site-nav-register"
                  onClick={() => setMenuOpen(false)}
                >
                  Create account
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
