import { EARTH_RADIUS_KM, DEFAULT_LOCATION, LIBYAN_CITIES } from './constants';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface BoundingBox {
  north: number;
  south: number;
  east: number;
  west: number;
}

// Distance calculation using Haversine formula
export const calculateDistance = (
  point1: Coordinates,
  point2: Coordinates
): number => {
  const lat1Rad = (point1.lat * Math.PI) / 180;
  const lat2Rad = (point2.lat * Math.PI) / 180;
  const deltaLatRad = ((point2.lat - point1.lat) * Math.PI) / 180;
  const deltaLngRad = ((point2.lng - point1.lng) * Math.PI) / 180;

  const a =
    Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
    Math.cos(lat1Rad) *
      Math.cos(lat2Rad) *
      Math.sin(deltaLngRad / 2) *
      Math.sin(deltaLngRad / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
};

// Format distance for display
export const formatDistance = (distanceKm: number, locale = 'ar'): string => {
  if (distanceKm < 1) {
    const meters = Math.round(distanceKm * 1000);
    return locale === 'ar' ? `${meters} م` : `${meters}m`;
  } else if (distanceKm < 10) {
    return locale === 'ar' 
      ? `${distanceKm.toFixed(1)} كم` 
      : `${distanceKm.toFixed(1)}km`;
  } else {
    return locale === 'ar' 
      ? `${Math.round(distanceKm)} كم` 
      : `${Math.round(distanceKm)}km`;
  }
};

// Calculate bounding box for a given center and radius
export const getBoundingBox = (
  center: Coordinates,
  radiusKm: number
): BoundingBox => {
  const latDelta = (radiusKm / EARTH_RADIUS_KM) * (180 / Math.PI);
  const lngDelta = latDelta / Math.cos((center.lat * Math.PI) / 180);

  return {
    north: center.lat + latDelta,
    south: center.lat - latDelta,
    east: center.lng + lngDelta,
    west: center.lng - lngDelta,
  };
};

// Check if a point is within a bounding box
export const isPointInBoundingBox = (
  point: Coordinates,
  boundingBox: BoundingBox
): boolean => {
  return (
    point.lat >= boundingBox.south &&
    point.lat <= boundingBox.north &&
    point.lng >= boundingBox.west &&
    point.lng <= boundingBox.east
  );
};

// Check if a point is within a radius of another point
export const isPointWithinRadius = (
  point: Coordinates,
  center: Coordinates,
  radiusKm: number
): boolean => {
  return calculateDistance(point, center) <= radiusKm;
};

// Find the closest city to given coordinates
export const findClosestCity = (coordinates: Coordinates) => {
  let closestCity = LIBYAN_CITIES[0];
  let minDistance = calculateDistance(coordinates, {
    lat: closestCity.lat,
    lng: closestCity.lng,
  });

  for (const city of LIBYAN_CITIES.slice(1)) {
    const distance = calculateDistance(coordinates, {
      lat: city.lat,
      lng: city.lng,
    });
    if (distance < minDistance) {
      minDistance = distance;
      closestCity = city;
    }
  }

  return { ...closestCity, distance: minDistance };
};

// Validate coordinates
export const isValidCoordinates = (coordinates: unknown): coordinates is Coordinates => {
  if (typeof coordinates !== 'object' || coordinates === null) return false;
  
  const { lat, lng } = coordinates as Record<string, unknown>;
  
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
};

// Check if coordinates are within Libya's approximate bounds
export const isWithinLibya = (coordinates: Coordinates): boolean => {
  const LIBYA_BOUNDS = {
    north: 33.2,
    south: 19.5,
    east: 25.2,
    west: 9.3,
  };

  return (
    coordinates.lat >= LIBYA_BOUNDS.south &&
    coordinates.lat <= LIBYA_BOUNDS.north &&
    coordinates.lng >= LIBYA_BOUNDS.west &&
    coordinates.lng <= LIBYA_BOUNDS.east
  );
};

// Generate GeoJSON point
export const createGeoJSONPoint = (coordinates: Coordinates) => ({
  type: 'Point' as const,
  coordinates: [coordinates.lng, coordinates.lat],
});

// Generate GeoJSON polygon from coordinates array
export const createGeoJSONPolygon = (coordinates: Coordinates[]) => ({
  type: 'Polygon' as const,
  coordinates: [coordinates.map(coord => [coord.lng, coord.lat])],
});

// Check if a point is inside a polygon using ray casting algorithm
export const isPointInPolygon = (
  point: Coordinates,
  polygon: Coordinates[]
): boolean => {
  const x = point.lng;
  const y = point.lat;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i]!.lng;
    const yi = polygon[i]!.lat;
    const xj = polygon[j]!.lng;
    const yj = polygon[j]!.lat;

    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }

  return inside;
};

// Get default location for the app
export const getDefaultLocation = (): Coordinates => ({
  lat: DEFAULT_LOCATION.lat,
  lng: DEFAULT_LOCATION.lng,
});

// Parse coordinates from various formats
export const parseCoordinates = (input: unknown): Coordinates | null => {
  if (isValidCoordinates(input)) {
    return input;
  }

  if (typeof input === 'string') {
    // Try parsing "lat,lng" format
    const parts = input.split(',').map(s => parseFloat(s.trim()));
    if (parts.length === 2 && !parts.some(isNaN)) {
      const coordinates = { lat: parts[0]!, lng: parts[1]! };
      if (isValidCoordinates(coordinates)) {
        return coordinates;
      }
    }
  }

  return null;
};

// Generate a random point within a radius (for testing)
export const generateRandomPointWithinRadius = (
  center: Coordinates,
  radiusKm: number
): Coordinates => {
  const randomRadius = Math.random() * radiusKm;
  const randomAngle = Math.random() * 2 * Math.PI;

  const deltaLat = (randomRadius / EARTH_RADIUS_KM) * (180 / Math.PI) * Math.cos(randomAngle);
  const deltaLng = (randomRadius / EARTH_RADIUS_KM) * (180 / Math.PI) * Math.sin(randomAngle) / Math.cos((center.lat * Math.PI) / 180);

  return {
    lat: center.lat + deltaLat,
    lng: center.lng + deltaLng,
  };
};
