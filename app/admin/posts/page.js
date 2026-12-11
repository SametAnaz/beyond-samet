'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import AdminLayoutWrapper from '../components/AdminLayoutWrapper';

export default function AdminPosts() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPosts: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  const fetchPostsDirectly = useCallback(async () => {
    try {
      setLoading(true);

      // MySQL API'den tüm post'ları al
      const response = await fetch(`/api/posts?admin=true&limit=20&page=${page}`, {
        cache: 'no-store'
      });

      if (!response.ok) {
        throw new Error('Postlari yuklerken hata olustu');
      }

      const data = await response.json();
      setPagination(data.pagination);

      if (!data.posts || data.posts.length === 0) {
        console.log("Hiç blog yazısı bulunamadı");
        setPosts([]);
        return;
      }

      const postsList = data.posts.map(post => {


        // Tarih formatla
        const createdAtDate = post.createdAt ? new Date(post.createdAt) : null;

        return {
          id: post.id,
          ...post,
          formattedDate: createdAtDate ? createdAtDate.toLocaleDateString('tr-TR') : '-'
        };
      });

      console.log("Toplam bulunan blog yazısı:", postsList.length);
      setPosts(postsList);
    } catch (error) {
      console.error('Blog yazıları yüklenirken hata:', error);
      setAlert({
        show: true,
        type: 'error',
        message: 'Blog yazıları yüklenirken bir hata oluştu: ' + error.message
      });
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchPostsDirectly();
  }, [fetchPostsDirectly]);

  const handleDelete = async (postId) => {
    if (!window.confirm('Bu blog yazısını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
      return;
    }

    try {
      // MySQL API ile sil
      const response = await fetch(`/api/posts?id=${postId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Post silinirken hata olustu');
      }

      setAlert({
        show: true,
        type: 'success',
        message: 'Blog yazısı başarıyla silindi.'
      });
      fetchPostsDirectly(); // Listeyi yenile
    } catch (error) {
      console.error('Post silinirken hata:', error);
      setAlert({
        show: true,
        type: 'error',
        message: 'Blog yazısı silinirken bir hata oluştu.'
      });
    }
  };

  return (
    <AdminLayoutWrapper
      title="Blog Yazıları"
      description="Tüm blog yazılarınızı burada yönetin"
      actions={
        <>
          <Link href="/admin/posts/new" className="admin-btn btn-primary">
            Yeni Yazı
          </Link>
          <button type="button" className="admin-btn btn-secondary" onClick={fetchPostsDirectly}>
            Yenile
          </button>
        </>
      }
    >
      {alert.show && (
        <div className={`alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`} role={alert.type === 'success' ? 'status' : 'alert'}>
          {alert.message}
        </div>
      )}

      {loading ? (
        <p className="admin-loading" role="status">Blog yazıları yükleniyor…</p>
      ) : (
        <section className="admin-section">
          <div className="admin-section-head">
            <h2>Tüm yazılar</h2>
            <span className="admin-count">{pagination.totalPosts} yazı</span>
          </div>

          {posts.length === 0 ? (
            <div className="admin-empty">
              <p>Henüz blog yazısı bulunmamaktadır.</p>
              <Link href="/admin/posts/new" className="admin-btn btn-primary">
                Yeni Yazı Oluştur
              </Link>
            </div>
          ) : (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Başlık</th>
                    <th className="col-wide">Yazar</th>
                    <th className="col-wide">Slug</th>
                    <th className="col-wide">Tarih</th>
                    <th className="col-wide">Durum</th>
                    <th><span className="sr-only">İşlemler</span></th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map(post => (
                    <tr key={post.id || post.slug}>
                      <td>
                        <span className="row-title">{post.title}</span>
                        <span className="row-meta mobile-only">
                          {post.author} · {post.formattedDate} · {post.published ? 'Yayında' : 'Taslak'}
                        </span>
                      </td>
                      <td className="col-wide">{post.author}</td>
                      <td className="col-wide cell-mono cell-clip">{post.slug || post.id}</td>
                      <td className="col-wide cell-mono">{post.formattedDate}</td>
                      <td className="col-wide">
                        <span className={`status-tag${post.published ? '' : ' is-pending'}`}>{post.published ? 'Yayında' : 'Taslak'}</span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <Link
                            href={`/admin/posts/edit/${post.id || post.slug}`}
                            className="admin-action"
                          >
                            Düzenle
                          </Link>
                          {Boolean(post.published) && <Link
                            href={`/blog/${post.slug || post.id}`}
                            target="_blank"
                            className="admin-action"
                          >
                            Görüntüle
                          </Link>}
                          <button
                            type="button"
                            className="admin-action is-danger"
                            onClick={() => handleDelete(post.id || post.slug)}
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
          <nav className="admin-pager" aria-label="Yazı sayfaları">
            <button type="button" className="admin-btn btn-secondary" disabled={!pagination.hasPrevious} onClick={() => setPage(Math.max(1, pagination.currentPage - 1))}>Önceki</button>
            <span>{pagination.currentPage || 1} / {pagination.totalPages || 1}</span>
            <button type="button" className="admin-btn btn-secondary" disabled={!pagination.hasNext} onClick={() => setPage(pagination.currentPage + 1)}>Sonraki</button>
          </nav>
        </section>
      )}
    </AdminLayoutWrapper>
  );
}