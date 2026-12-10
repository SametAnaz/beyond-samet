'use client';

import { usePathname } from 'next/navigation';
import { currentPage } from './navigation';

export default function FooterPage() {
  return currentPage(usePathname())?.label ?? '—';
}
