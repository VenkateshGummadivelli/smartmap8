import React from 'react';

interface WeatherInfoProps {
  temperature: number;
  windspeed: number;
  winddirection: number;
  time: string;
  timezone: string;
}

function windDirectionToEmoji(deg: number) {
  if (deg >= 337.5 || deg < 22.5) return '⬆️'; // N
  if (deg >= 22.5 && deg < 67.5) return '↗️'; // NE
  if (deg >= 67.5 && deg < 112.5) return '➡️'; // E
  if (deg >= 112.5 && deg < 157.5) return '↘️'; // SE
  if (deg >= 157.5 && deg < 202.5) return '⬇️'; // S
  if (deg >= 202.5 && deg < 247.5) return '↙️'; // SW
  if (deg >= 247.5 && deg < 292.5) return '⬅️'; // W
  if (deg >= 292.5 && deg < 337.5) return '↖️'; // NW
  return '🌀';
}

export const WeatherInfo: React.FC<WeatherInfoProps> = ({ temperature, windspeed, winddirection, time, timezone }) => {
  function formatTime(iso: string) {
    const date = new Date(iso);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  return (
    <div className="flex flex-col items-start gap-2 p-3 rounded-lg bg-blue-50 border border-blue-200 shadow">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <span role="img" aria-label="temperature">🌡️</span> Temperature: <span className="font-mono">{temperature}°C</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="windspeed">💨</span> Windspeed: <span className="font-mono">{windspeed} km/h</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="wind direction">{windDirectionToEmoji(winddirection)}</span> Wind Direction: <span className="font-mono">{winddirection}°</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="time">🕒</span> Time: <span className="font-mono">{formatTime(time)}</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="timezone">🌍</span> Timezone: <span className="font-mono">{timezone}</span>
      </div>
    </div>
  );
};
