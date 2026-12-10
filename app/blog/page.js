import Link from 'next/link';
import { listPosts, getPublishedTags } from '@/lib/posts-query';
import Pagination from '@/app/components/Pagination';
import { DataCells, DrawnRule } from '@/components/Drafting';
import PageHeader from '@/components/PageHeader';
import PostRow, { RevisionHeader } from '@/components/PostRow';
import { Stagger } from '@/components/motion/Stagger';
import styles from '@/styles/pages/blog.module.css';
import ui from '@/styles/components/ui.module.css';

export const metadata = { title: 'Blog', description: 'Yazılım geliştirme, projelerim ve teknoloji hakkında yazılarım', alternates: { canonical: '/blog' } };
export const dynamic = 'force-dynamic';

export default async function BlogPage({ searchParams }) {
  const params = await searchParams;
  const query = typeof params?.q === 'string' ? params.q.slice(0, 200) : '';
  const tag = typeof params?.tag === 'string' ? params.tag.slice(0, 60) : '';
  const [{ posts, pagination }, tags] = await Promise.all([listPosts({ page: params?.page, limit: 5, query, tag }), getPublishedTags()]);

  return (
    <div className={`container ${ui.pageStart} ${ui.pageEnd}`}>
      <PageHeader kicker="PAFTA · BLOG" title="Blog" intro="Yazılım geliştirme, projelerim ve teknoloji hakkında yazılarım">
        <DataCells rows={[['Yazı', pagination.totalPosts], ['Sayfa', pagination.currentPage + ' / ' + pagination.totalPages]]} />
      </PageHeader>
      <DrawnRule />

      <form action="/blog" className={styles.searchForm} role="search">
        <div className={ui.field}>
          <label htmlFor="blog-query" className={ui.label}>Yazılarda ara</label>
          <input
            type="search"
            id="blog-query"
            name="q"
            defaultValue={query}
            placeholder="Başlık veya konu…"
            maxLength={200}
            className={ui.input}
          />
        </div>
        <div className={ui.field}>
          <label htmlFor="blog-tag" className={ui.label}>Etiket</label>
          <select id="blog-tag" name="tag" defaultValue={tag} className={ui.input}>
            <option value="">Tüm etiketler</option>
            {tags.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
        <button type="submit" className={`${ui.button} ${ui.primary}`}>Ara <span className={ui.linkIcon} aria-hidden="true">→</span></button>
        {(query || tag) && (
          <Link href="/blog" className={ui.linkArrow}>
            <span className={ui.linkLabel}>Filtreleri temizle</span>
          </Link>
        )}
      </form>

      <RevisionHeader />
      {posts.length > 0 ? (
        <Stagger key={JSON.stringify([query, tag, pagination.currentPage])}>
          {posts.map((post, i) => <PostRow revision={pagination.totalPosts - (pagination.currentPage - 1) * 5 - i} key={post.id} post={post} showDetails />)}
        </Stagger>
      ) : (
        <section className={styles.emptyState}>
          <p className={ui.kicker}>{query || tag ? 'Arama sonuçları' : 'Yazılar'}</p>
          <h2>{query || tag ? 'Aramanıza uygun yazı bulunamadı' : 'Henüz yayınlanan yazı yok'}</h2>
          <p>{query || tag ? 'Başka bir kelime veya etiket deneyebilirsiniz.' : 'Yeni içerikler burada paylaşılacak.'}</p>
        </section>
      )}
      {pagination.totalPosts > 0 && (
        <Pagination totalItems={pagination.totalPosts} itemsPerPage={5} currentPage={pagination.currentPage} path="/blog" />
      )}
    </div>
  );
}
