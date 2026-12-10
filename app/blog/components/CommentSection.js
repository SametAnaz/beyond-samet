'use client';

import { useState, useEffect } from 'react';
import { Sheet } from '@/components/Drafting';
import styles from '@/styles/blog/CommentSection.module.css';
import ui from '@/styles/components/ui.module.css';

export default function CommentSection({ slug, initialComments = [] }) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [userConsent, setUserConsent] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`/api/comments?slug=${slug}`);
        if (response.ok) {
          const data = await response.json();
          setComments(data.comments || []);
        } else {
          setError('Yorumlar yüklenemedi. Lütfen tekrar deneyin.');
        }
      } catch (error) {
        console.error('Yorumlar yüklenirken hata:', error);
      }
    };

    if (slug) {
      fetchComments();
    }
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!userConsent) {
      setError('Lütfen kişisel verilerin işlenmesine onay verin.');
      return;
    }

    if (!name.trim() || !newComment.trim()) {
      setError('Lütfen isim ve yorum alanlarını doldurun.');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/comments/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          slug,
          name: name.trim(),
          email: email.trim(),
          content: newComment.trim(),
        }),
      });

      if (response.ok) {
        setSuccess('Yorumunuz başarıyla gönderildi! Onaylandıktan sonra görüntülenecektir.');
        setNewComment('');
        setName('');
        setEmail('');
        setUserConsent(false);
        
        // Yorumları yeniden yükle
        const fetchResponse = await fetch(`/api/comments?slug=${slug}`);
        if (fetchResponse.ok) {
          const data = await fetchResponse.json();
          setComments(data.comments || []);
        }
      } else {
        const errorData = await response.json();
        setError(errorData.error || errorData.message || 'Yorum gönderilirken bir hata oluştu.');
      }
    } catch (error) {
      console.error('Yorum gönderme hatası:', error);
      setError('Yorum gönderilirken bir hata oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/Istanbul',
    });
  };

  return (
    <Sheet no="02" title="Yorumlar" meta={String(comments.length)}>
      
      {/* Yorum Formu */}
      <form onSubmit={handleSubmit} className={ui.paperForm}>
        <div className={ui.field}>
          <label htmlFor="name" className={ui.label}>İsim *</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Adınız"
            required
            className={ui.input}
          />
        </div>
        
        <div className={ui.field}>
          <label htmlFor="email" className={ui.label}>E-posta (isteğe bağlı)</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-posta adresiniz"
            className={ui.input}
          />
        </div>
        
        <div className={ui.field}>
          <label htmlFor="comment" className={ui.label}>Yorum *</label>
          <textarea
            id="comment"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Yorumunuzu yazın..."
            rows="4"
            required
            className={`${ui.input} ${ui.textarea}`}
          />
        </div>
        
        <div>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={userConsent}
              onChange={(e) => setUserConsent(e.target.checked)}
              className={styles.checkbox}
            />
            <span>
              Kişisel verilerimin bu yorum sistemi için işlenmesine onay veriyorum.
            </span>
          </label>
        </div>
        
        <div>
          <div className={styles.messages} aria-live="polite" role="status">
            {error && <p className={`${ui.status} ${ui.error}`}>{error}</p>}
            {success && <p className={`${ui.status} ${ui.success}`}>{success}</p>}
          </div>
          <button
            type="submit"
            disabled={submitting || !userConsent}
            className={`${ui.button} ${ui.primary}`}
          >
            {submitting ? 'Gönderiliyor...' : 'Yorum Gönder'}
            <span className={ui.linkIcon} aria-hidden="true">→</span>
          </button>
        </div>
      </form>
      
      {/* Yorumlar Listesi */}
      <div className={styles.commentsContainer}>
        {comments.length === 0 ? (
          <p className={styles.noComments}>Henüz yorum yapılmamış. İlk yorumu siz yapın!</p>
        ) : (
          comments.map(comment => <CommentRow key={comment.id} comment={comment} formatDate={formatDate} />)
        )}
      </div>
    </Sheet>
  );
}

function CommentRow({ comment, formatDate }) {
  return (
    <div className={styles.comment}>
      <div className={styles.commentHeader}>
        <strong>{comment.name}</strong>
        <span className={ui.mono}>{formatDate(comment.created_at)}</span>
      </div>
      <p>{comment.comment}</p>
      {comment.replies?.length > 0 && (
        <div className={styles.replies}>{comment.replies.map(reply => (
          <CommentRow key={reply.id} comment={reply} formatDate={formatDate} />
        ))}</div>
      )}
    </div>
  );
}
