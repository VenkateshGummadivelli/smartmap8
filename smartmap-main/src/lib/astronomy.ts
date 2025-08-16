// astronomy.ts
// Utility to fetch sunrise, sunset, and moon phase data for a given latitude and longitude

export interface AstronomyResponse {
  sunrise: string;
  sunset: string;
  solar_noon: string;
  day_length: string;
  civil_twilight_begin: string;
  civil_twilight_end: string;
  nautical_twilight_begin: string;
  nautical_twilight_end: string;
  astronomical_twilight_begin: string;
  astronomical_twilight_end: string;
}

const SUNRISE_SUNSET_API = 'https://api.sunrise-sunset.org/json';

export async function getAstronomy(lat: number, lng: number): Promise<AstronomyResponse> {
  const url = `${SUNRISE_SUNSET_API}?lat=${lat}&lng=${lng}&formatted=0`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch astronomy data');
  const data = await response.json();
  return data.results;
}

// Moon phase calculation (simple, based on date)
export function getMoonPhase(date: Date): string {
  // Simple algorithm: https://www.subsystems.us/uploads/9/8/9/4/98948044/moonphase.pdf
  let year = date.getUTCFullYear();
  let month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  let c = 0, e = 0, jd = 0, b = 0;
  if (month < 3) {
    year--;
    month += 12;
  }
  ++month;
  c = 365.25 * year;
  e = 30.6 * month;
  jd = c + e + day - 694039.09; // Julian date
  jd /= 29.5305882; // Moon cycle
  b = Math.floor(jd); // Completed cycles
  jd -= b; // Fractional part
  const phase = Math.round(jd * 8);
  const phases = [
    'New Moon',
    'Waxing Crescent',
    'First Quarter',
    'Waxing Gibbous',
    'Full Moon',
    'Waning Gibbous',
    'Last Quarter',
    'Waning Crescent',
    'New Moon'
  ];
  return phases[phase];
}
