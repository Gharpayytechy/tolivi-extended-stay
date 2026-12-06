/** Toliv brand and contact configuration. Toliv is an independent brand: no other brand's contact details belong here. */
export const brand = {
  name: 'Toliv',
  city: 'Bengaluru',
  tagline: 'A place to live. For as long as you need.',
} as const;

/** A future Toliv-owned contact endpoint. `whatsapp` expects a full https://wa.me/<number> link; `link` any https page. */
export interface ContactChannel {
  kind: 'whatsapp' | 'link';
  href: string;
  label: string;
}
export interface ContactConfig {
  channel: ContactChannel | null;
}

/** Unset until Toliv provides its own channel. While null, every external handoff stays hidden. */
export const contactConfig: ContactConfig = { channel: null };

export const contactPendingMessage = 'Toliv contact channel is being set up';

/** Returns the outbound link for a message, or null when no valid Toliv channel is configured. */
export function contactHref(message: string, config: ContactConfig = contactConfig): string | null {
  const channel = config.channel;
  if (!channel) return null;
  let url: URL;
  try {
    url = new URL(channel.href);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  if (channel.kind === 'whatsapp') {
    if (url.hostname !== 'wa.me' || !/^\/\d{8,15}$/.test(url.pathname)) return null;
    return `${url.origin}${url.pathname}?text=${encodeURIComponent(message)}`;
  }
  return `${url.origin}${url.pathname}`;
}
