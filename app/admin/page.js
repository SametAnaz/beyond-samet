'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminLayoutWrapper from './components/AdminLayoutWrapper';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalComments: 0,
    recentPosts: []
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      console.log("Dashboard: İstatistikleri yüklemeye başlıyor...");
      
      // MySQL API'den blog yazılarını getir
      const postsResponse = await fetch('/api/posts?admin=true&limit=5', {
        cache: 'no-store'
      });
      
      let totalPosts = 0;
      let recentPosts = [];
      
      if (postsResponse.ok) {
        const postsData = await postsResponse.json();
        totalPosts = postsData.pagination.totalPosts;
        
        console.log(`Dashboard: ${totalPosts} blog yazısı bulundu`);
        
        const posts = postsData.posts.map(post => {
          const createdAtDate = post.createdAt ? new Date(post.createdAt) : null;
          
          return {
            ...post,
            formattedDate: createdAtDate ? createdAtDate.toLocaleDateString('tr-TR') : '-'
          };
        });
        
        // Tarih sıralaması (en yeni en üstte)
        posts.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
        
        recentPosts = posts.slice(0, 5); // Son 5 post
      }
      
      // MySQL API'den tüm yorumları getir (admin için)
      const commentsResponse = await fetch('/api/admin/comments', {
        cache: 'no-store'
      });
      
      let totalComments = 0;
      
      if (commentsResponse.ok) {
        const commentsData = await commentsResponse.json();
        totalComments = commentsData.comments ? commentsData.comments.length : 0;
        console.log(`Dashboard: ${totalComments} yorum bulundu`);
      }
      
      setStats({
        totalPosts,
        totalComments,
        recentPosts
      });
    } catch (error) {
      console.error('İstatistikler yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <AdminLayoutWrapper
      title="Dashboard"
      description="Admin paneli genel durum"
      actions={
        <button type="button" className="admin-btn btn-secondary" onClick={fetchStats}>
          Yenile
        </button>
      }
    >
      {loading ? (
        <p className="admin-loading" role="status">Veriler yükleniyor…</p>
      ) : (
        <>
          <dl className="admin-stats">
            <div>
              <dt>Blog yazısı</dt>
              <dd>{stats.totalPosts}</dd>
            </div>
            <div>
              <dt>Yorum</dt>
              <dd>{stats.totalComments}</dd>
            </div>
          </dl>

          <section className="admin-section">
            <div className="admin-section-head">
              <h2>Son yazılar</h2>
              <Link href="/admin/posts" className="admin-action">Tümünü gör</Link>
            </div>

            {stats.recentPosts.length === 0 ? (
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
                      <th className="col-wide">Tarih</th>
                      <th><span className="sr-only">İşlemler</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentPosts.map(post => (
                      <tr key={post.id}>
                        <td>
                          <span className="row-title">{post.title}</span>
                          <span className="row-meta mobile-only">
                            {post.author} · {post.formattedDate}
                          </span>
                        </td>
                        <td className="col-wide">{post.author}</td>
                        <td className="col-wide cell-mono">{post.formattedDate}</td>
                        <td>
                          <div className="row-actions">
                            <Link href={`/admin/posts/edit/${post.id}`} className="admin-action">
                              Düzenle
                            </Link>
                            <Link href={`/blog/${post.slug}`} target="_blank" className="admin-action">
                              Görüntüle
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </AdminLayoutWrapper>
  );
}