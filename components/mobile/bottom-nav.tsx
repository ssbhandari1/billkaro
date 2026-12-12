'use client';

import { Home, FileText, Users, Settings, Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import React from 'react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  active?: boolean;
}

export function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard' || pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const navItems: NavItem[] = [
    {
      label: 'Home',
      href: '/dashboard',
      icon: <Home />,
      active: isActive('/dashboard'),
    },
    {
      label: 'Invoices',
      href: '/invoices',
      icon: <FileText className="h-6 w-6" />,
      active: isActive('/invoices'),
    },
    {
      label: 'Create',
      href: '#',
      icon: <Plus className="h-8 w-8" />,
      active: false,
    },
    {
      label: 'Clients',
      href: '/clients',
      icon: <Users className="h-6 w-6" />,
      active: isActive('/clients'),
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: <Settings className="h-6 w-6" />,
      active: isActive('/settings'),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3">
      <div className="relative mx-auto max-w-md">
        {/* Floating Navbar */}
        <div className="h-16 rounded-3xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center justify-between px-2">
          
          {navItems.map((item, index) => {
            if (index === 2) {
              return (
                <Link
                  key={index}
                  href="/invoices/new"
                  className="absolute left-1/2 -translate-x-1/2 -top-5"
                >
                  <button
                    className="
                      h-14 w-14
                      rounded-2xl
                      bg-primary
                      text-primary-foreground
                      shadow-lg
                      flex items-center justify-center
                      transition-all duration-200
                      hover:scale-105
                      active:scale-95
                      border-4 border-background
                    "
                  >
                    <Plus className="h-6 w-6" strokeWidth={2.5} />
                  </button>
                </Link>
              );
            }
  
            return (
              <Link
                key={index}
                href={item.href}
                className={cn(
                  `relative flex flex-col items-center justify-center
                    min-w-[64px]
                    gap-1
                    transition-all duration-200
                    py-2
                    rounded-2xl
                  `,
                  item.active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {/* Active Background */}
                {item.active && (
                  <div className="absolute inset-0 rounded-2xl bg-primary/10" />
                )}
  
                <div className="relative z-10">
                  {React.cloneElement(item.icon as React.ReactElement | any, {
                    className: 'h-5 w-5',
                    strokeWidth: item.active ? 2.5 : 2,
                  })}
                </div>
  
                <span
                  className={cn(
                    'relative z-10 text-[10px] font-semibold',
                    item.active && 'text-primary'
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
