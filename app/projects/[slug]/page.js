import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectLinks, ProjectTags } from '@/components/ProjectCards';
import { Corners, SpecTable, Note } from '@/components/Drafting';
import PageHeader from '@/components/PageHeader';
import { projects } from '@/lib/projects';
import styles from '@/styles/pages/projects.module.css';
import ui from '@/styles/components/ui.module.css';

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params; const project = projects.find(project => project.slug === slug);
  return project ? { title: project.title, description: project.description, alternates: { canonical: `/projects/${slug}` } } : { title: 'Proje bulunamadı' };
}
export default async function ProjectPage({ params }) {
  const { slug } = await params; const project = projects.find(project => project.slug === slug);
  if (!project) notFound();

  const sections = [
    ['Problem', project.problem],
    ['Yaklaşım', project.approach],
    ['Geliştirme süreci', project.outcome],
  ];

  return (
    <article className={`container ${styles.detail}`}>
      <Link href="/projects" className={`${ui.linkArrow} ${ui.linkBack}`}>
        <span className={ui.linkIcon} aria-hidden="true">←</span>
        <span className={ui.linkLabel}>Tüm projeler</span>
      </Link>

      <div className={styles.detailHeader}>
        <PageHeader kicker={project.category} title={project.title} intro={project.description}>
          <SpecTable rows={[
            ['Rol', project.role],
            ['Teknoloji', <ProjectTags key="tags" technologies={project.technologies} />],
          ]} />
        </PageHeader>
      </div>

      <div className={styles.media}>
        <Corners />
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1200px) 92vw, 1120px"
          className={styles.image}
          priority
        />
      </div>

      <div className={styles.detailSections}>
        {sections.map(([title, copy], index) => (
          <Note key={title} no={index + 1} title={title}>{copy}</Note>
        ))}
      </div>

      <div className={styles.detailLinks}>
        <ProjectLinks project={project} href={`/blog/${slug}`} label="Geliştirme yazısını oku" />
      </div>
    </article>
  );
}
