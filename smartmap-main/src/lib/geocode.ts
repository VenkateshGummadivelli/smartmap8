// geocode.ts
// Utility to fetch coordinates for a place name using OpenStreetMap Nominatim

export async function geocodePlace(place: string): Promise<[number, number] | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}`;
  const response = await fetch(url);
  if (!response.ok) return null;
  const data = await response.json();
  if (data && data.length > 0) {
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  }
  return null;
}
