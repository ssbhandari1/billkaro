'use client';

import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardMobileProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: number;
  color?: "blue" | "green" | "amber" | "teal";
}
const statColorMap = {
  blue: {
    icon: "bg-blue-50 dark:bg-blue-950",
    iconText: "text-blue-700 dark:text-blue-300",
    dot: "bg-green-500",
  },
  green: {
    icon: "bg-green-50 dark:bg-green-950",
    iconText: "text-green-700 dark:text-green-300",
    dot: "bg-green-500",
  },
  amber: {
    icon: "bg-amber-50 dark:bg-amber-950",
    iconText: "text-amber-700 dark:text-amber-300",
    dot: "bg-muted-foreground",
  },
  teal: {
    icon: "bg-teal-50 dark:bg-teal-950",
    iconText: "text-teal-700 dark:text-teal-300",
    dot: "bg-muted-foreground",
  },
};
export function StatCardMobile({
  icon: Icon,
  label,
  value,
  trend,
  color = "blue",
}: StatCardMobileProps) {
  const colors = statColorMap[color];

  return (
    <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center", colors.icon)}>
          <Icon className={cn("h-3.5 w-3.5", colors.iconText)} />
        </div>
        <div className={cn("w-1.5 h-1.5 rounded-full", colors.dot)} />
      </div>
      <div>
        <p className="text-[13px] font-semibold text-foreground leading-tight">
          {value}
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wide font-medium">
          {label}
        </p>
      </div>
      {trend !== undefined && (
        <span
          className={cn(
            "text-[10px] font-semibold self-start",
            trend >= 0 ? "text-green-600" : "text-red-500"
          )}
        >
          {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
        </span>
      )}
    </div>
  );
}
