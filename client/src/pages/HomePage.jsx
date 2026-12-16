import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ItemCard from "../components/ItemCard.jsx";
import "./HomePage.css";

const Icon = ({ children, className = "" }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="home-section-heading">
    <span className="home-eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    <p>{description}</p>
  </div>
);

const AnimatedStatValue = ({ value, loading, label }) => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (loading || value === undefined || value === null) {
      return undefined;
    }

    const target = Number(value);
    if (!Number.isFinite(target)) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frameId = window.requestAnimationFrame(() => setCount(target));
      return () => window.cancelAnimationFrame(frameId);
    }

    let startTime;
    let frameId;
    const duration = 850;

    const animate = (timestamp) => {
      if (startTime === undefined) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      setCount(Math.round(target * easedProgress));
      if (progress < 1) frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [value, loading]);

  const hasNumericValue =
    value !== undefined && value !== null && Number.isFinite(Number(value));
  const displayValue = loading
    ? "—"
    : !hasNumericValue
      ? "—"
      : count === null
        ? "0"
        : count.toLocaleString();

  return (
    <p className="home-stat-value" aria-label={`${label}: ${displayValue}`}>
      {displayValue}
    </p>
  );
};

const StatCard = ({ value, label, icon, loading }) => (
  <article className="home-stat-card">
    <span className="home-stat-icon">{icon}</span>
    <div>
      <AnimatedStatValue value={value} loading={loading} label={label} />
      <p className="home-stat-label">{label}</p>
    </div>
  </article>
);

const HomePage = () => {
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [recentItems, setRecentItems] = useState([]);
  const [recentLoading, setRecentLoading] = useState(true);
  const [recentError, setRecentError] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/items/stats");
        setStats(data);
      } catch (error) {
        console.error("Failed to load homepage statistics:", error);
      } finally {
        setStatsLoading(false);
      }
    };

    const fetchRecent = async () => {
      try {
        const { data } = await api.get("/items");
        setRecentItems(data.slice(0, 6));
      } catch (error) {
        console.error("Failed to load recent items:", error);
        setRecentError(true);
      } finally {
        setRecentLoading(false);
      }
    };

    fetchStats();
    fetchRecent();
  }, []);

  return (
    <div className="home-page">
      <section className="home-hero home-bleed">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-eyebrow home-hero-eyebrow">
              <span className="home-eyebrow-dot" />
              FoundIt · Smart Campus Lost and Found
            </span>
            <h1>
              Lost something
              <br />
              on campus?
              <span className="home-title-accent">Let’s bring it back.</span>
            </h1>
            <p className="home-hero-description">
              A shared campus space to report missing belongings, browse recent
              listings, and help items find their way back to their owners.
            </p>
            <div className="home-hero-actions">
              <Link to="/post-item" className="home-button home-button-primary">
                Report Lost Item
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/items" className="home-button home-button-secondary">
                Browse Found Items
              </Link>
            </div>
            <div className="home-hero-note">
              <Icon className="home-note-icon">
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </Icon>
              Built for your campus community
            </div>
          </div>

          <div className="home-hero-visual" aria-hidden="true">
            <div className="home-hero-panel">
              <span className="home-panel-label">CAMPUS LOST &amp; FOUND</span>
              <div className="home-panel-mark">
                <Icon>
                  <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
                  <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21" />
                </Icon>
              </div>
              <p className="home-panel-title">A place for things to find their way back.</p>
              <span className="home-panel-rule" />
              <span className="home-panel-caption">
                Built around your campus community
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-stats-section" aria-label="Campus activity">
        <div className="home-stats-grid">
          <StatCard
            value={statsLoading ? "—" : stats?.totalItems}
            label="Items Reported"
            loading={statsLoading}
            icon={
              <Icon>
                <path d="M8 6h13M8 12h13M8 18h13" />
                <path d="M3 6h.01M3 12h.01M3 18h.01" />
              </Icon>
            }
          />
          <StatCard
            value={statsLoading ? "—" : stats?.resolvedItems}
            label="Items Resolved"
            loading={statsLoading}
            icon={
              <Icon>
                <path d="m5 12 4 4L19 6" />
                <circle cx="12" cy="12" r="10" />
              </Icon>
            }
          />
          <StatCard
            value={statsLoading ? "—" : stats?.totalUsers}
            label="Students Helped"
            loading={statsLoading}
            icon={
              <Icon>
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </Icon>
            }
          />
          <StatCard
            value={statsLoading ? "—" : stats?.totalClaims}
            label="Claims Made"
            loading={statsLoading}
            icon={
              <Icon>
                <path d="M9 12 11 14 15 10" />
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
              </Icon>
            }
          />
        </div>
      </section>

      <section className="home-features-section">
        <SectionHeading
          eyebrow="A simpler way to reconnect"
          title="Everything you need, all in one place."
          description="From the first report to a safe handoff, find the right next step."
        />
        <div className="home-features-grid">
          <Link to="/post-item" className="home-feature-card">
            <span className="home-feature-icon feature-violet">
              <Icon>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </Icon>
            </span>
            <span className="home-feature-kicker">01 · REPORT</span>
            <h3>Report a lost item</h3>
            <p>Share what went missing and where you last saw it.</p>
            <span className="home-feature-link">
              Create a report <span aria-hidden="true">→</span>
            </span>
          </Link>

          <Link to="/post-item" className="home-feature-card">
            <span className="home-feature-icon feature-lilac">
              <Icon>
                <path d="M12 5v14M5 12h14" />
                <circle cx="12" cy="12" r="9" />
              </Icon>
            </span>
            <span className="home-feature-kicker">02 · HELP OUT</span>
            <h3>Report a found item</h3>
            <p>Help a classmate by sharing something you picked up.</p>
            <span className="home-feature-link">
              Share a found item <span aria-hidden="true">→</span>
            </span>
          </Link>

          <Link to="/items" className="home-feature-card">
            <span className="home-feature-icon feature-blue">
              <Icon>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </Icon>
            </span>
            <span className="home-feature-kicker">03 · EXPLORE</span>
            <h3>Search campus listings</h3>
            <p>Browse recent posts and narrow down what you’re looking for.</p>
            <span className="home-feature-link">
              Browse listings <span aria-hidden="true">→</span>
            </span>
          </Link>

          <Link to="/items" className="home-feature-card">
            <span className="home-feature-icon feature-green">
              <Icon>
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </Icon>
            </span>
            <span className="home-feature-kicker">04 · RECONNECT</span>
            <h3>Claim with confidence</h3>
            <p>Send a claim to the owner and reconnect through a secure process.</p>
            <span className="home-feature-link">
              Find an item <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="home-steps-section" id="how-it-works">
        <SectionHeading
          eyebrow="Simple by design"
          title="From lost to found in three steps."
          description="A clear path to help campus belongings find their way home."
        />
        <div className="home-steps-grid">
          <article className="home-step-card">
            <span className="home-step-number">01</span>
            <span className="home-step-icon">
              <Icon>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </Icon>
            </span>
            <h3>Post the details</h3>
            <p>Report a lost item or share something you found on campus.</p>
          </article>
          <article className="home-step-card">
            <span className="home-step-number">02</span>
            <span className="home-step-icon">
              <Icon>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </Icon>
            </span>
            <h3>Explore listings</h3>
            <p>Search recent posts to spot a possible match.</p>
          </article>
          <article className="home-step-card">
            <span className="home-step-number">03</span>
            <span className="home-step-icon">
              <Icon>
                <path d="M20 7 10 17l-5-5" />
                <path d="M21 12a9 9 0 1 1-3-6.7" />
              </Icon>
            </span>
            <h3>Reconnect safely</h3>
            <p>Submit a claim so the owner can verify and arrange a handoff.</p>
          </article>
        </div>
      </section>

      <section className="home-recent-section">
        <div className="home-recent-heading">
          <div>
            <span className="home-eyebrow">From around campus</span>
            <h2>Recently reported</h2>
            <p>See what’s been lost and found lately.</p>
          </div>
          <Link to="/items" className="home-text-link">
            View all items <span aria-hidden="true">→</span>
          </Link>
        </div>

        {recentLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
              >
                <div className="h-48 bg-gray-100" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : recentError ? (
          <div className="home-empty-state">
            <h3>Recent items are unavailable right now</h3>
            <p>Please try browsing all campus listings instead.</p>
            <Link to="/items" className="home-text-link">
              Browse listings <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : recentItems.length === 0 ? (
          <div className="home-empty-state">
            <span className="home-empty-icon">
              <Icon>
                <path d="M8 6h13M8 12h13M8 18h13" />
                <path d="M3 6h.01M3 12h.01M3 18h.01" />
              </Icon>
            </span>
            <h3>No items reported yet</h3>
            <p>Be the first to share a lost or found item with your campus.</p>
            <Link to="/post-item" className="home-text-link">
              Create a report <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentItems.map((item, index) => (
              <ItemCard key={item._id} item={item} index={index} />
            ))}
          </div>
        )}

        {recentItems.length > 0 && (
          <div className="home-recent-more">
            <Link to="/items" className="home-button home-button-secondary">
              View all items <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </section>

      <section className="home-cta home-bleed">
        <div className="home-cta-glow" aria-hidden="true" />
        <div className="home-cta-content">
          <span className="home-cta-mark">
            <Icon>
              <path d="M20 7 10 17l-5-5" />
              <path d="M21 12a9 9 0 1 1-3-6.7" />
            </Icon>
          </span>
          <span className="home-cta-eyebrow">Small act. Big relief.</span>
          <h2>Help something find its way home.</h2>
          <p>
            Report an item or browse campus listings. Your next step could make
            someone’s day.
          </p>
          <div className="home-hero-actions home-cta-actions">
            <Link to="/post-item" className="home-button home-button-light">
              Report an Item <span aria-hidden="true">→</span>
            </Link>
            <Link to="/items" className="home-button home-button-on-dark">
              Browse Listings
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
