'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { InvoiceCardMobile } from '@/components/mobile/invoice-card-mobile';
import Link from 'next/link';
import { Search, X } from 'lucide-react';

export default function InvoicesPage() {
  const { invoices, deleteInvoice } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  // Filter invoices
  const filtered = invoices.filter(inv => {
    const matchesSearch = inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || inv.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-accent text-accent-foreground';
      case 'sent':
        return 'bg-primary/20 text-primary';
      case 'draft':
        return 'bg-muted text-muted-foreground';
      case 'overdue':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Sticky Search and Filters */}
      <div className="sticky top-0 bg-background border-b border-border px-4 py-3 space-y-3 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search invoices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['draft', 'sent', 'paid', 'overdue'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(filterStatus === status ? null : status)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                filterStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Invoices List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {filtered.length > 0 ? (
          <>
            {filtered.map(invoice => (
              <InvoiceCardMobile
                key={invoice.id}
                id={invoice.id}
                invoiceNumber={invoice.invoiceNumber}
                clientName={invoice.clientName}
                amount={invoice.total}
                status={invoice.status as any}
                dueDate={formatDate(invoice.dueDate)}
              />
            ))}
            <div className="h-2" />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <p className="text-muted-foreground text-sm mb-2">
              {searchTerm || filterStatus ? 'No invoices match your search' : 'No invoices yet'}
            </p>
            {!searchTerm && !filterStatus && (
              <Link href="/invoices/new">
                <Button size="sm">Create Invoice</Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
