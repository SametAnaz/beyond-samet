import Link from 'next/link';
import { StaggerItem } from './motion/Stagger';
import { Stamp } from './Drafting';
import styles from '@/styles/components/PostRow.module.css';
import ui from '@/styles/components/ui.module.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/Istanbul',
});

export function RevisionHeader() {
  return (
    <div className={`${styles.columns} ${styles.header} ${ui.label}`} aria-hidden="true">
      <span>Rev</span>
      <span>Tarih</span>
      <span>Başlık</span>
      <span>Süre</span>
    </div>
  );
}

export default function PostRow({
  post,
  revision,
  as = 'article',
  heading: Heading = 'h2',
  showDetails = false,
}) {
  const date = post.createdAt && new Date(post.createdAt);
  const duration = post.readingTime > 0 ? post.readingTime + ' dk' : '—';
  return (
    <StaggerItem as={as} className={styles.post}>
      {showDetails && Boolean(post.featured) && (
        <div className={styles.stamp}>
          <Stamp>ÖNE ÇIKAN</Stamp>
        </div>
      )}
      <Link href={`/blog/${post.slug}`} className={`${styles.columns} ${styles.row}`}>
        <span className={styles.rev}>
          <span className={styles.revLabel}>REV </span>
          {String(revision).padStart(2, '0')}
        </span>
        {date && !Number.isNaN(date.getTime()) ? (
          <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>
        ) : (
          <span>Tarih bilinmiyor</span>
        )}
        <div className={styles.copy}>
          <Heading>{post.title}</Heading>
          <p>{post.excerpt}</p>
          {showDetails && post.author && <small>{post.author}</small>}
        </div>
        <span className={styles.duration}>
          {duration}
          <b aria-hidden="true"> →</b>
        </span>
      </Link>
      {showDetails && post.tags?.length > 0 && (
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <Link key={tag} className={ui.tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
              {tag}
            </Link>
          ))}
        </div>
      )}
    </StaggerItem>
  );
}
