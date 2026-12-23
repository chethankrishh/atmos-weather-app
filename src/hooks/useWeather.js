import { useState, useCallback } from "react";
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchWeatherByCoords,
  fetchForecastByCoords,
} from "../utils/api";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchCity = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);
    try {
      const [w, f] = await Promise.all([
        fetchCurrentWeather(city),
        fetchForecast(city),
      ]);
      setWeather(w);
      setForecast(f);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchByLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const [w, f] = await Promise.all([
            fetchWeatherByCoords(coords.latitude, coords.longitude),
            fetchForecastByCoords(coords.latitude, coords.longitude),
          ]);
          setWeather(w);
          setForecast(f);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied.");
        setLoading(false);
      },
    );
  }, []);

  const searchByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);
    try {
      const [w, f] = await Promise.all([
        fetchWeatherByCoords(lat, lon),
        fetchForecastByCoords(lat, lon),
      ]);
      setWeather(w);
      setForecast(f);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearWeather = useCallback(() => {
    setWeather(null);
    setForecast(null);
    setError(null);
  }, []);

  return {
    weather,
    forecast,
    loading,
    error,
    searchCity,
    searchByCoords,
    searchByLocation,
    clearWeather,
  };
}
