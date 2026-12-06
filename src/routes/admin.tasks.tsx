import { createFileRoute } from '@tanstack/react-router';
import { TasksPage } from '@/features/admin/operations';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/tasks')({
 head:()=>({...pageHead('Operations tasks — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Operations tasks — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:TasksPage,
});
