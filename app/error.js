'use client';

import PageMessage from './components/PageMessage';
import ui from '@/styles/components/ui.module.css';

export default function ErrorPage({ reset }) {
  return (
    <PageMessage
      role="alert"
      label="Hata"
      title="Sayfa şu anda yüklenemiyor"
      description="Geçici bir sorun oluştu. Lütfen tekrar deneyin."
    >
      <button type="button" onClick={reset} className={`${ui.button} ${ui.primary}`}>Tekrar dene →</button>
    </PageMessage>
  );
}
