"use client";
import React from 'react';
import Link from 'next/link';
import { Flame, Zap } from 'lucide-react';
import { useCurrentUserStore as useStore } from '@/store/useStore';
import { usePathname } from 'next/navigation';

export const TopBar = () => {
  const { stats } = useStore();
  const pathname = usePathname();
  if (pathname === '/' || pathname.startsWith('/lesson') || pathname.startsWith('/session')) return null;

  return (
    <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b-2 border-gray-200 z-40 flex items-center justify-between px-4">
      <Link href="/dashboard" className="flex items-center space-x-2">
        <div className="text-2xl">🦉</div>
        <span className="font-extrabold text-[var(--color-primary-dark)] hidden sm:block text-xl">Nudi English</span>
      </Link>
      
      <div className="flex items-center space-x-6">
        <div className="flex items-center font-bold text-gray-700">
          <Flame size={24} className="mr-1 fill-[var(--color-warning)] text-[var(--color-warning)]" />
          <span>{stats.streak}</span>
        </div>
      </div>
    </div>
  );
};
