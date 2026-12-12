'use client';

import { ReactNode, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { AuthProvider } from '@/lib/auth-context';
import { DataProvider } from '@/lib/data-context';
import { MobileHeader } from '@/components/mobile/mobile-header';
import { BottomNav } from '@/components/mobile/bottom-nav';
import { useRouter } from 'next/navigation';

function AppLayoutContent({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/');
    }
  }, [user, isLoading]);
  if (isLoading) return null;

  if (!user) return null;

  return (
    <div className="h-screen w-full bg-background flex flex-col">
      {/* Header */}
      <MobileHeader userName={user.name}  />

      {/* Main Content - scrollable area between header and nav */}
      <main className="flex-1 overflow-y-auto pt-4 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <DataProvider>
        <AppLayoutContent>{children}</AppLayoutContent>
      </DataProvider>
    </AuthProvider>
  );
}
