import { motion } from "framer-motion";

const suggestions = [
  "Mumbai",
  "New York",
  "Tokyo",
  "London",
  "Paris",
  "Sydney",
];

export default function WelcomeScreen({
  onSearch,
  onSelectCoords,
  pinnedCities = [],
  recentCities = [],
  onRemoveRecent,
  theme,
}) {
  const tc = theme.textColor;
  const muted = theme.textMuted;

  const handleSelectSaved = (city) => {
    if (onSelectCoords && city.lat != null && city.lon != null) {
      onSelectCoords(city.lat, city.lon);
    } else {
      onSearch(city.country ? `${city.name}, ${city.country}` : city.name);
    }
  };

  return (
    <motion.div
      className="welcome-wrap"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: "76px", lineHeight: 1 }}
      >
        🌤️
      </motion.div>

      <div>
        <h1 className="welcome-title" style={{ color: tc }}>
          What's the weather like?
        </h1>
        <p className="welcome-sub" style={{ color: muted }}>
          Search any city, press <kbd className="inline-kbd">/</kbd> to type, or
          tap{" "}
          <svg
            aria-hidden="true"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ verticalAlign: "-2px", display: "inline-block" }}
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>{" "}
          for your location
        </p>
      </div>

      {/* Pinned cities */}
      {pinnedCities.length > 0 && (
        <div className="welcome-section">
          <p className="welcome-section-label" style={{ color: muted }}>
            ★ Pinned
          </p>
          <div className="welcome-chips">
            {pinnedCities.map((city) => (
              <motion.button
                key={city.key}
                type="button"
                onClick={() => handleSelectSaved(city)}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="city-chip"
                style={{
                  border: `1px solid ${theme.accent}`,
                  background: theme.glassBg,
                  color: tc,
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                }}
              >
                ★ {city.name}
                {city.country ? (
                  <span style={{ color: muted, marginLeft: "4px" }}>
                    {city.country}
                  </span>
                ) : null}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Recent searches */}
      {recentCities.length > 0 && (
        <div className="welcome-section">
          <p className="welcome-section-label" style={{ color: muted }}>
            Recent
          </p>
          <div className="welcome-chips">
            {recentCities.map((city) => (
              <div key={city.key} className="recent-chip-wrap">
                <motion.button
                  type="button"
                  onClick={() => handleSelectSaved(city)}
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="city-chip recent-chip"
                  style={{
                    border: `1px solid ${theme.glassBorder}`,
                    background: theme.glassBg,
                    color: tc,
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    paddingRight: onRemoveRecent ? "28px" : "18px",
                  }}
                >
                  {city.name}
                  {city.country ? (
                    <span style={{ color: muted, marginLeft: "4px" }}>
                      {city.country}
                    </span>
                  ) : null}
                </motion.button>
                {onRemoveRecent && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveRecent(city.key);
                    }}
                    className="recent-chip-remove"
                    style={{ color: muted }}
                    aria-label={`Remove ${city.name} from recent searches`}
                    title="Remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popular cities */}
      <div className="welcome-section">
        {(pinnedCities.length > 0 || recentCities.length > 0) && (
          <p className="welcome-section-label" style={{ color: muted }}>
            Popular
          </p>
        )}
        <div className="welcome-chips">
          {suggestions.map((city, i) => (
            <motion.button
              key={city}
              type="button"
              onClick={() => onSearch(city)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + i * 0.05 }}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="city-chip"
              style={{
                border: `1px solid ${theme.glassBorder}`,
                background: theme.glassBg,
                color: tc,
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              {city}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
