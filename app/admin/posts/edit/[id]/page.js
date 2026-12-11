'use client';

import usePostDraft from '@/hooks/usePostDraft';
import { slugify } from '@/lib/post-utils';

import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { use } from 'react';
import ImageSelector from '../../../components/ImageSelector';
import AdminLayoutWrapper from '../../../components/AdminLayoutWrapper';
import MarkdownToolbar from '../../../components/MarkdownToolbar';

const CustomMarkdown = dynamic(() => import('@/components/CustomMarkdown'), { ssr: false });

export default function EditPost({ params }) {
  const router = useRouter();
  const contentRef = useRef(null);
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const [post, setPost] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    excerpt: '',
    content: '',
    slug: '',
    tags: '',
    featured: false,
    metaDescription: ''
  });
  const [contentLoading, setContentLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });
  const [previewMode, setPreviewMode] = useState(false);
  const [showImageSelector, setShowImageSelector] = useState(false);

  const draft = usePostDraft(`beyond-edit-${id}`, formData, setFormData, { ready: !contentLoading, postId: id, canSaveDraft: post?.published === 0 });

  useEffect(() => {
    async function loadPost() {
      try {
        setContentLoading(true);
        console.log(`Edit page: ${id} ID'li blog yazısı yükleniyor...`);
        
        // MySQL API'den post'u al - önce tüm post'ları çek, sonra ID ile filtrele
        const response = await fetch(`/api/admin/posts/${encodeURIComponent(id)}`, {
          cache: 'no-store'
        });
        
        if (!response.ok) {
          throw new Error('Postları yüklerken hata oluştu');
        }
        
        const data = await response.json();
        const postData = data.post;
        
        if (!postData) {
          throw new Error('Blog yazısı bulunamadı');
        }
        
        console.log(`Edit page: ${id} ID'li blog yazısı yüklendi:`, postData);
        
        setPost(postData);
        setFormData({
          title: postData.title || '',
          author: postData.author || '',
          excerpt: postData.excerpt || '',
          content: postData.content || '',
          slug: postData.slug || '',
          tags: (postData.tags || []).join(', '),
          featured: Boolean(postData.featured),
          metaDescription: postData.metaDescription || ''
        });
      } catch (error) {
        console.error('Blog yazısı yüklenirken hata:', error);
        setAlert({
          show: true,
          type: 'error',
          message: 'Blog yazısı yüklenirken bir hata oluştu: ' + error.message
        });
      } finally {
        setContentLoading(false);
      }
    }
    
    if (id) {
      loadPost();
    } else {
      console.error('Blog düzenleme sayfası için ID parametre eksik');
      setAlert({
        show: true,
        type: 'error',
        message: 'Blog yazısı ID değeri bulunamadı.'
      });
      setContentLoading(false);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const updateContentWithSelection = (transformer) => {
    const textarea = contentRef.current;

    if (!textarea) {
      return;
    }

    const { selectionStart, selectionEnd, value } = textarea;
    const nextState = transformer({ value, selectionStart, selectionEnd });

    setFormData(prev => ({
      ...prev,
      content: nextState.value,
    }));

    window.requestAnimationFrame(() => {
      textarea.focus();
      if (
        typeof nextState.selectionStart === 'number' &&
        typeof nextState.selectionEnd === 'number'
      ) {
        textarea.setSelectionRange(nextState.selectionStart, nextState.selectionEnd);
      }
    });
  };

  const wrapSelection = (before, after = before, placeholder = 'metin') => {
    updateContentWithSelection(({ value, selectionStart, selectionEnd }) => {
      const selectedText = value.slice(selectionStart, selectionEnd) || placeholder;
      const nextValue = `${value.slice(0, selectionStart)}${before}${selectedText}${after}${value.slice(selectionEnd)}`;
      const cursorStart = selectionStart + before.length;
      const cursorEnd = cursorStart + selectedText.length;

      return {
        value: nextValue,
        selectionStart: cursorStart,
        selectionEnd: cursorEnd,
      };
    });
  };

  const insertBlock = (snippet, selectLength = snippet.length) => {
    updateContentWithSelection(({ value, selectionStart, selectionEnd }) => {
      const nextValue = `${value.slice(0, selectionStart)}${snippet}${value.slice(selectionEnd)}`;
      const cursorStart = selectionStart + snippet.length - selectLength;

      return {
        value: nextValue,
        selectionStart: cursorStart,
        selectionEnd: cursorStart + selectLength,
      };
    });
  };

  const prefixLines = (prefix, placeholder = 'satır') => {
    updateContentWithSelection(({ value, selectionStart, selectionEnd }) => {
      const selectedText = value.slice(selectionStart, selectionEnd) || placeholder;
      const prefixedText = selectedText
        .split('\n')
        .map(line => `${prefix}${line}`)
        .join('\n');

      const nextValue = `${value.slice(0, selectionStart)}${prefixedText}${value.slice(selectionEnd)}`;

      return {
        value: nextValue,
        selectionStart,
        selectionEnd: selectionStart + prefixedText.length,
      };
    });
  };

  const insertLink = () => {
    updateContentWithSelection(({ value, selectionStart, selectionEnd }) => {
      const selectedText = value.slice(selectionStart, selectionEnd) || 'link metni';
      const snippet = `[${selectedText}](https://)`;
      const nextValue = `${value.slice(0, selectionStart)}${snippet}${value.slice(selectionEnd)}`;
      const linkStart = selectionStart + selectedText.length + 3;

      return {
        value: nextValue,
        selectionStart: linkStart,
        selectionEnd: linkStart + 8,
      };
    });
  };

  const insertTable = () => {
    const snippet = `| Sütun 1 | Sütun 2 |\n| --- | --- |\n| Veri | Veri |\n`;
    insertBlock(snippet, 0);
  };

  const handleEditorKeyDown = (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      insertBlock('  ', 2);
      return;
    }

    if (!(event.ctrlKey || event.metaKey)) {
      return;
    }

    const key = event.key.toLowerCase();

    if (key === 'b') {
      event.preventDefault();
      wrapSelection('**', '**');
      return;
    }

    if (key === 'i') {
      event.preventDefault();
      wrapSelection('*', '*');
      return;
    }

    if (key === 'k') {
      event.preventDefault();
      insertLink();
    }
  };

  const contentWords = formData.content.trim().length
    ? formData.content.trim().split(/\s+/).length
    : 0;
  const estimatedReadMinutes = Math.max(1, Math.ceil(contentWords / 200));
  const contentCharacters = formData.content.length;
  const contentLines = formData.content ? formData.content.split('\n').length : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const publish = e.nativeEvent.submitter?.value === 'publish';
    setSaveLoading(true);
    await draft.waitForSave();
    setAlert({ show: false, type: '', message: '' });

    try {
      if (!formData.title || (publish && !formData.content)) {
        throw new Error('Lütfen gerekli alanları doldurun.');
      }
      
      console.log(`Edit page: ${id} ID'li blog yazısı güncelleniyor.`);
      
      // MySQL API ile güncelle
      const response = await fetch(`/api/posts?id=${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          author: formData.author,
          excerpt: formData.excerpt || formData.title,
          content: formData.content, // Original markdown content
          slug: slugify(formData.slug || formData.title),
          published: publish,
          featured: formData.featured,
          tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
          metaDescription: formData.metaDescription
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Blog yazısı güncellenemedi');
      }

      draft.markSaved();
      setAlert({
        show: true,
        type: 'success',
        message: 'Blog yazısı başarıyla güncellendi!'
      });
      
      // 2 saniye sonra blog yazıları listesine geri dön
      setTimeout(() => {
        router.push('/admin/posts');
      }, 2000);
    } catch (error) {
      console.error('Blog yazısı güncellenirken hata:', error);
      setAlert({
        show: true,
        type: 'error',
        message: `Hata: ${error.message}`
      });
    } finally {
      draft.resumeAutosave();
      setSaveLoading(false);
    }
  };

  return (
    <AdminLayoutWrapper
      title="Yazıyı Düzenle"
      description="Değişiklikleriniz kaydedildiğinde otomatik olarak yayınlanacaktır"
      actions={
        <Link href="/admin/posts" className="admin-btn btn-secondary">
          İptal
        </Link>
      }
    >
      {alert.show && (
        <div className={`alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`} role={alert.type === 'success' ? 'status' : 'alert'}>
          {alert.message}
        </div>
      )}

      {contentLoading ? (
        <p className="admin-loading" role="status">Blog yazısı yükleniyor…</p>
      ) : !previewMode ? (
        <form onSubmit={handleSubmit}><fieldset className="editor-fields" disabled={saveLoading}>
          {post?.slug && (
            <p className="editor-meta">
              Slug: <code>{post.slug}</code>
            </p>
          )}
          <div className="form-group">
            <label htmlFor="title">Başlık *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Yazar</label>
            <input
              type="text"
              id="author"
              name="author"
              className="form-control"
              value={formData.author}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="excerpt">Özet</label>
            <textarea
              id="excerpt"
              name="excerpt"
              className="form-control"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Yazınızın kısa bir özeti"
              rows="2"
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">İçerik *</label>
            <div>
              <MarkdownToolbar
                wrapSelection={wrapSelection}
                prefixLines={prefixLines}
                insertBlock={insertBlock}
                insertLink={insertLink}
                insertTable={insertTable}
                onImage={() => setShowImageSelector(true)}
              />
              <textarea
                id="content"
                name="content"
                ref={contentRef}
                className="form-control editor-textarea"
                value={formData.content}
                onChange={handleChange}
                onKeyDown={handleEditorKeyDown}
                rows="18"
                placeholder="Markdown formatında yazınızı buraya yazın..."
                aria-describedby="content-help"
              />
            </div>
            <p className="editor-stats">
              {contentWords} kelime · {contentCharacters} karakter · {contentLines} satır · ~{estimatedReadMinutes} dk
            </p>
            <p className="form-help" id="content-help">Markdown desteklenir. Kısayollar: Ctrl/Cmd + B, I, K; Tab girinti.</p>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Etiketler</label>
            <input id="tags" name="tags" className="form-control" value={formData.tags} onChange={handleChange} placeholder="Backend, AI, DevOps" />
          </div>
          <div className="form-group">
            <label htmlFor="metaDescription">Arama motoru açıklaması</label>
            <textarea id="metaDescription" name="metaDescription" className="form-control" value={formData.metaDescription} onChange={handleChange} maxLength={500} rows={2} />
          </div>
          <label className="admin-check"><input type="checkbox" checked={formData.featured} onChange={e => setFormData(current => ({ ...current, featured: e.target.checked }))} /> Öne çıkan yazı</label>
          <p className="editor-draft-status" role="status" aria-live="polite">{draft.status}</p>
          <div className="editor-actionbar">
            <button type="button" className="admin-btn btn-secondary editor-mode" onClick={() => setPreviewMode(!previewMode)}>
              Önizleme
            </button>
            <button
              type="submit"
              value="publish"
              className="admin-btn btn-primary"
              disabled={saveLoading}
            >
              {saveLoading ? 'Kaydediliyor…' : 'Yayınla'}
            </button>
            <button type="submit" value="draft" className="admin-btn btn-secondary" disabled={saveLoading}>{post?.published ? 'Yayından Kaldır ve Taslak Kaydet' : 'Taslak Kaydet'}</button>
          </div>
        </fieldset></form>
      ) : (
        <>
          <article className="editor-preview">
            <h1 className="preview-title">{formData.title || 'Başlık'}</h1>
            <p className="preview-meta">
              {formData.author || 'Yazar'} · {new Date().toLocaleDateString('tr-TR')}
            </p>
            {formData.excerpt && (
              <p className="preview-excerpt">
                {formData.excerpt}
              </p>
            )}
            <div className="preview-content">
              <CustomMarkdown content={formData.content || '### Önizleme\n\nBurada içeriğinizin önizlemesi görünecek.'} />
            </div>
          </article>
          <div className="editor-actionbar">
            <button type="button" className="admin-btn btn-primary editor-mode" onClick={() => setPreviewMode(!previewMode)}>
              Düzenlemeye Dön
            </button>
          </div>
        </>
      )}

      {/* Image Selector Modal */}
      <ImageSelector
        isOpen={showImageSelector}
        onClose={() => setShowImageSelector(false)}
        onSelect={(markdownText) => {
          insertBlock(`\n\n${markdownText}\n\n`, 0);
        }}
      />
    </AdminLayoutWrapper>
  );
}