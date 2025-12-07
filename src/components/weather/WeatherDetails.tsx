import { FiDroplet, FiWind, FiThermometer, FiClock } from 'react-icons/fi';
import type { DayForecast, HourlyForecast } from '../../types';
import { getWeatherIconUrl } from '../../utils/weatherConditions';
import { formatDate } from '../../utils/dateFormatter';

interface WeatherDetailsProps {
  forecast: DayForecast;
}

/**
 * Expanded details view for selected day
 */
export function WeatherDetails({ forecast }: WeatherDetailsProps) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{forecast.dayOfWeek}</h2>
          <p className="text-white/70">{formatDate(forecast.date)}</p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={getWeatherIconUrl(forecast.conditionCode)}
            alt={forecast.conditionText}
            className="w-16 h-16"
          />
          <div className="text-right">
            <p className="text-3xl font-bold text-white">{forecast.tempMax}°</p>
            <p className="text-white/60">{forecast.tempMin}°</p>
          </div>
        </div>
      </div>

      <p className="text-white/80 text-lg mb-6">{forecast.conditionText}</p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard
          icon={<FiDroplet className="w-5 h-5" />}
          label="Humidity"
          value={`${forecast.humidity}%`}
        />
        <StatCard
          icon={<FiWind className="w-5 h-5" />}
          label="Wind"
          value={`${forecast.windSpeed} m/s`}
        />
        <StatCard
          icon={<FiThermometer className="w-5 h-5" />}
          label="Pressure"
          value={`${forecast.pressure} hPa`}
        />
      </div>

      {forecast.hourlyData && forecast.hourlyData.length > 0 && (
        <HourlySection hourlyData={forecast.hourlyData} />
      )}
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="bg-white/10 rounded-xl p-4 text-center">
      <div className="flex justify-center text-white/70 mb-2">{icon}</div>
      <p className="text-xs text-white/60 mb-1">{label}</p>
      <p className="text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

interface HourlySectionProps {
  hourlyData: HourlyForecast[];
}

function HourlySection({ hourlyData }: HourlySectionProps) {
  return (
    <div>
      <div className="flex items-center gap-2 text-white/70 mb-4">
        <FiClock className="w-4 h-4" />
        <span className="text-sm font-medium">Hourly Forecast</span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {hourlyData.map((hour, index) => (
          <div
            key={`${hour.time}-${index}`}
            className="flex-shrink-0 bg-white/10 rounded-lg p-3 text-center min-w-[80px]"
          >
            <p className="text-xs text-white/60 mb-1">{hour.time}</p>
            <img
              src={getWeatherIconUrl(hour.conditionCode)}
              alt={hour.conditionText}
              className="w-10 h-10 mx-auto"
              loading="lazy"
            />
            <p className="text-lg font-semibold text-white">{hour.temp}°</p>
            <p className="text-xs text-white/50">{hour.windSpeed} m/s</p>
          </div>
        ))}
      </div>
    </div>
  );
}
