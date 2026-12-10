import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import ui from '@/styles/components/ui.module.css';

export function Corners() {
  return (
    <span className={ui.corners} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
export function Sheet({ id, no, title, meta, action, children }) {
  return (
    <section className={`${ui.sheet} ${ui.crop}`} aria-label={title}>
      <Corners />
      <Reveal as="header" className={ui.strip}>
        <span className={ui.label}>PAFTA {no}</span>
        <h2 id={id}>{title}</h2>
        {meta && <span className={ui.mono}>{meta}</span>}
        {action && (
          <Link className={ui.linkArrow} href={action.href}>
            {action.label} →
          </Link>
        )}
      </Reveal>
      {children}
    </section>
  );
}
export function SpecTable({ rows }) {
  return (
    <dl className={ui.spec}>
      {rows.map(([key, value]) => (
        <div key={key}>
          <dt className={ui.label}>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Dimension({ label }) {
  return (
    <div className={ui.dimension}>
      <span>{label}</span>
    </div>
  );
}
export function Button({ href, children, secondary = false }) {
  return (
    <Link href={href} className={`${ui.button} ${secondary ? ui.ghost : ui.primary}`}>
      {children}
      <span className={ui.linkIcon} aria-hidden="true">
        →
      </span>
    </Link>
  );
}
export function Stamp({ children }) {
  return <span className={ui.stamp}>{children}</span>;
}
export function Note({ no, title, children }) {
  return (
    <Reveal as="section" className={ui.note}>
      <h2>
        <span>NOT {no}</span> — {title}
      </h2>
      <p>{children}</p>
    </Reveal>
  );
}

export function DataCells({ rows }) {
  return (
    <dl className={ui.dataCells}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className={ui.label}>{label}</dt>
          <dd className={ui.mono}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DrawnRule() {
  return <Reveal as="hr" className={ui.drawnRule} />;
}

export function Callout({ children }) {
  return (
    <p className={ui.callout}>
      <strong className={ui.label}>NOT: </strong>
      {children}
    </p>
  );
}
