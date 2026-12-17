// Shared Google Maps link helpers (used by HowToGetHere and the contact page).
export const mapsPinUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const mapsDirectionsUrl = (origin: string, lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${lat},${lng}&travelmode=driving`;
