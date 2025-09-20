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
export declare const calculateDistance: (point1: Coordinates, point2: Coordinates) => number;
export declare const formatDistance: (distanceKm: number, locale?: string) => string;
export declare const getBoundingBox: (center: Coordinates, radiusKm: number) => BoundingBox;
export declare const isPointInBoundingBox: (point: Coordinates, boundingBox: BoundingBox) => boolean;
export declare const isPointWithinRadius: (point: Coordinates, center: Coordinates, radiusKm: number) => boolean;
export declare const findClosestCity: (coordinates: Coordinates) => {
    distance: number;
    name: "طرابلس";
    nameEn: "Tripoli";
    lat: 32.8872;
    lng: 13.1913;
};
export declare const isValidCoordinates: (coordinates: unknown) => coordinates is Coordinates;
export declare const isWithinLibya: (coordinates: Coordinates) => boolean;
export declare const createGeoJSONPoint: (coordinates: Coordinates) => {
    type: "Point";
    coordinates: number[];
};
export declare const createGeoJSONPolygon: (coordinates: Coordinates[]) => {
    type: "Polygon";
    coordinates: number[][][];
};
export declare const isPointInPolygon: (point: Coordinates, polygon: Coordinates[]) => boolean;
export declare const getDefaultLocation: () => Coordinates;
export declare const parseCoordinates: (input: unknown) => Coordinates | null;
export declare const generateRandomPointWithinRadius: (center: Coordinates, radiusKm: number) => Coordinates;
//# sourceMappingURL=geo.d.ts.map