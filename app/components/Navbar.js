'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease, useStaticMotion } from '@/components/motion/entrance';
import styles from '@/styles/components/Navbar.module.css';
import ui from '@/styles/components/ui.module.css';
import ThemeToggle from './ThemeToggle';
import { pageLinks, socialLinks } from './navigation';

const menuMotion = {
  closed: { opacity: 0, transition: { duration: 0.2 } },
  open: { opacity: 1, transition: { duration: 0.2, staggerChildren: 0.045 } },
};

const menuRowMotion = {
  closed: { opacity: 0, y: 14 },
  open: { opacity: 1, y: 0, transition: { duration: 0.24, ease } },
};

export default function Navbar() {
  const pathname = usePathname();
  const reduced = useStaticMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const header = headerRef.current;
    const siblings = [...header.parentElement.children].filter(element => element !== header);
    const previousInert = siblings.map(element => element.inert);
    const previousOverflow = document.body.style.overflow;
    const mobile = matchMedia('(max-width: 820px)');

    document.body.style.overflow = 'hidden';
    siblings.forEach(element => { element.inert = true; });
    panelRef.current?.querySelector('a')?.focus({ preventScroll: true });

    function handleKey(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
      }

      if (event.key === 'Tab') {
        const focusable = [...header.querySelectorAll('a[href], button:not([disabled])')]
          .filter(element => element.getClientRects().length && !element.closest('[inert]'));
        const first = focusable[0];
        const last = focusable.at(-1);

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    function handleResize(event) {
      if (!event.matches) setMenuOpen(false);
    }

    document.addEventListener('keydown', handleKey);
    mobile.addEventListener('change', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      siblings.forEach((element, index) => { element.inert = previousInert[index]; });
      document.removeEventListener('keydown', handleKey);
      mobile.removeEventListener('change', handleResize);
    };
  }, [menuOpen]);

  function current(href) {
    if (pathname === href) return 'page';
    if (href !== '/' && pathname?.startsWith(`${href}/`)) return 'location';
  }

  function closeOnNavigation() {
    if (menuOpen) {
      setMenuOpen(false);
      toggleRef.current?.focus({ preventScroll: true });
    }
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
    >
      <nav className={`container ${styles.bar}`} aria-label="Ana gezinme">
        <Link href="/" className={styles.logo} onClick={closeOnNavigation}>
          Beyond Samet<span aria-hidden="true">.</span>
        </Link>

        <ul className={styles.desktopLinks}>
          {pageLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={styles.desktopLink} aria-current={current(href)}>
                {current(href) && (
                  <motion.span
                    className={styles.activePill}
                    layoutId={reduced ? undefined : 'active-navigation'}
                    transition={{ layout: { duration: 0.24, ease } }}
                    aria-hidden="true"
                  />
                )}
                {label}
              </Link>
            </li>
          ))}
          <li className={styles.desktopTheme}><ThemeToggle /></li>
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen(open => !open)}
          aria-label="Menüyü aç veya kapat"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span className={styles.hamburger} aria-hidden="true"><span /><span /></span>
        </button>

        <div id="main-navigation" inert={!menuOpen} className={styles.mobileNavigation}>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                ref={panelRef}
                className={styles.panel}
                variants={reduced ? undefined : menuMotion}
                initial={reduced ? false : 'closed'}
                animate="open"
                exit="closed"
              >
                <div className={`container ${styles.panelContent}`}>
                  <ul className={styles.mobileLinks}>
                    {pageLinks.map(({ href, label }, index) => (
                      <motion.li key={href} variants={reduced ? undefined : menuRowMotion}>
                        <Link href={href} onClick={closeOnNavigation} aria-current={current(href)}>
                          <span className={ui.mono} aria-hidden="true">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <div className={styles.panelBottom}>
                    <ThemeToggle />
                    <ul className={styles.social}>
                      {socialLinks.map(({ href, label }) => (
                        <li key={href}>
                          <a href={href} className={ui.linkArrow} target="_blank" rel="noopener noreferrer">
                            <span className={ui.linkLabel}>{label}</span>
                            <span className={ui.linkIcon} aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}
