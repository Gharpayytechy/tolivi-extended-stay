import { officialContactUrl, stayConfig } from './inventory';

/** Founder-approved owner offer copy. Do not paraphrase into per-property/per-owner or later-rate claims. */
export const ownerOffer = {
  feeWaiver: 'No partnership fee for first 30 nights',
  payouts: 'On-the-spot payouts',
  confirmation: 'Owners confirm requests within 2 hours',
  stayRange: `${stayConfig.minimumNights}–${stayConfig.maximumNights} nights`,
} as const;

export type PricingMode = 'pg' | 'flat';
export const pricingBasis: Record<PricingMode, string> = { pg: 'per bed per night', flat: 'per entire flat per night' };

export interface RevenueInput { mode: PricingMode; rate: number; units: number; nights: number }
/** Gross estimate only: rate × units × booked nights per month. No fees, taxes, costs or occupancy guarantee. */
export function grossRevenue({ rate, units, nights }: RevenueInput): number | null {
  if (![rate, units, nights].every(Number.isFinite) || rate < 0 || !Number.isInteger(units) || units < 1 || !Number.isInteger(nights) || nights < 0 || nights > 31) return null;
  return Math.round(rate * units * nights);
}

export const ownerPropertyTypes = ['PG', 'Co-living', 'Furnished flat', 'Studio', 'Serviced apartment', 'Hotel'] as const;
export const ownerEntryPoints = ['Vacant rooms', 'Multiple properties', 'Temporary availability', 'Hotel rooms', 'Furnished flats', 'Corporate guests', 'Existing Gharpayy partner', 'Improve occupancy'] as const;

/** Only approved entry-point labels may arrive through a link, so URLs cannot inject message text. */
export function ownerInterest(value: unknown): string {
  return typeof value === 'string' && (ownerEntryPoints as readonly string[]).includes(value) ? value : '';
}
export interface OwnerEnquiry {
  propertyType?: string; location?: string; units?: number | string; mode?: PricingMode | ''; nightlyPrice?: number | string;
  name?: string; contactPreference?: string; context?: string; notes?: string;
}
export function buildOwnerWhatsAppUrl(e: OwnerEnquiry = {}) {
  const lines = ['Hi Gharpayy! I’d like to list my space on xplore.', '', 'SUPER OWNER ENQUIRY'];
  const add = (label: string, v: unknown) => { const t = String(v ?? '').trim(); if (t) lines.push(`${label}: ${t}`); };
  add('Interest', e.context); add('Property type', e.propertyType); add('Location', e.location);
  const units = Number(e.units);
  if (String(e.units ?? '').trim() && Number.isInteger(units) && units > 0) add(e.mode === 'flat' ? 'Flats' : e.mode === 'pg' ? 'Beds' : 'Units', units);
  const price = Number(e.nightlyPrice);
  if (String(e.nightlyPrice ?? '').trim() && Number.isFinite(price) && price > 0) add('Expected nightly price', `₹${price.toLocaleString('en-IN')} ${e.mode ? pricingBasis[e.mode] : 'per night'}`);
  add('Name', e.name); add('Preferred contact', e.contactPreference); add('Notes', e.notes);
  lines.push('Please share next steps for onboarding.');
  return `${officialContactUrl}${encodeURIComponent(lines.join('\n'))}`;
}
export function ownerStepError(step: number, e: OwnerEnquiry): string {
  if (step === 0 && !e.propertyType) return 'Choose a property type.';
  if (step === 1 && !String(e.location ?? '').trim()) return 'Enter the area or locality.';
  if (step === 2) { const u = Number(e.units); if (!Number.isInteger(u) || u < 1 || u > 500) return 'Enter a whole number of units from 1 to 500.'; }
  if (step === 3 && String(e.nightlyPrice ?? '').trim()) { const p = Number(e.nightlyPrice); if (!Number.isFinite(p) || p <= 0) return 'Enter a positive price, or leave it blank.'; }
  return '';
}
