import type { UserRole } from '../enums/roles.enum';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface Address {
  street: string;
  district: string;
  city: string;
  governorate: string;
  country: string;
  postalCode?: string;
  coordinates?: GeoCoordinates;
}

export interface User extends BaseEntity {
  cityId: string;
  email: string;
  phone: string;
  fullName: string;
  avatarUrl?: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  preferredLanguage: 'ar' | 'en';
  address?: Address;
  metadata?: Record<string, unknown>;
}

export interface CustomerProfile extends BaseEntity {
  userId: string;
  cityId: string;
  loyaltyPoints: number;
  totalOrders: number;
  totalRides: number;
  preferredPaymentMethod?: string;
  savedAddresses: Address[];
}

export interface DriverProfile extends BaseEntity {
  userId: string;
  cityId: string;
  vehicleType: string;
  vehiclePlate: string;
  vehicleModel: string;
  vehicleYear: number;
  vehicleColor: string;
  licenseNumber: string;
  nationalId: string;
  rating: number;
  totalRides: number;
  totalEarnings: number;
  currentLocation?: GeoCoordinates;
  isAvailable: boolean;
  status: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: User;
  expiresAt: string;
}

export interface LoginCredentials {
  email?: string;
  phone?: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  phone: string;
  password: string;
  fullName: string;
  role: UserRole;
  cityId: string;
}
