const API_KEY = 'a13dab69bc10fb176fb1e0fa578db379'
const BASE = 'https://api.openweathermap.org/data/2.5'

export async function fetchCurrentWeather(city) {
  const res = await fetch(
    `${BASE}/weather?units=metric&q=${encodeURIComponent(city)}&appid=${API_KEY}`
  )
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || 'City not found')
  }
  return res.json()
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE}/forecast?units=metric&q=${encodeURIComponent(city)}&appid=${API_KEY}`
  )
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || 'Forecast unavailable')
  }
  return res.json()
}

export async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE}/weather?units=metric&lat=${lat}&lon=${lon}&appid=${API_KEY}`
  )
  if (!res.ok) throw new Error('Location weather unavailable')
  return res.json()
}

export async function fetchForecastByCoords(lat, lon) {
  const res = await fetch(
    `${BASE}/forecast?units=metric&lat=${lat}&lon=${lon}&appid=${API_KEY}`
  )
  if (!res.ok) throw new Error('Forecast unavailable')
  return res.json()
}
