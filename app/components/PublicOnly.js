'use client';

import { usePathname } from 'next/navigation';

// Yönetim sayfaları kendi üst çubuğunu kullanır; public başlık ve altlık orada çizilmez.
export default function PublicOnly({ children }) {
  const pathname = usePathname();
  if (pathname === '/admin' || pathname?.startsWith('/admin/')) return null;
  return children;
}
