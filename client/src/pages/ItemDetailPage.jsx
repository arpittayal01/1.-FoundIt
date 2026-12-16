import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const DetailIcon = ({ children }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const DetailRow = ({ icon, label, value }) => (
  <div className="detail-row">
    <span className="detail-icon">{icon}</span>
    <div>
      <p className="detail-label">{label}</p>
      <p className="detail-value">{value || "—"}</p>
    </div>
  </div>
);

const ItemDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState(false);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [claiming, setClaiming] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState("");
  const [claimError, setClaimError] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await api.get(`/items/${id}`);
        setItem(data);
      } catch {
        setError("Item not found");
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const handleClaim = async () => {
    setClaimError("");
    setClaimSuccess("");
    setClaiming(true);
    try {
      await api.post(`/claims/${id}`);
      setClaimSuccess(
        "Claim submitted! The owner will review your request. Check your email for confirmation.",
      );
    } catch (requestError) {
      setClaimError(
        requestError.response?.data?.message || "Failed to submit claim",
      );
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="detail-page detail-loading" aria-label="Loading item">
        <div className="detail-loading-image animate-pulse" />
        <div className="detail-loading-line animate-pulse" />
        <div className="detail-loading-line short animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-message" role="alert">
        <span className="section-eyebrow">Listing unavailable</span>
        <h1>{error}</h1>
        <p>This item may have been removed or the link may be incorrect.</p>
        <button type="button" onClick={() => navigate(-1)} className="btn-outline page-message-action">
          Go back
        </button>
      </div>
    );
  }

  const isOwner = user && item && item.postedBy._id === user._id;
  const isLoggedIn = !!user;
  const isResolved = item?.status === "resolved";

  return (
    <div className="detail-page animate-fade-up">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="detail-back"
      >
        <span aria-hidden="true">←</span> Back to listings
      </button>

      <article className="detail-card">
        {item.imageURL ? (
          <div className="detail-image-wrap">
            <img
              src={item.imageURL}
              alt={item.title}
              onClick={() => setLightbox(true)}
              className="detail-image"
            />
            <span className="detail-image-hint">View photo</span>
            {lightbox && (
              <div
                className="detail-lightbox"
                role="presentation"
                onClick={() => setLightbox(false)}
              >
                <div className="detail-lightbox-content">
                  <img src={item.imageURL} alt={item.title} />
                  <button
                    type="button"
                    aria-label="Close image"
                    onClick={() => setLightbox(false)}
                  >
                    ×
                  </button>
                  <p>Click outside the image to close</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="detail-image-placeholder">
            <DetailIcon>
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="8.5" cy="9" r="1.5" />
              <path d="m21 15-5-5L5 20" />
            </DetailIcon>
            <span>No photo provided</span>
          </div>
        )}

        <div className="detail-content">
          <div className="detail-heading">
            <div>
              <span className="section-eyebrow">Item details</span>
              <h1>{item.title}</h1>
            </div>
            <div className="detail-badges">
              <span className={`item-type-badge ${item.type === "lost" ? "is-lost" : "is-found"}`}>
                {item.type?.toUpperCase()}
              </span>
              <span className={`item-status-badge ${isResolved ? "is-resolved" : "is-active"}`}>
                {item.status}
              </span>
            </div>
          </div>

          <div className="detail-meta-grid">
            <DetailRow
              icon={<DetailIcon><path d="M4 7h16M4 12h16M4 17h16" /><path d="M8 4v16" /></DetailIcon>}
              label="Category"
              value={item.category}
            />
            <DetailRow
              icon={<DetailIcon><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></DetailIcon>}
              label="Location"
              value={item.location}
            />
            <DetailRow
              icon={<DetailIcon><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></DetailIcon>}
              label="Date"
              value={
                item.date
                  ? new Date(item.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "—"
              }
            />
            <DetailRow
              icon={<DetailIcon><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></DetailIcon>}
              label="Posted by"
              value={item.postedBy?.name}
            />
          </div>

          <section className="detail-description">
            <h2>Description</h2>
            <p>{item.description}</p>
          </section>

          <div className="detail-claim-area">
            {isResolved && (
              <div className="detail-notice">
                <strong>This item has been resolved</strong>
                <span>It has been successfully claimed.</span>
              </div>
            )}

            {!isResolved && isOwner && (
              <div className="detail-notice">
                <strong>This is your posted item</strong>
                <span>You&apos;ll be notified when someone submits a claim.</span>
              </div>
            )}

            {!isResolved && !isOwner && !isLoggedIn && (
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="btn-primary detail-claim-button"
              >
                Sign in to claim this item
              </button>
            )}

            {!isResolved && !isOwner && isLoggedIn && (
              <div>
                {claimSuccess && (
                  <div className="detail-feedback is-success" role="status">
                    {claimSuccess}
                  </div>
                )}
                {claimError && (
                  <div className="detail-feedback is-error" role="alert">
                    {claimError}
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleClaim}
                  disabled={claiming || !!claimSuccess}
                  className="btn-primary detail-claim-button disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {claiming
                    ? "Submitting claim..."
                    : claimSuccess
                      ? "Claim submitted"
                      : "Submit a claim"}
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ItemDetailPage;
