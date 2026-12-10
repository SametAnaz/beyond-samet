import Image from 'next/image';
import styles from '@/styles/components/Portrait.module.css';

export default function Portrait({ src, alt, className = '', priority = false }) {
  return (
    <div className={`${styles.portrait} ${className}`}>
      <div className={styles.portraitFrame}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 820px) 320px, 400px"
          className={styles.portraitImage}
          priority={priority}
        />
      </div>
    </div>
  );
}
