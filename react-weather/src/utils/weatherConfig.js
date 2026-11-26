// Per-condition theme: gradient, accent, emoji, particle color, text color
const weatherThemes = {
  Clear: {
    gradient: "linear-gradient(160deg, #3a7bd5 0%, #f9a825 60%, #ffe082 100%)",
    accent: "#f9a825",
    emoji: "☀️",
    particleColor: "#ffe082",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.65)",
    glassBg: "rgba(255,255,255,0.14)",
    glassBorder: "rgba(255,255,255,0.28)",
    statBg: "rgba(255,255,255,0.12)",
  },
  Clouds: {
    gradient: "linear-gradient(135deg, #2c3e50 0%, #4a6274 100%)",
    accent: "#89c4e1",
    emoji: "☁️",
    particleColor: "#89c4e1",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.1)",
    glassBorder: "rgba(255,255,255,0.2)",
    statBg: "rgba(255,255,255,0.08)",
  },
  Rain: {
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    accent: "#56ccf2",
    emoji: "🌧️",
    particleColor: "#56ccf2",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.08)",
    glassBorder: "rgba(86,204,242,0.25)",
    statBg: "rgba(86,204,242,0.1)",
  },
  Drizzle: {
    gradient: "linear-gradient(135deg, #373b44 0%, #4286f4 100%)",
    accent: "#a0c4ff",
    emoji: "🌦️",
    particleColor: "#a0c4ff",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.1)",
    glassBorder: "rgba(160,196,255,0.25)",
    statBg: "rgba(160,196,255,0.1)",
  },
  Snow: {
    gradient: "linear-gradient(135deg, #2d3561 0%, #c05c7e 100%)",
    accent: "#f8c8d4",
    emoji: "❄️",
    particleColor: "#ffffff",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.12)",
    glassBorder: "rgba(255,255,255,0.3)",
    statBg: "rgba(255,255,255,0.1)",
  },
  Mist: {
    gradient: "linear-gradient(135deg, #3d5a80 0%, #98c1d9 100%)",
    accent: "#e0fbfc",
    emoji: "🌫️",
    particleColor: "#e0fbfc",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.12)",
    glassBorder: "rgba(255,255,255,0.25)",
    statBg: "rgba(255,255,255,0.1)",
  },
  Haze: {
    gradient: "linear-gradient(135deg, #3d5a80 0%, #98c1d9 100%)",
    accent: "#e0fbfc",
    emoji: "🌫️",
    particleColor: "#e0fbfc",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.12)",
    glassBorder: "rgba(255,255,255,0.25)",
    statBg: "rgba(255,255,255,0.1)",
  },
  Thunderstorm: {
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    accent: "#c084fc",
    emoji: "⛈️",
    particleColor: "#c084fc",
    textColor: "#ffffff",
    textMuted: "rgba(255,255,255,0.6)",
    glassBg: "rgba(255,255,255,0.07)",
    glassBorder: "rgba(192,132,252,0.25)",
    statBg: "rgba(192,132,252,0.1)",
  },
};

export function getTheme(condition) {
  return weatherThemes[condition] ?? weatherThemes.Clouds;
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
