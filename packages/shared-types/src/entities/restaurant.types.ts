import type { BaseEntity, GeoCoordinates } from './user.types';
import type { OrderStatus, PaymentMethod } from '../enums/roles.enum';

export interface Restaurant extends BaseEntity {
  cityId: string;
  ownerId: string;
  name: string;
  nameAr: string;
  description: string;
  cuisineTypes: string[];
  logoUrl?: string;
  coverImageUrl?: string;
  address: string;
  location: GeoCoordinates;
  phone: string;
  rating: number;
  totalRatings: number;
  deliveryFee: number;
  minOrderAmount: number;
  estimatedDeliveryMin: number;
  isActive: boolean;
  isOpen: boolean;
  openingHours: OpeningHours;
  tags: string[];
}

export interface OpeningHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  isOpen: boolean;
  openTime?: string;
  closeTime?: string;
}

export interface MenuCategory extends BaseEntity {
  restaurantId: string;
  name: string;
  nameAr: string;
  sortOrder: number;
  isActive: boolean;
}

export interface MenuItem extends BaseEntity {
  restaurantId: string;
  categoryId: string;
  name: string;
  nameAr: string;
  description?: string;
  price: number;
  discountPrice?: number;
  imageUrl?: string;
  isAvailable: boolean;
  preparationTimeMin: number;
  calories?: number;
  allergens?: string[];
  extras?: MenuItemExtra[];
}

export interface MenuItemExtra {
  id: string;
  name: string;
  price: number;
  isRequired: boolean;
  maxSelections: number;
  options: ExtraOption[];
}

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  extras?: SelectedExtra[];
  notes?: string;
}

export interface SelectedExtra {
  extraId: string;
  optionId: string;
  name: string;
  price: number;
}

export interface Order extends BaseEntity {
  cityId: string;
  customerId: string;
  restaurantId: string;
  driverId?: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  deliveryAddress: string;
  deliveryLocation: GeoCoordinates;
  estimatedDeliveryMin: number;
  customerNotes?: string;
  cancelReason?: string;
  placedAt: string;
  confirmedAt?: string;
  preparedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
}
