'use client';

import { ChevronDown, ChevronLeft, Receipt } from 'lucide-react';

export function MobileHeader({ userName }: { userName: string }) {
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const shortName = userName.split(" ")[0] + (userName.split(" ")[1] ? " " + userName.split(" ")[1][0] + "." : "");

  return (
    <header className="sticky top-0 z-20 bg-background border-b border-border px-4 py-2.5 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
          <Receipt className="h-4 w-4 text-blue-50" />
        </div>
        <span className="text-[15px] font-semibold tracking-tight text-foreground">
          Bill<span className="text-blue-600">karo</span>
        </span>
      </div>

      {/* User pill */}
      <div className="flex items-center gap-1.5 border border-border rounded-full px-2 py-1 bg-muted/50 cursor-pointer">
        <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-semibold text-blue-800 dark:text-blue-200">
            {initials}
          </span>
        </div>
        <span className="text-[12px] font-medium text-foreground whitespace-nowrap">
          {shortName}
        </span>
        <ChevronDown className="h-3 w-3 text-muted-foreground" />
      </div>
    </header>
  );
}
