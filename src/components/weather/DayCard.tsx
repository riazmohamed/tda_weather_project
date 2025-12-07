import { FiWind } from 'react-icons/fi';
import type { DayCardProps } from '../../types';
import { getWeatherIconUrl } from '../../utils/weatherConditions';

/**
 * Card displaying weather summary for a single day
 */
export function DayCard({
  date,
  dayOfWeek,
  conditionCode,
  conditionText,
  tempMax,
  tempMin,
  windSpeed,
  onClick,
  isSelected = false,
}: DayCardProps) {
  const isToday = isDateToday(date);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full p-4 rounded-xl transition-all duration-200
                  ${isSelected
                    ? 'bg-white/30 ring-2 ring-white shadow-lg scale-105'
                    : 'bg-white/10 hover:bg-white/20'
                  }`}
      aria-pressed={isSelected}
      aria-label={`${dayOfWeek} forecast: ${conditionText}, high ${tempMax}°, low ${tempMin}°`}
    >
      <div className="text-center">
        <p className="text-sm font-medium text-white/80">
          {isToday ? 'Today' : dayOfWeek.slice(0, 3)}
        </p>

        <img
          src={getWeatherIconUrl(conditionCode)}
          alt={conditionText}
          className="w-16 h-16 mx-auto my-2"
          loading="lazy"
        />

        <p className="text-xs text-white/70 mb-2 truncate">{conditionText}</p>

        <div className="flex justify-center gap-2 text-white font-semibold">
          <span>{tempMax}°</span>
          <span className="text-white/60">{tempMin}°</span>
        </div>

        <div className="flex items-center justify-center gap-1 mt-2 text-white/60 text-xs">
          <FiWind className="w-3 h-3" />
          <span>{windSpeed} m/s</span>
        </div>
      </div>
    </button>
  );
}

/**
 * Checks if date string matches today's date
 */
function isDateToday(dateString: string): boolean {
  const today = new Date().toISOString().split('T')[0];
  return dateString === today;
}
