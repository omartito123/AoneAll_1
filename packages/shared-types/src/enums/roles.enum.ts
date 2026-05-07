export enum UserRole {
  CUSTOMER = 'customer',
  DRIVER = 'driver',
  RESTAURANT_OWNER = 'restaurant_owner',
  RESTAURANT_STAFF = 'restaurant_staff',
  HOTEL_MANAGER = 'hotel_manager',
  DOCTOR = 'doctor',
  MECHANIC = 'mechanic',
  SERVICE_CENTER = 'service_center',
  SUPPLIER = 'supplier',
  CITY_ADMIN = 'city_admin',
  SUPER_ADMIN = 'super_admin',
}

export enum ServiceType {
  TRANSPORT = 'transport',
  FOOD_DELIVERY = 'food_delivery',
  ACCOMMODATION = 'accommodation',
  HEALTHCARE = 'healthcare',
  LOGISTICS = 'logistics',
  TOURISM = 'tourism',
  CAR_SERVICE = 'car_service',
  CITY_SERVICE = 'city_service',
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  PICKED_UP = 'picked_up',
  OUT_FOR_DELIVERY = 'out_for_delivery',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum RideStatus {
  REQUESTED = 'requested',
  SEARCHING = 'searching',
  DRIVER_ASSIGNED = 'driver_assigned',
  DRIVER_ARRIVING = 'driver_arriving',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_DRIVER_FOUND = 'no_driver_found',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
  PARTIALLY_REFUNDED = 'partially_refunded',
}

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  WALLET = 'wallet',
  BANK_TRANSFER = 'bank_transfer',
}

export enum NotificationChannel {
  PUSH = 'push',
  SMS = 'sms',
  EMAIL = 'email',
  IN_APP = 'in_app',
}

export enum AppointmentStatus {
  SCHEDULED = 'scheduled',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show',
}

export enum ComplaintStatus {
  OPEN = 'open',
  IN_REVIEW = 'in_review',
  ASSIGNED = 'assigned',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
}

export enum VehicleType {
  ECONOMY = 'economy',
  STANDARD = 'standard',
  PREMIUM = 'premium',
  SUV = 'suv',
  VAN = 'van',
  MOTORCYCLE = 'motorcycle',
  TUK_TUK = 'tuk_tuk',
}

export enum DriverStatus {
  OFFLINE = 'offline',
  ONLINE = 'online',
  ON_RIDE = 'on_ride',
  ON_DELIVERY = 'on_delivery',
}
