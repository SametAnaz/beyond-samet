import Image from 'next/image';
import { Corners, Dimension } from './Drafting';
import ui from '@/styles/components/ui.module.css';
import styles from '@/styles/components/Portrait.module.css';

export default function Portrait({ src, alt, className = '', priority = false }) {
  return (
    <div className={`${styles.portrait} ${className}`}>
      <div className={`${styles.frame} ${ui.tint}`} tabIndex={0} aria-label={alt}>
        <Image src={src} alt={alt} fill sizes="(max-width:650px) 80vw, 380px" priority={priority} />
        <Corners />
      </div>
      <div className={styles.side}>
        <Dimension label="4 : 5" />
      </div>
    </div>
  );
}
