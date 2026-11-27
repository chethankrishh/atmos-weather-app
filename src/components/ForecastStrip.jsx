import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getDailyForecast, getDayName, getTheme } from "../utils/weatherConfig";

// Mobile bottom sheet version
function BottomSheet({ days, theme, unit, open, onToggle }) {
  const toF = (c) => Math.round((c * 9) / 5 + 32);
  const fmt = (c) => (unit === "F" ? toF(c) : Math.round(c));
  const unitLabel = unit === "F" ? "°F" : "°C";
  const tc = theme.textColor;
  const muted = theme.textMuted;

  return (
    <>
      {/* Pull tab */}
      <motion.button
        onClick={onToggle}
        className="forecast-sheet-tab"
        style={{
          background: theme.glassBg,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `1px solid ${theme.glassBorder}`,
          color: tc,
        }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        <span
          className="forecast-sheet-tab-pill"
          style={{ background: muted }}
        />
        <span
          style={{
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: muted,
          }}
        >
          5-Day Forecast
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ fontSize: "14px", color: muted }}
        >
          ▲
        </motion.span>
      </motion.button>

      {/* Sheet panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="forecast-sheet-panel"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            style={{
              background: theme.glassBg,
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: `1px solid ${theme.glassBorder}`,
            }}
          >
            <div
              className="forecast-sheet-handle"
              style={{ background: muted }}
            />
            <p
              className="forecast-label"
              style={{ color: muted, marginBottom: "16px" }}
            >
              5-Day Forecast
            </p>
            <div className="forecast-sheet-rows">
              {days.map((day, i) => {
                const { emoji } = getTheme(day.weather[0].main);
                return (
                  <motion.div
                    key={day.dt}
                    className="forecast-sheet-row"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{
                      borderBottom:
                        i < days.length - 1
                          ? `1px solid ${theme.glassBorder}`
                          : "none",
                    }}
                  >
                    <span
                      className="forecast-sheet-day"
                      style={{ color: muted }}
                    >
                      {getDayName(day.dt_txt)}
                    </span>
                    <span style={{ fontSize: "24px" }}>{emoji}</span>
                    <span
                      style={{
                        color: muted,
                        fontSize: "12px",
                        flex: 1,
                        textAlign: "center",
                        textTransform: "capitalize",
                      }}
                    >
                      {day.weather[0].description}
                    </span>
                    <span
                      style={{
                        color: tc,
                        fontWeight: 700,
                        fontSize: "15px",
                        minWidth: "44px",
                        textAlign: "right",
                      }}
                    >
                      {fmt(day.main.temp_max ?? day.main.temp)}
                      {unitLabel}
                    </span>
                    <span
                      style={{
                        color: muted,
                        fontSize: "13px",
                        minWidth: "36px",
                        textAlign: "right",
                      }}
                    >
                      {fmt(day.main.temp_min ?? day.main.temp)}
                      {unitLabel}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function ForecastStrip({ forecast, theme, unit }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const days = getDailyForecast(forecast.list);
  const tc = theme.textColor;
  const muted = theme.textMuted;
  const toF = (c) => Math.round((c * 9) / 5 + 32);
  const fmt = (c) => (unit === "F" ? toF(c) : Math.round(c));
  const unitLabel = unit === "F" ? "°F" : "°C";

  return (
    <>
      {/* Desktop / tablet strip */}
      <motion.div
        className="forecast-wrap forecast-wrap-desktop"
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
                  {fmt(day.main.temp_max ?? day.main.temp)}
                  {unitLabel}
                </span>
                <span className="forecast-low" style={{ color: muted }}>
                  {fmt(day.main.temp_min ?? day.main.temp)}
                  {unitLabel}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Mobile bottom sheet */}
      <div className="forecast-sheet-container">
        <BottomSheet
          days={days}
          theme={theme}
          unit={unit}
          open={sheetOpen}
          onToggle={() => setSheetOpen((v) => !v)}
        />
      </div>
    </>
  );
}
