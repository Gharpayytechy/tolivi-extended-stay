import { createFileRoute } from '@tanstack/react-router';
import { OwnersPage } from '@/features/explore/owners';
import { ownerInterest } from '@/features/explore/owners-model';
import { exploreHead } from '@/lib/explore-meta';
export const Route = createFileRoute('/explore/for-owners')({
  validateSearch: (raw: Record<string, unknown>): { interest?: string; from?: 'companies' } => {
    const interest = ownerInterest(raw['interest']);
    return { ...(interest ? { interest } : {}), ...(raw['from'] === 'companies' ? { from: 'companies' as const } : {}) };
  },
  head: () => exploreHead('Become a Gharpayy Xplore Super Owner', 'List PGs, co-living, flats, studios and hotels for 3–28 night stays. No partnership fee for first 30 nights. On-the-spot payouts.'),
  component: OwnersRoute,
});
function OwnersRoute() {
  // The root route passes raw search through, so re-check the value before it can reach message text.
  const { interest, from } = Route.useSearch();
  return <OwnersPage initialContext={ownerInterest(interest)} backTo={from === 'companies' ? 'companies' : 'home'} />;
}
