import { addDays, differenceInCalendarDays, format, isValid, parseISO, startOfDay } from 'date-fns';

/** Night limits and quick presets for every Toliv journey, admin duration checks included. */
export const stayConfig = { minimumNights: 3, maximumNights: 28, presets: [3, 5, 7, 14, 21, 28] } as const;

export const money = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
export const iso = (d: Date) => format(d, 'yyyy-MM-dd');
export function addNights(from: string, count: number) {
  const start = parseISO(from);
  return isValid(start) && Number.isInteger(count) ? iso(addDays(start, count)) : '';
}
export function nights(from: string, to: string) {
  const a = parseISO(from), b = parseISO(to);
  return isValid(a) && isValid(b) ? differenceInCalendarDays(b, a) : 0;
}
/** Whole nights within the inclusive stay range; anything else returns a message. */
export function nightsError(count: number): string {
  const { minimumNights: min, maximumNights: max } = stayConfig;
  if (!Number.isInteger(count)) return `Enter a whole number of nights from ${min} to ${max}.`;
  if (count < min) return `Stays start at ${min} nights. Add ${min - count} more ${min - count === 1 ? 'night' : 'nights'}.`;
  if (count > max) return `Stays run up to ${max} nights. ${count} nights is too long.`;
  return '';
}
export function dateError(from: string, to: string, minimum: number = stayConfig.minimumNights, today = iso(new Date())) {
  if (!from && !to) return 'Choose a check-in date.';
  if (!from || !to) return 'Choose both check-in and check-out dates.';
  const a = parseISO(from), b = parseISO(to);
  if (!isValid(a) || !isValid(b) || iso(a) !== from || iso(b) !== to) return 'Enter valid dates.';
  if (a < startOfDay(parseISO(today))) return 'Check-in cannot be in the past.';
  if (b <= a) return 'Check-out must be after check-in.';
  const count = nights(from, to);
  if (count < minimum) return `Extended stays start at ${minimum} nights. Add ${minimum - count} more nights.`;
  if (count > stayConfig.maximumNights) return `Extended stays run to ${stayConfig.maximumNights} nights. ${count} nights is too long.`;
  return '';
}

/** Toliv publishes no listing pages, so a training property never has a public listing link. */
export function canonicalListingUrl(_id: string) {
  return '';
}
export function cleanPropertyLink(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return '';
    return `${url.origin}${url.pathname}`;
  } catch {
    return '';
  }
}

// Generic requirement vocab used by the local training console.
export const segments = ['Student', 'Working professional', 'Family', 'Other'] as const;
export const stayCategories = ['Girls / women-only', 'Boys / men-only', 'Co-living', 'Open to any'] as const;
export const accommodationTypes = ['Private room', 'Shared room', 'PG', 'Studio', '1 BHK', '2 BHK', '3 BHK / entire apartment', 'Serviced apartment', 'Open to any'] as const;
