import { motion } from "framer-motion";
import { getTheme, formatTime } from "../utils/weatherConfig";

export default function WeatherCard({ weather, theme }) {
  const { emoji } = getTheme(weather.weather[0].main);
  const description = weather.weather[0].description;
  const tc = theme.textColor;
  const muted = theme.textMuted;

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
      {/* City + Country */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <h2 className="card-city" style={{ color: tc }}>
          {weather.name}
          <span className="card-country" style={{ color: muted }}>
            {weather.sys.country}
          </span>
        </h2>
        <p className="card-description" style={{ color: muted }}>
          {description}
        </p>
      </motion.div>

      {/* Main temp + emoji */}
      <motion.div
        className="card-temp-row"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.18, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <motion.span
          className="card-emoji"
          animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
          transition={{ delay: 0.6, duration: 1, ease: "easeInOut" }}
        >
          {emoji}
        </motion.span>
        <div>
          <div className="card-temp" style={{ color: tc }}>
            {Math.round(weather.main.temp)}°
            <span className="card-temp-unit">C</span>
          </div>
          <div className="card-feels" style={{ color: muted }}>
            Feels like {Math.round(weather.main.feels_like)}°C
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
