import SplitText from '@/components/motion/SplitText';
import ui from '@/styles/components/ui.module.css';

export default function PageHeader({ kicker, title, intro, children }) {
  return (
    <header className={ui.pageHeader}>
      <p className={ui.kicker}>{kicker}</p>
      <SplitText className={ui.pageTitle}>{title}</SplitText>
      <p className={ui.pageLead}>{intro}</p>
      {children}
    </header>
  );
}
