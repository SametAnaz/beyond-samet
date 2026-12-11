import { Sheet, Button } from '@/components/Drafting';
import { projects as catalog } from '@/lib/projects';
import { ProjectTags } from '@/components/ProjectCards';
import Portrait from '@/components/Portrait';
import SiteList from '@/components/SiteList';
import PostRow, { RevisionHeader } from '@/components/PostRow';
import { Stagger } from '@/components/motion/Stagger';
import HomeHero from './HomeHero';
import ui from '@/styles/components/ui.module.css';
import styles from '@/styles/pages/home.module.css';

const technologies = [
  'Node.js',
  'Express.js',
  'REST API',
  'MySQL',
  'ASP.NET Core MVC',
  'C#',
  'Microsoft SQL Server',
  'ESP32-CAM',
  'Raspberry Pi',
  'GPS',
  'LLM akışları',
  'Otomasyon',
];

export default function HomeSheets({ posts, totalPosts, projects }) {
  return (
    <div className="container">
      <HomeHero />
      <div className={styles.materials}>
        <strong className={ui.label}>TEKNOLOJİLER</strong>
        <ProjectTags technologies={technologies} label="Teknolojiler" />
        <span className={ui.mono}>{technologies.length} ADET</span>
      </div>
      <SiteList no="02" />
      <Sheet
        no="03"
        title="Seçilmiş Projeler"
        meta={catalog.length + ' ADET'}
        action={{ href: '/projects', label: 'Tüm projeler' }}
      >
        {projects}
      </Sheet>
      <Sheet no="04" title="Son Yazılar" action={{ href: '/blog', label: 'Tüm yazılar' }}>
        <RevisionHeader />
        {posts?.length ? (
          <Stagger as="ul" role="list" className={styles.posts}>
            {posts.map((post, i) => (
              <PostRow
                key={post.slug}
                post={post}
                revision={totalPosts - i}
                as="li"
                heading="h3"
              />
            ))}
          </Stagger>
        ) : (
          <p className={styles.empty}>Henüz yazı yok.</p>
        )}
      </Sheet>
      <Sheet no="05" title="Hakkımda">
        <div className={styles.about}>
          <Portrait src="/assets/images/me6.png" alt="Samet Anaz" />
          <div>
            <p>
              Backend ve AI odaklı sistemler geliştiren bir bilgisayar mühendisliği öğrencisiyim.
              Ölçeklenebilir web uygulamaları, otomasyon sistemleri, veri odaklı çözümler, sunucu
              kurulumu ve yönetimi üzerine çalışıyorum. Ayrıca DevOps alanına ilgi duyuyor,
              sistemlerin geliştirme ve operasyon süreçlerini birlikte ele almayı seviyorum.
            </p>
            <Button href="/about" secondary>
              Daha fazla bilgi
            </Button>
          </div>
        </div>
      </Sheet>
      <section className={styles.closing}>
        <h2>Bir fikrin mi var? Konuşalım.</h2>
        <Button href="/contact">İletişime geç</Button>
      </section>
    </div>
  );
}
