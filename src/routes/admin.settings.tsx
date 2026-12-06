import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/features/admin/operations';
import { pageHead } from '@/lib/page-meta';
export const Route = createFileRoute('/admin/settings')({
 head:()=>({...pageHead('Operations configuration — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.'), meta:[...pageHead('Operations configuration — local training','Isolated Toliv operations training workspace. No live operational data or staff authentication.').meta,{name:'robots',content:'noindex, nofollow'}]}),
 component:SettingsPage,
});
