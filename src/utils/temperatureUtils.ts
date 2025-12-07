/**
 * Formats a temperature value with degree symbol and unit
 */
export function formatTemp(value: number, unit: 'C' | 'F' = 'C'): string {
  const rounded = Math.round(value);
  return `${rounded}°${unit}`;
}

/**
 * Converts Celsius to Fahrenheit
 */
export function celsiusToFahrenheit(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

/**
 * Converts Fahrenheit to Celsius
 */
export function fahrenheitToCelsius(fahrenheit: number): number {
  return Math.round(((fahrenheit - 32) * 5) / 9);
}

/**
 * Formats wind speed with unit (km/h)
 * OpenWeather returns m/s in metric, convert to km/h
 */
export function formatWindSpeed(metersPerSecond: number): string {
  const kmh = Math.round(metersPerSecond * 3.6);
  return `${kmh} km/h`;
}

/**
 * Gets temperature color class based on value
 */
export function getTempColorClass(temp: number): string {
  if (temp <= 0) return 'text-blue-300';
  if (temp <= 10) return 'text-blue-200';
  if (temp <= 20) return 'text-green-300';
  if (temp <= 30) return 'text-yellow-300';
  return 'text-red-400';
}
