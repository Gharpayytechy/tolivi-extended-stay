import { createFileRoute } from '@tanstack/react-router';
import { OverviewPage } from '@/features/admin/operations';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/')({
 head:()=>({...pageHead('Operations overview — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Operations overview — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:OverviewPage,
});
