"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomPointWithinRadius = exports.parseCoordinates = exports.getDefaultLocation = exports.isPointInPolygon = exports.createGeoJSONPolygon = exports.createGeoJSONPoint = exports.isWithinLibya = exports.isValidCoordinates = exports.findClosestCity = exports.isPointWithinRadius = exports.isPointInBoundingBox = exports.getBoundingBox = exports.formatDistance = exports.calculateDistance = void 0;
const constants_1 = require("./constants");
// Distance calculation using Haversine formula
const calculateDistance = (point1, point2) => {
    const lat1Rad = (point1.lat * Math.PI) / 180;
    const lat2Rad = (point2.lat * Math.PI) / 180;
    const deltaLatRad = ((point2.lat - point1.lat) * Math.PI) / 180;
    const deltaLngRad = ((point2.lng - point1.lng) * Math.PI) / 180;
    const a = Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
        Math.cos(lat1Rad) *
            Math.cos(lat2Rad) *
            Math.sin(deltaLngRad / 2) *
            Math.sin(deltaLngRad / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return constants_1.EARTH_RADIUS_KM * c;
};
exports.calculateDistance = calculateDistance;
// Format distance for display
const formatDistance = (distanceKm, locale = 'ar') => {
    if (distanceKm < 1) {
        const meters = Math.round(distanceKm * 1000);
        return locale === 'ar' ? `${meters} م` : `${meters}m`;
    }
    else if (distanceKm < 10) {
        return locale === 'ar'
            ? `${distanceKm.toFixed(1)} كم`
            : `${distanceKm.toFixed(1)}km`;
    }
    else {
        return locale === 'ar'
            ? `${Math.round(distanceKm)} كم`
            : `${Math.round(distanceKm)}km`;
    }
};
exports.formatDistance = formatDistance;
// Calculate bounding box for a given center and radius
const getBoundingBox = (center, radiusKm) => {
    const latDelta = (radiusKm / constants_1.EARTH_RADIUS_KM) * (180 / Math.PI);
    const lngDelta = latDelta / Math.cos((center.lat * Math.PI) / 180);
    return {
        north: center.lat + latDelta,
        south: center.lat - latDelta,
        east: center.lng + lngDelta,
        west: center.lng - lngDelta,
    };
};
exports.getBoundingBox = getBoundingBox;
// Check if a point is within a bounding box
const isPointInBoundingBox = (point, boundingBox) => {
    return (point.lat >= boundingBox.south &&
        point.lat <= boundingBox.north &&
        point.lng >= boundingBox.west &&
        point.lng <= boundingBox.east);
};
exports.isPointInBoundingBox = isPointInBoundingBox;
// Check if a point is within a radius of another point
const isPointWithinRadius = (point, center, radiusKm) => {
    return (0, exports.calculateDistance)(point, center) <= radiusKm;
};
exports.isPointWithinRadius = isPointWithinRadius;
// Find the closest city to given coordinates
const findClosestCity = (coordinates) => {
    let closestCity = constants_1.LIBYAN_CITIES[0];
    let minDistance = (0, exports.calculateDistance)(coordinates, {
        lat: closestCity.lat,
        lng: closestCity.lng,
    });
    for (const city of constants_1.LIBYAN_CITIES.slice(1)) {
        const distance = (0, exports.calculateDistance)(coordinates, {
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
exports.findClosestCity = findClosestCity;
// Validate coordinates
const isValidCoordinates = (coordinates) => {
    if (typeof coordinates !== 'object' || coordinates === null)
        return false;
    const { lat, lng } = coordinates;
    return (typeof lat === 'number' &&
        typeof lng === 'number' &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180);
};
exports.isValidCoordinates = isValidCoordinates;
// Check if coordinates are within Libya's approximate bounds
const isWithinLibya = (coordinates) => {
    const LIBYA_BOUNDS = {
        north: 33.2,
        south: 19.5,
        east: 25.2,
        west: 9.3,
    };
    return (coordinates.lat >= LIBYA_BOUNDS.south &&
        coordinates.lat <= LIBYA_BOUNDS.north &&
        coordinates.lng >= LIBYA_BOUNDS.west &&
        coordinates.lng <= LIBYA_BOUNDS.east);
};
exports.isWithinLibya = isWithinLibya;
// Generate GeoJSON point
const createGeoJSONPoint = (coordinates) => ({
    type: 'Point',
    coordinates: [coordinates.lng, coordinates.lat],
});
exports.createGeoJSONPoint = createGeoJSONPoint;
// Generate GeoJSON polygon from coordinates array
const createGeoJSONPolygon = (coordinates) => ({
    type: 'Polygon',
    coordinates: [coordinates.map(coord => [coord.lng, coord.lat])],
});
exports.createGeoJSONPolygon = createGeoJSONPolygon;
// Check if a point is inside a polygon using ray casting algorithm
const isPointInPolygon = (point, polygon) => {
    const x = point.lng;
    const y = point.lat;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].lng;
        const yi = polygon[i].lat;
        const xj = polygon[j].lng;
        const yj = polygon[j].lat;
        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
            inside = !inside;
        }
    }
    return inside;
};
exports.isPointInPolygon = isPointInPolygon;
// Get default location for the app
const getDefaultLocation = () => ({
    lat: constants_1.DEFAULT_LOCATION.lat,
    lng: constants_1.DEFAULT_LOCATION.lng,
});
exports.getDefaultLocation = getDefaultLocation;
// Parse coordinates from various formats
const parseCoordinates = (input) => {
    if ((0, exports.isValidCoordinates)(input)) {
        return input;
    }
    if (typeof input === 'string') {
        // Try parsing "lat,lng" format
        const parts = input.split(',').map(s => parseFloat(s.trim()));
        if (parts.length === 2 && !parts.some(isNaN)) {
            const coordinates = { lat: parts[0], lng: parts[1] };
            if ((0, exports.isValidCoordinates)(coordinates)) {
                return coordinates;
            }
        }
    }
    return null;
};
exports.parseCoordinates = parseCoordinates;
// Generate a random point within a radius (for testing)
const generateRandomPointWithinRadius = (center, radiusKm) => {
    const randomRadius = Math.random() * radiusKm;
    const randomAngle = Math.random() * 2 * Math.PI;
    const deltaLat = (randomRadius / constants_1.EARTH_RADIUS_KM) * (180 / Math.PI) * Math.cos(randomAngle);
    const deltaLng = (randomRadius / constants_1.EARTH_RADIUS_KM) * (180 / Math.PI) * Math.sin(randomAngle) / Math.cos((center.lat * Math.PI) / 180);
    return {
        lat: center.lat + deltaLat,
        lng: center.lng + deltaLng,
    };
};
exports.generateRandomPointWithinRadius = generateRandomPointWithinRadius;
//# sourceMappingURL=geo.js.map