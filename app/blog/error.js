'use client';

import PageMessage from '@/app/components/PageMessage';
import ui from '@/styles/components/ui.module.css';

export default function BlogError({ reset }) {
  return (
    <PageMessage
      role="alert"
      label="Hata"
      title="Yazılar şu anda yüklenemiyor"
      description="Bağlantıda bir sorun oluştu. Biraz sonra tekrar deneyebilirsiniz."
    >
      <button type="button" onClick={reset} className={`${ui.button} ${ui.primary}`}>Tekrar dene →</button>
    </PageMessage>
  );
}
