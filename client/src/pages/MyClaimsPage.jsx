import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const StatusBadge = ({ status }) => (
  <span className={`dashboard-status is-${status}`}>
    {status.charAt(0).toUpperCase() + status.slice(1)}
  </span>
);

const ClaimThumbnail = ({ item }) => (
  <div className="dashboard-thumb">
    {item?.imageURL ? (
      <img src={item.imageURL} alt={item.title} />
    ) : (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m21 15-5-5L5 20" />
      </svg>
    )}
  </div>
);

const ClaimRow = ({ claim }) => (
  <article className="dashboard-row">
    <ClaimThumbnail item={claim.item} />
    <div className="dashboard-row-content">
      <div className="dashboard-row-heading">
        <div className="min-w-0">
          <h3>{claim.item?.title ?? "Item deleted"}</h3>
          <div className="dashboard-row-meta">
            <span>{claim.item?.location ?? "Location unavailable"}</span>
            {claim.item?.type && (
              <span className={`item-type-text ${claim.item.type === "lost" ? "is-lost" : "is-found"}`}>
                {claim.item.type.toUpperCase()}
              </span>
            )}
          </div>
        </div>
        <StatusBadge status={claim.status} />
      </div>

      {claim.status === "approved" && claim.item?.postedBy && (
        <div className="dashboard-contact">
          <strong>Claim approved — contact the owner to collect your item.</strong>
          <span>{claim.item.postedBy.name}</span>
          <a href={`mailto:${claim.item.postedBy.email}`}>
            {claim.item.postedBy.email}
          </a>
        </div>
      )}
    </div>

    {claim.item?._id && (
      <Link className="dashboard-view-link" to={`/items/${claim.item._id}`}>
        View
        <span aria-hidden="true">→</span>
      </Link>
    )}
  </article>
);

const ClaimsSection = ({ title, items, dotClass = "" }) =>
  items.length > 0 && (
    <section className="dashboard-section">
      <h2 className="dashboard-section-title">
        <span className={`dashboard-section-dot ${dotClass}`} />
        {title} · {items.length}
      </h2>
      <div className="dashboard-list">
        {items.map((claim) => (
          <ClaimRow key={claim._id} claim={claim} />
        ))}
      </div>
    </section>
  );

const MyClaimsPage = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyClaims = async () => {
      try {
        const { data } = await api.get("/claims/my/all");
        setClaims(data);
      } catch {
        setError("Failed to load your claims");
      } finally {
        setLoading(false);
      }
    };
    fetchMyClaims();
  }, []);

  const pending = claims.filter((claim) => claim.status === "pending");
  const approved = claims.filter((claim) => claim.status === "approved");
  const rejected = claims.filter((claim) => claim.status === "rejected");

  if (loading) {
    return (
      <div className="dashboard-page dashboard-loading" aria-label="Loading claims">
        {[...Array(3)].map((_, index) => (
          <div className="dashboard-loading-row animate-pulse" key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-message" role="alert">
        <span className="section-eyebrow">Dashboard</span>
        <h1>{error}</h1>
      </div>
    );
  }

  return (
    <div className="dashboard-page animate-fade-up">
      <header className="dashboard-heading">
        <div>
          <span className="section-eyebrow">Your activity</span>
          <h1>My Claims</h1>
          <p>
            {claims.length} {claims.length === 1 ? "claim" : "claims"} submitted
          </p>
        </div>
      </header>

      {claims.length === 0 && (
        <div className="dashboard-empty">
          <h2>No claims yet</h2>
          <p>Browse campus listings to find an item that belongs to you.</p>
          <Link to="/items" className="btn-primary">
            Browse items
          </Link>
        </div>
      )}

      <ClaimsSection title="Pending" items={pending} dotClass="is-pending" />
      <ClaimsSection title="Approved" items={approved} dotClass="is-approved" />
      <ClaimsSection title="Rejected" items={rejected} dotClass="is-rejected" />
    </div>
  );
};

export default MyClaimsPage;
