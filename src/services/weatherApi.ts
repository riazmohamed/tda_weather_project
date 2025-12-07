import axios from 'axios';
import type { DayForecast } from '../types';

/**
 * API response type from our proxy server
 */
interface WeatherApiResponse {
  city: string;
  country: string;
  forecast: DayForecast[];
}

/**
 * Fetches 5-day weather forecast for a city
 */
export async function fetchForecast(city: string): Promise<DayForecast[]> {
  if (!city.trim()) {
    throw new Error('City name is required');
  }

  try {
    const response = await axios.get<WeatherApiResponse>('/api/weather/forecast', {
      params: { city: city.trim() },
    });

    return response.data.forecast;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.error || 'Failed to fetch weather data';
      throw new Error(message);
    }
    throw new Error('Network error. Please check your connection.');
  }
}
