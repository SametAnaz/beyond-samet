import SplitText from '@/components/motion/SplitText';
import ui from '@/styles/components/ui.module.css';

export default function PageMessage({ label, title, description, children, role }) {
  return (
    <section className={`container ${ui.message}`} role={role}>
      <p className={ui.kicker}>{label}</p>
      <SplitText className={ui.pageTitle}>{title}</SplitText>
      <p className={ui.messageText}>{description}</p>
      {children}
    </section>
  );
}
