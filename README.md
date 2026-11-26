# Sky Pulse — Weather App

A beautifully animated weather app built with React + Vite. Features a glassmorphism design, live particle backgrounds, and smooth Framer Motion animations throughout.

## Features

- 🔍 **City search** — look up any city worldwide
- 📍 **Geolocation** — one-click weather for your current location
- 🌤️ **Dynamic themes** — background gradient and particle color shift to match the weather condition
- 📅 **5-day forecast** — daily high/low with weather icons
- 💧 **Full stats** — humidity, wind speed, visibility, pressure, sunrise & sunset
- ✨ **Animations** — every element enters with Framer Motion spring/easing animations

## Tech Stack

- React 19 + Vite 8
- Framer Motion (animations)
- OpenWeatherMap API
- Canvas API (particle background)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deploy

```bash
npm run build
```

Drop the `dist/` folder on [Vercel](https://vercel.com) or [Netlify](https://netlify.com) for a live URL.

## API Key

The OpenWeatherMap API key is in `src/utils/api.js`. For production, move it to a `.env` file:

```
VITE_WEATHER_KEY=your_key_here
```

Then reference it as `import.meta.env.VITE_WEATHER_KEY` in `api.js`.
