import type { GeoCoordinates } from './user.types';
import type { RideStatus, VehicleType, PaymentMethod } from '../enums/roles.enum';

export interface RideRequest {
  customerId: string;
  cityId: string;
  pickupLocation: GeoCoordinates;
  pickupAddress: string;
  dropoffLocation: GeoCoordinates;
  dropoffAddress: string;
  vehicleType: VehicleType;
  paymentMethod: PaymentMethod;
  scheduledAt?: string;
  notes?: string;
}

export interface Ride {
  id: string;
  cityId: string;
  customerId: string;
  driverId?: string;
  status: RideStatus;
  vehicleType: VehicleType;
  pickupLocation: GeoCoordinates;
  pickupAddress: string;
  dropoffLocation: GeoCoordinates;
  dropoffAddress: string;
  estimatedDistanceKm: number;
  estimatedDurationMin: number;
  actualDistanceKm?: number;
  actualDurationMin?: number;
  baseFare: number;
  surgeFactor: number;
  totalFare: number;
  paymentMethod: PaymentMethod;
  customerRating?: number;
  driverRating?: number;
  cancelReason?: string;
  requestedAt: string;
  acceptedAt?: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
}

export interface DriverLocationUpdate {
  driverId: string;
  cityId: string;
  coordinates: GeoCoordinates;
  heading: number;
  speed: number;
  accuracy: number;
  timestamp: string;
}

export interface RouteEstimate {
  distanceKm: number;
  durationMin: number;
  baseFare: number;
  surgeFactor: number;
  totalFare: number;
  currency: string;
  polyline: string;
  steps: RouteStep[];
}

export interface RouteStep {
  instruction: string;
  distance: number;
  duration: number;
  startLocation: GeoCoordinates;
  endLocation: GeoCoordinates;
}

export interface NearbyDriver {
  driverId: string;
  location: GeoCoordinates;
  vehicleType: VehicleType;
  estimatedArrivalMin: number;
  rating: number;
  totalRides: number;
}
