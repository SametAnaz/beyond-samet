'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Magnetic from '@/components/motion/Magnetic';
import Reveal from '@/components/motion/Reveal';
import SplitText from '@/components/motion/SplitText';
import { Stagger } from '@/components/motion/Stagger';
import { useStaticMotion } from '@/components/motion/entrance';
import Portrait from '@/components/Portrait';
import PostRow from '@/components/PostRow';
import postStyles from '@/styles/components/PostRow.module.css';
import ui from '@/styles/components/ui.module.css';
import styles from '@/styles/pages/home.module.css';

const technologies = [
  'Node.js', 'Express.js', 'REST API', 'MySQL', 'ASP.NET Core MVC', 'C#',
  'Microsoft SQL Server', 'ESP32-CAM', 'Raspberry Pi', 'GPS', 'LLM akışları', 'Otomasyon',
];

const glowSpring = { stiffness: 45, damping: 22, mass: 1.2 };

function TechMarquee() {
  return (
    <div className={styles.technologyBand} tabIndex={0} role="region" aria-label="Teknolojiler">
      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          {[false, true].map(duplicate => (
            <ul
              key={String(duplicate)}
              className={`${styles.technologies} ${ui.mono}`}
              role="list"
              aria-hidden={duplicate || undefined}
            >
              {technologies.map(technology => (
                <li key={technology}>
                  {technology} <span aria-hidden="true">/</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const reduced = useStaticMotion();
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const x = useSpring(offsetX, glowSpring);
  const y = useSpring(offsetY, glowSpring);

  function followPointer(event) {
    if (reduced || event.pointerType === 'touch' || !matchMedia('(pointer: fine)').matches) return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - left) / width - 0.5) * 80;
    const dy = ((event.clientY - top) / height - 0.5) * 80;
    const limit = Math.max(1, Math.hypot(dx, dy) / 40);
    offsetX.set(dx / limit);
    offsetY.set(dy / limit);
  }

  function resetGlow() {
    offsetX.set(0);
    offsetY.set(0);
  }

  return (
    <section className={styles.hero} onPointerMove={followPointer} onPointerLeave={resetGlow}>
      <div className={styles.glowBounds} aria-hidden="true">
        <motion.div className={styles.glow} style={{ x, y }} />
      </div>
      <div className={styles.heroContent}>
        <p className={ui.kicker}>
          <span className={`${ui.dot} ${styles.pulse}`} aria-hidden="true" />
          Backend · AI · DevOps
        </p>
        <SplitText className={styles.heroTitle} accentWord="Samet.">Merhaba, ben Samet.</SplitText>
        <Reveal delay={0.15}>
          <p className={styles.heroDescription}>
            Backend ve AI odaklı sistemler geliştiriyorum. Veri akışlarını, otomasyonu ve güvenilir
            uygulama altyapılarını gerçek problemlerle birleştiriyorum.
          </p>
        </Reveal>
        <Reveal className={styles.heroButtons} delay={0.23}>
          <Magnetic>
            <Link href="/projects" className={`${ui.button} ${ui.primary}`}>
              Projelerimi İncele <span className={ui.linkIcon} aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <Link href="/contact" className={`${ui.button} ${ui.ghost}`}>İletişime Geç</Link>
        </Reveal>
      </div>
      <TechMarquee />
    </section>
  );
}

function SectionHeading({ id, index, children, href, label }) {
  return (
    <div className={styles.sectionHeader}>
      <div className={styles.sectionHeading}>
        <span className={ui.kicker} aria-hidden="true">{index}</span>
        <h2 id={id} className={styles.sectionTitle}>{children}</h2>
      </div>
      {href && (
        <Link href={href} className={ui.linkArrow}>
          <span className={ui.linkLabel}>{label}</span>
          <span className={ui.linkIcon} aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

function RecentPosts({ posts }) {
  if (!posts?.length) {
    return <p className={styles.noPosts}>Henüz blog yazısı bulunmamaktadır.</p>;
  }

  return (
    <Stagger as="ul" className={postStyles.postList} role="list">
      {posts.map(post => <PostRow key={post.slug} post={post} as="li" heading="h3" />)}
    </Stagger>
  );
}

export default function HomeClientWrapper({ posts, projects }) {
  return (
    <div className="container">
      <Hero />

      <section className={styles.section} aria-labelledby="secilmis-projeler">
        <SectionHeading id="secilmis-projeler" index="01" href="/projects" label="Tüm projeler">
          Seçilmiş Projeler
        </SectionHeading>
        {projects}
      </section>

      <section className={styles.section} aria-labelledby="son-yazilar">
        <SectionHeading id="son-yazilar" index="02" href="/blog" label="Tüm yazılar">
          Son Blog Yazıları
        </SectionHeading>
        <RecentPosts posts={posts} />
      </section>

      <section className={styles.section} aria-labelledby="hakkimda">
        <Reveal className={styles.about}>
          <div className={styles.aboutHeading}>
            <SectionHeading id="hakkimda" index="03">Hakkımda</SectionHeading>
          </div>
          <Portrait src="/assets/images/me6.png" alt="Samet Anaz" className={styles.aboutPortrait} />
          <div className={styles.aboutText}>
            <p>
              Backend ve AI odaklı sistemler geliştiren bir bilgisayar mühendisliği öğrencisiyim.
              Ölçeklenebilir web uygulamaları, otomasyon sistemleri, veri odaklı çözümler,
              sunucu kurulumu ve yönetimi üzerine çalışıyorum. Ayrıca DevOps alanına ilgi duyuyor,
              sistemlerin geliştirme ve operasyon süreçlerini birlikte ele almayı seviyorum.
            </p>
            <Link href="/about" className={`${ui.button} ${ui.ghost}`}>Daha Fazla Bilgi</Link>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} ${styles.closing}`} aria-labelledby="konusalim">
        <Reveal>
          <h2 id="konusalim">Bir fikrin mi var? Konuşalım.</h2>
          <Link href="/contact" className={`${ui.button} ${ui.primary}`}>
            İletişime Geç <span className={ui.linkIcon} aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
