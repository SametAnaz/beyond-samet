import Link from 'next/link';
import FooterPage from './FooterPage';
import { pageLinks, socialLinks } from './navigation';
import styles from '@/styles/components/Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.block}`}>
        <div className={styles.brand}>
          <h2>Beyond Samet</h2>
          <p>Bilgisayar Mühendisliği öğrencisi, yazılım geliştirici ve teknoloji meraklısı</p>
        </div>
        <dl className={styles.fields}>
          {[
            ['Çizen', 'Samet Anaz'],
            ['Tarih', year],
            ['Pafta', <FooterPage key="page" />],
            ['Ölçek', '1:1'],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.links}>
          <h3>Sayfalar</h3>
          {pageLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className={styles.links}>
          <h3>Bağlantılar</h3>
          {socialLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
        <div className={styles.bottom}>
          <small>© {year} Samet Anaz. Tüm hakları saklıdır.</small>
          <a href="#top">YUKARI DÖN ↑</a>
        </div>
      </div>
    </footer>
  );
}
