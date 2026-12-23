import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { searchCitySuggestions } from "../utils/api";
import { getContrastText } from "../utils/weatherConfig";

export default function SearchBar({
  onSearch,
  onSelectCoords,
  onLocate,
  onEscapeClear,
  hasActiveView = false,
  loading,
  theme,
}) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [focused, setFocused] = useState(false);
  const [fetchingSuggestions, setFetchingSuggestions] = useState(false);

  const formRef = useRef(null);
  const inputRef = useRef(null);
  const skipNextFetchRef = useRef(false);

  const tc = theme.textColor;
  const muted = theme.textMuted;

  // Global keyboard shortcuts: '/' or Ctrl/Cmd+K to focus, Esc to return when idle
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isTyping =
        tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable;

      if (
        (e.key === "/" && !isTyping) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        return;
      }

      if (e.key === "Escape" && !isTyping && hasActiveView) {
        onEscapeClear?.();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [hasActiveView, onEscapeClear]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  // Debounced geocoding suggestions
  useEffect(() => {
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    const trimmed = input.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setDropdownOpen(false);
      setActiveIndex(-1);
      setFetchingSuggestions(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setFetchingSuggestions(true);
      try {
        const results = await searchCitySuggestions(
          trimmed,
          5,
          controller.signal,
        );
        setSuggestions(results);
        setDropdownOpen(results.length > 0);
        setActiveIndex(-1);
      } catch (err) {
        if (err.name !== "AbortError") {
          setSuggestions([]);
          setDropdownOpen(false);
        }
      } finally {
        setFetchingSuggestions(false);
      }
    }, 260);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [input]);

  const selectSuggestion = useCallback(
    (item) => {
      skipNextFetchRef.current = true;
      setInput(item.name);
      setSuggestions([]);
      setDropdownOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
      if (onSelectCoords && item.lat != null && item.lon != null) {
        onSelectCoords(item.lat, item.lon);
      } else {
        onSearch(item.label);
      }
    },
    [onSearch, onSelectCoords],
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dropdownOpen && activeIndex >= 0 && suggestions[activeIndex]) {
      selectSuggestion(suggestions[activeIndex]);
      return;
    }
    if (!input.trim()) return;
    setDropdownOpen(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
    onSearch(input);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      if (!dropdownOpen && suggestions.length > 0) {
        setDropdownOpen(true);
        setActiveIndex(0);
        e.preventDefault();
        return;
      }
      if (dropdownOpen && suggestions.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % suggestions.length);
      }
    } else if (e.key === "ArrowUp") {
      if (dropdownOpen && suggestions.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev <= 0 ? suggestions.length - 1 : prev - 1,
        );
      }
    } else if (e.key === "Escape") {
      if (dropdownOpen) {
        e.preventDefault();
        setDropdownOpen(false);
        setActiveIndex(-1);
      } else if (input) {
        e.preventDefault();
        setInput("");
        setSuggestions([]);
      } else {
        inputRef.current?.blur();
        if (hasActiveView) onEscapeClear?.();
      }
    }
  };

  return (
    <motion.form
      ref={formRef}
      className="search-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Input wrapper + autocomplete dropdown */}
      <div className="search-input-anchor">
        <div
          className="search-input-wrap"
          style={{
            background: theme.glassBg,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: `1px solid ${focused ? theme.accent : theme.glassBorder}`,
          }}
        >
          <svg
            aria-hidden="true"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              marginRight: "10px",
              opacity: 0.72,
              flexShrink: 0,
              color: tc,
            }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => {
              setFocused(true);
              if (suggestions.length > 0) setDropdownOpen(true);
            }}
            onBlur={() => setFocused(false)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search city..."
            disabled={loading}
            className="weather-input"
            aria-label="Search city"
            aria-autocomplete="list"
            aria-expanded={dropdownOpen}
            aria-controls="city-suggestions-listbox"
            aria-activedescendant={
              activeIndex >= 0 ? `city-option-${activeIndex}` : undefined
            }
            role="combobox"
            autoComplete="off"
            style={{
              color: tc,
              "--placeholder-color": muted,
            }}
          />

          {!input && !focused && (
            <kbd
              className="search-shortcut-hint"
              style={{
                color: muted,
                borderColor: theme.glassBorder,
                background: theme.statBg,
              }}
              title="Press / or Ctrl+K to search"
            >
              /
            </kbd>
          )}

          {fetchingSuggestions && input.trim().length >= 2 && (
            <span
              className="search-spinner-dot"
              style={{ background: theme.accent }}
              aria-hidden="true"
            />
          )}

          {input && (
            <button
              type="button"
              onClick={() => {
                setInput("");
                setSuggestions([]);
                setDropdownOpen(false);
                inputRef.current?.focus();
              }}
              className="search-clear-btn"
              style={{ color: muted }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Autocomplete dropdown */}
        <AnimatePresence>
          {dropdownOpen && suggestions.length > 0 && (
            <motion.ul
              id="city-suggestions-listbox"
              role="listbox"
              className="search-dropdown"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              style={{
                background: "rgba(15, 22, 40, 0.82)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: `1px solid ${theme.glassBorder}`,
              }}
            >
              {suggestions.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={item.key}
                    id={`city-option-${idx}`}
                    role="option"
                    aria-selected={isActive}
                    className={`search-dropdown-item${isActive ? " is-active" : ""}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      selectSuggestion(item);
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    style={{
                      color: tc,
                      background: isActive
                        ? "rgba(255, 255, 255, 0.14)"
                        : "transparent",
                    }}
                  >
                    <span className="search-dropdown-name">{item.name}</span>
                    <span
                      className="search-dropdown-meta"
                      style={{ color: muted }}
                    >
                      {[item.state, item.country].filter(Boolean).join(", ")}
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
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
          color: getContrastText(theme.accent),
          border: `1px solid ${theme.glassBorder}`,
          cursor: loading || !input.trim() ? "not-allowed" : "pointer",
          opacity: loading || !input.trim() ? 0.65 : 1,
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
        aria-label="Use my current location"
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
        <svg
          aria-hidden="true"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </motion.button>
    </motion.form>
  );
}
