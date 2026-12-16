import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <div className="not-found-page animate-fade-up">
    <p className="not-found-code" aria-hidden="true">404</p>
    <span className="section-eyebrow">Page unavailable</span>
    <h1>We couldn&apos;t find that page</h1>
    <p>
      The page may have moved or the address may be incorrect. Choose a route
      below to continue.
    </p>
    <div className="not-found-actions">
      <Link to="/" className="btn-primary">Back to home</Link>
      <Link to="/items" className="btn-outline">Browse listings</Link>
    </div>
  </div>
);

export default NotFoundPage;
