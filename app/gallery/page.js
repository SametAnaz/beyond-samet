import { getAllGalleryImages } from '@/lib/mysql-gallery';
import GalleryClient from './components/GalleryClient';
import PageHeader from '@/components/PageHeader';
import styles from '@/styles/pages/gallery.module.css';
import ui from '@/styles/components/ui.module.css';

export const metadata = {
  title: 'Galeri',
  description: 'Projelerim ve etkinliklerim hakkında fotoğraflar',
};

async function getGalleryImages() {
  const result = await getAllGalleryImages();
  if (!result.success) throw new Error('Galeri yüklenemedi');
  return result.images;
}

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className={`container ${ui.pageStart} ${ui.pageEnd}`}>
      <PageHeader kicker="Fotoğraflar" title="Galeri" intro="Projelerim ve katıldığım etkinliklerden kareler">
        <p className={ui.mono}>{images.length} görsel</p>
      </PageHeader>
      <hr className={ui.rule} />

      {images.length === 0 ? (
        <section className={styles.emptyState}>
          <h2>Henüz görsel yüklenmemiş</h2>
          <p>Yeni fotoğraflar eklendiğinde burada görüntülenecek.</p>
        </section>
      ) : (
        <GalleryClient images={images} />
      )}
    </div>
  );
}
