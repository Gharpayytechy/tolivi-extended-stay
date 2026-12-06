import { createFileRoute } from '@tanstack/react-router';
import { QuotesPage } from '@/features/admin/pipeline';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/quotes')({
 head:()=>({...pageHead('Quote operations — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Quote operations — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:QuotesPage,
});
