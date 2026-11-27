import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWeather } from "./hooks/useWeather";
import { getTheme } from "./utils/weatherConfig";
import ParticleBackground from "./components/ParticleBackground";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastStrip from "./components/ForecastStrip";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import WelcomeScreen from "./components/WelcomeScreen";

const DEFAULT_THEME = {
  gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  particleColor: "#6fa3ef",
  accent: "#6fa3ef",
  textColor: "#ffffff",
  textMuted: "rgba(255,255,255,0.55)",
  glassBg: "rgba(255,255,255,0.1)",
  glassBorder: "rgba(255,255,255,0.2)",
  statBg: "rgba(255,255,255,0.08)",
};

// Light mode overlay — blends over the weather gradient
const LIGHT_OVERLAY = "rgba(255,255,255,0.18)";

export default function App() {
  const {
    weather,
    forecast,
    loading,
    error,
    searchCity,
    searchByLocation,
    clearWeather,
  } = useWeather();

  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [condition, setCondition] = useState("Clear");
  const [unit, setUnit] = useState("C"); // "C" | "F"
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    if (weather) {
      const c = weather.weather[0].main;
      setTheme(getTheme(c));
      setCondition(c);
    }
  }, [weather]);

  // Adjust theme colours when light mode toggles
  const activeTheme = lightMode
    ? {
        ...theme,
        textColor: "#1a1a2e",
        textMuted: "rgba(20,20,50,0.55)",
        glassBg: "rgba(255,255,255,0.45)",
        glassBorder: "rgba(255,255,255,0.6)",
        statBg: "rgba(255,255,255,0.35)",
      }
    : theme;

  const tc = activeTheme.textColor;

  return (
    <div className="page">
      {/* Animated gradient background */}
      <motion.div
        className="page-bg"
        animate={{ background: theme.gradient }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />

      {/* Light mode frosted overlay */}
      <AnimatePresence>
        {lightMode && (
          <motion.div
            key="light-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "fixed",
              inset: 0,
              background: LIGHT_OVERLAY,
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      <ParticleBackground color={theme.particleColor} condition={condition} />

      <div className="page-content">
        {/* Header */}
        <motion.header
          className="app-header"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span
            className="app-eyebrow"
            style={{ color: activeTheme.textMuted }}
          >
            Weather
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 className="app-title" style={{ color: tc }}>
              Atmos
            </h1>
            {/* Dark / Light mode toggle */}
            <motion.button
              onClick={() => setLightMode((v) => !v)}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              className="mode-toggle-btn"
              style={{
                background: activeTheme.glassBg,
                border: `1px solid ${activeTheme.glassBorder}`,
                color: tc,
              }}
              title={lightMode ? "Switch to dark mode" : "Switch to light mode"}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={lightMode ? "sun" : "moon"}
                  initial={{ rotate: -30, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 30, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ fontSize: "16px", lineHeight: 1 }}
                >
                  {lightMode ? "☀️" : "🌙"}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.header>

        {/* Search */}
        <SearchBar
          onSearch={searchCity}
          onLocate={searchByLocation}
          loading={loading}
          theme={activeTheme}
        />

        {/* Dynamic content area */}
        <div
          className="content-area"
          style={{
            justifyContent:
              loading || error || weather ? "flex-start" : "center",
          }}
        >
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <LoadingSpinner textColor={tc} />
              </motion.div>
            )}

            {!loading && error && (
              <motion.div
                key="error"
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <ErrorMessage message={error} />
                <motion.button
                  onClick={clearWeather}
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: activeTheme.textMuted,
                    fontSize: "13px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    letterSpacing: "0.3px",
                    padding: "4px 0",
                  }}
                >
                  <span style={{ fontSize: "16px", lineHeight: 1 }}>←</span>
                  Go back
                </motion.button>
              </motion.div>
            )}

            {!loading && !error && weather && (
              <motion.div
                key={weather.id}
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                {/* Back button */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  style={{ width: "100%", maxWidth: "var(--max-w)" }}
                >
                  <motion.button
                    onClick={clearWeather}
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: activeTheme.textMuted,
                      fontSize: "13px",
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 600,
                      letterSpacing: "0.3px",
                      padding: "4px 0",
                    }}
                  >
                    <span style={{ fontSize: "16px", lineHeight: 1 }}>←</span>
                    Search another city
                  </motion.button>
                </motion.div>

                <WeatherCard
                  weather={weather}
                  theme={activeTheme}
                  unit={unit}
                  onUnitToggle={() => setUnit((u) => (u === "C" ? "F" : "C"))}
                />
                {forecast && (
                  <ForecastStrip
                    forecast={forecast}
                    theme={activeTheme}
                    unit={unit}
                  />
                )}
              </motion.div>
            )}

            {!loading && !error && !weather && (
              <motion.div key="welcome" style={{ width: "100%" }}>
                <WelcomeScreen onSearch={searchCity} theme={activeTheme} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.footer
          className="app-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{ color: activeTheme.textMuted }}
        >
          Powered by OpenWeatherMap
        </motion.footer>
      </div>
    </div>
  );
}
