import { Sheet } from './Drafting';
import { ProjectTags } from './ProjectCards';
import { Stagger, StaggerItem } from './motion/Stagger';
import { sites } from '@/lib/sites';
import revision from '@/styles/components/PostRow.module.css';
import ui from '@/styles/components/ui.module.css';
import styles from '@/styles/components/SiteList.module.css';

export default function SiteList({ no }) {
  return (
    <Sheet no={no} title="Geliştirdiğim Siteler" meta={sites.length + ' ADET'}>
      <div className={`${revision.columns} ${styles.columns} ${revision.header} ${ui.label}`} aria-hidden="true">
        <span>NO</span>
        <span>SİTE</span>
        <span>TEKNOLOJİ</span>
        <span>ADRES</span>
      </div>
      <Stagger as="ul" role="list" className={styles.list}>
        {sites.map(({ name, domain, url, summary, stack }, index) => (
          <StaggerItem as="li" className={revision.post} key={domain}>
            <a
              className={`${revision.columns} ${revision.row} ${styles.columns} ${styles.row}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} sitesini yeni sekmede aç`}
            >
              <span className={ui.mono}>{String(index + 1).padStart(2, '0')}</span>
              <div className={revision.copy}>
                <h3>{name}</h3>
                <p>{summary}</p>
              </div>
              <ProjectTags technologies={stack} label="Teknolojiler" />
              <span className={`${ui.mono} ${styles.address}`}>
                {domain} <span className={ui.linkIcon} aria-hidden="true">↗</span>
              </span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Sheet>
  );
}
