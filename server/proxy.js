const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3001;

// Configure CORS for frontend
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET'],
}));

app.use(express.json());

/**
 * Groups 3-hour forecast entries into daily summaries
 */
function groupByDay(forecastList) {
  const days = {};

  forecastList.forEach((entry) => {
    const date = entry.dt_txt.split(' ')[0];

    if (!days[date]) {
      days[date] = {
        date,
        entries: [],
        tempMax: -Infinity,
        tempMin: Infinity,
        humidity: 0,
        pressure: 0,
      };
    }

    days[date].entries.push(entry);
    days[date].tempMax = Math.max(days[date].tempMax, entry.main.temp_max);
    days[date].tempMin = Math.min(days[date].tempMin, entry.main.temp_min);
  });

  return Object.values(days).map((day) => {
    // Select midday entry (12:00) for weather condition, or closest available
    const middayEntry = day.entries.find((e) => e.dt_txt.includes('12:00')) ||
      day.entries[Math.floor(day.entries.length / 2)];

    // Calculate averages
    const avgHumidity = Math.round(
      day.entries.reduce((sum, e) => sum + e.main.humidity, 0) / day.entries.length
    );
    const avgPressure = Math.round(
      day.entries.reduce((sum, e) => sum + e.main.pressure, 0) / day.entries.length
    );
    const avgWind = Math.round(
      (day.entries.reduce((sum, e) => sum + e.wind.speed, 0) / day.entries.length) * 10
    ) / 10;

    // Build hourly data for detailed view
    const hourlyData = day.entries.map((entry) => ({
      time: entry.dt_txt.split(' ')[1].slice(0, 5),
      temp: Math.round(entry.main.temp),
      conditionCode: entry.weather[0].icon,
      conditionText: entry.weather[0].description,
      windSpeed: Math.round(entry.wind.speed * 10) / 10,
    }));

    return {
      date: day.date,
      dayOfWeek: getDayOfWeek(day.date),
      conditionCode: middayEntry.weather[0].icon,
      conditionText: capitalizeFirst(middayEntry.weather[0].description),
      tempMax: Math.round(day.tempMax),
      tempMin: Math.round(day.tempMin),
      windSpeed: avgWind,
      humidity: avgHumidity,
      pressure: avgPressure,
      hourlyData,
    };
  });
}

/**
 * Gets day name from date string
 */
function getDayOfWeek(dateString) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const date = new Date(dateString);
  return days[date.getDay()];
}

/**
 * Capitalizes first letter of each word
 */
function capitalizeFirst(str) {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Weather forecast endpoint
 * GET /api/weather/forecast?city=London
 */
app.get('/api/weather/forecast', async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({
      error: 'City parameter is required',
    });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    console.error('OPENWEATHER_API_KEY not configured');
    return res.status(500).json({
      error: 'Server configuration error',
    });
  }

  try {
    const response = await axios.get(
      'https://api.openweathermap.org/data/2.5/forecast',
      {
        params: {
          q: city,
          units: 'metric',
          appid: apiKey,
        },
      }
    );

    const processedData = groupByDay(response.data.list);

    // Return only 5 days
    res.json({
      city: response.data.city.name,
      country: response.data.city.country,
      forecast: processedData.slice(0, 5),
    });
  } catch (error) {
    console.error('Weather API error:', error.response?.data || error.message);

    if (error.response?.status === 404) {
      return res.status(404).json({
        error: 'City not found. Please check the spelling.',
      });
    }

    if (error.response?.status === 401) {
      return res.status(500).json({
        error: 'API authentication failed',
      });
    }

    res.status(500).json({
      error: 'Failed to fetch weather data. Please try again.',
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Weather proxy server running on http://localhost:${PORT}`);
});
