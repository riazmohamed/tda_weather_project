/**
 * Maps OpenWeather icon codes to weather descriptions
 * Icon codes: https://openweathermap.org/weather-conditions
 */
export const WEATHER_CONDITIONS: Record<string, string> = {
  '01d': 'Clear sky',
  '01n': 'Clear sky',
  '02d': 'Few clouds',
  '02n': 'Few clouds',
  '03d': 'Scattered clouds',
  '03n': 'Scattered clouds',
  '04d': 'Overcast clouds',
  '04n': 'Overcast clouds',
  '09d': 'Shower rain',
  '09n': 'Shower rain',
  '10d': 'Rain',
  '10n': 'Rain',
  '11d': 'Thunderstorm',
  '11n': 'Thunderstorm',
  '13d': 'Snow',
  '13n': 'Snow',
  '50d': 'Mist',
  '50n': 'Mist',
};

/**
 * Gets the OpenWeather icon URL for a given icon code
 */
export function getWeatherIconUrl(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

/**
 * Gets a readable condition text from icon code
 */
export function getConditionText(iconCode: string): string {
  return WEATHER_CONDITIONS[iconCode] || 'Unknown';
}

/**
 * Gets background gradient class based on weather condition
 */
export function getWeatherGradient(iconCode: string): string {
  const code = iconCode.slice(0, 2);

  switch (code) {
    case '01': // Clear
      return 'from-yellow-400 to-orange-500';
    case '02': // Few clouds
    case '03': // Scattered clouds
      return 'from-blue-400 to-blue-600';
    case '04': // Overcast
      return 'from-gray-400 to-gray-600';
    case '09': // Shower
    case '10': // Rain
      return 'from-blue-600 to-blue-800';
    case '11': // Thunderstorm
      return 'from-purple-600 to-gray-800';
    case '13': // Snow
      return 'from-blue-200 to-blue-400';
    case '50': // Mist
      return 'from-gray-300 to-gray-500';
    default:
      return 'from-blue-400 to-purple-500';
  }
}
