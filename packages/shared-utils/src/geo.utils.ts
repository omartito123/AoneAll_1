import type { GeoCoordinates } from '@aoneall/shared-types';

const EARTH_RADIUS_KM = 6371;

export function haversineDistance(from: GeoCoordinates, to: GeoCoordinates): number {
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function getBoundingBox(
  center: GeoCoordinates,
  radiusKm: number,
): { minLat: number; maxLat: number; minLng: number; maxLng: number } {
  const latDelta = radiusKm / EARTH_RADIUS_KM;
  const lngDelta = latDelta / Math.cos(toRad(center.lat));

  return {
    minLat: center.lat - toDeg(latDelta),
    maxLat: center.lat + toDeg(latDelta),
    minLng: center.lng - toDeg(lngDelta),
    maxLng: center.lng + toDeg(lngDelta),
  };
}

function toDeg(radians: number): number {
  return (radians * 180) / Math.PI;
}

export function isWithinRadius(
  center: GeoCoordinates,
  point: GeoCoordinates,
  radiusKm: number,
): boolean {
  return haversineDistance(center, point) <= radiusKm;
}
