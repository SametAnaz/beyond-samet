'use client';

import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import styles from '@/styles/pages/contact.module.css';
import ui from '@/styles/components/ui.module.css';

const channels = [
  { label: 'E-posta', href: 'mailto:sametanaz.tr@gmail.com', text: 'sametanaz.tr@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/SametAnaz', text: 'github.com/SametAnaz', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samet-anaz-995349291/', text: 'linkedin.com/in/samet-anaz', external: true },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // API'ye istek gönder
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      setFormStatus({
        submitted: true,
        success: data.success,
        message: data.message,
      });
      
      if (data.success) {
        // Formu sıfırla
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      }
    } catch (error) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Mesajınız gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className={`container ${ui.pageStart} ${ui.pageEnd}`}>
      <PageHeader
        kicker="İletişim"
        title="İletişime geç"
        intro="Proje teklifleri, iş birliği fırsatları veya herhangi bir soru için benimle iletişime geçebilirsiniz."
      />
      <hr className={ui.rule} />
      
      <div className={styles.contactGrid}>
        <section>
          <h2 className={styles.sectionTitle}>İletişim Bilgileri</h2>
          <ul className={styles.contactList} role="list">
            {channels.map(({ label, href, text, external }) => (
              <li key={href} className={styles.contactItem}>
                <span className={ui.mono}>{label}</span>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className={`${ui.linkArrow} ${styles.contactLink}`}
                >
                  <span className={ui.linkLabel}>{text}</span>
                  <span className={ui.linkIcon} aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        
        <section>
          <h2 className={styles.sectionTitle}>Mesaj Gönder</h2>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={ui.field}>
              <label htmlFor="name" className={ui.mono}>İsim</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={ui.input}
                placeholder="Adınız Soyadınız"
              />
            </div>
            
            <div className={ui.field}>
              <label htmlFor="email" className={ui.mono}>E-posta</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={ui.input}
                placeholder="ornek@mail.com"
              />
            </div>
            
            <div className={ui.field}>
              <label htmlFor="subject" className={ui.mono}>Konu</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={ui.input}
                placeholder="Mesajınızın konusu"
              />
            </div>
            
            <div className={ui.field}>
              <label htmlFor="message" className={ui.mono}>Mesaj</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className={`${ui.input} ${ui.textarea}`}
                placeholder="Mesajınızı buraya yazın..."
                rows={5}
              />
            </div>
            
            <div>
              <div role="status" aria-live="polite" className={styles.message}>
                {formStatus.submitted && (
                  <p className={`${ui.status} ${formStatus.success ? ui.success : ui.error}`}>
                    {formStatus.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className={`${ui.button} ${ui.primary} ${styles.submitButton}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    Gönderiliyor…
                    <span className={styles.loadingDots} aria-hidden="true"><i /><i /><i /></span>
                  </>
                ) : (
                  <>Gönder <span className={ui.linkIcon} aria-hidden="true">→</span></>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
