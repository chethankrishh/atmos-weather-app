// Per-condition theme: gradient, accent, emoji, particle color, text color
// lightGradient  = same hues but brightened for light mode
// nightGradient  = deep dark sky tones for night-time
const weatherThemes = {
  Clear: {
    gradient: "linear-gradient(160deg, #1a6fe8 0%, #f7971e 55%, #ffd200 100%)",
    lightGradient:
      "linear-gradient(160deg, #56a0f5 0%, #fbb034 55%, #ffe259 100%)",
    nightGradient:
      "linear-gradient(160deg, #0a0e1a 0%, #0d1b3e 50%, #1a2a6c 100%)",
    accent: "#f9a825",
    emoji: "☀️",
    nightEmoji: "🌙",
    particleColor: "#ffe082",
    nightParticleColor: "#c8d8ff",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.72)",
    glassBg: "rgba(255,255,255,0.18)",
    glassBorder: "rgba(255,255,255,0.35)",
    statBg: "rgba(255,255,255,0.15)",
  },
  Clouds: {
    gradient: "linear-gradient(135deg, #1e3a5f 0%, #3a6186 50%, #89a4c7 100%)",
    lightGradient:
      "linear-gradient(135deg, #5b8bbf 0%, #7eafd4 50%, #b8d4ea 100%)",
    nightGradient:
      "linear-gradient(135deg, #0a1120 0%, #0f1e35 50%, #172840 100%)",
    accent: "#89c4e1",
    emoji: "☁️",
    nightEmoji: "☁️",
    particleColor: "#89c4e1",
    nightParticleColor: "#7090b0",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.13)",
    glassBorder: "rgba(255,255,255,0.26)",
    statBg: "rgba(255,255,255,0.1)",
  },
  Rain: {
    gradient: "linear-gradient(135deg, #0a1628 0%, #1a3a50 50%, #1e6fa0 100%)",
    lightGradient:
      "linear-gradient(135deg, #1a5276 0%, #2e86c1 50%, #56b4d3 100%)",
    nightGradient:
      "linear-gradient(135deg, #060d18 0%, #0d1f2d 50%, #0f2d44 100%)",
    accent: "#56ccf2",
    emoji: "🌧️",
    nightEmoji: "🌧️",
    particleColor: "#56ccf2",
    nightParticleColor: "#3a8fa8",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.1)",
    glassBorder: "rgba(86,204,242,0.3)",
    statBg: "rgba(86,204,242,0.12)",
  },
  Drizzle: {
    gradient: "linear-gradient(135deg, #1a237e 0%, #1565c0 50%, #42a5f5 100%)",
    lightGradient:
      "linear-gradient(135deg, #3f51b5 0%, #2196f3 50%, #81d4fa 100%)",
    nightGradient:
      "linear-gradient(135deg, #0d1240 0%, #0d2d5e 50%, #0f3d70 100%)",
    accent: "#a0c4ff",
    emoji: "🌦️",
    nightEmoji: "🌦️",
    particleColor: "#a0c4ff",
    nightParticleColor: "#6080c0",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.13)",
    glassBorder: "rgba(160,196,255,0.3)",
    statBg: "rgba(160,196,255,0.12)",
  },
  Snow: {
    gradient: "linear-gradient(135deg, #1a237e 0%, #7b1fa2 50%, #e91e63 100%)",
    lightGradient:
      "linear-gradient(135deg, #5c6bc0 0%, #ab47bc 50%, #f06292 100%)",
    nightGradient:
      "linear-gradient(135deg, #0d1230 0%, #200535 50%, #2d0a4a 100%)",
    accent: "#f8c8d4",
    emoji: "❄️",
    nightEmoji: "❄️",
    particleColor: "#ffffff",
    nightParticleColor: "#c0d0ff",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.15)",
    glassBorder: "rgba(255,255,255,0.35)",
    statBg: "rgba(255,255,255,0.12)",
  },
  Mist: {
    gradient: "linear-gradient(135deg, #1b4f72 0%, #2980b9 50%, #76b5d4 100%)",
    lightGradient:
      "linear-gradient(135deg, #2980b9 0%, #6dd5fa 50%, #a8d8ea 100%)",
    nightGradient:
      "linear-gradient(135deg, #0a1a26 0%, #0f2535 50%, #152e40 100%)",
    accent: "#e0fbfc",
    emoji: "🌫️",
    nightEmoji: "🌫️",
    particleColor: "#e0fbfc",
    nightParticleColor: "#809ab0",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.15)",
    glassBorder: "rgba(255,255,255,0.3)",
    statBg: "rgba(255,255,255,0.12)",
  },
  Haze: {
    gradient: "linear-gradient(135deg, #1b4f72 0%, #2980b9 50%, #76b5d4 100%)",
    lightGradient:
      "linear-gradient(135deg, #2980b9 0%, #6dd5fa 50%, #a8d8ea 100%)",
    nightGradient:
      "linear-gradient(135deg, #0a1a26 0%, #0f2535 50%, #152e40 100%)",
    accent: "#e0fbfc",
    emoji: "🌫️",
    nightEmoji: "🌫️",
    particleColor: "#e0fbfc",
    nightParticleColor: "#809ab0",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.15)",
    glassBorder: "rgba(255,255,255,0.3)",
    statBg: "rgba(255,255,255,0.12)",
  },
  Thunderstorm: {
    gradient: "linear-gradient(135deg, #0d0d1a 0%, #1a0533 50%, #3d1066 100%)",
    lightGradient:
      "linear-gradient(135deg, #4a148c 0%, #6a1b9a 50%, #9c27b0 100%)",
    nightGradient:
      "linear-gradient(135deg, #05050f 0%, #0d0220 50%, #1a0533 100%)",
    accent: "#c084fc",
    emoji: "⛈️",
    nightEmoji: "⛈️",
    particleColor: "#c084fc",
    nightParticleColor: "#8040c0",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.68)",
    glassBg: "rgba(255,255,255,0.09)",
    glassBorder: "rgba(192,132,252,0.3)",
    statBg: "rgba(192,132,252,0.12)",
  },
};

/**
 * Returns the full theme for a condition.
 * @param {string}  condition  - weather main (e.g. "Clear")
 * @param {boolean} isNight    - derived from location sunrise/sunset
 */
export function getTheme(condition, isNight = false) {
  const t = weatherThemes[condition] ?? weatherThemes.Clouds;

  if (isNight) {
    return {
      ...t,
      gradient: t.nightGradient,
      particleColor: t.nightParticleColor,
      emoji: t.nightEmoji,
      glassBg: "rgba(255,255,255,0.07)",
      glassBorder: "rgba(255,255,255,0.14)",
      statBg: "rgba(255,255,255,0.06)",
    };
  }

  return t;
}

/**
 * Returns "#0f172a" or "#ffffff" for optimal contrast against a hex background.
 */
export function getContrastText(hex) {
  if (!hex || typeof hex !== "string" || !hex.startsWith("#")) return "#ffffff";
  const clean = hex.slice(1);
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const toLinear = (c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  const lum =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return lum > 0.32 ? "#0f172a" : "#ffffff";
}

export function getDayName(dtTxt) {
  return new Date(dtTxt).toLocaleDateString("en-US", { weekday: "short" });
}

export function formatTime(dt) {
  return new Date(dt * 1000).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Returns the current local time string for a city given its UTC offset in seconds.
 * timezoneOffsetSec is the raw API `timezone` field (seconds east of UTC).
 */
export function getLocalTime(timezoneOffsetSec) {
  // Date.now() is always UTC milliseconds — just add the city's offset
  const localMs = Date.now() + timezoneOffsetSec * 1000;
  const d = new Date(localMs);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  const ss = String(d.getUTCSeconds()).padStart(2, "0");
  const sign = timezoneOffsetSec >= 0 ? "+" : "-";
  const absOff = Math.abs(timezoneOffsetSec);
  const offH = String(Math.floor(absOff / 3600)).padStart(2, "0");
  const offM = String(Math.floor((absOff % 3600) / 60)).padStart(2, "0");
  return { time: `${hh}:${mm}:${ss}`, offset: `UTC${sign}${offH}:${offM}` };
}

/**
 * Returns true if it is currently night at the location.
 * sunrise / sunset are plain UTC Unix timestamps (seconds) from the API.
 * Comparing nowSec directly against them is correct — no local offset needed.
 */
export function getIsNight(sunrise, sunset) {
  const nowSec = Math.floor(Date.now() / 1000);
  return nowSec < sunrise || nowSec > sunset;
}

// Pull one representative entry per day from the 3-hour forecast list
export function getDailyForecast(list) {
  const seen = new Set();
  return list
    .filter((item) => {
      const day = item.dt_txt.split(" ")[0];
      if (seen.has(day)) return false;
      seen.add(day);
      return true;
    })
    .slice(1, 6);
}
