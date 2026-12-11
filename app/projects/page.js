import { projects } from '@/lib/projects';
import ProjectCards from '@/components/ProjectCards';
import SiteList from '@/components/SiteList';
import PageHeader from '@/components/PageHeader';
import styles from '@/styles/pages/projects.module.css';
import ui from '@/styles/components/ui.module.css';

export const metadata = { title: 'Projeler', description: 'Backend, AI ve IoT projelerimin geliştirme süreçleri.', alternates: { canonical: '/projects' } };

export default function ProjectsPage() {
  return (
    <section className={`container ${ui.pageStart} ${styles.page}`}>
      <PageHeader
        kicker="PAFTA · PROJELER"
        title="Projelerim"
        intro="Çözdüğüm problemler, teknik kararlar ve geliştirme süreçlerinden seçilmiş çalışmalar."
      >
        <span className={`${styles.count} ${ui.mono}`}>{projects.length} ADET</span>
      </PageHeader>
      <hr className={ui.rule} />
      <ProjectCards heading="h2" />
      <SiteList no="02" />
    </section>
  );
}
