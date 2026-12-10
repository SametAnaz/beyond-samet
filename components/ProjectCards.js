import Image from 'next/image';
import Link from 'next/link';
import { Corners, SpecTable } from '@/components/Drafting';
import Reveal from '@/components/motion/Reveal';
import { projects } from '@/lib/projects';
import styles from '@/styles/pages/projects.module.css';
import ui from '@/styles/components/ui.module.css';

export function ProjectTags({ technologies, label }) {
  return (
    <ul className={styles.tags} role="list" aria-label={label}>
      {technologies.map((technology) => (
        <li className={ui.tag} key={technology}>
          {technology}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project, href, label }) {
  return (
    <div className={styles.links}>
      <Link href={href} className={ui.linkArrow}>
        <span className={ui.linkLabel}>{label}</span>
        <span className={ui.linkIcon} aria-hidden="true">
          →
        </span>
      </Link>
      {project.github && (
        <a href={project.github} className={ui.linkArrow} target="_blank" rel="noopener noreferrer">
          <span className={ui.linkLabel}>GitHub</span>
          <span className={ui.linkIcon} aria-hidden="true">
            ↗
          </span>
        </a>
      )}
      {project.demo && (
        <a href={project.demo} className={ui.linkArrow} target="_blank" rel="noopener noreferrer">
          <span className={ui.linkLabel}>Demo</span>
          <span className={ui.linkIcon} aria-hidden="true">
            ↗
          </span>
        </a>
      )}
    </div>
  );
}

export default function ProjectCards({ heading: Heading = 'h3' }) {
  return (
    <div className={styles.features}>
      {projects.map((project, index) => {
        const href = `/projects/${project.slug}`;

        return (
          <Reveal key={project.slug} as="article" className={styles.feature}>
            <Link href={href} className={`${styles.media} ${ui.tint}`}>
              <Corners />
              <span className={`${styles.tab} ${ui.label}`}>
                DETAY {String.fromCharCode(65 + index)}
              </span>
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 820px) 90vw, (max-width: 1200px) 52vw, 620px"
                className={styles.image}
              />
            </Link>

            <div className={styles.featureText}>
              <Heading className={styles.featureTitle}>
                <Link href={href}>{project.title}</Link>
              </Heading>
              <p className={styles.description}>{project.description}</p>
              <SpecTable
                rows={[
                  ['Kategori', project.category],
                  ['Rol', project.role],
                  [
                    'Teknoloji',
                    <ProjectTags
                      key="tags"
                      technologies={project.technologies}
                      label="Teknolojiler"
                    />,
                  ],
                ]}
              />
              <ProjectLinks project={project} href={href} label="Projeyi incele" />
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
