"use client";
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import { AppDispatch, RootState } from '@/redux/store';
import { loadAdmin } from '@/redux/slices/adminSlice';
import AdminSidebar from '@/components/admin/Sidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.admin);

  useEffect(() => {
    dispatch(loadAdmin());
  }, [dispatch]);

  useEffect(() => {
    // If done loading and not authenticated, and NOT on login page, redirect
    if (!isLoading && !isAuthenticated && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
    // If authenticated and on login page, go to dashboard
    if (!isLoading && isAuthenticated && pathname === '/admin/login') {
      router.push('/admin');
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading Admin...</div>;

  // Render simple layout for login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Render Sidebar layout for authorized pages
  return (
    <div className="flex h-screen overflow-hidden bg-zinc-50 dark:bg-black">
      {/* Sidebar - Fixed width, full height, no scroll */}
      <aside className="w-64 flex-none border-r bg-white dark:bg-zinc-950 hidden md:block">
        <AdminSidebar />
      </aside>
      
      {/* Main Content - Takes remaining space, scrolls independently */}
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}