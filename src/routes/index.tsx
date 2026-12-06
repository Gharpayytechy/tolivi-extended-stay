import { createFileRoute } from '@tanstack/react-router';
import { CustomerPage } from '@/features/toliv/customer';
const title = 'Toliv — A place to live. For as long as you need.';
const description = 'Furnished, flexible stays of 3–28 nights in Bengaluru. Tell Toliv what you need and get options matched to your dates, area and budget.';
export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: '/' }, { name: 'twitter:card', content: 'summary' }],
    links: [{ rel: 'canonical', href: '/' }],
  }),
  component: CustomerPage,
});
