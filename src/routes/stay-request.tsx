import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/stay-request')({ beforeLoad: () => { throw redirect({ to: '/for-customers' }); } });
