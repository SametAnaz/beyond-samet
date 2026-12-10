'use client';

import PageMessage from '@/app/components/PageMessage';
import ui from '@/styles/components/ui.module.css';

export default function GalleryError({ reset }) {
  return (
    <PageMessage
      role="alert"
      label="Hata"
      title="Galeri yüklenemedi"
      description="Görselleri şu anda getiremiyoruz."
    >
      <button type="button" onClick={reset} className={`${ui.button} ${ui.primary}`}>Tekrar dene →</button>
    </PageMessage>
  );
}
