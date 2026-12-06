import { createFileRoute } from '@tanstack/react-router';
import { BookingsPage } from '@/features/admin/pipeline';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/bookings')({
 head:()=>({...pageHead('Reservation operations — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Reservation operations — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:BookingsPage,
});
