'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, Dimension } from '@/components/Drafting';
import Reveal from '@/components/motion/Reveal';
import SplitText from '@/components/motion/SplitText';
import ui from '@/styles/components/ui.module.css';
import styles from '@/styles/pages/home.module.css';

export default function HomeHero() {
  const title = useRef(null);
  const [width, setWidth] = useState(null);
  useEffect(() => {
    const heading = title.current.querySelector('h1');
    const measure = () => setWidth(Math.round(heading.getBoundingClientRect().width));
    measure();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);
  return (
    <section className={styles.hero}>
      <p className={ui.kicker}>PAFTA 01 · GENEL GÖRÜNÜM</p>
      <div ref={title} className={styles.measured}>
        <SplitText className={styles.heroTitle} accentWord="SAMET.">
          MERHABA, BEN SAMET.
        </SplitText>
        <Reveal delay={0.7}>
          <Dimension label={width === null ? '↔' : '↔ ' + width + ' px'} />
        </Reveal>
      </div>
      <p className={styles.lead}>
        Backend ve AI odaklı sistemler geliştiriyorum. Veri akışlarını, otomasyonu ve güvenilir
        uygulama altyapılarını gerçek problemlerle birleştiriyorum.
      </p>
      <div className={ui.actions}>
        <Button href="/projects">Projelerimi incele</Button>
        <Button href="/contact" secondary>
          İletişime geç
        </Button>
      </div>
    </section>
  );
}
