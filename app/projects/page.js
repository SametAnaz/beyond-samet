import ProjectCards from '@/components/ProjectCards';
import PageHeader from '@/components/PageHeader';
import styles from '@/styles/pages/projects.module.css';
import ui from '@/styles/components/ui.module.css';

export const metadata = { title: 'Projeler', description: 'Backend, AI ve IoT projelerimin geliştirme süreçleri.', alternates: { canonical: '/projects' } };

export default function ProjectsPage() {
  return (
    <section className={`container ${ui.pageStart} ${styles.page}`}>
      <PageHeader
        kicker="Fikirden uygulamaya"
        title="Projelerim"
        intro="Çözdüğüm problemler, teknik kararlar ve geliştirme süreçlerinden seçilmiş çalışmalar."
      />
      <hr className={ui.rule} />
      <ProjectCards heading="h2" />
    </section>
  );
}
