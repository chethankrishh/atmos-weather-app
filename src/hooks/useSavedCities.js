import { useState, useCallback, useEffect } from "react";

const RECENT_KEY = "atmos_recent_cities";
const PINNED_KEY = "atmos_pinned_cities";
const MAX_RECENT = 6;
const MAX_PINNED = 6;

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function toCityEntry(weather) {
  const name = weather.name;
  const country = weather.sys?.country || "";
  return {
    key: `${name.toLowerCase()}|${country.toLowerCase()}`,
    name,
    country,
    lat: weather.coord?.lat,
    lon: weather.coord?.lon,
  };
}

/**
 * Persists recent searches and pinned favorite cities in localStorage.
 */
export function useSavedCities() {
  const [recentCities, setRecentCities] = useState(() => readStorage(RECENT_KEY));
  const [pinnedCities, setPinnedCities] = useState(() => readStorage(PINNED_KEY));

  useEffect(() => {
    writeStorage(RECENT_KEY, recentCities);
  }, [recentCities]);

  useEffect(() => {
    writeStorage(PINNED_KEY, pinnedCities);
  }, [pinnedCities]);

  const recordRecent = useCallback((weather) => {
    if (!weather?.name) return;
    const entry = toCityEntry(weather);
    setRecentCities((prev) =>
      [entry, ...prev.filter((c) => c.key !== entry.key)].slice(0, MAX_RECENT),
    );
  }, []);

  const togglePin = useCallback((weatherOrEntry) => {
    const entry = weatherOrEntry.sys
      ? toCityEntry(weatherOrEntry)
      : weatherOrEntry;
    if (!entry?.key) return;

    setPinnedCities((prev) => {
      const exists = prev.some((c) => c.key === entry.key);
      if (exists) {
        return prev.filter((c) => c.key !== entry.key);
      }
      return [entry, ...prev].slice(0, MAX_PINNED);
    });
  }, []);

  const isPinned = useCallback(
    (weatherOrEntry) => {
      if (!weatherOrEntry) return false;
      const key = weatherOrEntry.sys
        ? toCityEntry(weatherOrEntry).key
        : weatherOrEntry.key;
      return pinnedCities.some((c) => c.key === key);
    },
    [pinnedCities],
  );

  const removeRecent = useCallback((key) => {
    setRecentCities((prev) => prev.filter((c) => c.key !== key));
  }, []);

  return {
    recentCities,
    pinnedCities,
    recordRecent,
    togglePin,
    isPinned,
    removeRecent,
  };
}
