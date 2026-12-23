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

export async function searchCitySuggestions(query, limit = 5, signal) {
  const trimmed = query.trim()
  if (trimmed.length < 2) return []

  const res = await fetch(
    `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(trimmed)}&limit=${limit}&appid=${API_KEY}`,
    { signal }
  )
  if (!res.ok) return []

  const data = await res.json()
  const seen = new Set()

  return data.reduce((acc, item) => {
    const key = `${item.name}|${item.state || ''}|${item.country}`
    if (seen.has(key)) return acc
    seen.add(key)

    const parts = [item.name, item.state, item.country].filter(Boolean)
    acc.push({
      key,
      name: item.name,
      state: item.state || '',
      country: item.country,
      lat: item.lat,
      lon: item.lon,
      label: parts.join(', '),
    })
    return acc
  }, [])
}
