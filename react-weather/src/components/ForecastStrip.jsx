import { motion } from "framer-motion";
import { getDailyForecast, getDayName, getTheme } from "../utils/weatherConfig";

export default function ForecastStrip({ forecast, theme }) {
  const days = getDailyForecast(forecast.list);
  const tc = theme.textColor;
  const muted = theme.textMuted;

  return (
    <motion.div
      className="forecast-wrap"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <p className="forecast-label" style={{ color: muted }}>
        5-Day Forecast
      </p>

      <div className="forecast-row">
        {days.map((day, i) => {
          const { emoji } = getTheme(day.weather[0].main);
          return (
            <motion.div
              key={day.dt}
              className="forecast-day"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.08 }}
              whileHover={{ scale: 1.06, y: -4 }}
              style={{
                background: theme.glassBg,
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                border: `1px solid ${theme.glassBorder}`,
              }}
            >
              <span className="forecast-day-name" style={{ color: muted }}>
                {getDayName(day.dt_txt)}
              </span>
              <span className="forecast-emoji">{emoji}</span>
              <span className="forecast-high" style={{ color: tc }}>
                {Math.round(day.main.temp_max ?? day.main.temp)}°
              </span>
              <span className="forecast-low" style={{ color: muted }}>
                {Math.round(day.main.temp_min ?? day.main.temp)}°
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
