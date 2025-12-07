/**
 * Represents a city for weather lookup
 */
export interface City {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

/**
 * Raw weather data from OpenWeather API (single 3-hour entry)
 */
export interface OpenWeatherEntry {
  dt: number;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  dt_txt: string;
}

/**
 * Raw API response from OpenWeather forecast endpoint
 */
export interface OpenWeatherResponse {
  cod: string;
  message: number;
  cnt: number;
  list: OpenWeatherEntry[];
  city: {
    id: number;
    name: string;
    country: string;
    coord: {
      lat: number;
      lon: number;
    };
  };
}

/**
 * Processed daily forecast data used by components
 */
export interface DayForecast {
  date: string;
  dayOfWeek: string;
  conditionCode: string;
  conditionText: string;
  tempMax: number;
  tempMin: number;
  windSpeed: number;
  humidity: number;
  pressure: number;
  hourlyData?: HourlyForecast[];
}

/**
 * Hourly forecast data for detailed view
 */
export interface HourlyForecast {
  time: string;
  temp: number;
  conditionCode: string;
  conditionText: string;
  windSpeed: number;
}

/**
 * Props for the DayCard component
 */
export interface DayCardProps {
  date: string;
  dayOfWeek: string;
  conditionCode: string;
  conditionText: string;
  tempMax: number;
  tempMin: number;
  windSpeed: number;
  onClick: () => void;
  isSelected?: boolean;
}

/**
 * Weather hook return type
 */
export interface UseWeatherReturn {
  data: DayForecast[] | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}
