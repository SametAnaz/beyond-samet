import Link from 'next/link';
import styles from '@/styles/components/Footer.module.css';
import ui from '@/styles/components/ui.module.css';
import { pageLinks, socialLinks } from './navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2 className={styles.title}>Beyond Samet.</h2>

        <div className={styles.top}>
          <p className={styles.description}>
            Bilgisayar Mühendisliği öğrencisi, yazılım geliştirici ve teknoloji meraklısı
          </p>

          <div className={styles.links}>
            <div>
              <h3 className={ui.mono}>Sayfalar</h3>
              <ul>
                {pageLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={ui.linkArrow}>
                      <span className={ui.linkLabel}>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={ui.mono}>Sosyal</h3>
              <ul>
                {socialLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className={ui.linkArrow} target="_blank" rel="noopener noreferrer">
                      <span className={ui.linkLabel}>{label}</span>
                      <span className={ui.linkIcon} aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={ui.mono}>&copy; {currentYear} Samet Anaz. Tüm hakları saklıdır.</p>
          <a href="#top" className={`${ui.linkArrow} ${ui.linkUp}`}>
            <span className={ui.linkLabel}>Yukarı dön</span>
            <span className={ui.linkIcon} aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
