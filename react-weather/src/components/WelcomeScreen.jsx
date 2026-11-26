import { motion } from "framer-motion";

const suggestions = [
  "Mumbai",
  "New York",
  "Tokyo",
  "London",
  "Paris",
  "Sydney",
];

export default function WelcomeScreen({ onSearch, theme }) {
  const tc = theme.textColor;
  const muted = theme.textMuted;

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
          Search any city or tap 📍 to use your location
        </p>
      </div>

      <div className="welcome-chips">
        {suggestions.map((city, i) => (
          <motion.button
            key={city}
            onClick={() => onSearch(city)}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.07 }}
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
    </motion.div>
  );
}
