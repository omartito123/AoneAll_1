import { z } from 'zod';
import { VehicleType, PaymentMethod } from '@aoneall/shared-types';

const CoordinatesSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export const RideRequestSchema = z.object({
  pickupLocation: CoordinatesSchema,
  pickupAddress: z.string().min(1).max(500),
  dropoffLocation: CoordinatesSchema,
  dropoffAddress: z.string().min(1).max(500),
  vehicleType: z.nativeEnum(VehicleType),
  paymentMethod: z.nativeEnum(PaymentMethod),
  scheduledAt: z.string().datetime().optional(),
  notes: z.string().max(500).optional(),
});

export const RateRideSchema = z.object({
  rideId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional(),
  tip: z.number().min(0).optional(),
});

export type RideRequestInput = z.infer<typeof RideRequestSchema>;
export type RateRideInput = z.infer<typeof RateRideSchema>;
