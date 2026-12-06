import { createFileRoute } from '@tanstack/react-router';
import { InventoryPage } from '@/features/admin/properties-inventory';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/inventory')({
 head:()=>({...pageHead('Room and bed inventory — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Room and bed inventory — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:InventoryPage,
});
