import { createFileRoute } from '@tanstack/react-router';
import { EnquiriesPage } from '@/features/admin/pipeline';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/enquiries')({
 head:()=>({...pageHead('Enquiry operations — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Enquiry operations — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:EnquiriesPage,
});
