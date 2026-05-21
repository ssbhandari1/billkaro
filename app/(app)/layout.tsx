'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/lib/auth-context';
import { AuthProvider } from '@/lib/auth-context';
import { DataProvider } from '@/lib/data-context';
import { MobileHeader } from '@/components/mobile/mobile-header';
import { BottomNav } from '@/components/mobile/bottom-nav';

function AppLayoutContent({ children }: { children: ReactNode }) {
  // const { user } = useAuth();
    // Replace these with your actual hooks
    const user = { name: "Rahul Kumar", businessName: "Rahul Enterprises Pvt. Ltd." };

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
