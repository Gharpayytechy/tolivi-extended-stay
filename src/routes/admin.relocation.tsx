import { createFileRoute } from '@tanstack/react-router';
import { RelocationPage } from '@/features/admin/operations';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/relocation')({
 head:()=>({...pageHead('Relocation cohorts — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Relocation cohorts — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:RelocationPage,
});
