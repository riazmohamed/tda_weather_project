import { useState } from 'react';
import type { DayForecast } from '../../types';
import { DayCard } from './DayCard';
import { WeatherDetails } from './WeatherDetails';

interface WeatherForecastProps {
  forecast: DayForecast[];
}

/**
 * Main container displaying 5-day forecast with expandable details
 */
export function WeatherForecast({ forecast }: WeatherForecastProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const selectedDay = forecast[selectedIndex] || null;

  return (
    <div>
      <h2 className="text-lg font-medium text-white/80 mb-4">5-Day Forecast</h2>

      <div className="grid grid-cols-5 gap-3">
        {forecast.map((day, index) => (
          <DayCard
            key={day.date}
            date={day.date}
            dayOfWeek={day.dayOfWeek}
            conditionCode={day.conditionCode}
            conditionText={day.conditionText}
            tempMax={day.tempMax}
            tempMin={day.tempMin}
            windSpeed={day.windSpeed}
            onClick={() => setSelectedIndex(index)}
            isSelected={index === selectedIndex}
          />
        ))}
      </div>

      {selectedDay && <WeatherDetails forecast={selectedDay} />}
    </div>
  );
}
