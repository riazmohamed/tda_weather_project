import { useState } from 'react';
import type { City } from './types';
import { DEFAULT_CITY } from './constants';
import { useWeather } from './hooks';
import { getWeatherGradient } from './utils/weatherConditions';
import { CitySelector, LoadingSpinner, ErrorMessage, WeatherForecast } from './components';

/**
 * Main weather application component
 */
function App() {
  const [selectedCity, setSelectedCity] = useState<City>(DEFAULT_CITY);
  const { data: forecast, loading, error, refetch } = useWeather(selectedCity.name);

  const backgroundGradient = forecast?.[0]?.conditionCode
    ? getWeatherGradient(forecast[0].conditionCode)
    : 'from-blue-500 to-purple-600';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${backgroundGradient} transition-colors duration-500`}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">Weather Forecast</h1>
          <CitySelector
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
          />
        </header>

        <main>
          {loading && <LoadingSpinner />}

          {error && !loading && (
            <ErrorMessage message={error} onRetry={refetch} />
          )}

          {forecast && !loading && !error && (
            <WeatherForecast forecast={forecast} />
          )}
        </main>

        <footer className="mt-12 text-center text-white/50 text-sm">
          <p>Data provided by OpenWeather API</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
