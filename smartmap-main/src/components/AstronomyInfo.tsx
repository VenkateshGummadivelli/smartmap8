import React from 'react';

interface AstronomyInfoProps {
  sunrise: string;
  sunset: string;
  solarNoon: string;
  dayLength: string;
  moonPhase: string;
}

const moonIcons: Record<string, string> = {
  'New Moon': '🌑',
  'Waxing Crescent': '🌒',
  'First Quarter': '🌓',
  'Waxing Gibbous': '🌔',
  'Full Moon': '🌕',
  'Waning Gibbous': '🌖',
  'Last Quarter': '🌗',
  'Waning Crescent': '🌘',
};

export const AstronomyInfo: React.FC<AstronomyInfoProps> = ({ sunrise, sunset, solarNoon, dayLength, moonPhase }) => {
  function formatTime(iso: string) {
    const date = new Date(iso);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  function formatDayLength(seconds: string) {
    const sec = parseInt(seconds, 10);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return `${h}h ${m}m`;
  }
  return (
    <div className="flex flex-col items-start gap-2 p-3 rounded-lg bg-yellow-50 border border-yellow-200 shadow">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <span role="img" aria-label="sunrise">🌅</span> Sunrise: <span className="font-mono">{formatTime(sunrise)}</span>
      </div>
      <div className="flex items-center gap-2 text-lg font-semibold">
        <span role="img" aria-label="sunset">🌇</span> Sunset: <span className="font-mono">{formatTime(sunset)}</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="solar noon">🕛</span> Solar Noon: <span className="font-mono">{formatTime(solarNoon)}</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="day length">⏳</span> Day Length: <span className="font-mono">{formatDayLength(dayLength)}</span>
      </div>
      <div className="flex items-center gap-2 text-lg">
        <span role="img" aria-label="moon phase">{moonIcons[moonPhase] || '🌙'}</span> Moon Phase: <span className="font-mono">{moonPhase}</span>
      </div>
    </div>
  );
};
