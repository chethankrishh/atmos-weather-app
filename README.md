# 🌤️ Atmos — Weather App

> A beautifully animated weather experience built with React + Vite

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-FF0055?style=flat&logo=framer&logoColor=white)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-orange?style=flat)

Atmos is a sleek, real-time weather app with glassmorphism UI, live particle backgrounds, and smooth animations that dynamically adapt to current weather conditions.

---

## ✨ Features

- 🔍 **City search** — look up weather for any city worldwide
- 📍 **Geolocation** — one-click weather for your current location
- 🎨 **Dynamic themes** — gradient background and particle color shift to match the weather condition
- 📅 **5-day forecast** — daily high/low with weather icons
- 💧 **Detailed stats** — humidity, wind speed, visibility, pressure, sunrise & sunset
- 🌊 **Particle background** — canvas-based animated particles that react to the weather
- ⚡ **Smooth animations** — every element transitions with Framer Motion spring/easing

## 🛠️ Tech Stack

| Technology         | Purpose                      |
| ------------------ | ---------------------------- |
| React 19 + Vite 8  | UI framework & build tool    |
| Framer Motion      | Animations & transitions     |
| OpenWeatherMap API | Live weather & forecast data |
| Canvas API         | Particle background effect   |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build

```bash
npm run build
```

Drop the `dist/` folder on [Vercel](https://vercel.com) or [Netlify](https://netlify.com) for a live URL.

## 🔑 API Key

The OpenWeatherMap API key lives in `src/utils/api.js`. For production, move it to a `.env` file:

```env
VITE_WEATHER_KEY=your_key_here
```

Then update `api.js` to use `import.meta.env.VITE_WEATHER_KEY`.
