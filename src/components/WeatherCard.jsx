import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getTheme, formatTime, getLocalTime } from "../utils/weatherConfig";

// Animated icon: subtle continuous motion per condition
function WeatherIcon({ condition, emoji }) {
  const animations = {
    Clear: {
      animate: { rotate: [0, 15, -15, 0], scale: [1, 1.08, 1] },
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    },
    Rain: {
      animate: { y: [0, -6, 0] },
      transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
    },
    Drizzle: {
      animate: { y: [0, -4, 0] },
      transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
    },
    Snow: {
      animate: { rotate: [0, 20, -20, 0], y: [0, -4, 0] },
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
    Thunderstorm: {
      animate: { scale: [1, 1.12, 0.95, 1.08, 1], rotate: [0, -8, 8, 0] },
      transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
    },
    Clouds: {
      animate: { x: [0, 6, -6, 0] },
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
    },
    Mist: {
      animate: { opacity: [0.7, 1, 0.7], x: [0, 4, 0] },
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
    Haze: {
      animate: { opacity: [0.7, 1, 0.7], x: [0, 4, 0] },
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const anim = animations[condition] ?? animations.Clear;

  return (
    <motion.span
      className="card-emoji"
      animate={anim.animate}
      transition={anim.transition}
    >
      {emoji}
    </motion.span>
  );
}

// Live ticking clock for the city's local timezone
function LocalClock({ timezoneOffsetSec, muted, tc }) {
  const [timeData, setTimeData] = useState(() =>
    getLocalTime(timezoneOffsetSec),
  );

  useEffect(() => {
    setTimeData(getLocalTime(timezoneOffsetSec));
    const id = setInterval(() => {
      setTimeData(getLocalTime(timezoneOffsetSec));
    }, 1000);
    return () => clearInterval(id);
  }, [timezoneOffsetSec]);

  return (
    <motion.div
      className="local-time-row"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08, duration: 0.35 }}
    >
      <span className="local-time-clock" style={{ color: tc }}>
        🕐 {timeData.time}
      </span>
      <span className="local-time-offset" style={{ color: muted }}>
        {timeData.offset}
      </span>
    </motion.div>
  );
}

export default function WeatherCard({
  weather,
  theme,
  unit,
  isNight,
  onUnitToggle,
  pinned = false,
  onTogglePin,
}) {
  const condition = weather.weather[0].main;
  const { emoji } = getTheme(condition, isNight);
  const description = weather.weather[0].description;
  const tc = theme.textColor;
  const muted = theme.textMuted;

  const toF = (c) => Math.round((c * 9) / 5 + 32);
  const fmt = (c) => (unit === "F" ? toF(c) : Math.round(c));
  const unitLabel = unit === "F" ? "°F" : "°C";

  return (
    <motion.div
      className="weather-card"
      initial={{ opacity: 0, scale: 0.92, y: 32 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        background: theme.glassBg,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: `1px solid ${theme.glassBorder}`,
        color: tc,
      }}
    >
      {/* City + Country + unit toggle */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h2 className="card-city" style={{ color: tc }}>
            {weather.name}
            <span className="card-country" style={{ color: muted }}>
              {" "}
              {weather.sys.country}
            </span>
          </h2>
          <p className="card-description" style={{ color: muted }}>
            {description}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "6px",
          }}
        >
          {/* Night / Day badge */}
          <motion.span
            className="day-night-badge"
            style={{
              background: theme.statBg,
              border: `1px solid ${theme.glassBorder}`,
              color: muted,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {isNight ? "🌙 Night" : "☀️ Day"}
          </motion.span>

          {/* Pin + Unit toggle row */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {onTogglePin && (
              <motion.button
                type="button"
                onClick={onTogglePin}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                className="pin-toggle-btn"
                style={{
                  background: pinned ? theme.accent : theme.statBg,
                  border: `1px solid ${pinned ? theme.accent : theme.glassBorder}`,
                  color: pinned
                    ? theme.textColor === "#ffffff"
                      ? "#fff"
                      : "#1a1200"
                    : tc,
                }}
                title={pinned ? "Unpin city" : "Pin city"}
                aria-label={pinned ? "Unpin city" : "Pin city"}
                aria-pressed={pinned}
              >
                {pinned ? "★" : "☆"}
              </motion.button>
            )}

            {/* Unit toggle */}
            <motion.button
              onClick={onUnitToggle}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className="unit-toggle-btn"
              style={{
                background: theme.statBg,
                border: `1px solid ${theme.glassBorder}`,
                color: tc,
              }}
              title="Toggle °C / °F"
              aria-label="Toggle temperature unit"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={unit}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                >
                  °{unit === "C" ? "F" : "C"}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Live local time */}
      <LocalClock timezoneOffsetSec={weather.timezone} muted={muted} tc={tc} />

      {/* Main temp + animated icon */}
      <motion.div
        className="card-temp-row"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.18, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <WeatherIcon condition={condition} emoji={emoji} />
        <div>
          <div className="card-temp" style={{ color: tc }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={unit + fmt(weather.main.temp)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                {fmt(weather.main.temp)}
              </motion.span>
            </AnimatePresence>
            <span className="card-temp-unit">{unitLabel}</span>
          </div>
          <div className="card-feels" style={{ color: muted }}>
            Feels like {fmt(weather.main.feels_like)}
            {unitLabel}
          </div>
        </div>
      </motion.div>

      {/* Stats grid */}
      <motion.div
        className="stats-grid"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        {[
          { icon: "💧", label: "Humidity", value: `${weather.main.humidity}%` },
          {
            icon: "💨",
            label: "Wind",
            value: `${Math.round(weather.wind.speed)} km/h`,
          },
          {
            icon: "👁️",
            label: "Visibility",
            value: `${(weather.visibility / 1000).toFixed(1)} km`,
          },
          {
            icon: "🌡️",
            label: "Pressure",
            value: `${weather.main.pressure} hPa`,
          },
          {
            icon: "🌅",
            label: "Sunrise",
            value: formatTime(weather.sys.sunrise),
          },
          {
            icon: "🌇",
            label: "Sunset",
            value: formatTime(weather.sys.sunset),
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="stat-tile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 + i * 0.06 }}
            style={{ background: theme.statBg }}
          >
            <span className="stat-icon">{stat.icon}</span>
            <div>
              <div className="stat-label" style={{ color: muted }}>
                {stat.label}
              </div>
              <div className="stat-value" style={{ color: tc }}>
                {stat.value}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
