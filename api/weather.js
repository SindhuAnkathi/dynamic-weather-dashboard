import fetch from 'node-fetch';
import 'dotenv/config';

export default async function handler(req, res) {
  const API_KEY = process.env.API_KEY;
  const { searchParams } = new URL(req.url, `http://${req.headers.host}`);

  const city = searchParams.get('city');
  const lat = searchParams.get('lat');
  const lon = searchParams.get('lon');

  if (!API_KEY) return res.status(500).json({ error: 'API key missing' });

  try {
    // ===== Current Weather URL =====
    let weatherUrl;
    if (city) {
      weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    } else if (lat && lon) {
      weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    } else {
      return res.status(400).json({ error: 'City or coordinates required' });
    }

    const weatherResp = await fetch(weatherUrl);
    if (!weatherResp.ok) throw new Error('Weather fetch failed');
    const weatherData = await weatherResp.json();

    // ===== 5-Day Forecast URL =====
    let forecastUrl;
    if (city) {
      forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    } else {
      forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    }

    const forecastResp = await fetch(forecastUrl);
    if (!forecastResp.ok) throw new Error('Forecast fetch failed');
    const forecastData = await forecastResp.json();

    // ===== Combine results =====
    const result = {
      ...weatherData,
      forecast: forecastData.list, // full forecast array
      rain: weatherData.rain || {}, // last 1h rain
      snow: weatherData.snow || {}, // last 1h snow
    };

    res.status(200).json(result);

  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch weather data' });
  }
}
