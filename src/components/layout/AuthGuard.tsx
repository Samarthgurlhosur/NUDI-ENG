"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentUser = useAuthStore(state => state.currentUser);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const isAuthRoute = pathname.startsWith('/auth') || pathname === '/';
    
    if (!currentUser && !isAuthRoute) {
      router.replace('/auth/login');
    } else if (currentUser && isAuthRoute && pathname !== '/') {
      // If logged in and trying to access login/register, redirect to dashboard
      router.replace('/dashboard');
    }
  }, [currentUser, pathname, mounted, router]);

  if (!mounted) return null; // Avoid hydration mismatch

  // If not logged in and trying to access protected route, don't render children
  const isAuthRoute = pathname.startsWith('/auth') || pathname === '/';
  if (!currentUser && !isAuthRoute) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return <>{children}</>;
}
