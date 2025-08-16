import React from 'react';

// Simple SVG-based weather animations
// You can expand these with more detailed SVGs or use a library like lottie-react for advanced animations

interface WeatherAnimationProps {
  weatherCode: number;
}

export function WeatherAnimation({ weatherCode }: WeatherAnimationProps) {
  // Weather codes (Open-Meteo):
  // 0: Clear, 1: Mainly clear, 2: Partly cloudy, 3: Overcast
  // 45/48: Fog, 51-67: Drizzle, 71-77: Snow, 80-82: Rain showers, 95-99: Thunderstorm

  if (weatherCode === 0 || weatherCode === 1) {
    // Sunny
    return (
      <div className="flex justify-center items-center py-4">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="16" fill="#FFD700" />
        </svg>
        <span className="ml-2 text-yellow-500 font-bold">Sunny</span>
      </div>
    );
  }
  if (weatherCode === 2 || weatherCode === 3) {
    // Cloudy
    return (
      <div className="flex justify-center items-center py-4">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="40" rx="20" ry="12" fill="#B0C4DE" />
        </svg>
        <span className="ml-2 text-gray-500 font-bold">Cloudy</span>
      </div>
    );
  }
  if (weatherCode >= 51 && weatherCode <= 67) {
    // Drizzle
    return (
      <div className="flex justify-center items-center py-4">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="40" rx="20" ry="12" fill="#B0C4DE" />
          <line x1="24" y1="52" x2="24" y2="60" stroke="#00BFFF" strokeWidth="3" />
          <line x1="32" y1="52" x2="32" y2="60" stroke="#00BFFF" strokeWidth="3" />
          <line x1="40" y1="52" x2="40" y2="60" stroke="#00BFFF" strokeWidth="3" />
        </svg>
        <span className="ml-2 text-blue-400 font-bold">Drizzle</span>
      </div>
    );
  }
  if ((weatherCode >= 80 && weatherCode <= 82) || (weatherCode >= 61 && weatherCode <= 67)) {
    // Rain
    return (
      <div className="flex justify-center items-center py-4 animate-bounce">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="40" rx="20" ry="12" fill="#B0C4DE" />
          <line x1="24" y1="52" x2="24" y2="60" stroke="#1E90FF" strokeWidth="4" />
          <line x1="32" y1="52" x2="32" y2="60" stroke="#1E90FF" strokeWidth="4" />
          <line x1="40" y1="52" x2="40" y2="60" stroke="#1E90FF" strokeWidth="4" />
        </svg>
        <span className="ml-2 text-blue-600 font-bold">Rain</span>
      </div>
    );
  }
  if (weatherCode >= 71 && weatherCode <= 77) {
    // Snow
    return (
      <div className="flex justify-center items-center py-4 animate-pulse">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="40" rx="20" ry="12" fill="#B0C4DE" />
          <circle cx="24" cy="56" r="3" fill="#FFF" />
          <circle cx="32" cy="58" r="3" fill="#FFF" />
          <circle cx="40" cy="56" r="3" fill="#FFF" />
        </svg>
        <span className="ml-2 text-blue-300 font-bold">Snow</span>
      </div>
    );
  }
  if (weatherCode >= 95) {
    // Thunderstorm
    return (
      <div className="flex justify-center items-center py-4 animate-shake">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="40" rx="20" ry="12" fill="#B0C4DE" />
          <polygon points="32,44 36,56 28,56" fill="#FFD700" />
        </svg>
        <span className="ml-2 text-yellow-700 font-bold">Thunderstorm</span>
      </div>
    );
  }
  // Default: Overcast
  return (
    <div className="flex justify-center items-center py-4">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="40" rx="20" ry="12" fill="#B0C4DE" />
      </svg>
      <span className="ml-2 text-gray-400 font-bold">Overcast</span>
    </div>
  );
}
