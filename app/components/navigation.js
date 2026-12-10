export const pageLinks = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/projects', label: 'Projeler' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Hakkımda' },
  { href: '/gallery', label: 'Galeri' },
  { href: '/contact', label: 'İletişim' },
];

export const socialLinks = [
  { href: 'https://github.com/SametAnaz', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/samet-anaz-995349291/', label: 'LinkedIn' },
];

export function currentPage(pathname) {
  return pageLinks.find(({ href }) => pathname === href || (href !== '/' && pathname?.startsWith(href + '/')));
}
