import { stayConfig } from './stay-rules';
import { clean, contactOk } from './enquiry';

/** Approved owner offer copy. Do not paraphrase into per-property, per-owner or later-rate claims, and do not add a payout trigger. */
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
/** Eight owner journeys; each opens the enquiry with this context preselected. */
export const ownerEntryPoints = ['Vacant rooms', 'Multiple properties', 'Temporary availability', 'Hotel rooms', 'Furnished flats', 'Corporate guests', 'Already hosting short stays', 'Improve occupancy'] as const;
export const ownerEntryCopy: Record<typeof ownerEntryPoints[number], string> = {
  'Vacant rooms': 'A few beds or rooms are empty right now.',
  'Multiple properties': 'You manage more than one building or flat.',
  'Temporary availability': 'A space is free for a few weeks only.',
  'Hotel rooms': 'Rooms that suit guests staying longer than a weekend.',
  'Furnished flats': 'A ready flat between long-term tenants.',
  'Corporate guests': 'Space suited to relocating employees and teams.',
  'Already hosting short stays': 'You host today and want one more source of guests.',
  'Improve occupancy': 'You want fewer empty nights across the month.',
};

/** Only approved entry-point labels may arrive through a link, so URLs cannot inject summary text. */
export function ownerInterest(value: unknown): string {
  return typeof value === 'string' && (ownerEntryPoints as readonly string[]).includes(value) ? value : '';
}

export interface OwnerEnquiry {
  propertyType?: string; location?: string; units?: number | string; mode?: PricingMode | ''; nightlyPrice?: number | string;
  name?: string; contact?: string; contactPreference?: string; context?: string; notes?: string;
}
export const ownerSteps = ['Property type', 'Location', 'Inventory', 'Nightly price', 'Contact'] as const;

export function ownerStepError(step: number, e: OwnerEnquiry): string {
  if (step === 0 && !(ownerPropertyTypes as readonly string[]).includes(e.propertyType ?? '')) return 'Choose a property type.';
  if (step === 1 && !clean(e.location)) return 'Enter the area or locality.';
  if (step === 2) { const u = Number(e.units); if (!String(e.units ?? '').trim() || !Number.isInteger(u) || u < 1 || u > 500) return 'Enter a whole number of units from 1 to 500.'; }
  if (step === 3 && String(e.nightlyPrice ?? '').trim()) { const p = Number(e.nightlyPrice); if (!Number.isFinite(p) || p <= 0) return 'Enter a positive price, or leave it blank.'; }
  if (step === 4) {
    if (clean(e.name, 500).length > 80) return 'Keep the name under 80 characters.';
    if (String(e.contact ?? '').trim() && !contactOk(String(e.contact))) return 'Enter a valid email or a 10-digit mobile number, or leave it blank.';
  }
  return '';
}
export const ownerEnquiryValid = (e: OwnerEnquiry) => [0, 1, 2, 3, 4].every(s => !ownerStepError(s, e));

/** Readable rows for the on-device summary. Unknown fields are omitted rather than guessed. */
export function ownerSummaryRows(e: OwnerEnquiry = {}): [string, string][] {
  const rows: [string, string][] = [];
  const add = (label: string, v: unknown) => { const t = clean(v); if (t) rows.push([label, t]); };
  add('Starting point', ownerInterest(e.context)); add('Property type', e.propertyType); add('Location', e.location);
  const units = Number(e.units);
  if (String(e.units ?? '').trim() && Number.isInteger(units) && units > 0) add(e.mode === 'flat' ? 'Flats' : e.mode === 'pg' ? 'Beds' : 'Units', units);
  const price = Number(e.nightlyPrice);
  if (String(e.nightlyPrice ?? '').trim() && Number.isFinite(price) && price > 0) add('Expected nightly price', `₹${price.toLocaleString('en-IN')} ${e.mode ? pricingBasis[e.mode] : 'per night'}`);
  add('Name', clean(e.name, 80)); add('Contact', e.contact); add('Preferred contact time', e.contactPreference); add('Notes', clean(e.notes, 500));
  return rows;
}
export function ownerSummaryText(e: OwnerEnquiry = {}): string {
  return ['TOLIV OWNER ENQUIRY', 'Status: not submitted. This summary exists only on your device.', '', ...ownerSummaryRows(e).map(([k, v]) => `${k}: ${v}`), '', `Stay range: ${ownerOffer.stayRange}`].join('\n');
}
