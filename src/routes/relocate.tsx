import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/relocate')({ beforeLoad: () => { throw redirect({ to: '/for-customers' }); } });
