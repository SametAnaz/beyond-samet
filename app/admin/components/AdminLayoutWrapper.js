'use client';

// Kabuk (üst çubuk, menü, kenar çubuğu) admin layout'tadır; bu bileşen yalnızca sayfa başlığını çizer.
export default function AdminLayoutWrapper({ children, title, description, actions }) {
  return (
    <div className="admin-page">
      {(title || description || actions) && (
        <div className="admin-page-head">
          <div>
            {title && <h1 className="admin-page-title">{title}</h1>}
            {description && <p className="admin-page-desc">{description}</p>}
          </div>
          {actions && <div className="admin-page-actions">{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
