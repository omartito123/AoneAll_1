export function formatCurrency(
  amount: number,
  currency: string = 'EGP',
  locale: string = 'ar-EG',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateFare(
  distanceKm: number,
  durationMin: number,
  baseFare: number,
  perKmRate: number,
  perMinRate: number,
  surgeFactor: number = 1.0,
): number {
  const raw = baseFare + distanceKm * perKmRate + durationMin * perMinRate;
  return Math.round(raw * surgeFactor * 100) / 100;
}

export function calculatePlatformFee(amount: number, feePercent: number = 0.15): number {
  return Math.round(amount * feePercent * 100) / 100;
}
