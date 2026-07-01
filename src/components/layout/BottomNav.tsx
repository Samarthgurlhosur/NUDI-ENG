"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Shield, User, MessageCircle } from 'lucide-react';
import { cn } from '../ui/Button';

export const BottomNav = () => {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Learn', href: '/dashboard' },
    { icon: MessageCircle, label: 'Tutor', href: '/tutor' },
    { icon: Shield, label: 'Practice', href: '/practice/speaking' },
    { icon: User, label: 'Profile', href: '/profile' },
  ];

  if (pathname === '/' || pathname.startsWith('/lesson') || pathname.startsWith('/session')) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 p-2 pb-safe md:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 rounded-xl transition-all",
                isActive ? "text-[var(--color-secondary)] bg-blue-50/50" : "text-gray-400 hover:bg-gray-50"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
