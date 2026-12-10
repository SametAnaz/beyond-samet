import Link from 'next/link';
import PageMessage from './components/PageMessage';
import ui from '@/styles/components/ui.module.css';

export default function NotFound() {
  return (
    <PageMessage
      label="404"
      title="Bu sayfa bulunamadı"
      description="Adres değişmiş veya içerik kaldırılmış olabilir."
    >
      <Link href="/blog" className={`${ui.button} ${ui.primary}`}>
        Blog yazılarına dön <span className={ui.linkIcon} aria-hidden="true">→</span>
      </Link>
    </PageMessage>
  );
}
