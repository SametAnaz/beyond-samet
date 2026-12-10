import Portrait from '@/components/Portrait';
import SplitText from '@/components/motion/SplitText';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import styles from '@/styles/pages/about.module.css';
import ui from '@/styles/components/ui.module.css';

const skills = [
  {
    title: 'Backend Geliştirme',
    items: ['Node.js', 'Express.js', 'REST API tasarımı', 'MySQL ve veri modelleme'],
  },
  {
    title: 'AI ve Otomasyon',
    items: ['Veri odaklı çözümler', 'Prompt ve LLM tabanlı akışlar', 'Otomasyon scriptleri', 'İş süreçlerini sadeleştirme'],
  },
  {
    title: 'DevOps ve Sistem',
    items: ['Sunucu kurulumu ve yönetimi', 'Dağıtım süreçleri', 'Ortam yapılandırma', 'Versiyonlama ve CI yaklaşımı'],
  },
];

const focusAreas = [
  'Ölçeklenebilir web uygulamaları',
  'Performans ve bakım kolaylığı',
  'Üretim ortamı güvenilirliği',
  'Modern yazılım mimarileri',
];

function AboutSection({ id, index, title, children }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.sectionLabel}>
        <span className={ui.kicker} aria-hidden="true">{index}</span>
        <h2 className={ui.mono} id={id}>{title}</h2>
      </div>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className={`container ${ui.pageStart}`}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={ui.kicker}>Bilgisayar Mühendisliği Öğrencisi</p>
          <SplitText className={ui.pageTitle}>Samet Anaz</SplitText>
          <p className={ui.pageLead}>
            Backend ve AI odaklı sistemler geliştiren, ölçeklenebilir ürünler ve güvenilir operasyon süreçleri üzerine çalışan bir yazılım geliştiricisiyim.
          </p>
          <ul className={styles.tags} role="list">
            <li className={ui.tag}>Backend</li>
            <li className={ui.tag}>AI Sistemleri</li>
            <li className={ui.tag}>DevOps</li>
          </ul>
        </div>
        <Portrait src="/assets/images/me7.png" alt="Samet Anaz" className={styles.portrait} priority />
      </header>

      <AboutSection id="yolculugum" index="01" title="Yolculuğum">
        <p className={styles.journeyLead}>
          Recep Tayyip Erdoğan Üniversitesi Bilgisayar Mühendisliği bölümünde eğitim alırken, yazılım geliştirme sürecini sadece kod yazma olarak değil, tasarım, mimari ve operasyon bütünlüğü olarak ele alıyorum.
        </p>
        <p>Çalışmalarımda sürdürülebilirlik, performans ve ekip içinde anlaşılır yapı kurmak önceliğimdir.</p>
      </AboutSection>

      <AboutSection id="uzmanlik" index="02" title="Uzmanlık Alanları">
        <Stagger className={styles.skillsGrid}>
          {skills.map(group => (
            <StaggerItem as="article" key={group.title} className={styles.skill}>
              <h3>{group.title}</h3>
              <ul role="list">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </AboutSection>

      <AboutSection id="odak" index="03" title="Odak Noktalarım">
        <ol className={styles.focusGrid} role="list">
          {focusAreas.map((item, index) => (
            <li key={item}>
              <span className={ui.kicker} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {item}
            </li>
          ))}
        </ol>
      </AboutSection>

      <AboutSection id="iletisim" index="04" title="İletişim">
        <div className={styles.closing}>
          <p>Proje, iş birliği veya teknik bir konu hakkında konuşmak için benimle iletişime geçebilirsin.</p>
          <a href="mailto:sametanaz.tr@gmail.com" className={`${ui.linkArrow} ${styles.mailLink}`}>
            <span className={ui.linkLabel}>sametanaz.tr@gmail.com</span>
            <span className={ui.linkIcon} aria-hidden="true">↗</span>
          </a>
          <div className={styles.resume}>
            <h3 className={ui.mono}>Özgeçmiş</h3>
            <p>Detaylı CV dosyamı doğrudan indirerek deneyimlerimi inceleyebilirsin.</p>
            <a
              href="/assets/docs/samet-anaz-cv.pdf"
              download="Samet-Anaz-CV.pdf"
              className={`${ui.button} ${ui.primary} ${ui.linkDown}`}
            >
              CV’yi İndir <span className={ui.linkIcon} aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </AboutSection>
    </div>
  );
}
