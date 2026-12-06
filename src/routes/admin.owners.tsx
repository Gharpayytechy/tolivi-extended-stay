import { createFileRoute } from '@tanstack/react-router';
import { OwnersPage } from '@/features/admin/operations';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/owners')({
 head:()=>({...pageHead('Owner onboarding — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Owner onboarding — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:OwnersPage,
});
