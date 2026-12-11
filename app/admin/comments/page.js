'use client';

import { useState, useEffect } from 'react';
import AdminLayoutWrapper from '../components/AdminLayoutWrapper';
import CommentDetails from '../components/CommentDetails';

export default function AdminComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });
  const [selectedComment, setSelectedComment] = useState(null);

  async function fetchComments() {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/comments');
      const data = await response.json();
      
      if (data.success) {
        setComments(data.comments);
      } else {
        throw new Error(data.error || 'Yorumlar alınamadı');
      }
    } catch (error) {
      console.error('Yorumlar yüklenirken hata:', error);
      setAlert({
        show: true,
        type: 'error',
        message: 'Yorumlar yüklenirken bir hata oluştu.'
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchComments();
  }, []);

  const handleDelete = async (commentId) => {
    if (!window.confirm('Bu yorumu silmek istediğinize emin misiniz?')) {
      return;
    }
    
    try {
      // Admin API rotasını kullanarak yorum silme işlemi
      const response = await fetch(`/api/comments/delete`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ commentId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Yorum silinirken bir hata oluştu');
      }
      
      setAlert({
        show: true,
        type: 'success',
        message: 'Yorum başarıyla silindi.'
      });
      fetchComments(); // Listeyi yenile
    } catch (error) {
      console.error('Yorum silinirken hata:', error);
      setAlert({
        show: true,
        type: 'error',
        message: error.message || 'Yorum silinirken bir hata oluştu.'
      });
    }
  };

  const handleToggleVisibility = async (commentId, newApprovalState) => {
    try {
      // Admin API rotasını kullanarak yorum onay durumunu değiştirme işlemi
      const response = await fetch(`/api/comments/update-visibility`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          commentId,
          approved: newApprovalState 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Yorum güncellenirken bir hata oluştu');
      }
      
      setAlert({
        show: true,
        type: 'success',
        message: `Yorum başarıyla ${newApprovalState === 1 ? 'onaylandı' : 'beklemeye alındı'}.`
      });
      fetchComments(); // Listeyi yenile
    } catch (error) {
      console.error('Yorum güncellenirken hata:', error);
      setAlert({
        show: true,
        type: 'error',
        message: error.message || 'Yorum güncellenirken bir hata oluştu.'
      });
    }
  };

  const handleViewDetails = (comment) => {
    setSelectedComment(comment);
  };

  const closeDetails = () => {
    setSelectedComment(null);
  };

  const formatDate = (value) => (value ? new Date(value).toLocaleDateString('tr-TR') : '-');

  return (
    <AdminLayoutWrapper
      title="Yorumlar"
      description="Blog yazılarına yapılan yorumları yönetin"
      actions={
        <button type="button" className="admin-btn btn-secondary" onClick={fetchComments}>
          Yenile
        </button>
      }
    >
      {alert.show && (
        <div className={`alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`} role={alert.type === 'success' ? 'status' : 'alert'}>
          {alert.message}
        </div>
      )}

      {loading ? (
        <p className="admin-loading" role="status">Yorumlar yükleniyor…</p>
      ) : (
        <section className="admin-section">
          <div className="admin-section-head">
            <h2>Tüm yorumlar</h2>
            <span className="admin-count">{comments.length} yorum</span>
          </div>

          {comments.length === 0 ? (
            <p className="admin-empty">Henüz yorum bulunmamaktadır.</p>
          ) : (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>İsim</th>
                    <th className="col-wide">E-posta</th>
                    <th className="col-wide">Blog Yazısı</th>
                    <th className="col-wide">Tarih</th>
                    <th>Yorum</th>
                    <th className="col-wide">Durum</th>
                    <th><span className="sr-only">İşlemler</span></th>
                  </tr>
                </thead>
                <tbody>
                  {comments.map(comment => (
                    <tr key={comment.id} className={comment.approved === 0 ? 'hidden-row' : ''}>
                      <td>
                        <span className="row-title">{comment.name}</span>
                        <span className="row-meta mobile-only">
                          {comment.slug} · {formatDate(comment.createdAt)} · {comment.approved === 0 ? 'Bekliyor' : 'Onaylandı'}
                        </span>
                      </td>
                      <td className="col-wide cell-clip">{comment.email || '-'}</td>
                      <td className="col-wide cell-mono cell-clip">{comment.slug}</td>
                      <td className="col-wide cell-mono">{formatDate(comment.createdAt)}</td>
                      <td className="row-text cell-clip">{comment.content}</td>
                      <td className="col-wide">
                        <span className={`status-tag${comment.approved === 0 ? ' is-pending' : ''}`}>
                          {comment.approved === 0 ? 'Bekliyor' : 'Onaylandı'}
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button
                            type="button"
                            className="admin-action"
                            onClick={() => handleViewDetails(comment)}
                          >
                            Detay
                          </button>
                          <button
                            type="button"
                            className="admin-action"
                            onClick={() => handleToggleVisibility(comment.id, comment.approved === 1 ? 0 : 1)}
                          >
                            {comment.approved === 0 ? 'Onayla' : 'Beklet'}
                          </button>
                          <button
                            type="button"
                            className="admin-action is-danger"
                            onClick={() => handleDelete(comment.id)}
                          >
                            Sil
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {selectedComment && (
        <CommentDetails
          comment={selectedComment}
          onClose={closeDetails}
        />
      )}
    </AdminLayoutWrapper>
  );
}