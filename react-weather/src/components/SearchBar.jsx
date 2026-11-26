import { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch, onLocate, loading, theme }) {
  const [input, setInput] = useState("");
  const tc = theme.textColor;
  const muted = theme.textMuted;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(input);
  };

  return (
    <motion.form
      className="search-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Input wrapper */}
      <div
        className="search-input-wrap"
        style={{
          background: theme.glassBg,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `1px solid ${theme.glassBorder}`,
        }}
      >
        <span style={{ fontSize: "17px", marginRight: "10px", opacity: 0.7 }}>
          🔍
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search city..."
          disabled={loading}
          className="weather-input"
          style={{
            color: tc,
            "--placeholder-color": muted,
          }}
        />
        {input && (
          <button
            type="button"
            onClick={() => setInput("")}
            className="search-clear-btn"
            style={{ color: muted }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Search button */}
      <motion.button
        type="submit"
        disabled={loading || !input.trim()}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="search-submit-btn"
        style={{
          background: theme.accent,
          color: theme.textColor === "#ffffff" ? "#fff" : "#1a1200",
          cursor: loading || !input.trim() ? "not-allowed" : "pointer",
          opacity: loading || !input.trim() ? 0.45 : 1,
          boxShadow: `0 4px 20px ${theme.accent}55`,
        }}
      >
        Search
      </motion.button>

      {/* Location button */}
      <motion.button
        type="button"
        onClick={onLocate}
        disabled={loading}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        title="Use my location"
        className="search-locate-btn"
        style={{
          border: `1px solid ${theme.glassBorder}`,
          background: theme.glassBg,
          color: tc,
          cursor: loading ? "not-allowed" : "pointer",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          opacity: loading ? 0.45 : 1,
        }}
      >
        📍
      </motion.button>
    </motion.form>
  );
}
