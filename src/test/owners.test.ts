import { describe, expect, it } from 'vitest';
import { buildOwnerWhatsAppUrl, grossRevenue, ownerInterest, ownerOffer, ownerStepError, pricingBasis } from '@/features/explore/owners-model';
import { ownerFaqs } from '@/features/explore/owners-content';

describe('Super Owner approved offer', () => {
  it('keeps the approved offer wording exactly', () => {
    expect(ownerOffer).toEqual({
      feeWaiver: 'No partnership fee for first 30 nights',
      payouts: 'On-the-spot payouts',
      confirmation: 'Owners confirm requests within 2 hours',
      stayRange: '3–28 nights',
    });
  });
  it('keeps exactly 39 unique owner questions', () => {
    expect(ownerFaqs).toHaveLength(39);
    expect(new Set(ownerFaqs.map(f => f.q)).size).toBe(39);
    expect(ownerFaqs.every(f => f.q.trim() && f.a.trim() && f.cat.trim())).toBe(true);
  });
});

describe('gross revenue calculator', () => {
  it('prices a PG per bed per night', () => {
    expect(pricingBasis.pg).toBe('per bed per night');
    expect(grossRevenue({ mode: 'pg', rate: 800, units: 4, nights: 15 })).toBe(48000);
  });
  it('prices a flat per entire flat per night', () => {
    expect(pricingBasis.flat).toBe('per entire flat per night');
    expect(grossRevenue({ mode: 'flat', rate: 2500, units: 1, nights: 20 })).toBe(50000);
  });
  it.each([
    { rate: -1, units: 1, nights: 10 }, { rate: 800, units: 0, nights: 10 }, { rate: 800, units: 1.5, nights: 10 },
    { rate: 800, units: 1, nights: 32 }, { rate: 800, units: 1, nights: -1 }, { rate: Number.NaN, units: 1, nights: 10 },
  ])('gives no estimate for invalid input %o', input => expect(grossRevenue({ mode: 'pg', ...input })).toBeNull());
  it('allows zero and 31 booked nights', () => {
    expect(grossRevenue({ mode: 'pg', rate: 800, units: 1, nights: 0 })).toBe(0);
    expect(grossRevenue({ mode: 'pg', rate: 800, units: 1, nights: 31 })).toBe(24800);
  });
});

describe('owner WhatsApp handoff', () => {
  it('opens the official number with real line breaks in the message', () => {
    const url = buildOwnerWhatsAppUrl({ propertyType: 'PG', location: 'Koramangala', units: '6', mode: 'pg', nightlyPrice: '800', name: 'Asha', context: 'Vacant rooms' });
    expect(url.startsWith('https://wa.me/918307396042?text=')).toBe(true);
    expect(url).toContain('%0A');
    expect(url).not.toContain('%5Cn');
    expect(url).not.toContain('\n');
    expect(new URL(url).searchParams.get('text')).toBe([
      'Hi Gharpayy! I’d like to list my space on xplore.', '', 'SUPER OWNER ENQUIRY', 'Interest: Vacant rooms', 'Property type: PG',
      'Location: Koramangala', 'Beds: 6', 'Expected nightly price: ₹800 per bed per night', 'Name: Asha', 'Please share next steps for onboarding.',
    ].join('\n'));
  });
  it('omits unknown fields from a context-free message', () => {
    expect(new URL(buildOwnerWhatsAppUrl()).searchParams.get('text')).toBe('Hi Gharpayy! I’d like to list my space on xplore.\n\nSUPER OWNER ENQUIRY\nPlease share next steps for onboarding.');
  });
  it('labels flats and their pricing basis', () => {
    const text = new URL(buildOwnerWhatsAppUrl({ propertyType: 'Furnished flat', units: 2, mode: 'flat', nightlyPrice: 2500 })).searchParams.get('text');
    expect(text).toContain('Flats: 2');
    expect(text).toContain('₹2,500 per entire flat per night');
  });
  it('accepts only approved entry points from a link', () => {
    expect(ownerInterest('Corporate guests')).toBe('Corporate guests');
    expect(ownerInterest('Free money\nPay now')).toBe('');
    expect(ownerInterest(undefined)).toBe('');
  });
  it('validates each enquiry step', () => {
    expect(ownerStepError(0, {})).toBe('Choose a property type.');
    expect(ownerStepError(1, { location: ' ' })).toBe('Enter the area or locality.');
    expect(ownerStepError(2, { units: '0' })).not.toBe('');
    expect(ownerStepError(2, { units: '12' })).toBe('');
    expect(ownerStepError(3, { nightlyPrice: '' })).toBe('');
    expect(ownerStepError(3, { nightlyPrice: '-5' })).not.toBe('');
  });
});
