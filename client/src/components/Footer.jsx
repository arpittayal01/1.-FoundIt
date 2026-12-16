import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer-inner">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link to="/" className="site-footer-logo">
            Found<span>It</span>
          </Link>
          <p>
            A campus lost and found platform helping students reconnect with
            their belongings.
          </p>
        </div>

        <div className="site-footer-navigation">
          <h2>Explore</h2>
          <div className="site-footer-links">
            <Link to="/">Home</Link>
            <Link to="/items">Lost &amp; Found</Link>
            <Link to="/post-item">Report an Item</Link>
            <Link to="/my-posts">My Posts</Link>
            <Link to="/my-claims">My Claims</Link>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© 2026 FoundIt. All Rights Reserved.</p>
        <p>Designed &amp; Customized by Arpit Tayal</p>
      </div>
    </div>
  </footer>
);

export default Footer;
