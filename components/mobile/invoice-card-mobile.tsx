'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InvoiceCardMobileProps {
  id: string;
  invoiceNumber: string;
  clientName: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: string;
}
type StatusKey = "draft" | "sent" | "paid" | "overdue";
const statusConfig: Record<
  StatusKey,
  { label: string; badge: string; accent: string }
> = {
  draft: {
    label: "Draft",
    badge: "bg-muted text-muted-foreground border border-border",
    accent: "bg-[#888780]",
  },
  sent: {
    label: "Sent",
    badge: "bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
    accent: "bg-blue-600",
  },
  paid: {
    label: "Paid",
    badge: "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200",
    accent: "bg-green-600",
  },
  overdue: {
    label: "Overdue",
    badge: "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200",
    accent: "bg-red-500",
  },
};

export function InvoiceCardMobile({
  id,
  invoiceNumber,
  clientName,
  amount,
  status,
  dueDate,
}: InvoiceCardMobileProps) {
  const config = statusConfig[status];

  return (
    <Link href={`/invoices/${id}`}>
      <div className="bg-card mb-2 border border-border rounded-xl overflow-hidden flex hover:border-blue-300 transition-colors active:scale-[0.98]">
        {/* Left accent bar */}
        <div className={cn("w-[3px] flex-shrink-0 self-stretch", config.accent)} />

        {/* Content */}
        <div className="flex-1 flex items-center justify-between px-3 py-2.5">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[12px] font-semibold text-foreground">
                {invoiceNumber}
              </span>
              <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", config.badge)}>
                {config.label}
              </span>
            </div>
            <p className="text-[12px] text-foreground truncate">{clientName}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Due {dueDate}</p>
          </div>

          <div className="flex items-center gap-1.5 ml-3 flex-shrink-0">
            <span className="text-[13px] font-semibold text-foreground">
              ₹{amount.toLocaleString("en-IN")}
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>
      </div>
    </Link>
  );
}