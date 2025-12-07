import { useState, useEffect, useCallback } from 'react';
import type { DayForecast, UseWeatherReturn } from '../types';
import { fetchForecast } from '../services/weatherApi';

/**
 * Custom hook for fetching and managing weather data
 */
export function useWeather(city: string | null): UseWeatherReturn {
  const [data, setData] = useState<DayForecast[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = useCallback(async (cityName: string) => {
    setLoading(true);
    setError(null);

    try {
      const forecast = await fetchForecast(cityName);
      setData(forecast);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (city) {
      loadWeather(city);
    }
  }, [city, loadWeather]);

  const refetch = useCallback(() => {
    if (city) {
      loadWeather(city);
    }
  }, [city, loadWeather]);

  return { data, loading, error, refetch };
}
