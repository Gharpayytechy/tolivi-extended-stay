import { addNights, iso, money, nightsError, stayConfig } from './stay-rules';
import { clean, contactOk } from './enquiry';

export const personas = [
  { id: 'relocating-employee', label: 'Relocating employee', line: 'A new role in Bengaluru and a few weeks to find your long-term home.', need: 'A furnished base near work while you look at neighbourhoods.' },
  { id: 'intern-student', label: 'Intern or student', line: 'An internship, a short course or an exam season in the city.', need: 'A simple, furnished place close to your office or college.' },
  { id: 'project-consultant', label: 'Project consultant', line: 'A client assignment that lasts weeks, not months.', need: 'A quiet place to work and rest between site days.' },
  { id: 'remote-worker', label: 'Remote worker', line: 'Working from Bengaluru for a while, on your own schedule.', need: 'Dependable internet and a desk you can actually use.' },
  { id: 'family-visiting', label: 'Family visiting', line: 'Staying near family for a celebration, treatment or a long visit.', need: 'Room for everyone and a kitchen that feels like home.' },
  { id: 'between-homes', label: 'Between homes', line: 'One lease has ended and the next has not begun.', need: 'A furnished stop-gap without a long commitment.' },
  { id: 'city-explorer', label: 'New city explorer', line: 'Trying Bengaluru before you decide to move.', need: 'Time in a real neighbourhood, not a tourist district.' },
  { id: 'corporate-group', label: 'Corporate group', line: 'HR or a team lead arranging stays for several people.', need: 'One requirement covering many guests, dates and areas.' },
] as const;
export type PersonaId = typeof personas[number]['id'];
export const personaLabel = (id: string) => personas.find(p => p.id === id)?.label ?? '';

/** Only listed persona ids may arrive through a link, so URLs cannot inject summary text. */
export function customerIntent(value: unknown): PersonaId | '' {
  return typeof value === 'string' && personas.some(p => p.id === value) ? (value as PersonaId) : '';
}

/** Area preferences only. Toliv does not claim available stays in any area. */
export const areas = [
  { name: 'Koramangala', near: 'Startup offices, Sony Signal, Forum area' },
  { name: 'HSR Layout', near: 'Agara, Outer Ring Road, Silk Board side' },
  { name: 'Whitefield', near: 'ITPL, Hope Farm, Kadugodi metro side' },
  { name: 'Bellandur', near: 'Outer Ring Road tech parks, Sarjapur Road' },
  { name: 'Manyata', near: 'Manyata Tech Park, Nagavara, Hebbal' },
  { name: 'Indiranagar', near: '100 Feet Road, Domlur, metro line' },
  { name: 'Marathahalli', near: 'Outer Ring Road, Kundalahalli, Kadubeesanahalli' },
  { name: 'Yeshwanthpur', near: 'Railway station, metro, Malleswaram side' },
] as const;
export const flexibleArea = 'Flexible on area';

export const stayTypes = [
  { id: 'private-room', label: 'Private room', line: 'Your own room; kitchen and living areas may be shared.' },
  { id: 'shared-bed', label: 'Shared bed', line: 'A bed in a shared room, usually the lightest on budget.' },
  { id: 'studio', label: 'Studio', line: 'One self-contained space for one or two people.' },
  { id: 'entire-flat', label: 'Entire flat', line: 'A whole furnished flat for a family or a small team.' },
  { id: 'serviced-apartment', label: 'Serviced apartment', line: 'A flat with services arranged by the property.' },
] as const;
export const stayTypeLabel = (id: string) => stayTypes.find(t => t.id === id)?.label ?? '';
/** Shared beds are counted in beds; every other stay type in units. */
export const unitWord = (stayType: string, count = 2) => (stayType === 'shared-bed' ? (count === 1 ? 'bed' : 'beds') : count === 1 ? 'unit' : 'units');

/** Preferences a guest can ask for. Each one depends on the property and is confirmed before booking. */
export const amenityPrefs = [
  { id: 'wifi', label: 'WiFi', line: 'Ask for the connection details that matter to your work.' },
  { id: 'furnished-bed', label: 'Furnished bed', line: 'Bed, mattress and linen ready on arrival.' },
  { id: 'laundry', label: 'Laundry', line: 'A machine on site or a laundry service.' },
  { id: 'housekeeping', label: 'Housekeeping', line: 'How often the room and common areas are cleaned.' },
  { id: 'kitchen-meals', label: 'Kitchen or meals', line: 'Cook for yourself, or meals provided by the property.' },
  { id: 'utilities', label: 'Utilities', line: 'Whether electricity and water are included or metered.' },
  { id: 'security', label: 'Security', line: 'Entry arrangements and who is on site.' },
  { id: 'workspace', label: 'Workspace', line: 'A desk and chair in the room or a shared work area.' },
  { id: 'parking', label: 'Parking', line: 'Two-wheeler or car parking, where the property has it.' },
] as const;
export const depositPrefs = ['Low-deposit option preferred', 'Standard deposit is fine', 'Not sure yet'] as const;

export interface EstimateInput { rate: number; nights: number; units: number }
/** Estimate only: nightly rate × nights × beds or units, all entered by the guest. Never a Toliv quote. */
export function stayEstimate({ rate, nights, units }: EstimateInput): number | null {
  if (![rate, nights, units].every(Number.isFinite) || rate <= 0 || rate > 100000) return null;
  if (nightsError(nights) || !Number.isInteger(units) || units < 1 || units > 50) return null;
  return Math.round(rate * nights * units);
}
/** Compares an estimate with an optional total budget the guest typed. */
export function budgetGap(estimate: number, budget: number): { kind: 'within' | 'over'; amount: number } | null {
  if (!Number.isFinite(budget) || budget <= 0) return null;
  return estimate <= budget ? { kind: 'within', amount: Math.round(budget - estimate) } : { kind: 'over', amount: Math.round(estimate - budget) };
}

export interface CustomerEnquiry {
  persona: string; checkIn: string; nights: string;
  areas: string[]; anchor: string;
  stayType: string; guests: string;
  budget: string; amenities: string[]; deposit: string;
  name: string; contact: string; notes: string;
}
export const emptyEnquiry: CustomerEnquiry = { persona: '', checkIn: '', nights: '', areas: [], anchor: '', stayType: '', guests: '1', budget: '', amenities: [], deposit: '', name: '', contact: '', notes: '' };
export const customerSteps = ['Who is staying', 'Stay dates', 'Area', 'Stay type & guests', 'Budget & amenities', 'Contact & review'] as const;
/** Steps a guest may skip entirely. */
export const optionalSteps: readonly number[] = [4];

const wholeNumber = (v: string) => (/^\d+$/.test(v.trim()) ? Number(v.trim()) : Number.NaN);

export function customerStepError(step: number, e: CustomerEnquiry, today: string = iso(new Date())): string {
  if (step === 0 && !customerIntent(e.persona)) return 'Choose who the stay is for.';
  if (step === 1) {
    if (!e.checkIn) return 'Choose a check-in date.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.checkIn) || !addNights(e.checkIn, 0)) return 'Enter a valid check-in date.';
    if (e.checkIn < today) return 'Check-in cannot be in the past.';
    if (!e.nights.trim()) return `Choose how many nights, from ${stayConfig.minimumNights} to ${stayConfig.maximumNights}.`;
    return nightsError(wholeNumber(e.nights));
  }
  if (step === 2) {
    if (!e.areas.length) return 'Choose at least one area, or pick “Flexible on area”.';
    if (e.anchor.trim().length > 120) return 'Keep the office or college name under 120 characters.';
  }
  if (step === 3) {
    if (!stayTypeLabel(e.stayType)) return 'Choose a stay type.';
    const g = wholeNumber(e.guests);
    if (!Number.isInteger(g) || g < 1 || g > 50) return 'Enter the number of guests, from 1 to 50.';
  }
  if (step === 4 && e.budget.trim()) {
    const b = wholeNumber(e.budget);
    if (!Number.isInteger(b) || b < 100 || b > 100000) return 'Enter a whole nightly budget between ₹100 and ₹1,00,000, or leave it blank.';
  }
  if (step === 5) {
    if (!clean(e.name, 500)) return 'Enter your name.';
    if (clean(e.name, 500).length > 80) return 'Keep the name under 80 characters.';
    if (!e.contact.trim()) return 'Enter an email or mobile number for your summary.';
    if (!contactOk(e.contact)) return 'Enter a valid email or a 10-digit mobile number.';
    if (e.notes.trim().length > 500) return 'Keep notes under 500 characters.';
  }
  return '';
}
/** Index of the first step with an error, or -1 when the whole enquiry is valid. */
export function firstInvalidStep(e: CustomerEnquiry, today?: string): number {
  return customerSteps.findIndex((_, i) => customerStepError(i, e, today) !== '');
}

export function customerSummaryRows(e: CustomerEnquiry): [string, string][] {
  const rows: [string, string][] = [];
  const add = (label: string, v: string) => { if (v) rows.push([label, v]); };
  add('Staying as', personaLabel(e.persona));
  const n = wholeNumber(e.nights);
  if (e.checkIn && !nightsError(n)) {
    add('Check-in', e.checkIn); add('Nights', String(n)); add('Check-out', addNights(e.checkIn, n));
  }
  add('Areas', e.areas.map(a => clean(a, 40)).join(', '));
  add('Office or college', clean(e.anchor, 120));
  add('Stay type', stayTypeLabel(e.stayType));
  const g = wholeNumber(e.guests);
  if (Number.isInteger(g) && g > 0) add('Guests', String(g));
  const b = wholeNumber(e.budget);
  if (e.budget.trim() && Number.isInteger(b) && b > 0) add('Budget preference', `${money(b)} per night (a preference, not a quote)`);
  add('Amenity preferences', amenityPrefs.filter(a => e.amenities.includes(a.id)).map(a => a.label).join(', '));
  add('Deposit preference', (depositPrefs as readonly string[]).includes(e.deposit) ? e.deposit : '');
  add('Name', clean(e.name, 80)); add('Contact', clean(e.contact, 255)); add('Notes', clean(e.notes, 500));
  return rows;
}
export function customerSummaryText(e: CustomerEnquiry): string {
  return ['TOLIV STAY ENQUIRY', 'Status: not submitted. This summary exists only on your device.', '', ...customerSummaryRows(e).map(([k, v]) => `${k}: ${v}`), '', 'Rates, availability, deposits and amenities are confirmed per property before any booking.'].join('\n');
}
