// weather.ts
// Utility to fetch weather data for a given latitude and longitude

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  current_weather: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    time: string;
  };
}

// Example API endpoint (replace with your actual endpoint if needed)
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast?current_weather=true';

export async function getWeather(lat: number, lon: number): Promise<WeatherResponse> {
  const url = `${WEATHER_API}&latitude=${lat}&longitude=${lon}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch weather data');
  return response.json();
}
