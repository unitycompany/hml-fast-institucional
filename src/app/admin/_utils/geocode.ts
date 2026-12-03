/**
 * Geocoding utilities — extract coordinates from Google Maps URLs
 * and geocode addresses using Nominatim (OpenStreetMap).
 */

interface Coords {
  lat: number;
  lon: number;
}

/**
 * Try to extract lat/lon from a Google Maps URL.
 * Handles several URL patterns:
 *   /@-22.826,-43.006   (place URLs)
 *   !3d-22.826!4d-43.006 (embed URLs)
 *   ?q=-22.826,-43.006  (query URLs)
 */
export function extractCoordsFromMapUrl(url: string): Coords | null {
  if (!url) return null;

  // Pattern: /@lat,lon
  const atMatch = url.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
  if (atMatch) {
    return { lat: parseFloat(atMatch[1]), lon: parseFloat(atMatch[2]) };
  }

  // Pattern: !3dlat!4dlon
  const bangMatch = url.match(/!3d(-?\d+\.?\d*)!4d(-?\d+\.?\d*)/);
  if (bangMatch) {
    return { lat: parseFloat(bangMatch[1]), lon: parseFloat(bangMatch[2]) };
  }

  // Pattern: ?q=lat,lon or &q=lat,lon
  const qMatch = url.match(/[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
  if (qMatch) {
    return { lat: parseFloat(qMatch[1]), lon: parseFloat(qMatch[2]) };
  }

  return null;
}

/**
 * Geocode an address to lat/lon using Nominatim (OpenStreetMap).
 * Free — no API key required. Rate-limited to 1 req/sec.
 */
export async function geocodeAddress(address: string): Promise<Coords | null> {
  if (!address || address.length < 5) return null;

  try {
    const query = encodeURIComponent(address);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1&countrycodes=br`,
      {
        headers: {
          "User-Agent": "FastAdmin/1.0 (admin-panel)",
          "Accept-Language": "pt-BR",
        },
      },
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (!data.length) return null;

    return {
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
    };
  } catch {
    return null;
  }
}
