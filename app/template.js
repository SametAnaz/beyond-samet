'use client';

import { usePathname } from 'next/navigation';

export default function Template({ children }) {
  const pathname = usePathname();
  if (pathname === '/admin' || pathname?.startsWith('/admin/')) return children;
  return (
    <div className="publicSheet">
      <div className="sheetZones" aria-hidden="true">
        {['A', 'B', 'C', 'D'].map((zone) => (
          <span key={zone}>{zone}</span>
        ))}
      </div>
      {children}
    </div>
  );
}
