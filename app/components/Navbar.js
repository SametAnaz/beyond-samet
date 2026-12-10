'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { pageLinks, socialLinks, currentPage } from './navigation';
import styles from '@/styles/components/Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const active = currentPage(pathname);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = matchMedia('(min-width:900px)');
    function resize() {
      if (desktop.matches) setOpen(false);
    }
    function keydown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    resize();
    desktop.addEventListener('change', resize);
    document.addEventListener('keydown', keydown);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener('change', resize);
      document.removeEventListener('keydown', keydown);
    };
  }, [open]);

  function links(mobile) {
    return pageLinks.map(({ href, label }, index) => (
      <Link
        key={href}
        href={href}
        aria-current={active?.href === href ? 'page' : undefined}
        onClick={() => setOpen(false)}
      >
        {mobile && <small aria-hidden="true">{String(index + 1).padStart(2, '0')}</small>}
        {label}
        {mobile && <span aria-hidden="true">→</span>}
      </Link>
    ));
  }
  return (
    <header className={styles.header}>
      <nav aria-label="Ana gezinme" className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          Beyond Samet
        </Link>
        <div className={styles.desktop}>
          {links(false)}
          <ThemeToggle />
        </div>
        <button
          className={styles.menu}
          type="button"
          ref={toggle}
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          onClick={() => setOpen(!open)}
        >
          {open ? 'KAPAT' : 'MENÜ'}
        </button>
        {open ? (
          <div id="main-navigation" className={styles.panel}>
            {links(true)}
            <div className={styles.tools}>
              <ThemeToggle />
              {socialLinks.map(({ href, label }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                  {label} ↗
                </a>
              ))}
            </div>
          </div>
        ) : (
          <span hidden id="main-navigation" />
        )}
      </nav>
    </header>
  );
}
