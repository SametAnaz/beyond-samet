'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/app/components/ThemeToggle';
import { useAdminLogout } from './AuthGuard';

const sections = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/posts', label: 'Yazılar' },
  { href: '/admin/comments', label: 'Yorumlar' },
  { href: '/admin/gallery', label: 'Galeri' },
  { href: '/admin/blog-images', label: 'Blog Görselleri' },
];

function currentSection(pathname) {
  return sections.find(({ href }) => pathname === href || (href !== '/admin' && pathname?.startsWith(href + '/')));
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const logout = useAdminLogout();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const active = currentSection(pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia('(min-width: 900px)');
    function resize() {
      if (desktop.matches) setOpen(false);
    }
    function keydown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    desktop.addEventListener('change', resize);
    document.addEventListener('keydown', keydown);
    return () => {
      desktop.removeEventListener('change', resize);
      document.removeEventListener('keydown', keydown);
    };
  }, [open]);

  return (
    <>
      <header className="admin-bar">
        <Link href="/admin" className="admin-bar-brand">Yönetim</Link>
        <span className="admin-bar-section">{active?.label}</span>
        <button
          type="button"
          ref={toggle}
          className="admin-bar-menu"
          aria-expanded={open}
          aria-controls="admin-nav"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Kapat' : 'Menü'}
        </button>
      </header>
      <nav id="admin-nav" className="admin-nav" aria-label="Yönetim bölümleri" data-open={open}>
        <ul>
          {sections.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={active?.href === href ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="admin-nav-extra">
          <li>
            <ThemeToggle />
          </li>
          <li>
            <Link href="/" target="_blank" rel="noopener noreferrer">Siteyi Gör ↗</Link>
          </li>
          {logout && (
            <li>
              <button type="button" onClick={logout}>Çıkış</button>
            </li>
          )}
        </ul>
      </nav>
      <main className="admin-main">
        <div className="admin-main-inner">{children}</div>
      </main>
    </>
  );
}
