import { createFileRoute } from '@tanstack/react-router';
import { PropertiesPage } from '@/features/admin/properties-inventory';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/properties')({
 head:()=>({...pageHead('Property catalogue — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Property catalogue — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:PropertiesPage,
});
