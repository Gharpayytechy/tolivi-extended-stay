/** Shared text hygiene for on-device enquiry summaries. Nothing here sends data anywhere. */
export const clean = (v: unknown, max = 200) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** An email address, or an Indian mobile number with an optional +91 prefix. */
export function contactOk(value: string): boolean {
  const v = value.trim();
  if (v.includes('@')) return v.length <= 255 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  return /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''));
}
