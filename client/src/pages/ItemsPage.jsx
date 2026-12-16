import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ItemCard from "../components/ItemCard";

const categories = ["Electronics", "Clothing", "Books", "Accessories", "Other"];

const ItemsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (search) params.search = search;
      if (typeFilter) params.type = typeFilter;
      if (categoryFilter) params.category = categoryFilter;
      const { data } = await api.get("/items", { params });
      setItems(data);
    } catch {
      setError("Failed to load items");
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter, categoryFilter]);

  useEffect(() => {
    const debounce = setTimeout(fetchItems, 400);
    return () => clearTimeout(debounce);
  }, [fetchItems]);

  const hasFilters = search || typeFilter || categoryFilter;

  return (
    <div className="items-page">
      <header className="page-heading">
        <span className="section-eyebrow">Campus listings</span>
        <h1>Lost &amp; Found</h1>
        <p>Search reported items and filter by type or category.</p>
      </header>

      <section className="items-filter-panel" aria-label="Search and filter items">
        <label className="items-search">
          <span className="sr-only">Search listings</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            type="search"
            placeholder="Search title, description or location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="items-filter">
          <span className="sr-only">Filter by item type</span>
          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="">All types</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </label>

        <label className="items-filter">
          <span className="sr-only">Filter by category</span>
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setTypeFilter("");
              setCategoryFilter("");
            }}
            className="items-clear"
          >
            Clear filters
          </button>
        )}
      </section>

      {!loading && (
        <p className="items-count" aria-live="polite">
          <strong>{items.length}</strong>{" "}
          {items.length === 1 ? "item" : "items"}
          {hasFilters && " matching your filters"}
        </p>
      )}

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="item-skeleton animate-pulse"
              aria-hidden="true"
            >
              <div className="item-skeleton-image" />
              <div className="item-skeleton-content">
                <span />
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="items-message items-message-error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="items-empty-state">
          <span className="items-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </span>
          <h2>No items found</h2>
          <p>Try adjusting your search or filters.</p>
          <Link to="/post-item" className="btn-primary items-report-link">
            Report an item
          </Link>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, index) => (
            <ItemCard key={item._id} item={item} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ItemsPage;
