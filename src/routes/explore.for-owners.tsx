import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/explore/for-owners')({ beforeLoad: () => { throw redirect({ to: '/for-owners' }); } });
