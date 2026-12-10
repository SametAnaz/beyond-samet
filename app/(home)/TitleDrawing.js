'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, Corners, Dimension } from '@/components/Drafting';
import Reveal from '@/components/motion/Reveal';
import SplitText from '@/components/motion/SplitText';
import ui from '@/styles/components/ui.module.css';
import styles from '@/styles/pages/home.module.css';

const nodes = [
  [32, 44, 'İSTEK'],
  [224, 44, 'API'],
  [224, 145, 'KUYRUK'],
  [224, 244, 'MODEL'],
  [32, 145, 'VERİTABANI'],
];

function Schematic() {
  const output = useRef(null);
  function track(event) {
    if (!matchMedia('(pointer:fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const format = (value) => String(Math.round(value)).padStart(4, '0');
    output.current.textContent =
      'X ' + format(event.clientX - rect.left) + '  Y ' + format(event.clientY - rect.top);
  }
  return (
    <figure className={`${ui.crop} ${styles.drawing}`} onPointerMove={track}>
      <Corners />
      <figcaption className={ui.label}>Sistem şeması</figcaption>
      <svg
        viewBox="0 0 360 328"
        role="img"
        aria-label="İstek API’ye ulaşır. API veritabanına ve kuyruğa, kuyruk modele bağlanır."
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0 0 8 4 0 8Z" fill="currentColor" />
          </marker>
        </defs>
        {nodes.map(([x, y, label], i) => (
          <g key={label}>
            <rect
              className={styles.node}
              x={x}
              y={y}
              width="104"
              height="48"
              pathLength="1"
              style={{ '--delay': i * 65 + 'ms' }}
            />
            <text className={styles.nodeLabel} x={x + 52} y={y + 30} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
        {['M136 68H221', 'M276 92V142', 'M276 193V241', 'M245 92V117H84V142'].map((path) => (
          <path
            key={path}
            d={path}
            pathLength="1"
            markerEnd="url(#flow-arrow)"
            className={styles.connector}
          />
        ))}
        <g className={styles.wireLabels}>
          <text x="151" y="58">
            JSON
          </text>
          <text x="287" y="123">
            İŞ
          </text>
          <text x="287" y="222">
            VERİ
          </text>
        </g>
        <rect className={styles.packetX} x="139" y="65" width="6" height="6" />
        <rect className={styles.packetY} x="273" y="196" width="6" height="6" />
      </svg>
      <div className={styles.readout}>
        <span ref={output}>X 0000 Y 0000</span>
        <span>X —— Y ——</span>
      </div>
    </figure>
  );
}

export default function TitleDrawing() {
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
      <div className={styles.heroCopy}>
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
      </div>
      <Schematic />
    </section>
  );
}
