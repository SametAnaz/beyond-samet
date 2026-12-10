import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPublishedPost, relatedPosts } from '@/lib/posts-query';
import { pool } from '@/lib/mysql';
import { readingMinutes } from '@/lib/post-utils';
import { siteUrl } from '@/lib/site';
import { DataCells, DrawnRule } from '@/components/Drafting';
import SplitText from '@/components/motion/SplitText';
import styles from '@/styles/blog/post.module.css';
import ui from '@/styles/components/ui.module.css';
import CommentSection from '../components/CommentSection';
import PostContent from '../components/PostContent';
import ReadingProgress from '../components/ReadingProgress';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  const description = post.metaDescription || post.excerpt;
  return { title: post.title, description, alternates: { canonical: `/blog/${slug}` }, openGraph: { title: post.title, description, type: 'article', url: `${siteUrl}/blog/${slug}`, authors: [post.author], publishedTime: new Date(post.createdAt).toISOString(), modifiedTime: new Date(post.updatedAt).toISOString() }, twitter: { card: 'summary_large_image', title: post.title, description } };
}
export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  const [related, [comments]] = await Promise.all([relatedPosts(post), pool.execute('SELECT id, name, content AS comment, createdAt AS created_at FROM comments WHERE slug=? AND approved=1 ORDER BY createdAt DESC', [slug])]);
  const structured = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.metaDescription || post.excerpt, datePublished: new Date(post.createdAt).toISOString(), dateModified: new Date(post.updatedAt).toISOString(), author: { '@type': 'Person', name: post.author }, mainEntityOfPage: `${siteUrl}/blog/${slug}`, image: `${siteUrl}/blog/${slug}/opengraph-image` };
  return (
    <div className={`container ${styles.page} ${ui.pageEnd}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
      <ReadingProgress />
      <article>
        <Link href="/blog" className={`${ui.linkArrow} ${ui.linkBack}`}>
          <span className={ui.linkIcon} aria-hidden="true">←</span>
          <span className={ui.linkLabel}>Tüm yazılar</span>
        </Link>
        <header className={`${ui.pageHeader} ${styles.header}`}>
          <p className={ui.kicker}>PAFTA · BLOG</p>
          <DataCells rows={[
            ['Tarih', <time key="tarih" dateTime={new Date(post.createdAt).toISOString()}>{new Date(post.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })}</time>],
            ['Süre', (post.readingTime || readingMinutes(post.content)) + ' dk okuma'],
            ['Yazar', post.author],
          ]} />
          <SplitText className={`${ui.pageTitle} ${styles.title} ${post.title.length > 60 ? styles.longTitle : ''}`}>{post.title}</SplitText>
          {post.tags.length > 0 && (
            <ul className={styles.tags} role="list">
              {post.tags.map(tag => (
                <li key={tag}><Link className={ui.tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>{tag}</Link></li>
              ))}
            </ul>
          )}
        </header>
        <DrawnRule />
        <PostContent post={{ content: post.content }} />
      </article>
      <div>
        {related.length > 0 && (
          <aside className={styles.relatedPosts}>
            <h2>İlgili yazılar</h2>
            <ul role="list">
              {related.map(item => (
                <li key={item.slug}>
                  <Link href={`/blog/${item.slug}`} className={ui.linkArrow}>
                    <span className={ui.linkLabel}>{item.title}</span>
                    <span className={ui.linkIcon} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
        <CommentSection slug={slug} initialComments={JSON.parse(JSON.stringify(comments))} />
      </div>
    </div>
  );
}
