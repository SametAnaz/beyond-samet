'use client';

import { useEffect, useRef, useState } from 'react';
import { Corners, DrawnRule } from '@/components/Drafting';
import CustomMarkdown from '@/components/CustomMarkdown';
import styles from '@/styles/blog/post.module.css';
import ui from '@/styles/components/ui.module.css';

function ContentsList({ headings, active, onSelect }) {
  return (
    <ol>
      {headings.map(({ id, text, nested, number }) => (
        <li key={id} className={nested ? styles.subheadingLink : undefined}>
          <a
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => onSelect(id)}
          >
            <span className={ui.mono}>{number}</span> {text}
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
    let section = 0;
    let subsection = 0;
    setHeadings(
      sections.map(({ id, textContent, tagName }) => {
        const nested = tagName === 'H3';
        if (!nested) {
          section++;
          subsection = 0;
        }
        return {
          id,
          text: textContent,
          nested,
          number: nested ? section + '.' + ++subsection : section,
        };
      }),
    );
    if (!sections.length || !window.IntersectionObserver) return;

    const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;
    function updateActive() {
      const current = sections.findLast((heading) => heading.getBoundingClientRect().top <= offset);
      setActive(current?.id ?? null);
    }

    const observer = new IntersectionObserver(updateActive, {
      rootMargin: `-${offset}px 0px 0px`,
      threshold: [0, 1],
    });
    sections.forEach((heading) => observer.observe(heading));
    window.addEventListener('scrollend', updateActive);
    updateActive();
    return () => {
      observer.disconnect();
      window.removeEventListener('scrollend', updateActive);
    };
  }, [post.content]);

  const hasContents = headings.length > 0;
  return (
    <div className={`${styles.contentLayout} ${hasContents ? styles.withContents : ''}`}>
      {hasContents && (
        <nav aria-label="İçindekiler" className={styles.tableOfContents}>
          <div className={styles.contentsRail}>
            <h2 className={ui.label}>İçindekiler</h2>
            <ContentsList headings={headings} active={active} onSelect={setActive} />
          </div>
          <details className={styles.contentsInline}>
            <summary className={ui.label}>İçindekiler</summary>
            <ContentsList headings={headings} active={active} onSelect={setActive} />
          </details>
        </nav>
      )}
      <div ref={prose} className={styles.prose}>
        <CustomMarkdown Corners={Corners} Rule={DrawnRule} content={post.content || ''} />
      </div>
    </div>
  );
}
