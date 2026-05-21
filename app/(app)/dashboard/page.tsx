'use client';

import { useAuth } from '@/lib/auth-context';
import { useData } from '@/lib/data-context';
import { StatCardMobile } from '@/components/mobile/stat-card-mobile';
import { InvoiceCardMobile } from '@/components/mobile/invoice-card-mobile';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  FileText,
  Users,
  IndianRupee,
  TrendingUp,
  ArrowRight,
  FileCheck,
  FilePlus,
  UserPlus,
} from 'lucide-react';

export default function DashboardPage() {
  // Replace these with your actual hooks
  const user = { name: "Rahul Kumar", businessName: "Rahul Enterprises Pvt. Ltd." };
  const { invoices, clients } = useData();
  const totalInvoices = invoices.length;
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length;
  const totalClients = clients.length;
   // Recent invoices
   const recentInvoices = invoices.slice(-3).reverse();

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <>
      <div className="px-3.5 py-3 space-y-4 pb-24">
        {/* Greeting */}
        <div className="bg-card border border-border rounded-xl px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
            Welcome back
            </p>
            <h1 className="text-[16px] font-semibold text-foreground mt-0.5">
              {user.name}
            </h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {user.businessName}
            </p>
          </div>
          <span className="text-[10px] font-medium bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200 px-2.5 py-1 rounded-full whitespace-nowrap">
            FY 2025–26
          </span>
        </div>

        {/* Stats */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
              Overview
            </span>
            <Link href="/invoices">
              <span className="text-[11px] text-blue-600 font-medium flex items-center gap-0.5">
                All invoices <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <StatCardMobile
              icon={IndianRupee}
              label="Total revenue"
              value={formatCurrency(totalRevenue)}
              color="blue"
            />
            <StatCardMobile
              icon={FileText}
              label="Total invoices"
              value={totalInvoices}
              color="amber"
            />
            <StatCardMobile
              icon={FileCheck}
              label="Paid invoices"
              value={paidInvoices}
              color="green"
            />
            <StatCardMobile
              icon={Users}
              label="Total clients"
              value={totalClients}
              color="teal"
            />
          </div>
        </div>

        {/* Quick actions */}
        <div>
          <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide block mb-2.5">
            Quick start
          </span>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/invoices/new" className="group">
              <div className="flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all rounded-xl px-3.5 py-3 cursor-pointer">
                <FilePlus className="h-4 w-4 text-blue-100 flex-shrink-0" />
                <span className="text-[12px] font-semibold text-blue-50">New invoice</span>
              </div>
            </Link>
            <Link href="/clients/new" className="group">
              <div className="flex items-center gap-2.5 bg-card border border-border hover:bg-muted/50 active:scale-[0.98] transition-all rounded-xl px-3.5 py-3 cursor-pointer">
                <UserPlus className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-[12px] font-semibold text-foreground">Add client</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent invoices */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
              Recent activity
            </span>
            {recentInvoices?.length > 0 && (
              <Link href="/invoices">
                <span className="text-[11px] text-blue-600 font-medium flex items-center gap-0.5">
                  View all <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            )}
          </div>

          {recentInvoices?.length > 0 ? (
            <div className="space-y-2">
              {recentInvoices?.map((invoice) => (
                <InvoiceCardMobile
                  key={invoice.id}
                  id={invoice.id}
                  invoiceNumber={invoice.invoiceNumber}
                  clientName={invoice.clientName}
                  amount={invoice.total}
                  status={invoice.status}
                  dueDate={formatDate(invoice.dueDate)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl p-7 text-center">
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-muted mb-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-[13px] font-semibold text-foreground mb-1">No invoices yet</p>
              <p className="text-[11px] text-muted-foreground mb-3">
                Create your first invoice to get started
              </p>
              <Link href="/invoices/new">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-8 px-4">
                  Create invoice
                </Button>
              </Link>
            </div>
          )}
        </div>

      </div>
    </>
  );
}
