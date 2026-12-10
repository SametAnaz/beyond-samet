import { Button, Corners, Stamp } from '@/components/Drafting';
import SplitText from '@/components/motion/SplitText';
import ui from '@/styles/components/ui.module.css';

export default function PageMessage({ label, title, description, children, role }) {
  return (
    <section className={`container ${ui.message} ${ui.crop}`} role={role}>
      <Corners />
      <Stamp>{label === '404' ? 'BULUNAMADI' : 'HATA'}</Stamp>
      <p className={ui.kicker}>{label}</p>
      <SplitText className={ui.pageTitle}>{title}</SplitText>
      <p className={ui.messageText}>{description}</p>
      <div className={ui.actions}>
        {children}
        <Button href="/" secondary>
          Ana sayfa
        </Button>
      </div>
    </section>
  );
}
