export enum SocketEvent {
  // Transport
  RIDE_REQUESTED = 'ride:requested',
  RIDE_DRIVER_ASSIGNED = 'ride:driver:assigned',
  RIDE_DRIVER_ARRIVING = 'ride:driver:arriving',
  RIDE_STARTED = 'ride:started',
  RIDE_COMPLETED = 'ride:completed',
  RIDE_CANCELLED = 'ride:cancelled',
  DRIVER_LOCATION_UPDATED = 'driver:location:updated',
  NEARBY_DRIVERS_UPDATED = 'transport:nearby_drivers',

  // Orders
  ORDER_PLACED = 'order:placed',
  ORDER_CONFIRMED = 'order:confirmed',
  ORDER_PREPARING = 'order:preparing',
  ORDER_READY = 'order:ready',
  ORDER_PICKED_UP = 'order:picked_up',
  ORDER_OUT_FOR_DELIVERY = 'order:out_for_delivery',
  ORDER_DELIVERED = 'order:delivered',
  ORDER_CANCELLED = 'order:cancelled',

  // Supplier
  SUPPLY_REQUEST_CREATED = 'supply:request:created',
  SUPPLY_REQUEST_ACCEPTED = 'supply:request:accepted',
  SUPPLY_REQUEST_DISPATCHED = 'supply:request:dispatched',
  SUPPLY_REQUEST_DELIVERED = 'supply:request:delivered',

  // Healthcare
  APPOINTMENT_CONFIRMED = 'appointment:confirmed',
  APPOINTMENT_REMINDER = 'appointment:reminder',

  // City
  CITY_ALERT = 'city:alert',
  CITY_DEMAND_SPIKE = 'city:demand:spike',
  CITY_METRICS_UPDATE = 'city:metrics:update',

  // Connection
  CONNECT = 'connect',
  DISCONNECT = 'disconnect',
  ERROR = 'error',
  JOIN_ROOM = 'room:join',
  LEAVE_ROOM = 'room:leave',
}

export interface SocketRoom {
  ride: (rideId: string) => `ride:${string}`;
  order: (orderId: string) => `order:${string}`;
  driver: (driverId: string) => `driver:${string}`;
  city: (cityId: string) => `city:${string}`;
  user: (userId: string) => `user:${string}`;
}

export const Rooms = {
  ride: (rideId: string) => `ride:${rideId}` as const,
  order: (orderId: string) => `order:${orderId}` as const,
  driver: (driverId: string) => `driver:${driverId}` as const,
  city: (cityId: string) => `city:${cityId}` as const,
  user: (userId: string) => `user:${userId}` as const,
  cityOverview: (cityId: string) => `city:${cityId}:overview` as const,
};
