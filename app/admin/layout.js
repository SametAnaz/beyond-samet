'use client';
import { usePathname } from 'next/navigation';
import AuthGuard from './components/AuthGuard';
import AdminShell from './components/AdminShell';
export default function AdminLayout({ children }) {
  const pathname = usePathname();
  return (
    <div className="admin-app">
      {pathname === '/admin/login' ? children : <AuthGuard><AdminShell>{children}</AdminShell></AuthGuard>}
    </div>
  );
}
