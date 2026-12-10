'use client';

import { useEffect, useRef, useState } from 'react';
import CustomMarkdown from '@/components/CustomMarkdown';
import styles from '@/styles/blog/post.module.css';
import ui from '@/styles/components/ui.module.css';

function ContentsList({ headings, active, onSelect }) {
  return (
    <ol>
      {headings.map(({ id, text, nested }) => (
        <li key={id} className={nested ? styles.subheadingLink : undefined}>
          <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => onSelect(id)}>
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function PostContent({ post }) {
  const prose = useRef(null);
  const [headings, setHeadings] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = Array.from(prose.current.querySelectorAll('h2[id], h3[id]'));
    setHeadings(sections.map(({ id, textContent, tagName }) => ({
      id,
      text: textContent,
      nested: tagName === 'H3',
    })));
    if (sections.length < 2) return;

    const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;
    function updateActive() {
      const current = sections.findLast(heading => heading.getBoundingClientRect().top <= offset);
      setActive(current?.id ?? null);
    }

    const observer = new IntersectionObserver(updateActive, {
      rootMargin: `-${offset}px 0px 0px`,
      threshold: [0, 1],
    });
    sections.forEach(heading => observer.observe(heading));
    window.addEventListener('scrollend', updateActive);
    updateActive();
    return () => {
      observer.disconnect();
      window.removeEventListener('scrollend', updateActive);
    };
  }, [post.content]);

  const hasContents = headings.length > 1;
  return (
    <div className={`${styles.contentLayout} ${hasContents ? styles.withContents : ''}`}>
      {hasContents && (
        <nav aria-label="İçindekiler" className={styles.tableOfContents}>
          <div className={styles.contentsRail}>
            <h2 className={ui.mono}>Bu yazıda</h2>
            <ContentsList headings={headings} active={active} onSelect={setActive} />
          </div>
          <details className={styles.contentsInline}>
            <summary className={ui.mono}>Bu yazıda</summary>
            <ContentsList headings={headings} active={active} onSelect={setActive} />
          </details>
        </nav>
      )}
      <div ref={prose} className={styles.prose}>
        <CustomMarkdown content={post.content || ''} />
      </div>
    </div>
  );
}
