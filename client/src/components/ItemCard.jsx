import { Link } from "react-router-dom";

const TypeBadge = ({ type }) => (
  <span className={`item-type-badge ${type === "lost" ? "is-lost" : "is-found"}`}>
    {type?.toUpperCase()}
  </span>
);

const StatusBadge = ({ status }) => (
  <span className={`item-status-badge ${status === "resolved" ? "is-resolved" : "is-active"}`}>
    {status}
  </span>
);

const ItemCard = ({ item, index = 0 }) => (
  <Link
    to={`/items/${item._id}`}
    className="item-card card-hover animate-fade-up"
    style={{ animationDelay: `${index * 0.06}s` }}
  >
    <div className="item-card-image">
      {item.imageURL ? (
        <img src={item.imageURL} alt={item.title} loading="lazy" />
      ) : (
        <div className="item-card-no-image">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="8.5" cy="9" r="1.5" />
            <path d="m21 15-5-5L5 20" />
          </svg>
          <span>No image provided</span>
        </div>
      )}
      <TypeBadge type={item.type} />
    </div>

    <div className="item-card-content">
      <div className="item-card-title-row">
        <h3>{item.title}</h3>
        <span className="item-card-date">
          {item.date
            ? new Date(item.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })
            : "—"}
        </span>
      </div>
      <p className="item-card-description">{item.description}</p>
      <div className="item-card-meta">
        <span className="item-card-location">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span>{item.location}</span>
        </span>
        <span className="item-card-category">{item.category}</span>
      </div>
      <div className="item-card-footer">
        <StatusBadge status={item.status} />
        <span className="item-card-view">
          View details
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </div>
  </Link>
);

export default ItemCard;
