import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";
import ClaimsPanel from "../components/ClaimsPanel";

const ItemThumbnail = ({ item }) => (
  <div className="dashboard-thumb">
    {item.imageURL ? (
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

const MyPostsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const { data } = await api.get("/items/my");
        setItems(data);
      } catch {
        setError("Failed to load your items");
      } finally {
        setLoading(false);
      }
    };
    fetchMyItems();
  }, []);

  const handleDelete = async (itemId) => {
    const confirmed = window.confirm("Are you sure you want to delete this item?");
    if (!confirmed) return;

    setDeletingId(itemId);
    try {
      await api.delete(`/items/${itemId}`);
      setItems((previous) => previous.filter((item) => item._id !== itemId));
      toast.success("Item deleted successfully");
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Failed to delete item");
    } finally {
      setDeletingId(null);
    }
  };

  const activeItems = items.filter((item) => item.status === "active");
  const resolvedItems = items.filter((item) => item.status === "resolved");

  if (loading) {
    return (
      <div className="dashboard-page dashboard-loading" aria-label="Loading posts">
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

  const ItemRow = ({ item }) => (
    <article className="dashboard-row card-hover">
      <ItemThumbnail item={item} />
      <div className="dashboard-row-content">
        <div className="dashboard-row-heading">
          <div className="min-w-0">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
          <div className="detail-badges">
            <span className={`item-type-badge ${item.type === "lost" ? "is-lost" : "is-found"}`}>
              {item.type?.toUpperCase()}
            </span>
            <span className={`item-status-badge ${item.status === "resolved" ? "is-resolved" : "is-active"}`}>
              {item.status}
            </span>
          </div>
        </div>

        <div className="dashboard-row-meta">
          <span>{item.location}</span>
          <span>{item.category}</span>
        </div>

        <div className="dashboard-row-actions">
          <Link to={`/items/${item._id}`}>View item</Link>
          <button
            type="button"
            onClick={() => handleDelete(item._id)}
            disabled={deletingId === item._id}
          >
            {deletingId === item._id ? "Deleting..." : "Delete"}
          </button>
        </div>
        <ClaimsPanel itemId={item._id} itemStatus={item.status} />
      </div>
    </article>
  );

  return (
    <div className="dashboard-page animate-fade-up">
      <header className="dashboard-heading">
        <div>
          <span className="section-eyebrow">Your activity</span>
          <h1>My Posts</h1>
          <p>
            {items.length} {items.length === 1 ? "item" : "items"} posted
            {resolvedItems.length > 0 && ` · ${resolvedItems.length} resolved`}
          </p>
        </div>
        <Link to="/post-item" className="btn-primary dashboard-action">
          Report an item
        </Link>
      </header>

      {items.length === 0 && (
        <div className="dashboard-empty">
          <h2>No items posted yet</h2>
          <p>Report a lost or found item to get started.</p>
          <Link to="/post-item" className="btn-primary">
            Create a report
          </Link>
        </div>
      )}

      {activeItems.length > 0 && (
        <section className="dashboard-section">
          <h2 className="dashboard-section-title">
            <span className="dashboard-section-dot" />
            Active · {activeItems.length}
          </h2>
          <div className="dashboard-list">
            {activeItems.map((item) => (
              <ItemRow key={item._id} item={item} />
            ))}
          </div>
        </section>
      )}

      {resolvedItems.length > 0 && (
        <section className="dashboard-section">
          <h2 className="dashboard-section-title">
            <span className="dashboard-section-dot is-resolved" />
            Resolved · {resolvedItems.length}
          </h2>
          <div className="dashboard-list is-resolved">
            {resolvedItems.map((item) => (
              <ItemRow key={item._id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MyPostsPage;
