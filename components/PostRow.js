import Link from 'next/link';
import { StaggerItem } from '@/components/motion/Stagger';
import styles from '@/styles/components/PostRow.module.css';
import ui from '@/styles/components/ui.module.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Istanbul',
});

export default function PostRow({ post, as = 'article', heading: Heading = 'h2', showDetails = false }) {
  const date = post.createdAt ? new Date(post.createdAt) : null;
  const featured = showDetails && Boolean(post.featured);
  const tags = showDetails ? post.tags : [];

  return (
    <StaggerItem
      as={as}
      className={`${styles.post} ${featured ? styles.featured : ''} ${tags.length ? styles.withTags : ''}`}
    >
      <Link href={`/blog/${post.slug}`} className={styles.postLink}>
        <div className={`${styles.postMeta} ${ui.mono}`}>
          {date && !Number.isNaN(date.getTime()) ? (
            <time className={ui.mono} dateTime={date.toISOString()}>{dateFormat.format(date)}</time>
          ) : (
            <span>Tarih bilinmiyor</span>
          )}
          {showDetails && post.readingTime > 0 && <span>{post.readingTime} dk okuma</span>}
          {showDetails && post.author && <span>{post.author}</span>}
        </div>
        <div className={styles.postText}>
          {featured && <p className={`${ui.kicker} ${styles.featuredLabel}`}>Öne çıkan</p>}
          <Heading className={styles.postTitle}>{post.title}</Heading>
          <p className={styles.postExcerpt}>{post.excerpt}</p>
        </div>
        <span className={styles.postArrow} aria-hidden="true"><span>→</span></span>
      </Link>
      {tags.length > 0 && (
        <div className={styles.tags}>
          <div className={styles.tagList}>
            {tags.map(tag => (
              <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`} className={ui.tag}>{tag}</Link>
            ))}
          </div>
        </div>
      )}
    </StaggerItem>
  );
}
