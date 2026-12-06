import { createFileRoute } from '@tanstack/react-router';
import { ReportsPage } from '@/features/admin/operations';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/reports')({
 head:()=>({...pageHead('Training reports — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Training reports — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:ReportsPage,
});
