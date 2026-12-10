import { listPosts } from '@/lib/posts-query';
import HomeSheets from './HomeSheets';
import ProjectCards from '@/components/ProjectCards';
export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/' } };
export default async function Home() {
  const { posts, pagination } = await listPosts({ limit: 3 });
  return <HomeSheets posts={posts} totalPosts={pagination.totalPosts} projects={<ProjectCards />} />;
}
