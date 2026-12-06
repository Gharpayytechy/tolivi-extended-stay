import { createFileRoute } from '@tanstack/react-router';
import { OwnersPage } from '@/features/toliv/owners';
const title = 'Toliv for owners — offer your space for 3–28 night stays';
const description = 'Offer vacant beds, rooms and furnished flats in Bengaluru. No partnership fee for first 30 nights, on-the-spot payouts, and you confirm each request.';
export const Route = createFileRoute('/for-owners')({
  head: () => ({
    meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: '/for-owners' }, { name: 'twitter:card', content: 'summary' }],
    links: [{ rel: 'canonical', href: '/for-owners' }],
  }),
  component: OwnersPage,
});
