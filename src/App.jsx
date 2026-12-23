import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWeather } from "./hooks/useWeather";
import { useSavedCities, toCityEntry } from "./hooks/useSavedCities";
import { getTheme, getIsNight } from "./utils/weatherConfig";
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

export default function App() {
  const {
    weather,
    forecast,
    loading,
    error,
    searchCity,
    searchByCoords,
    searchByLocation,
    clearWeather,
  } = useWeather();

  const {
    recentCities,
    pinnedCities,
    recordRecent,
    togglePin,
    isPinned,
    removeRecent,
  } = useSavedCities();

  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [condition, setCondition] = useState("Clear");
  const [isNight, setIsNight] = useState(false);
  const [unit, setUnit] = useState("C"); // "C" | "F"
  const [searchKey, setSearchKey] = useState(0);

  useEffect(() => {
    if (weather) {
      const c = weather.weather[0].main;
      const night = getIsNight(weather.sys.sunrise, weather.sys.sunset);
      setCondition(c);
      setIsNight(night);
      setTheme(getTheme(c, night));
      recordRecent(weather);
    }
  }, [weather, recordRecent]);

  // Quick-switch pills: pinned cities first, then recent (deduped)
  const quickCities = useMemo(() => {
    const seen = new Set();
    const combined = [];
    for (const c of pinnedCities) {
      if (!seen.has(c.key)) {
        seen.add(c.key);
        combined.push({ ...c, pinned: true });
      }
    }
    for (const c of recentCities) {
      if (!seen.has(c.key)) {
        seen.add(c.key);
        combined.push({ ...c, pinned: false });
      }
    }
    return combined.slice(0, 6);
  }, [pinnedCities, recentCities]);

  const activeCityKey = weather ? toCityEntry(weather).key : null;

  // Auto-dismiss error after 4 seconds
  useEffect(() => {
    if (!error) return;
    const id = setTimeout(() => {
      clearWeather();
      setSearchKey((k) => k + 1);
    }, 5000);
    return () => clearTimeout(id);
  }, [error]);

  const tc = theme.textColor;

  return (
    <div className="page">
      {/* Animated gradient background */}
      <motion.div
        className="page-bg"
        animate={{ background: theme.gradient }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />

      {/* Star overlay for night */}
      <AnimatePresence>
        {isNight && (
          <motion.div
            key="stars"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="stars-overlay"
          />
        )}
      </AnimatePresence>

      <ParticleBackground
        color={theme.particleColor}
        condition={condition}
        isNight={isNight}
      />

      <div className="page-content">
        {/* Header */}
        <motion.header
          className="app-header"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="app-eyebrow" style={{ color: theme.textMuted }}>
            Weather
          </span>
          <h1 className="app-title" style={{ color: tc }}>
            Atmos
          </h1>
        </motion.header>

        {/* Search */}
        <SearchBar
          key={searchKey}
          onSearch={searchCity}
          onSelectCoords={searchByCoords}
          onLocate={searchByLocation}
          onEscapeClear={() => {
            clearWeather();
            setSearchKey((k) => k + 1);
          }}
          hasActiveView={Boolean(weather || error)}
          loading={loading}
          theme={theme}
        />

        {/* Quick-switch bar when viewing weather */}
        {weather && quickCities.length > 1 && (
          <motion.div
            className="quick-switch-bar"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {quickCities.map((city) => {
              const isCurrent = city.key === activeCityKey;
              return (
                <button
                  key={city.key}
                  type="button"
                  disabled={loading || isCurrent}
                  onClick={() => {
                    if (city.lat != null && city.lon != null) {
                      searchByCoords(city.lat, city.lon);
                    } else {
                      searchCity(city.name);
                    }
                  }}
                  className={`quick-switch-pill${isCurrent ? " is-current" : ""}`}
                  style={{
                    background: isCurrent ? theme.accent : theme.glassBg,
                    border: `1px solid ${isCurrent ? theme.accent : theme.glassBorder}`,
                    color: isCurrent
                      ? theme.textColor === "#ffffff"
                        ? "#fff"
                        : "#1a1200"
                      : tc,
                  }}
                >
                  {city.pinned ? "★ " : ""}
                  {city.name}
                </button>
              );
            })}
          </motion.div>
        )}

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
                  onClick={() => {
                    clearWeather();
                    setSearchKey((k) => k + 1);
                  }}
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: theme.textMuted,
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
                    onClick={() => {
                      clearWeather();
                      setSearchKey((k) => k + 1);
                    }}
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: theme.textMuted,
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
                  theme={theme}
                  unit={unit}
                  isNight={isNight}
                  onUnitToggle={() => setUnit((u) => (u === "C" ? "F" : "C"))}
                  pinned={isPinned(weather)}
                  onTogglePin={() => togglePin(weather)}
                />
                {forecast && (
                  <ForecastStrip
                    forecast={forecast}
                    theme={theme}
                    unit={unit}
                  />
                )}
              </motion.div>
            )}

            {!loading && !error && !weather && (
              <motion.div key="welcome" style={{ width: "100%" }}>
                <WelcomeScreen
                  onSearch={searchCity}
                  onSelectCoords={searchByCoords}
                  pinnedCities={pinnedCities}
                  recentCities={recentCities}
                  onRemoveRecent={removeRecent}
                  theme={theme}
                />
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
          style={{ color: theme.textMuted }}
        >
          Powered by OpenWeatherMap
        </motion.footer>
      </div>
    </div>
  );
}
