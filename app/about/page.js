import { Sheet, DrawnRule } from '@/components/Drafting';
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
    items: [
      'Veri odaklı çözümler',
      'Prompt ve LLM tabanlı akışlar',
      'Otomasyon scriptleri',
      'İş süreçlerini sadeleştirme',
    ],
  },
  {
    title: 'DevOps ve Sistem',
    items: [
      'Sunucu kurulumu ve yönetimi',
      'Dağıtım süreçleri',
      'Ortam yapılandırma',
      'Versiyonlama ve CI yaklaşımı',
    ],
  },
];

const focusAreas = [
  'Ölçeklenebilir web uygulamaları',
  'Performans ve bakım kolaylığı',
  'Üretim ortamı güvenilirliği',
  'Modern yazılım mimarileri',
];

export default function AboutPage() {
  return (
    <div className={`container ${ui.pageStart}`}>
      <header className={styles.hero}>
        <div className={styles.identity}>
          <p className={ui.kicker}>PAFTA · HAKKIMDA</p>
          <SplitText className={ui.pageTitle}>Samet Anaz</SplitText>
          <p className={ui.label}>Bilgisayar Mühendisliği Öğrencisi</p>
        </div>
        <div className={styles.lead}>
          <p className={ui.pageLead}>
            Backend ve AI odaklı sistemler geliştiren, ölçeklenebilir ürünler ve güvenilir operasyon
            süreçleri üzerine çalışan bir yazılım geliştiricisiyim.
          </p>
          <ul className={styles.tags} role="list">
            <li className={ui.tag}>Backend</li>
            <li className={ui.tag}>AI Sistemleri</li>
            <li className={ui.tag}>DevOps</li>
          </ul>
        </div>
        <Portrait
          src="/assets/images/me7.png"
          alt="Samet Anaz"
          className={styles.portrait}
          priority
        />
      </header>
      <DrawnRule />

      <Sheet id="yolculugum" no="01" title="Yolculuğum">
        <p className={styles.journeyLead}>
          Recep Tayyip Erdoğan Üniversitesi Bilgisayar Mühendisliği bölümünde eğitim alırken,
          yazılım geliştirme sürecini sadece kod yazma olarak değil, tasarım, mimari ve operasyon
          bütünlüğü olarak ele alıyorum.
        </p>
        <p>
          Çalışmalarımda sürdürülebilirlik, performans ve ekip içinde anlaşılır yapı kurmak
          önceliğimdir.
        </p>
      </Sheet>

      <Sheet id="uzmanlik" no="02" title="Uzmanlık Alanları">
        <table className={styles.bom} aria-labelledby="uzmanlik">
          <thead>
            <tr className={`${styles.bomHead} ${ui.label}`}>
              <th scope="col">No</th>
              <th scope="col">Alan</th>
              <th scope="col">Kalemler</th>
            </tr>
          </thead>
          <Stagger as="tbody">
            {skills.map((group, index) => (
              <StaggerItem as="tr" key={group.title} className={styles.skill}>
                <td className={ui.mono}>{String(index + 1).padStart(2, '0')}</td>
                <th scope="row">
                  <h3>{group.title}</h3>
                </th>
                <td>
                  <ul className={styles.tags} role="list">
                    {group.items.map((item) => (
                      <li className={ui.tag} key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </td>
              </StaggerItem>
            ))}
          </Stagger>
        </table>
      </Sheet>

      <Sheet id="odak" no="03" title="Odak Noktaları">
        <ol className={styles.focusGrid} role="list">
          {focusAreas.map((item, index) => (
            <li key={item}>
              <span className={ui.kicker} aria-hidden="true">
                {index + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </Sheet>

      <Sheet id="iletisim" no="04" title="İletişim / Özgeçmiş">
        <div className={styles.closing}>
          <p>
            Proje, iş birliği veya teknik bir konu hakkında konuşmak için benimle iletişime
            geçebilirsin.
          </p>
          <a href="mailto:sametanaz.tr@gmail.com" className={`${ui.linkArrow} ${styles.mailLink}`}>
            <span className={ui.linkLabel}>sametanaz.tr@gmail.com</span>
            <span className={ui.linkIcon} aria-hidden="true">
              ↗
            </span>
          </a>
          <div className={styles.resume}>
            <h3 className={ui.mono}>Özgeçmiş</h3>
            <p>Detaylı CV dosyamı doğrudan indirerek deneyimlerimi inceleyebilirsin.</p>
            <a
              href="/assets/docs/samet-anaz-cv.pdf"
              download="Samet-Anaz-CV.pdf"
              className={`${ui.button} ${ui.primary} ${ui.linkDown}`}
            >
              CV’yi İndir{' '}
              <span className={ui.linkIcon} aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
