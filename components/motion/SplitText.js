import Reveal from './Reveal';
import ui from '@/styles/components/ui.module.css';

export default function SplitText({ children, className, accentWord }) {
  return (
    <h1 aria-label={children} className={className}>
      {children
        .trim()
        .split(/\s+/)
        .map((word, i) => (
          <span key={i} aria-hidden="true">
            {i > 0 && ' '}
            <Reveal as="span" delay={i * 0.06} className={ui.word}>
              <span className={word === accentWord ? ui.accent : undefined}>{word}</span>
            </Reveal>
          </span>
        ))}
    </h1>
  );
}
